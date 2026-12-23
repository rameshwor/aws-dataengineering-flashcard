# Builds data/flashcards.js from lauragalera/aws-data-engineer-associate-notes.
# Usage: powershell -ExecutionPolicy Bypass -File scripts\build-cards.ps1 [-NotesPath <local clone>]
param(
  [string]$NotesPath,
  [string]$Out = (Join-Path $PSScriptRoot '..\data\flashcards.js')
)
$ErrorActionPreference = 'Stop'
$SEP = ' ' + [char]0x203A + ' '; $BUL = [string][char]0x2022; $ELL = ' ' + [char]0x2026
$repoBlob = 'https://github.com/lauragalera/aws-data-engineer-associate-notes/blob/main/contents/'

if (-not $NotesPath) {
  $NotesPath = Join-Path $env:TEMP 'aws-dea-notes-src'
  if (Test-Path $NotesPath) { Remove-Item -Recurse -Force $NotesPath }
  git clone --depth 1 https://github.com/lauragalera/aws-data-engineer-associate-notes $NotesPath 2>&1 | Out-Null
}
$root = (Resolve-Path (Join-Path $NotesPath 'contents')).Path

function Clean([string]$t) {
  if ($null -eq $t) { return '' }
  $t = [regex]::Replace($t, '\[([^\]]+)\]\([^)]+\)', '$1')
  $t = [regex]::Replace($t, '<br\s*/?>', "`n")
  $t = [regex]::Replace($t, '</?[a-zA-Z][^>]*>', '')
  return $t.Trim()
}
function Plain([string]$t) { return ([regex]::Replace((Clean $t), '[\*_`]', '')).Trim() }

function Shorten([string]$t, [int]$max) {
  if ($t.Length -le $max) { return $t }
  $cut = $t.Substring(0, $max)
  $i = [Math]::Max($cut.LastIndexOf('. '), $cut.LastIndexOf("`n"))
  if ($i -gt $max * 0.5) { $cut = $cut.Substring(0, $i + 1) }
  return $cut.TrimEnd() + $ELL
}

$script:cards = New-Object System.Collections.Generic.List[object]
$script:seenKeys = @{}

function Add-Card($category, $service, $ctx, $front, $back, $src) {
  $back = $back.Trim()
  if ($back.Length -lt 25 -or [string]::IsNullOrWhiteSpace($front)) { return }
  $key = ($front + '|' + $back).ToLowerInvariant()
  if ($script:seenKeys.ContainsKey($key)) { return }
  $script:seenKeys[$key] = 1
  $script:cards.Add([ordered]@{
    id = ''; category = $category; service = $service; ctx = $ctx
    front = $front; back = $back; source = $src
  })
}

$hashes = @{}
$files = Get-ChildItem -Path $root -Recurse -Filter *.md | Sort-Object FullName
foreach ($f in $files) {
  $h = (Get-FileHash $f.FullName).Hash
  if ($hashes.ContainsKey($h)) { continue }   # duplicate file (e.g. cloudtrail)
  $hashes[$h] = 1

  $rel = $f.FullName.Substring($root.Length + 1).Replace('\', '/')
  $category = if ($rel.Contains('/')) { $rel.Split('/')[0] } else { 'extras' }
  $src = $repoBlob + $rel
  $lines = [System.IO.File]::ReadAllLines($f.FullName, [System.Text.Encoding]::UTF8)

  $service = [IO.Path]::GetFileNameWithoutExtension($f.Name)
  $stack = @{}          # heading level -> text
  $buf = New-Object System.Collections.Generic.List[string]
  $term = $null         # current term item: @{ term; lines }
  $table = New-Object System.Collections.Generic.List[string]

  $ctxOf = { ($stack.Keys | Sort-Object | ForEach-Object { $stack[$_] }) -join $SEP }

  $flushTerm = {
    if ($null -ne $term) {
      $ctx = (@($service) + @(& $ctxOf | Where-Object { $_ })) -join $SEP
      Add-Card $category $service $ctx $term.term ($term.lines -join "`n") $src
      $script:term = $null
    }
  }
  $flushBuf = {
    if ($buf.Count -gt 0) {
      $text = (($buf | Where-Object { $_.Trim() }) -join "`n").Trim()
      if ($text.Length -ge 40) {
        $c = & $ctxOf
        $front = if ($c) { "${service}: $c" } else { "What is ${service}?" }
        Add-Card $category $service $service $front (Shorten $text 1100) $src
      }
      $buf.Clear()
    }
  }
  $flushTable = {
    if ($table.Count -ge 3) {
      $rows = @($table | ForEach-Object { , @(($_.Trim().Trim('|') -split '\|') | ForEach-Object { Clean $_ }) })
      $hdr = $rows[0]
      $c = & $ctxOf
      $ctx = (@($service) + @($c | Where-Object { $_ })) -join $SEP
      foreach ($r in $rows[2..($rows.Count - 1)]) {
        if ($r.Count -lt 2) { continue }
        $key = Plain $r[0]
        if ($hdr.Count -eq 2) {
          Add-Card $category $service $ctx "${service}: $key" $r[1] $src
        } else {
          $cols = ($hdr[1..($hdr.Count - 1)] | ForEach-Object { Plain $_ }) -join ' vs '
          $body = for ($i = 1; $i -lt [Math]::Min($r.Count, $hdr.Count); $i++) { "**$(Plain $hdr[$i])**: $($r[$i])" }
          Add-Card $category $service $ctx "${key}: $cols" ($body -join "`n") $src
        }
      }
    }
    $table.Clear()
  }

  $inFence = $false
  foreach ($raw in $lines) {
    $line = $raw.TrimEnd()
    if ($line -match '^\s*```') { $inFence = -not $inFence; continue }
    if ($line -match '^\s*(-{3,}|\*{3,})\s*$') { continue }
    $line = $line -replace '^\s*>\s?', ''
    if ($line -match '^(Note|Tip|Important):\s*$') { continue }

    if ($line -match '^\|') { & $flushTerm; $table.Add($line); continue }
    elseif ($table.Count -gt 0) { & $flushTable }

    if ($inFence) { $buf.Add($line); continue }

    if ($line -match '^#\s+(.*)$') {
      & $flushTerm; & $flushBuf
      $service = Plain $Matches[1]; $stack = @{}
      continue
    }
    if ($line -match '^(#{2,6})\s+(.*)$') {
      & $flushTerm; & $flushBuf
      $lvl = $Matches[1].Length
      foreach ($k in @($stack.Keys)) { if ($k -ge $lvl) { $stack.Remove($k) } }
      $stack[$lvl] = Plain $Matches[2]
      continue
    }
    if ($line -match '^(\s*)([-*]|\d+\.)\s+(.*)$') {
      $indent = $Matches[1].Length; $content = Clean $Matches[3]
      if ($indent -lt 2 -and $content -match '^\*\*([^*]+?)\*\*\s*:?\s*(.*)$') {
        & $flushTerm
        $tm = $Matches[1].Trim().TrimEnd(':').Trim(); $rest = $Matches[2].TrimStart(':', ' ')
        $term = @{ term = $tm; lines = (New-Object System.Collections.Generic.List[string]) }
        if ($rest) { $term.lines.Add($rest) }
      } elseif ($null -ne $term -and $indent -ge 2) {
        $term.lines.Add("$BUL $content")
      } else {
        & $flushTerm
        $buf.Add("$BUL $content")
      }
      continue
    }
    if ($line.Trim() -eq '') { continue }
    & $flushTerm
    $buf.Add((Clean $line))
  }
  & $flushTerm; & $flushBuf; & $flushTable
}

# Stable ids per service
$counts = @{}
foreach ($c in $script:cards) {
  $slug = ($c.service.ToLowerInvariant() -replace '[^a-z0-9]+', '-').Trim('-')
  if (-not $counts.ContainsKey($slug)) { $counts[$slug] = 0 }
  $counts[$slug]++
  $c.id = '{0}-{1:000}' -f $slug, $counts[$slug]
}

$outPath = [IO.Path]::GetFullPath($Out)
New-Item -ItemType Directory -Force -Path (Split-Path $outPath) | Out-Null
$json = $script:cards | ConvertTo-Json -Depth 4 -Compress
$js = "// Generated by scripts/build-cards.ps1 from lauragalera/aws-data-engineer-associate-notes (personal use).`nwindow.FLASHCARDS = $json;`n"
[IO.File]::WriteAllText($outPath, $js, (New-Object System.Text.UTF8Encoding($false)))
Write-Host "Wrote $($script:cards.Count) flashcards to $outPath"
