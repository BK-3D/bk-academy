'use strict';
/* ---------- content registry ---------- */
const SUBJECTS = new Map([
  ['zbrush', 'ZBrush'], ['maya', 'Maya'], ['marvelous-designer', 'Marvelous Designer']
].map(([id, name]) => [id, { id, name, lessons: [], path: [], diagrams: [], workflows: [], refs: [] }]));
const PATCHES = [];
function ACADEMY_ADD(pack) {
  let s = SUBJECTS.get(pack.subject);
  if (!s) SUBJECTS.set(pack.subject, s = { id: pack.subject, name: pack.name || pack.subject, lessons: [], path: [], diagrams: [], workflows: [], refs: [] });
  if (pack.name) s.name = pack.name;
  for (const k of ['lessons', 'path', 'diagrams', 'workflows', 'refs']) if (pack[k]) s[k].push(...pack[k]);
  if (pack.patch) PATCHES.push(pack.patch);
}
self.ACADEMY_ADD = ACADEMY_ADD;
const LESSON = new Map(), DIAGRAM = new Map();
function indexContent() {
  for (const s of SUBJECTS.values()) {
    s.lessons = s.lessons.filter(l => !LESSON.has(l.id) && LESSON.set(l.id, l));
    for (const l of s.lessons) l.subject = s.id;
    for (const d of s.diagrams) DIAGRAM.set(d.id, d);
  }
  for (const p of PATCHES) for (const [id, fields] of Object.entries(p)) if (LESSON.has(id)) Object.assign(LESSON.get(id), fields);
  for (const s of SUBJECTS.values()) for (const st of s.path) st.lessons = st.lessons.filter(id => LESSON.has(id));
}

/* ---------- saved state (same key as version 2, so old progress carries over) ---------- */
const KEY = 'bk-academy-v1', DAY = 864e5, NEW_PER_DAY = 10;
const blank = () => ({ done: [], favorites: [], notes: {}, quiz: {}, last: null, schedule: {}, exams: [], ticks: {}, subject: 'zbrush', fresh: { day: '', n: 0 } });
const isObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
const okId = k => typeof k === 'string' && /^[\w-]{1,80}$/.test(k);
function clean(raw) {
  const s = blank();
  if (!isObj(raw)) return s;
  const ids = a => Array.isArray(a) ? [...new Set(a.filter(okId))] : [];
  const pick = (o, test) => isObj(o) ? Object.fromEntries(Object.entries(o).filter(([k, v]) => okId(k) && test(v))) : {};
  s.done = ids(raw.done); s.favorites = ids(raw.favorites);
  s.notes = pick(raw.notes, v => typeof v === 'string');
  s.quiz = pick(raw.quiz, v => v === true);
  s.schedule = pick(raw.schedule, v => isObj(v) && Number.isFinite(v.due) && Number.isFinite(v.interval));
  s.ticks = pick(raw.ticks, v => Array.isArray(v) && v.every(Number.isInteger));
  if (Array.isArray(raw.exams)) s.exams = raw.exams.filter(x => isObj(x) && typeof x.group === 'string' && Number.isFinite(x.score) && Number.isFinite(x.total) && typeof x.date === 'string')
    .map(x => ({ date: x.date, group: x.group, score: x.score, total: x.total, subject: okId(x.subject) ? x.subject : 'zbrush' }));
  if (okId(raw.last)) s.last = raw.last;
  if (okId(raw.subject)) s.subject = raw.subject;
  if (isObj(raw.fresh) && typeof raw.fresh.day === 'string' && Number.isInteger(raw.fresh.n)) s.fresh = { day: raw.fresh.day, n: raw.fresh.n };
  return s;
}
let state = blank();
try { state = clean(JSON.parse(localStorage.getItem(KEY))); } catch (e) { /* unreadable: start clean */ }
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); }
  catch (e) { notify('Your phone is not letting the app save. Export a backup from Settings before you close it.'); }
}

/* ---------- helpers ---------- */
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const safeUrl = u => /^https:\/\//.test(u || '') ? u : '';
const sub = () => SUBJECTS.get(state.subject) || SUBJECTS.get('zbrush');
const isDone = id => state.done.includes(id);
const pct = list => list.length ? Math.round(100 * list.filter(l => isDone(l.id)).length / list.length) : 0;
const groups = s => [...new Set(s.lessons.map(l => l.group))];
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const bar = p => `<div class="bar" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100" aria-label="Progress"><i style="width:${p}%"></i></div>`;
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function notify(t) { $('notice').hidden = !t; $('notice').textContent = t || ''; }
const today = () => new Date().toLocaleDateString('en-CA');

/* ---------- a question you can tap; one lives on screen at a time per slot ---------- */
const asked = {};
function ask(slot, lesson, qi) {
  const q = lesson.quiz[qi];
  return asked[slot] = { id: lesson.id, qi, order: shuffle(q.answers.map((_, i) => i)), pick: null };
}
function questionHtml(slot, after) {
  const a = asked[slot], q = LESSON.get(a.id).quiz[a.qi], open = a.pick === null, ok = a.pick === q.correct;
  return `<h3>${esc(q.q)}</h3>${a.order.map(i => {
    const mark = open ? '' : i === q.correct ? ' right' : i === a.pick ? ' wrong' : '';
    return `<button class="ans${mark}" data-do="pick" data-slot="${slot}" data-i="${i}" ${open ? '' : 'disabled'}>${mark === ' right' ? '✓ ' : mark ? '✗ ' : ''}${esc(q.answers[i])}</button>`;
  }).join('')}${open ? '' : `<p role="status"><strong class="${ok ? 'good' : 'bad'}">${ok ? 'Correct.' : 'Not quite.'}</strong> ${esc(q.why)}</p>${after(ok)}`}`;
}

/* ---------- pieces ---------- */
function item(l) {
  return `<li><button class="item" data-go="lesson-${esc(l.id)}"><i class="dot ${isDone(l.id) ? 'on' : ''}" aria-hidden="true">${isDone(l.id) ? '✓' : ''}</i><span>${esc(l.title)}<small>${esc(l.group)}${l.level ? ' · ' + esc(l.level) : ''}${isDone(l.id) ? ' · learned' : ''}</small></span>${state.favorites.includes(l.id) ? '<b aria-label="Favorite">★</b>' : ''}</button></li>`;
}
const list = a => `<ul class="list">${a.map(item).join('')}</ul>`;
function figure(d) {
  return `<figure><svg viewBox="${esc(d.viewBox || '0 0 350 145')}" role="img" aria-label="${esc(d.title)}">${d.svg}</svg><figcaption>${esc(d.title)}. ${esc(d.caption)}</figcaption></figure>`;
}
function ticks(key, items) {
  const on = state.ticks[key] || [];
  return items.map((t, i) => `<label class="tick"><input type="checkbox" data-tick="${esc(key)}" data-i="${i}" ${on.includes(i) ? 'checked' : ''}><span>${esc(t)}</span></label>`).join('');
}
function exercise(key, p) {
  if (typeof p === 'string') return `<p>${esc(p)}</p>`;
  return `<p>${esc(p.task || '')}</p>${ticks(key, p.steps || [])}${p.check?.length ? `<p class="muted">It worked if:</p>${ticks(key + '-check', p.check)}` : ''}`;
}
function nextUp(s) {
  const order = s.path.length ? s.path.flatMap(p => p.lessons).map(id => LESSON.get(id)) : s.lessons;
  return order.find(l => !isDone(l.id)) || s.lessons.find(l => !isDone(l.id));
}
function emptySubject(s) {
  return `<div class="panel"><h3>${esc(s.name)} lessons are on the way</h3><p>Nothing is published for this subject yet. Pick another subject at the top.</p></div>`;
}

/* ---------- screens ---------- */
const TABS = [
  ['home', 'Home', 'M4 11l8-7 8 7v9H4zM10 20v-6h4v6'], ['learn', 'Learn', 'M4 5h7v15H4zM13 5h7v15h-7z'],
  ['review', 'Review', 'M20 12a8 8 0 11-2.5-5.8M20 3v5h-5'], ['progress', 'Progress', 'M5 20V11M12 20V4M19 20v-6'],
  ['setup', 'Settings', 'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4']];
let route = ['home'], learnMode = null, query = '', filter = 'All', exam = null, session = null;

const SCREENS = {
  home() {
    const s = sub(); if (!s.lessons.length) return `<h1>${esc(s.name)}</h1>` + emptySubject(s);
    const p = pct(s.lessons), n = nextUp(s), last = LESSON.get(state.last), due = dueCards(s).length;
    return `<h1>${esc(s.name)}</h1>
    <div class="panel"><p><strong>${s.lessons.filter(l => isDone(l.id)).length}</strong> of ${s.lessons.length} lessons learned</p>${bar(p)}
      ${n ? `<p class="muted">Next: ${esc(n.title)}</p><button class="primary wide" data-go="lesson-${esc(n.id)}">${p ? 'Continue' : 'Start learning'}</button>` : '<p class="good">You have learned every lesson here.</p>'}
      ${last && last.subject === s.id && last !== n ? `<button class="plain" data-go="lesson-${esc(last.id)}">Back to ${esc(last.title)}</button>` : ''}</div>
    <div class="panel"><h3>Daily review</h3><p>${due ? `${plural(due, 'question')} ready.` : 'You are caught up for today.'}</p>${due ? '<button class="wide" data-do="start-review">Start review</button>' : ''}</div>
    ${s.workflows.length ? `<h2>Production workflows</h2><div class="panel">${s.workflows.map(w => `<details><summary>${esc(w.title)}</summary><ol class="steps">${w.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol></details>`).join('')}</div>` : ''}
    <h2>Subjects</h2><ul class="list">${[...SUBJECTS.values()].map(x => `<li><button class="item" data-subject="${esc(x.id)}"><span>${esc(x.name)}<small>${x.lessons.length ? `${plural(x.lessons.length, 'lesson')} · ${pct(x.lessons)}% learned` : 'Coming soon'}</small></span></button></li>`).join('')}</ul>`;
  },
  learn() {
    const s = sub(); if (!s.lessons.length) return `<h1>Learn</h1>` + emptySubject(s);
    const modes = [...(s.path.length ? [['path', 'Path']] : []), ['library', 'All lessons'], ...(s.diagrams.length ? [['diagrams', 'Diagrams']] : [])];
    const mode = modes.some(m => m[0] === learnMode) ? learnMode : modes[0][0];
    const seg = modes.length > 1 ? `<div class="seg">${modes.map(([k, t]) => `<button data-mode="${k}" aria-pressed="${k === mode}">${t}</button>`).join('')}</div>` : '';
    let body;
    if (mode === 'path') body = s.path.map((st, i) => {
      const ls = st.lessons.map(id => LESSON.get(id)), d = ls.filter(l => isDone(l.id)).length;
      return `<li><button class="item" data-go="stage-${esc(st.id)}"><i class="dot ${ls.length && d === ls.length ? 'on' : ''}">${ls.length && d === ls.length ? '✓' : i + 1}</i><span>${esc(st.title)}<small>${st.level ? esc(st.level) + ' · ' : ''}${d} of ${ls.length} lessons</small></span></button></li>`;
    }).join(''), body = `<ul class="list">${body}</ul>`;
    else if (mode === 'diagrams') body = s.diagrams.map(d => figure(d)).join('');
    else body = `<p><input id="search" type="search" aria-label="Search lessons" placeholder="Search lessons" value="${esc(query)}"></p>
      <p><select id="filter" aria-label="Topic">${['All', 'Favorites', 'Not learned yet', ...groups(s)].map(g => `<option ${g === filter ? 'selected' : ''}>${esc(g)}</option>`).join('')}</select></p><div id="results">${results()}</div>`;
    return `<h1>Learn ${esc(s.name)}</h1>${seg}${body}`;
  },
  stage(id) {
    const s = [...SUBJECTS.values()].find(x => x.path.some(p => p.id === id)), i = s ? s.path.findIndex(p => p.id === id) : -1;
    if (i < 0) return missing(); const st = s.path[i], next = s.path[i + 1];
    return `<button class="plain" data-do="back">‹ Back</button><h1>${esc(st.title)}</h1><p>${esc(st.goal || '')}</p>${list(st.lessons.map(x => LESSON.get(x)))}
      ${st.project ? `<h2>Project: ${esc(st.project.title)}</h2><div class="panel">${exercise('stage-' + st.id, { steps: st.project.steps, check: st.project.check })}</div>` : ''}
      ${next ? `<button class="wide" data-go="stage-${esc(next.id)}">Next stage: ${esc(next.title)}</button>` : ''}`;
  },
  lesson(id) {
    const l = LESSON.get(id); if (!l) return missing();
    const s = SUBJECTS.get(l.subject), st = s.path.find(p => p.lessons.includes(id));
    const order = st ? st.lessons : s.lessons.filter(x => x.group === l.group).map(x => x.id), next = LESSON.get(order[order.indexOf(id) + 1]);
    const d = DIAGRAM.get(l.diagram), url = safeUrl(l.source), dl = (k, v) => v ? `<dt>${k}</dt><dd>${esc(v)}</dd>` : '';
    if (!asked.lesson || asked.lesson.id !== id) ask('lesson', l, 0);
    return `<button class="plain" data-do="back">‹ Back</button><h1>${esc(l.title)}</h1><p class="muted">${esc(l.path)}</p><p>${esc(l.what)}</p>${l.why ? `<p>${esc(l.why)}</p>` : ''}
      ${d ? figure(d) : ''}
      <h2>How to use it</h2><ol class="steps">${l.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
      ${l.keys?.length ? `<h2>Shortcuts</h2><div class="panel"><table>${l.keys.map(k => `<tr><td><kbd>${esc(k[0])}</kbd></td><td>${esc(k[1])}</td></tr>`).join('')}</table></div>` : ''}
      <h2>Good to know</h2><div class="panel"><dl>${dl('Settings', l.settings)}${dl('In production', l.use)}${dl('Common mistake', l.warning)}</dl></div>
      <h2>Practice</h2><div class="panel">${exercise(l.id, l.practice)}</div>
      <h2>Check yourself</h2><div class="panel" id="q-lesson">${lessonQuestion()}</div>
      <h2>Your notes</h2><textarea data-note="${esc(id)}" aria-label="Your notes" placeholder="What did you find out?">${esc(state.notes[id])}</textarea><small>Saved on this phone as you type.</small>
      <div class="row" style="margin-top:16px"><button class="${isDone(id) ? '' : 'primary'}" data-do="done" data-id="${esc(id)}">${isDone(id) ? 'Mark as not learned' : 'Mark as learned'}</button><button data-do="fav" data-id="${esc(id)}" aria-pressed="${state.favorites.includes(id)}">${state.favorites.includes(id) ? '★ Favorite' : '☆ Favorite'}</button></div>
      ${next ? `<button class="wide" style="margin-top:8px" data-go="lesson-${esc(next.id)}">Next: ${esc(next.title)}</button>` : ''}
      ${url ? `<p><a href="${esc(url)}" target="_blank" rel="noopener">Official help page (needs internet)</a></p>` : ''}`;
  },
  review() {
    const s = sub(); if (!s.lessons.length) return `<h1>Review</h1>` + emptySubject(s);
    if (session) return `<h1>Daily review</h1>${reviewHtml()}`;
    if (exam) return `<h1>Practice exam</h1>${examHtml()}`;
    const due = dueCards(s).length, hist = state.exams.filter(x => x.subject === s.id).slice(-10).reverse();
    return `<h1>Review ${esc(s.name)}</h1><div class="panel"><h3>Daily review</h3><p>${due ? `${plural(due, 'question')} ready. Ones you find hard come back sooner.` : 'You are caught up. Come back tomorrow, or take an exam.'}</p>${due ? '<button class="primary wide" data-do="start-review">Start review</button>' : ''}</div>
      <div class="panel"><h3>Practice exam</h3><p><label>Topic<select id="examGroup">${['All', ...groups(s)].map(g => `<option>${esc(g)}</option>`).join('')}</select></label></p><p><label>Questions<select id="examCount"><option>10</option><option>25</option><option>50</option></select></label></p><button class="wide" data-do="start-exam">Start exam</button></div>
      ${hist.length ? `<h2>Recent exams</h2><div class="panel"><table>${hist.map(x => `<tr><td>${esc(x.group)}</td><td>${x.score} of ${x.total}</td><td class="muted">${esc(new Date(x.date).toLocaleDateString())}</td></tr>`).join('')}</table></div>` : ''}`;
  },
  progress() {
    const s = sub(); if (!s.lessons.length) return `<h1>Progress</h1>` + emptySubject(s);
    const noted = s.lessons.filter(l => state.notes[l.id]);
    return `<h1>${esc(s.name)} progress</h1><div class="panel"><p><strong>${pct(s.lessons)}%</strong> learned</p>${bar(pct(s.lessons))}<p class="muted">${s.lessons.filter(l => state.quiz[l.id]).length} of ${s.lessons.length} questions answered correctly at least once</p></div>
      <h2>By topic</h2><div class="panel">${groups(s).map(g => { const a = s.lessons.filter(l => l.group === g); return `<p>${esc(g)} <small>${a.filter(l => isDone(l.id)).length} of ${a.length}</small></p>${bar(pct(a))}`; }).join('')}</div>
      ${noted.length ? `<h2>Your notes</h2>${noted.map(l => `<div class="panel"><h3>${esc(l.title)}</h3><p style="white-space:pre-wrap">${esc(state.notes[l.id])}</p><button class="plain" data-go="lesson-${esc(l.id)}">Open lesson</button></div>`).join('')}` : ''}`;
  },
  setup() {
    const refs = sub().refs.filter(r => safeUrl(r.url));
    return `<h1>Settings</h1><div class="panel"><h3>Back up your progress</h3><p>Your progress and notes are stored only in this app on this phone. Save a backup now and then.</p><button class="primary wide" data-do="backup">Save a backup</button><p><label>Restore from a backup<input type="file" id="restore" accept="application/json,.json"></label></p><div id="restoring" hidden><p>This replaces the progress and notes in the app with the backup.</p><button class="wide" data-do="apply-restore">Replace with backup</button></div></div>
      <div class="panel"><h3>Put it on your iPhone</h3><ol class="steps"><li>Open this page in Safari.</li><li>Tap Share, then Add to Home Screen.</li><li>Open BK Academy from the new icon while you are online. Wait until this page says it is ready offline.</li></ol><p>Always study from the icon. Safari and the icon keep separate progress.</p><p id="offline" class="good">${esc(offline)}</p></div>
      ${refs.length ? `<div class="panel"><h3>Official help (needs internet)</h3>${refs.map(r => `<p><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.label)}</a></p>`).join('')}</div>` : ''}
      <p class="muted">Version ${esc(self.ACADEMY_VERSION)}. Menus can differ between software versions.</p>`;
  }
};
const missing = () => `<h1>Lesson not found</h1><p>It may have moved.</p><button data-go="learn">Browse lessons</button>`;
function results() {
  const s = sub(), words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const rank = l => words.every(w => l.title.toLowerCase().includes(w)) ? 0 : 1;
  const hits = s.lessons.filter(l => (filter === 'All' || (filter === 'Favorites' ? state.favorites.includes(l.id) : filter === 'Not learned yet' ? !isDone(l.id) : l.group === filter)) &&
    words.every(w => (l._t ||= [l.title, l.group, l.path, l.what, l.why, l.settings, l.use, l.warning, ...l.steps].join(' ').toLowerCase()).includes(w))).sort((a, b) => words.length ? rank(a) - rank(b) : 0);
  return hits.length ? `<p class="muted">${plural(hits.length, 'lesson')}</p>${list(hits)}` : `<p>No lessons match. ${filter === 'Favorites' && !words.length ? 'Tap ☆ Favorite in a lesson to keep it here.' : 'Try a shorter word or another topic.'}</p>`;
}
function lessonQuestion() {
  return questionHtml('lesson', () => {
    const a = asked.lesson, l = LESSON.get(a.id);
    return l.quiz.length > a.qi + 1 ? '<button class="wide" data-do="next-q">Next question</button>' : '<button class="wide" data-do="retry-q">Try again</button>';
  });
}

/* ---------- daily review ---------- */
function dueCards(s) {
  const now = Date.now(), known = s.lessons.filter(l => state.schedule[l.id]);
  const due = known.filter(l => state.schedule[l.id].due <= now).sort((a, b) => state.schedule[a.id].due - state.schedule[b.id].due);
  const left = Math.max(0, NEW_PER_DAY - (state.fresh.day === today() ? state.fresh.n : 0));
  const fresh = s.lessons.filter(l => !state.schedule[l.id]);
  const inPath = s.path.flatMap(p => p.lessons), pos = l => (isDone(l.id) ? 0 : 1e4) + (inPath.includes(l.id) ? inPath.indexOf(l.id) : 5e3);
  return [...due, ...fresh.sort((a, b) => pos(a) - pos(b)).slice(0, left)];
}
function startReview() {
  exam = null; session = { ids: dueCards(sub()).map(l => l.id), pos: 0, right: 0 };
  if (!session.ids.length) session = null; else askReview();
}
function askReview() { const l = LESSON.get(session.ids[session.pos]); ask('review', l, Math.floor(Math.random() * l.quiz.length)); }
function reviewHtml() {
  if (session.pos >= session.ids.length) return `<div class="panel"><h3>Done for now</h3><p>${session.right} of ${session.ids.length} right the first time.</p><button class="primary wide" data-do="end-review">Finish</button></div>`;
  const l = LESSON.get(asked.review.id);
  return `<p class="muted">${session.pos + 1} of ${session.ids.length} · ${esc(l.title)}</p><div class="panel">${questionHtml('review', ok => ok
    ? '<p class="muted">How did that feel?</p><div class="row"><button data-grade="1">Hard</button><button class="primary" data-grade="2">Good</button></div>'
    : '<button class="primary wide" data-grade="0">Got it, show me again soon</button>')}</div><div class="row"><button data-go="lesson-${esc(l.id)}">Open lesson</button><button data-do="end-review">Stop</button></div>`;
}
function grade(g) {
  const id = asked.review.id, old = state.schedule[id];
  if (!old) state.fresh = { day: today(), n: (state.fresh.day === today() ? state.fresh.n : 0) + 1 };
  const interval = g === 0 ? 0 : g === 1 ? Math.max(1, Math.round((old?.interval || 0) * 1.2)) : Math.min(180, Math.max(2, (old?.interval || 0) * 2));
  state.schedule[id] = { interval, due: Date.now() + (interval ? interval * DAY : 6e5) };
  if (g) session.right++;
  save(); session.pos++; if (session.pos < session.ids.length) askReview();
}

/* ---------- exam ---------- */
function startExam(group, count) {
  const pool = sub().lessons.filter(l => group === 'All' || l.group === group).flatMap(l => l.quiz.map((_, qi) => ({ id: l.id, qi })));
  exam = { group, subject: sub().id, items: shuffle(pool).slice(0, count), picks: [], pos: 0 }; session = null;
  ask('exam', LESSON.get(exam.items[0].id), exam.items[0].qi);
}
function examHtml() {
  const right = (x, i) => LESSON.get(x.id).quiz[x.qi].correct === exam.picks[i];
  if (exam.pos >= exam.items.length) {
    const missed = [...new Set(exam.items.filter((x, i) => !right(x, i)).map(x => x.id))];
    return `<div class="panel"><h3>${exam.items.filter(right).length} of ${exam.items.length} correct</h3><button class="primary wide" data-do="end-exam">Done</button></div>${missed.length ? `<h2>Worth another look</h2>${list(missed.map(id => LESSON.get(id)))}` : ''}`;
  }
  return `<p class="muted">Question ${exam.pos + 1} of ${exam.items.length}</p><div class="panel">${questionHtml('exam', () => `<button class="primary wide" data-do="next-exam">${exam.pos + 1 < exam.items.length ? 'Next' : 'See results'}</button>`)}</div><button data-do="end-exam">Stop exam</button>`;
}
function nextExam() {
  exam.picks.push(asked.exam.pick); exam.pos++;
  if (exam.pos < exam.items.length) { const x = exam.items[exam.pos]; ask('exam', LESSON.get(x.id), x.qi); return; }
  state.exams.push({ date: new Date().toISOString(), group: exam.group, subject: exam.subject, total: exam.items.length,
    score: exam.items.filter((x, i) => LESSON.get(x.id).quiz[x.qi].correct === exam.picks[i]).length }); save();
}

/* ---------- drawing and navigation ---------- */
function render(keep) {
  const y = scrollY, tab = route[0] === 'lesson' || route[0] === 'stage' ? 'learn' : route[0];
  $('top').innerHTML = `<strong>BK Academy</strong><select id="subj" aria-label="Subject">${[...SUBJECTS.values()].map(s => `<option value="${esc(s.id)}" ${s === sub() ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select>`;
  $('nav').innerHTML = TABS.map(([k, t, p]) => `<button data-go="${k}" ${k === tab ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>${t}</button>`).join('');
  $('main').innerHTML = SCREENS[route[0]](route[1]);
  scrollTo(0, keep ? y : 0);
}
const hash = () => { const m = /^(\w+)(?:-(.+))?$/.exec(location.hash.slice(1)); return m && Object.hasOwn(SCREENS, m[1]) ? [m[1], m[2]] : ['home']; };
const spots = {}; let restoreY = null;
function go(to) { if (location.hash.slice(1) === to) { render(); return; } location.hash = to; }
function onRoute() {
  route = hash();
  if (route[0] === 'lesson' && LESSON.has(route[1])) {
    const l = LESSON.get(route[1]); delete asked.lesson;
    state.last = l.id; state.subject = l.subject; save();
  }
  notify(''); render();
  if (restoreY !== null) { scrollTo(0, restoreY); restoreY = null; }
  else $('main').focus({ preventScroll: true });
}
function switchSubject(id) {
  if (!SUBJECTS.has(id)) return;
  state.subject = id; save(); query = ''; filter = 'All'; learnMode = null; exam = session = null;
  if (route[0] === 'lesson' || route[0] === 'stage') go('learn'); else render();
}
function toggle(k, id) { state[k] = state[k].includes(id) ? state[k].filter(x => x !== id) : [...state[k], id]; save(); render(true); }

const DO = {
  back() { trail.length > 1 ? history.back() : go('learn'); },
  done: b => toggle('done', b.dataset.id), fav: b => toggle('favorites', b.dataset.id),
  pick(b) {
    const a = asked[b.dataset.slot]; if (!a || a.pick !== null) return; a.pick = +b.dataset.i;
    if (a.pick === LESSON.get(a.id).quiz[a.qi].correct) { state.quiz[a.id] = true; save(); }
    render(true);
  },
  'next-q'() { ask('lesson', LESSON.get(asked.lesson.id), asked.lesson.qi + 1); render(true); },
  'retry-q'() { ask('lesson', LESSON.get(asked.lesson.id), 0); render(true); },
  'start-review'() { startReview(); go('review'); }, 'end-review'() { session = null; render(); },
  'start-exam'() { startExam($('examGroup').value, +$('examCount').value); render(); },
  'next-exam'() { nextExam(); render(); }, 'end-exam'() { exam = null; render(); },
  backup, 'apply-restore': applyRestore, reload: () => location.reload()
};
const here = () => location.hash.slice(1) || 'home', trail = [here()];
addEventListener('hashchange', () => {
  const to = here();
  if (trail.length > 1 && trail[trail.length - 2] === to) { trail.pop(); restoreY = spots[to] ?? 0; } else trail.push(to);
  onRoute();
});
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.go) { spots[here()] = scrollY; go(d.go); }
  else if (d.subject) { switchSubject(d.subject); scrollTo(0, 0); }
  else if (d.mode) { learnMode = d.mode; render(); }
  else if (d.grade) { grade(+d.grade); render(); }
  else if (d.do) DO[d.do](b);
});
document.addEventListener('input', e => {
  if (e.target.id === 'search') { query = e.target.value; $('results').innerHTML = results(); }
  else if (e.target.dataset.note) { const v = e.target.value; if (v.trim()) state.notes[e.target.dataset.note] = v; else delete state.notes[e.target.dataset.note]; save(); }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'subj') switchSubject(t.value);
  else if (t.id === 'filter') { filter = t.value; $('results').innerHTML = results(); }
  else if (t.id === 'restore') restore(t.files[0]);
  else if (t.dataset.tick) {
    const i = +t.dataset.i, a = new Set(state.ticks[t.dataset.tick]); t.checked ? a.add(i) : a.delete(i);
    if (a.size) state.ticks[t.dataset.tick] = [...a]; else delete state.ticks[t.dataset.tick]; save();
  }
});

/* ---------- backup ---------- */
async function backup() {
  const file = new File([JSON.stringify({ version: 2, ...state }, null, 1)], `bk-academy-${today()}.json`, { type: 'application/json' });
  if (navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file] }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = file.name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
let pending = null;
async function restore(f) {
  if (!f) return;
  try {
    const raw = JSON.parse(await f.text());
    if (!isObj(raw) || ![1, 2].includes(raw.version) || !Array.isArray(raw.done) || !isObj(raw.notes)) throw 0;
    pending = clean(raw); $('restoring').hidden = false;
  } catch (e) { notify('That file is not an academy backup. Nothing was changed.'); }
}
function applyRestore() {
  state = pending; if (!SUBJECTS.has(state.subject)) state.subject = 'zbrush';
  exam = session = null; save(); render(); notify('Backup restored.'); scrollTo(0, 0);
}

/* ---------- start ---------- */
let offline = '';
function setOffline(t) { offline = t; if ($('offline')) $('offline').textContent = t; }
function start() {
  indexContent();
  if (!SUBJECTS.has(state.subject)) state.subject = 'zbrush';
  onRoute();
  if (!('serviceWorker' in navigator) || !/^http/.test(location.protocol)) { setOffline('Offline use is not available at this address.'); return; }
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (had) { $('notice').hidden = false; $('notice').innerHTML = 'New lessons are ready. <button data-do="reload">Update now</button>'; }
  });
  navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(() => setOffline('Ready offline.'))
    .catch(() => setOffline('Not ready offline yet. Connect to the internet and open the app again.'));
  navigator.storage?.persist?.().catch(() => {});
}
(function load(files) {
  let left = files.length, failed = 0;
  const one = bad => { failed += bad; if (!--left) { start(); if (failed) notify('Some lessons could not be loaded. Close the app and open it again.'); } };
  if (!left) return start();
  for (const f of files) {
    const s = document.createElement('script'); s.src = f; s.async = false;
    s.onload = () => one(0); s.onerror = () => one(1); document.head.append(s);
  }
})(self.ACADEMY_SUBJECT_FILES);
