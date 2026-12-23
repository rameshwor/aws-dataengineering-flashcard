(() => {
'use strict';

// ---------- helpers ----------
const CARDS = window.FLASHCARDS || [];
const QS = window.QUESTIONS || [];
const DOMAINS = window.DOMAINS || {};
const DOMAIN_WEIGHT = { D1: 34, D2: 26, D3: 22, D4: 18 };
const EXAM_QUESTIONS = 65, EXAM_MINUTES = 130, PASS_PCT = 72;

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\n/g, '<br>');
const catLabel = c => c.replace(/_/g, ' ').replace(/\b\w/g, m => m.toUpperCase()).replace(/ And /g, ' & ');
const letter = i => String.fromCharCode(65 + i);
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
const sameSet = (a, b) => a.size === b.size && [...a].every(x => b.has(x));
function shuffle(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('show'), 2200);
}

// ---------- storage ----------
const KEY = 'dea-study-v1';
const blank = () => ({ cards: {}, qs: {}, days: {}, prefs: {} });
function load() { try { return Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { return blank(); } }
let db = load();
function save() { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch { toast('Could not save progress'); } }
function today() { return new Date().toLocaleDateString('en-CA'); }
function touchDay() { const d = today(); db.days[d] = (db.days[d] || 0) + 1; }
function streak() {
  let n = 0; const d = new Date();
  if (!db.days[d.toLocaleDateString('en-CA')]) d.setDate(d.getDate() - 1);
  while (db.days[d.toLocaleDateString('en-CA')]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
const cardState = id => db.cards[id] || (db.cards[id] = { b: 0, s: 0, k: 0, m: 0, f: false });
const qState = id => db.qs[id] || (db.qs[id] = { a: 0, c: 0, last: null, f: false });

// ---------- view plumbing ----------
const app = $('#app');
let actions = {}, keys = null, cleanup = null, swipe = null;
function view(html, acts, opts = {}) {
  if (cleanup) { cleanup(); cleanup = null; }
  actions = acts || {}; keys = opts.keys || null; swipe = opts.swipe || null;
  app.innerHTML = html;
  $('#home-btn').style.visibility = opts.home === false ? 'hidden' : 'visible';
  $('#title').textContent = opts.title || 'DEA-C01 Study';
  if (!opts.keepScroll) window.scrollTo(0, 0);
}
app.addEventListener('click', e => {
  const t = e.target.closest('[data-act]');
  if (t && !t.disabled && actions[t.dataset.act]) actions[t.dataset.act](t, e);
});
app.addEventListener('change', e => { if (actions._change) actions._change(e); });
document.addEventListener('keydown', e => {
  if (!keys || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
  if (keys(e)) e.preventDefault();
});
let tx = null;
app.addEventListener('touchstart', e => { tx = e.target.closest('.card') ? e.touches[0].clientX : null; }, { passive: true });
app.addEventListener('touchend', e => {
  if (tx === null || !swipe) return;
  const dx = e.changedTouches[0].clientX - tx; tx = null;
  if (Math.abs(dx) > 90) swipe(dx > 0 ? 'right' : 'left');
}, { passive: true });
$('#home-btn').onclick = () => home();
$('#stats-btn').onclick = () => statsView();

// ---------- home ----------
function home() {
  const seen = Object.values(db.cards).filter(c => c.s > 0).length;
  const answered = Object.values(db.qs).filter(q => q.a > 0).length;
  view(`
    <div class="tiles">
      <div class="tile"><b>${seen}</b><span class="muted">of ${CARDS.length} cards seen</span></div>
      <div class="tile"><b>${answered}</b><span class="muted">of ${QS.length} questions tried</span></div>
      <div class="tile"><b>${streak()}</b><span class="muted">day streak</span></div>
    </div>
    <div class="menu">
      <button class="btn primary" data-act="quiz">Practice quiz<small>Pick domains/topics, instant feedback, skip, score</small></button>
      <button class="btn" data-act="flash">Flashcards<small>From the study notes, by service category</small></button>
      <button class="btn" data-act="exam">Exam simulation<small>${EXAM_QUESTIONS} questions, ${EXAM_MINUTES} min, no feedback until the end</small></button>
      <button class="btn" data-act="stats">Progress &amp; stats<small>Weak areas, export/import progress</small></button>
    </div>
    <p class="muted" style="text-align:center;margin-top:18px">${CARDS.length} flashcards &middot; ${QS.length} questions &middot; works offline</p>
  `, { quiz: quizSetup, flash: flashSetup, exam: examSetup, stats: statsView }, { home: false });
}

// ---------- flashcards ----------
function flashSetup() {
  const p = db.prefs.fc || { cats: null, shuffle: true, filter: 'all', size: '50' };
  const cats = [...new Set(CARDS.map(c => c.category))].sort();
  const counts = {}; CARDS.forEach(c => counts[c.category] = (counts[c.category] || 0) + 1);
  const chosen = p.cats || cats;
  view(`
    <h2>Flashcards</h2>
    <div class="panel">
      <div class="row" style="margin-top:0"><b>Sections</b>
        <span><button class="btn small" data-act="all">All</button> <button class="btn small" data-act="none">None</button></span></div>
      <div class="chips" id="cats">${cats.map(c => `<label class="chip"><input type="checkbox" name="cat" value="${c}" ${chosen.includes(c) ? 'checked' : ''}><span>${esc(catLabel(c))}<em>${counts[c]}</em></span></label>`).join('')}</div>
      <div class="field"><label class="lbl">Show</label>
        <select id="filter">
          <option value="all">All cards</option>
          <option value="weak">Weak or unseen only</option>
          <option value="star">Starred only</option>
        </select></div>
      <div class="field"><label class="lbl">Cards per session</label>
        <select id="size"><option>25</option><option>50</option><option>100</option><option value="0">All</option></select></div>
      <label class="check"><input type="checkbox" id="shuffle" ${p.shuffle ? 'checked' : ''}> Shuffle</label>
    </div>
    <button class="btn primary" data-act="start" id="start">Start</button>
    <p class="muted" id="count" style="text-align:center"></p>
  `, {
    all: () => { $$('[name=cat]').forEach(i => i.checked = true); upd(); },
    none: () => { $$('[name=cat]').forEach(i => i.checked = false); upd(); },
    _change: upd,
    start: () => {
      const f = read(); db.prefs.fc = f; save();
      const pool = pick(f);
      if (!pool.length) return toast('No cards match those filters');
      startFlash(f.shuffle ? shuffle(pool) : pool, f.size);
    }
  }, { title: 'Flashcards' });
  $('#filter').value = p.filter; $('#size').value = p.size;
  function read() { return { cats: $$('[name=cat]:checked').map(i => i.value), shuffle: $('#shuffle').checked, filter: $('#filter').value, size: $('#size').value }; }
  function pick(f) {
    let a = CARDS.filter(c => f.cats.includes(c.category));
    if (f.filter === 'weak') a = a.filter(c => { const s = db.cards[c.id]; return !s || s.b < 3; });
    if (f.filter === 'star') a = a.filter(c => db.cards[c.id] && db.cards[c.id].f);
    return a;
  }
  function upd() { const f = read(), n = pick(f).length, lim = +f.size; $('#count').textContent = `${lim && lim < n ? lim : n} cards in this session (${n} match)`; $('#start').disabled = !n; }
  upd();
}

function startFlash(pool, size) {
  const lim = +size;
  const fs = { queue: lim ? pool.slice(0, lim) : pool.slice(), flipped: false, known: 0, missed: 0, skipped: 0, missedCards: [], seen: new Set() };
  fs.total = fs.queue.length;
  const star = () => { const c = fs.queue[0], s = cardState(c.id); s.f = !s.f; save(); draw(); };
  const flip = () => { fs.flipped = true; draw(true); };
  const answer = knew => {
    if (!fs.flipped) return flip();
    const c = fs.queue.shift(), s = cardState(c.id);
    s.s++; touchDay();
    if (knew) { s.k++; s.b = Math.min(5, s.b + 1); fs.known++; } else {
      s.m++; s.b = 1; fs.missed++;
      if (!fs.missedCards.includes(c)) fs.missedCards.push(c);
      fs.queue.splice(Math.min(4, fs.queue.length), 0, c);   // missed cards return sooner
    }
    save(); fs.flipped = false; next();
  };
  const skip = () => {
    if (fs.queue.length < 2) return toast('Last card - nothing to skip to');
    fs.queue.push(fs.queue.shift()); fs.skipped++; fs.flipped = false; draw();
  };
  const acts = { flip, star, skip, show: flip, knew: () => answer(true), missed: () => answer(false), end: () => summary() };
  const next = () => { if (!fs.queue.length) summary(); else draw(); };
  function draw(keep) {
    const c = fs.queue[0], st = db.cards[c.id] || {};
    const learned = fs.total - new Set(fs.queue.map(x => x.id)).size;
    view(`
      <div class="bar"><div style="width:${pct(learned, fs.total)}%"></div></div>
      <div class="stats-row"><span class="good">&#10003; ${fs.known}</span><span class="bad">&#10007; ${fs.missed}</span><span>${fs.queue.length} left</span></div>
      <div class="ctx">${esc(c.ctx)}${st.b ? ' &middot; box ' + st.b : ''}</div>
      <div class="card ${fs.flipped ? 'flipped' : ''}" ${fs.flipped ? '' : 'data-act="flip" tabindex="0" role="button"'}>
        <div class="label">${fs.flipped ? 'Answer' : 'Tap to reveal'}</div>
        ${fs.flipped ? `<div class="content"><b>${esc(c.front)}</b><div class="hr"></div>${md(c.back)}</div>` : `<div class="content">${esc(c.front)}</div>`}
      </div>
      ${fs.flipped ? `<a class="src" href="${esc(c.source)}" target="_blank" rel="noopener">Source note</a>` : ''}
      <div class="actions">
        ${fs.flipped
          ? '<button class="btn danger" data-act="missed">&#10007; Didn\'t know</button><button class="btn good" data-act="knew">&#10003; Knew it</button>'
          : '<button class="btn" data-act="skip">Skip &raquo;</button><button class="btn primary" data-act="show">Show answer</button>'}
      </div>
      <div class="row"><button class="btn small" data-act="star">${st.f ? '&#9733; Starred' : '&#9734; Star'}</button><button class="btn small" data-act="end">End session</button></div>
      <p class="muted" style="text-align:center">Space = flip &middot; &larr; missed &middot; &rarr; knew &middot; S = skip &middot; swipe the card</p>
    `, acts, {
      title: 'Flashcards', keepScroll: keep,
      keys: e => {
        if (e.key === ' ' || e.key === 'Enter') { fs.flipped ? null : flip(); return true; }
        if (e.key === 'ArrowRight') { answer(true); return true; }
        if (e.key === 'ArrowLeft') { answer(false); return true; }
        if (e.key === 's' || e.key === 'S') { skip(); return true; }
      },
      swipe: d => { if (fs.flipped) answer(d === 'right'); }
    });
  }
  function summary() {
    const seenN = fs.known + fs.missed;
    view(`
      <h2>Session complete</h2>
      <div class="tiles">
        <div class="tile"><b style="color:var(--ok)">${fs.known}</b><span class="muted">knew it</span></div>
        <div class="tile"><b style="color:var(--bad)">${fs.missed}</b><span class="muted">missed</span></div>
        <div class="tile"><b>${fs.queue.length}</b><span class="muted">not reached</span></div>
      </div>
      ${fs.missedCards.length ? `<h3>Cards you missed</h3>${fs.missedCards.map(c => `<details><summary>${esc(c.front)}</summary><div class="muted">${esc(c.ctx)}</div><p>${md(c.back)}</p></details>`).join('')}` : (seenN ? '<p>No misses. Nice!</p>' : '')}
      <div class="actions">
        ${fs.missedCards.length ? '<button class="btn primary full" data-act="redo">Review missed cards</button>' : ''}
        <button class="btn" data-act="again">New session</button><button class="btn" data-act="home">Home</button>
      </div>
    `, { redo: () => startFlash(shuffle(fs.missedCards), 0), again: flashSetup, home }, { title: 'Flashcards' });
  }
  draw();
}

// ---------- quiz ----------
function quizSetup() {
  const p = db.prefs.q || { domains: Object.keys(DOMAINS), count: '20', shuffle: true, filter: 'all' };
  const dc = {}; QS.forEach(q => dc[q.domain] = (dc[q.domain] || 0) + 1);
  const topics = [...new Set(QS.map(q => q.topic))].sort();
  const chosenTopics = Array.isArray(p.topics) ? p.topics : (p.topic ? [p.topic] : topics);
  view(`
    <h2>Practice quiz</h2>
    <div class="panel">
      <b>Exam domains</b>
      <div class="chips" style="margin-top:8px">${Object.keys(DOMAINS).map(d => `<label class="chip"><input type="checkbox" name="dom" value="${d}" ${p.domains.includes(d) ? 'checked' : ''}><span>${d}: ${esc(DOMAINS[d])}<em>${dc[d] || 0}</em></span></label>`).join('')}</div>
      <div class="field"><label class="lbl" for="set">Question set</label>
        <select id="set"><option value="all">All sets</option><option value="1">Set 1: original questions</option><option value="2">Set 2: additional practice</option></select></div>
      <details>
        <summary>Subject areas / services <span id="topic-count" class="muted"></span></summary>
        <div class="row"><button class="btn small" type="button" data-act="all-topics">Select all</button><button class="btn small" type="button" data-act="no-topics">Clear all</button></div>
        <div class="chips">${topics.map(t => `<label class="chip"><input type="checkbox" name="topic" value="${esc(t)}" ${chosenTopics.includes(t) ? 'checked' : ''}><span>${esc(t)}</span></label>`).join('')}</div>
      </details>
      <div class="field"><label class="lbl">Questions</label>
        <select id="count"><option>10</option><option>20</option><option>40</option><option value="0">All matching</option></select></div>
      <div class="field"><label class="lbl">Show</label>
        <select id="filter">
          <option value="all">All questions</option><option value="new">Not tried yet</option>
          <option value="wrong">Previously answered wrong</option><option value="star">Starred only</option>
        </select></div>
      <label class="check"><input type="checkbox" id="shuffle" ${p.shuffle ? 'checked' : ''}> Shuffle questions</label>
    </div>
    <button class="btn primary" id="start" data-act="start">Start quiz</button>
    <p class="muted" id="n" style="text-align:center"></p>
  `, {
    _change: upd,
    'all-topics': () => { $$('[name=topic]').forEach(i => i.checked = true); upd(); },
    'no-topics': () => { $$('[name=topic]').forEach(i => i.checked = false); upd(); },
    start: () => {
      const f = read(); db.prefs.q = f; save();
      let pool = pick(f);
      if (!pool.length) return toast('No questions match those filters');
      if (f.shuffle) pool = shuffle(pool);
      if (+f.count) pool = pool.slice(0, +f.count);
      startQuiz(pool, 'practice');
    }
  }, { title: 'Practice quiz' });
  $('#set').value = p.set || 'all'; $('#count').value = p.count; $('#filter').value = p.filter;
  function read() { return { domains: $$('[name=dom]:checked').map(i => i.value), topics: $$('[name=topic]:checked').map(i => i.value), set: $('#set').value, count: $('#count').value, shuffle: $('#shuffle').checked, filter: $('#filter').value }; }
  function pick(f) {
    let a = QS.filter(q => f.domains.includes(q.domain) && f.topics.includes(q.topic) && (f.set === 'all' || String(q.set) === f.set));
    if (f.filter === 'new') a = a.filter(q => !db.qs[q.id] || !db.qs[q.id].a);
    if (f.filter === 'wrong') a = a.filter(q => db.qs[q.id] && db.qs[q.id].last === false);
    if (f.filter === 'star') a = a.filter(q => db.qs[q.id] && db.qs[q.id].f);
    return a;
  }
  function upd() { const f = read(), n = pick(f).length; $('#topic-count').textContent = `(${f.topics.length} of ${topics.length} selected)`; $('#n').textContent = `${n} questions match`; $('#start').disabled = !n; }
  upd();
}

function examSetup() {
  view(`
    <h2>Exam simulation</h2>
    <div class="panel">
      <p>${EXAM_QUESTIONS} questions drawn from the bank, weighted by domain (${Object.entries(DOMAIN_WEIGHT).map(([d, w]) => d + ' ' + w + '%').join(', ')}), <b>${EXAM_MINUTES} minutes</b>.</p>
      <p class="muted">No feedback until you finish. You can skip questions (they return at the end). Roughly ${PASS_PCT}% is a passing mark on the real exam (720/1000 scaled), so treat the result as an estimate.</p>
    </div>
    <button class="btn primary" data-act="go">Start exam</button>
  `, {
    go: () => {
      const n = Math.min(EXAM_QUESTIONS, QS.length);
      let pool = [];
      for (const d of Object.keys(DOMAIN_WEIGHT)) {
        const want = Math.round(n * DOMAIN_WEIGHT[d] / 100);
        pool = pool.concat(shuffle(QS.filter(q => q.domain === d)).slice(0, want));
      }
      if (pool.length < n) pool = pool.concat(shuffle(QS.filter(q => !pool.includes(q))).slice(0, n - pool.length));
      startQuiz(shuffle(pool).slice(0, n), 'exam');
    }
  }, { title: 'Exam simulation' });
}

function startQuiz(pool, mode) {
  const exam = mode === 'exam';
  const items = pool.map(q => ({ q, order: shuffle(q.options.map((_, i) => i)), sel: new Set(), done: false, ok: false, skips: 0, revealed: false }));
  const S = { items, queue: items.map((_, i) => i), answered: 0, correct: 0, end: exam ? Date.now() + EXAM_MINUTES * 60000 : 0 };
  const cur = () => S.items[S.queue[0]];
  const need = it => it.q.answer.length;

  function toggle(pos) {
    const it = cur(); if (it.revealed) return;
    if (it.q.type === 'single') it.sel = new Set([pos]);
    else if (it.sel.has(pos)) it.sel.delete(pos); else it.sel.add(pos);
    draw(true);
  }
  function grade(it) {
    const correctPos = new Set(it.order.map((o, i) => it.q.answer.includes(o) ? i : -1).filter(i => i >= 0));
    it.correctPos = correctPos; it.ok = sameSet(it.sel, correctPos); it.done = true;
    S.answered++; if (it.ok) S.correct++;
    const st = qState(it.q.id); st.a++; if (it.ok) st.c++; st.last = it.ok; touchDay();
  }
  function submit() {
    const it = cur();
    if (it.sel.size !== need(it)) return toast(`Select ${need(it)} answer${need(it) > 1 ? 's' : ''}`);
    if (exam) { it.done = true; S.answered++; S.queue.shift(); save(); return S.queue.length ? draw() : finish(); }
    grade(it); it.revealed = true; save(); draw(true);
  }
  function nextQ() { S.queue.shift(); S.queue.length ? draw() : finish(); }
  function skip() {
    if (S.queue.length < 2) return toast('Last question - nothing to skip to');
    const idx = S.queue.shift(); S.items[idx].skips++; S.queue.push(idx); draw();
  }
  function star() { const st = qState(cur().q.id); st.f = !st.f; save(); draw(true); }

  const acts = {
    opt: t => toggle(+t.dataset.i), submit, next: nextQ, skip, star,
    end: () => { if (!exam || confirm('End the exam now? Unanswered questions count as wrong.')) finish(); }
  };

  function draw(keep) {
    const it = cur(), q = it.q, st = db.qs[q.id] || {};
    const total = S.items.length, left = S.queue.length;
    const wrongSoFar = exam ? 0 : S.answered - S.correct;
    const skipped = S.queue.filter(i => S.items[i].skips > 0).length;
    view(`
      <div class="stats-row">
        ${exam ? `<span class="timer" id="timer"></span>` : `<span class="good">&#10003; ${S.correct}</span><span class="bad">&#10007; ${wrongSoFar}</span>`}
        <span>${exam ? '' : `${pct(S.correct, S.answered)}% &middot; `}${total - left}/${total} done${skipped ? ` &middot; ${skipped} skipped` : ''}</span>
      </div>
      <div class="bar"><div style="width:${pct(total - left, total)}%"></div></div>
      <div class="qhead"><span><span class="badge">${q.domain}</span> <span class="badge t">${esc(q.topic)}</span></span>
        <button class="btn small" data-act="star" aria-label="Star question">${st.f ? '&#9733;' : '&#9734;'}</button></div>
      <div class="qtext">${esc(q.question)}</div>
      ${q.type === 'multi' ? `<p class="muted"><b>Choose ${need(it)}.</b></p>` : ''}
      <div>${it.order.map((o, pos) => {
        let cls = it.sel.has(pos) ? ' sel' : '';
        if (it.revealed) cls = it.correctPos.has(pos) ? ' correct' : (it.sel.has(pos) ? ' wrong' : '');
        return `<button class="opt${cls}" data-act="opt" data-i="${pos}" ${it.revealed ? 'disabled' : ''}><span class="k">${letter(pos)}</span><span>${esc(q.options[o])}</span></button>`;
      }).join('')}</div>
      ${it.revealed ? `
        <div class="verdict ${it.ok ? 'ok' : 'bad'}">${it.ok ? '&#10003; Correct' : '&#10007; Incorrect &mdash; correct: ' + [...it.correctPos].sort().map(letter).join(', ')}</div>
        <div class="expl">${md(q.explanation)}${q.source.startsWith('https://') ? `<br><a class="src" href="${esc(q.source)}" target="_blank" rel="noopener">AWS documentation</a>` : ''}</div>
        <button class="btn primary" data-act="next">${left > 1 ? 'Next' : 'See results'}</button>` : `
        <div class="actions">
          <button class="btn" data-act="skip" ${left < 2 ? 'disabled' : ''}>Skip &raquo;</button>
          <button class="btn primary" data-act="submit" ${it.sel.size === need(it) ? '' : 'disabled'}>${exam ? 'Next' : 'Submit'}</button>
        </div>`}
      <div class="row"><button class="btn small" data-act="end">${exam ? 'Finish exam' : 'End quiz'}</button></div>
    `, acts, {
      title: exam ? 'Exam simulation' : 'Practice quiz', keepScroll: keep,
      keys: e => {
        const n = parseInt(e.key, 10);
        if (n >= 1 && n <= it.order.length && !it.revealed) { toggle(n - 1); return true; }
        if (e.key === 'Enter') { it.revealed ? nextQ() : submit(); return true; }
        if ((e.key === 's' || e.key === 'S') && !it.revealed) { skip(); return true; }
      }
    });
    if (exam) {
      const tick = () => {
        const ms = S.end - Date.now(), el = $('#timer');
        if (ms <= 0) { finish(); return; }
        if (el) { const m = Math.floor(ms / 60000), s = Math.floor(ms / 1000) % 60; el.textContent = `${m}:${String(s).padStart(2, '0')}`; el.classList.toggle('low', ms < 600000); }
      };
      tick(); const h = setInterval(tick, 1000); cleanup = () => clearInterval(h);
    }
  }

  function finish() {
    if (cleanup) { cleanup(); cleanup = null; }
    if (exam) {
      S.answered = 0; S.correct = 0;
      S.items.forEach(it => { if (it.done) { grade(it); } });
      save();
    }
    const total = S.items.length, wrong = S.items.filter(i => i.done && !i.ok), left = S.items.filter(i => !i.done);
    const score = exam ? pct(S.correct, total) : pct(S.correct, S.answered);
    const byDom = {};
    S.items.forEach(it => {
      const d = byDom[it.q.domain] || (byDom[it.q.domain] = { n: 0, a: 0, c: 0 });
      d.n++; if (it.done) { d.a++; if (it.ok) d.c++; }
    });
    const review = it => `<details><summary>${it.done ? '&#10007;' : '&ndash;'} ${esc(it.q.question)}</summary>
      <p class="muted">${it.q.domain} &middot; ${esc(it.q.topic)}${it.done ? ` &middot; You chose: ${[...it.sel].sort().map(letter).join(', ') || 'nothing'}` : ' &middot; not answered'}</p>
      ${it.order.map((o, pos) => `<div class="opt ${it.q.answer.includes(o) ? 'correct' : (it.sel.has(pos) ? 'wrong' : '')}" style="cursor:default"><span class="k">${letter(pos)}</span><span>${esc(it.q.options[o])}</span></div>`).join('')}
      <div class="expl">${md(it.q.explanation)}${it.q.source.startsWith('https://') ? `<br><a class="src" href="${esc(it.q.source)}" target="_blank" rel="noopener">AWS documentation</a>` : ''}</div></details>`;
    view(`
      <h2>${exam ? 'Exam finished' : 'Quiz finished'}</h2>
      <div class="panel">
        <div class="big ${exam ? (score >= PASS_PCT ? 'pass' : 'fail') : ''}">${score}%</div>
        <p style="text-align:center;margin:0">${S.correct} correct of ${exam ? total : S.answered} ${exam ? '' : 'answered'}${left.length ? ` &middot; ${left.length} not answered` : ''}</p>
        ${exam ? `<p class="muted" style="text-align:center">${score >= PASS_PCT ? 'Above' : 'Below'} the ~${PASS_PCT}% pass-line (estimate only).</p>` : ''}
      </div>
      <div class="panel"><table><tr><th>Domain</th><th class="num">Correct</th><th class="num">%</th></tr>
        ${Object.keys(byDom).sort().map(d => `<tr><td>${d} ${esc(DOMAINS[d] || '')}</td><td class="num">${byDom[d].c}/${byDom[d].n}</td><td class="num">${pct(byDom[d].c, byDom[d].n)}%</td></tr>`).join('')}
      </table></div>
      ${wrong.length ? `<h3>Missed (${wrong.length})</h3>${wrong.map(review).join('')}` : ''}
      ${left.length ? `<h3>Not answered (${left.length})</h3>${left.map(review).join('')}` : ''}
      <div class="actions">
        ${wrong.length || left.length ? '<button class="btn primary full" data-act="retry">Retry missed &amp; skipped only</button>' : ''}
        <button class="btn" data-act="new">New quiz</button><button class="btn" data-act="home">Home</button>
      </div>
    `, {
      retry: () => startQuiz(shuffle(S.items.filter(i => !i.done || !i.ok).map(i => i.q)), 'practice'),
      new: exam ? examSetup : quizSetup, home
    }, { title: 'Results' });
  }
  draw();
}

// ---------- stats ----------
function statsView() {
  const dom = {}, top = {};
  QS.forEach(q => {
    const s = db.qs[q.id]; if (!s || !s.a) return;
    for (const [m, k] of [[dom, q.domain], [top, q.topic]]) { const x = m[k] || (m[k] = { a: 0, c: 0 }); x.a += s.a; x.c += s.c; }
  });
  const totA = Object.values(db.qs).reduce((n, s) => n + s.a, 0), totC = Object.values(db.qs).reduce((n, s) => n + s.c, 0);
  const weak = Object.entries(top).filter(([, v]) => v.a >= 2).sort((a, b) => pct(a[1].c, a[1].a) - pct(b[1].c, b[1].a)).slice(0, 8);
  const cats = {}; CARDS.forEach(c => { const x = cats[c.category] || (cats[c.category] = { n: 0, seen: 0, mastered: 0 }); const s = db.cards[c.id]; x.n++; if (s && s.s) x.seen++; if (s && s.b >= 4) x.mastered++; });
  const starQ = Object.values(db.qs).filter(s => s.f).length, starC = Object.values(db.cards).filter(s => s.f).length;
  view(`
    <h2>Progress</h2>
    <div class="tiles">
      <div class="tile"><b>${pct(totC, totA)}%</b><span class="muted">quiz accuracy (${totA} answers)</span></div>
      <div class="tile"><b>${streak()}</b><span class="muted">day streak</span></div>
      <div class="tile"><b>${starQ + starC}</b><span class="muted">starred</span></div>
    </div>
    <div class="panel"><b>Accuracy by exam domain</b>
      ${Object.keys(DOMAINS).map(d => { const x = dom[d] || { a: 0, c: 0 }; return `<div style="margin-top:10px"><div class="stats-row" style="margin:0"><span>${d} ${esc(DOMAINS[d])}</span><span>${x.a ? pct(x.c, x.a) + '%' : '-'}</span></div><div class="bar ${pct(x.c, x.a) < 70 ? 'warn' : ''}"><div style="width:${pct(x.c, x.a)}%"></div></div></div>`; }).join('')}
    </div>
    <div class="panel"><b>Weakest topics</b>${weak.length ? `<table>${weak.map(([t, v]) => `<tr><td>${esc(t)}</td><td class="num">${v.c}/${v.a}</td><td class="num">${pct(v.c, v.a)}%</td></tr>`).join('')}</table>` : '<p class="muted">Answer a few more questions to see weak spots.</p>'}</div>
    <div class="panel"><b>Flashcards by section</b> <span class="muted">(seen / mastered / total)</span>
      <table>${Object.keys(cats).sort().map(c => `<tr><td>${esc(catLabel(c))}</td><td class="num">${cats[c].seen} / ${cats[c].mastered} / ${cats[c].n}</td></tr>`).join('')}</table></div>
    <div class="panel"><b>Backup</b>
      <div class="actions"><button class="btn" data-act="export">Export progress</button><button class="btn" data-act="import">Import progress</button>
        <button class="btn danger full" data-act="reset">Reset all progress</button></div>
      <input type="file" id="file" accept="application/json" hidden></div>
  `, {
    export: () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(db)], { type: 'application/json' }));
      a.download = `dea-progress-${today()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    },
    import: () => $('#file').click(),
    reset: () => { if (confirm('Delete all saved progress on this device?')) { db = blank(); save(); toast('Progress reset'); statsView(); } },
    _change: e => {
      if (e.target.id !== 'file' || !e.target.files[0]) return;
      const r = new FileReader();
      r.onload = () => {
        try { const d = JSON.parse(r.result); if (!d.cards || !d.qs) throw 0; db = Object.assign(blank(), d); save(); toast('Progress imported'); statsView(); }
        catch { toast('That file is not valid progress data'); }
      };
      r.readAsText(e.target.files[0]);
    }
  }, { title: 'Progress' });
}

// ---------- boot ----------
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
home();
})();
