# AWS Data Engineer Associate (DEA-C01) Study App

Phone-friendly flashcards + quiz app. Plain HTML/CSS/JS, no build step, no backend. Progress is saved in the browser (`localStorage`).

## Run it
- **Quickest:** double-click `index.html` (works from a file; offline install needs http/https).
- **As a phone app:** host the folder on any static host (for example GitHub Pages), open the URL on your phone, then *Add to Home Screen*. After the first load it works offline (service worker).
- Local test server: `python -m http.server` or any static server in this folder.

## Features
- **Practice quiz** - choose one or more exam domains (D1-D4) and subject areas/services, and select question set 1, set 2, or both. Expand **Subject areas / services** and use Clear all to pick just the areas you want; the matching count updates immediately. Filters combine, so a question must match the selected domains, subjects, set and progress filter. Instant feedback (correct = green, your wrong pick = red) includes an explanation; Skip returns the question to the end; results include a domain breakdown and retry.
- **Flashcards** - 1,500+ cards generated from the notes, grouped by service category; flip, Knew it / Didn't know (missed cards return sooner, Leitner boxes), Skip, Star; swipe on phone.
- **Exam simulation** - 65 questions weighted by domain, 130-minute timer, no feedback until the end.
- **Stats** - accuracy by domain, weakest topics, card progress, export/import/reset progress.
- Keyboard: Space flip, arrows know/miss, 1-9 choose option, Enter submit/next, S skip.

## Content
- `data/flashcards.js` - generated from https://github.com/lauragalera/aws-data-engineer-associate-notes (personal use). Regenerate with:
  `powershell -ExecutionPolicy Bypass -File scripts\build-cards.ps1` (clones the repo to a temp folder; pass `-NotesPath` to use a local clone).
- `data/questions-d1..d4.js` - original practice questions written from AWS documentation and the exam guide, with explanations. Add more with `Q(domain, topic, text, options, answer, explanation)` (answer = index, or array of indexes for "choose N"). Options are shuffled at runtime.
- `data/questions-set2.js` - an additional set of original practice questions, with links to the AWS documentation used. These are not official exam questions. Exam simulations draw from both sets.
- No leaked or "brain dump" exam questions are included. For more official practice, use AWS Skill Builder's free exam prep material and the official exam guide sample questions.

## After changing data or code
Bump `VERSION` in `sw.js` so phones pick up the new files.
