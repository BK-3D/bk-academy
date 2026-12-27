'use strict';
/* ---------- content registry ---------- */
const SUBJECTS = new Map([
  ['zbrush', 'ZBrush'], ['maya', 'Maya'], ['marvelous-designer', 'Marvelous Designer']
].map(([id, name]) => [id, { id, name, lessons: [], path: [], diagrams: [], workflows: [], refs: [], guides: [] }]));
const PATCHES = [], GUIDE = new Map();
function ACADEMY_ADD(pack) {
  let s = SUBJECTS.get(pack.subject);
  if (!s) SUBJECTS.set(pack.subject, s = { id: pack.subject, name: pack.name || pack.subject, lessons: [], path: [], diagrams: [], workflows: [], refs: [], guides: [] });
  if (pack.name) s.name = pack.name;
  for (const k of ['lessons', 'path', 'diagrams', 'workflows', 'refs']) if (pack[k]) s[k].push(...pack[k]);
  for (const g of pack.guides || []) GUIDE.set(g.id, { subjects: [pack.subject], ...g });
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
  for (const g of GUIDE.values()) for (const id of g.subjects) SUBJECTS.get(id)?.guides.push(g);
  const old = new Set([...GUIDE.values()].flatMap(g => g.replaces || []));
  for (const s of SUBJECTS.values()) s.workflows = s.workflows.filter(w => !old.has(w.title));
  for (const s of SUBJECTS.values()) for (const st of s.path) st.lessons = st.lessons.filter(id => LESSON.has(id));
}

/* ---------- saved state (same key as version 2, so old progress carries over) ---------- */
const KEY = 'bk-academy-v1', DAY = 864e5, NEW_PER_DAY = 10, RATES = [0.8, 1, 1.2, 1.4];
const blank = () => ({ done: [], favorites: [], notes: {}, quiz: {}, last: null, schedule: {}, exams: [], ticks: {}, subject: 'zbrush', fresh: { day: '', n: 0 }, look: 'auto', voice: { rate: 1, name: '', next: true } });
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
  if (['auto', 'light', 'dark'].includes(raw.look)) s.look = raw.look;
  if (isObj(raw.voice)) s.voice = { rate: RATES.includes(raw.voice.rate) ? raw.voice.rate : 1, name: typeof raw.voice.name === 'string' ? raw.voice.name : '', next: raw.voice.next !== false, natural: raw.voice.natural === true };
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
  return `<h3 data-say>${esc(q.q)}</h3>${a.order.map(i => {
    const mark = open ? '' : i === q.correct ? ' right' : i === a.pick ? ' wrong' : '';
    return `<button class="ans${mark}" data-do="pick" data-slot="${slot}" data-i="${i}" ${open ? 'data-say' : 'disabled'}>${mark === ' right' ? '✓ ' : mark ? '✗ ' : ''}${esc(q.answers[i])}</button>`;
  }).join('')}${open ? '' : `<p role="status"><strong class="${ok ? 'good' : 'bad'}">${ok ? 'That’s right.' : 'Not quite.'}</strong> ${esc(q.why)}</p>${after(ok)}`}`;
}

/* ---------- pieces ---------- */
function item(l) {
  return `<li><button class="item" data-go="lesson-${esc(l.id)}"><i class="dot ${isDone(l.id) ? 'on' : ''}" aria-hidden="true">${isDone(l.id) ? CHECK : ''}</i><span>${esc(l.title)}<small>${esc(l.group)}${l.level ? ' · ' + esc(l.level) : ''}${isDone(l.id) ? ' · learned' : ''}</small></span>${state.favorites.includes(l.id) ? '<b aria-label="Favorite">★</b>' : ''}</button></li>`;
}
const CHECK = '<svg viewBox="0 0 24 24"><path d="M5 13l4.500 4.500L19 7"/></svg>';
const SOUND = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9zM16 8a5.500 5.500 0 010 8l1.300 1.400a7.500 7.500 0 000-10.800z"/></svg>';
const listenButton = t => canSpeak || clips ? `<button class="listen" data-do="listen">${SOUND}${t}</button>` : '';
const minutes = l => Math.max(1, Math.round([l.what, l.why, l.settings, l.use, l.warning, ...l.steps].join(' ').split(' ').length / 130));
const list = a => `<ul class="list">${a.map(item).join('')}</ul>`;
function figure(d) {
  return `<figure><svg viewBox="${esc(d.viewBox || '0 0 350 145')}" role="img" aria-label="${esc(d.title)}">${d.svg}</svg><figcaption>${esc(d.title)}. ${esc(d.caption)}</figcaption></figure>`;
}
function ticks(key, items) {
  const on = state.ticks[key] || [];
  return items.map((t, i) => `<label class="tick"><input type="checkbox" data-tick="${esc(key)}" data-i="${i}" ${on.includes(i) ? 'checked' : ''}><span data-say>${esc(t)}</span></label>`).join('');
}
function exercise(key, p) {
  if (typeof p === 'string') return `<p data-say>${esc(p)}</p>`;
  return `<p data-say>${esc(p.task || '')}</p>${ticks(key, p.steps || [])}${p.check?.length ? `<p class="muted" data-say>It worked if:</p>${ticks(key + '-check', p.check)}` : ''}`;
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

const APP_ID = { ZBrush: 'zbrush', Maya: 'maya', 'Marvelous Designer': 'marvelous-designer' };
const GREET = {
  zbrush: ['Let’s get some clay on your hands.', 'Ready to sculpt?'],
  maya: ['Let’s build something clean.', 'Ready to model?'],
  'marvelous-designer': ['Let’s make some clothes.', 'Ready to sew?']
};
const back = '<button class="plain" data-do="back">‹ Back</button>';
const steps = a => `<ol class="steps">${a.map(x => `<li data-say>${esc(x)}</li>`).join('')}</ol>`;
/* A screen returns { top, body }: top sits on the subject colour, body on the page. */
const SCREENS = {
  home() {
    const s = sub(), h = new Date().getHours(), hello = h < 5 ? 'Still up?' : h < 12 ? 'Good morning.' : h < 18 ? 'Good afternoon.' : 'Good evening.', g = GREET[s.id] || ['', 'Ready to learn?'];
    const top = `<div class="wrap hero"><div><h1>${hello}<br>${g[1]}</h1><p>${g[0]}</p></div>${self.ACADEMY_ART?.[s.id] || ''}</div>`;
    if (!s.lessons.length) return { top, body: emptySubject(s) };
    const learned = s.lessons.filter(l => isDone(l.id)).length, n = nextUp(s), last = LESSON.get(state.last), due = dueCards(s).length, st = n && s.path.find(p => p.lessons.includes(n.id));
    return { top, body: `<section class="panel now-up">${n ? `<h2 style="margin-top:0">${esc(n.title)}</h2><p>${learned ? 'Next up for you' : 'A good place to start'}${st ? `, in “${esc(st.title)}”` : ''}. About ${plural(minutes(n), 'minute')}.</p>
      <button class="primary wide" data-go="lesson-${esc(n.id)}">${learned ? 'Carry on' : 'Start here'}</button>` : '<h2 style="margin-top:0">You’ve learned it all</h2><p>Every lesson here is done. Keep it fresh with a review.</p>'}
      ${last && last.subject === s.id && last !== n ? `<button class="plain" data-go="lesson-${esc(last.id)}">Go back to ${esc(last.title)}</button>` : ''}${bar(pct(s.lessons))}<p><small>${learned} of ${s.lessons.length} lessons learned</small></p></section>
    ${due ? `<h2>Quick review</h2><p>${plural(due, 'question')} to keep things in your head. It only takes a few minutes.</p><button class="wide" data-do="start-review">Ask me</button>` : `<h2>Quick review</h2><p>You’re all caught up. Nothing to review until later.</p>`}
    ${s.guides.length ? `<h2>Full workflows, start to finish</h2><ul class="list">${s.guides.map(x => `<li><button class="item" data-go="guide-${esc(x.id)}"><span>${esc(x.title)}<small>${plural(x.stages.length, 'stage')}: ${esc([...new Set(x.stages.map(y => y.app))].join(', '))}</small></span></button></li>`).join('')}</ul>` : ''}
    ${s.workflows.length ? `<h2>Short checklists</h2>${s.workflows.map(w => `<details><summary>${esc(w.title)}</summary><ol class="steps">${w.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol></details>`).join('')}` : ''}` };
  },
  learn() {
    const s = sub(), title = `<h1>Learn ${esc(s.name)}</h1>`; if (!s.lessons.length) return { top: title, body: emptySubject(s) };
    const modes = [...(s.path.length ? [['path', 'Path']] : []), ['library', 'All lessons'], ...(s.diagrams.length ? [['diagrams', 'Drawings']] : [])];
    const mode = modes.some(m => m[0] === learnMode) ? learnMode : modes[0][0];
    const seg = modes.length > 1 ? `<div class="seg">${modes.map(([k, t]) => `<button data-mode="${k}" aria-pressed="${k === mode}">${t}</button>`).join('')}</div>` : '';
    let body;
    if (mode === 'path') body = `<p>Take these in order. Each stage builds on the one before it.</p><ul class="list">${s.path.map((st, i) => {
      const ls = st.lessons.map(id => LESSON.get(id)), d = ls.filter(l => isDone(l.id)).length, all = ls.length && d === ls.length;
      return `<li><button class="item" data-go="stage-${esc(st.id)}"><i class="dot ${all ? 'on' : ''}">${all ? CHECK : i + 1}</i><span>${esc(st.title)}<small>${st.level ? esc(st.level) + ' · ' : ''}${d} of ${ls.length} lessons</small></span></button></li>`;
    }).join('')}</ul>`;
    else if (mode === 'diagrams') body = s.diagrams.map(d => figure(d)).join('');
    else body = `<p><input id="search" type="search" aria-label="Search lessons" placeholder="What are you looking for?" value="${esc(query)}"></p>
      <p><select id="filter" aria-label="Topic">${['All', 'Favorites', 'Not learned yet', ...groups(s)].map(g => `<option ${g === filter ? 'selected' : ''}>${esc(g)}</option>`).join('')}</select></p><div id="results">${results()}</div>`;
    return { top: title, body: seg + body };
  },
  stage(id) {
    const s = [...SUBJECTS.values()].find(x => x.path.some(p => p.id === id)), i = s ? s.path.findIndex(p => p.id === id) : -1;
    if (i < 0) return missing(); const st = s.path[i], next = s.path[i + 1];
    return { top: `${back}<h1>${esc(st.title)}</h1><p>${esc(st.goal || '')}</p>`, body: `${list(st.lessons.map(x => LESSON.get(x)))}
      ${st.project ? `<h2>Now make something: ${esc(st.project.title)}</h2><div class="panel">${ticks('stage-' + st.id, st.project.steps)}${st.project.check?.length ? `<p class="muted">It worked if:</p>${ticks('stage-' + st.id + '-check', st.project.check)}` : ''}</div>` : ''}
      ${next ? `<button class="wide" data-go="stage-${esc(next.id)}">Next stage: ${esc(next.title)}</button>` : ''}` };
  },
  lesson(id) {
    const l = LESSON.get(id); if (!l) return missing();
    const next = nextLesson(l), d = DIAGRAM.get(l.diagram), url = safeUrl(l.source);
    if (!asked.lesson || asked.lesson.id !== id) ask('lesson', l, 0);
    return { top: `${back}<h1 data-say>${esc(l.title)}</h1><p>${esc(l.path)}</p>${listenButton('Read it to me')}`,
      body: `<p class="lead" data-say>${esc(l.what)}</p>${l.why ? `<p data-say>${esc(l.why)}</p>` : ''}
      ${d ? figure(d) : ''}
      <h2 data-say>How to do it</h2>${steps(l.steps)}
      ${l.keys?.length ? `<h2 data-say="Shortcuts">Shortcuts</h2><div class="panel"><table>${l.keys.map(k => `<tr data-say="${esc(k[0])}: ${esc(k[1])}."><td><kbd>${esc(k[0])}</kbd></td><td>${esc(k[1])}</td></tr>`).join('')}</table></div>` : ''}
      <h2 data-say>About the settings</h2><p data-say>${esc(l.settings)}</p>
      <h2 data-say>When you’ll use it</h2><p data-say>${esc(l.use)}</p>
      <div class="note"><h3 data-say>Watch out for this</h3><p data-say>${esc(l.warning)}</p></div>
      <h2 data-say>Your turn</h2><div class="panel">${exercise(l.id, l.practice)}</div>
      <h2 data-say>Did it stick?</h2><div class="panel" id="q-lesson">${lessonQuestion()}</div>
      <h2>Your notes</h2><textarea data-note="${esc(id)}" aria-label="Your notes" placeholder="What did you find out?">${esc(state.notes[id])}</textarea><small>Saved on this phone as you type.</small>
      <div class="row" style="margin-top:22px"><button class="${isDone(id) ? '' : 'primary'}" data-do="done" data-id="${esc(id)}">${isDone(id) ? 'I need this again' : 'I’ve got this'}</button><button data-do="fav" data-id="${esc(id)}" aria-pressed="${state.favorites.includes(id)}">${state.favorites.includes(id) ? '★ Favorite' : '☆ Favorite'}</button></div>
      ${next ? `<button class="wide" style="margin-top:10px" data-go="lesson-${esc(next.id)}">Next: ${esc(next.title)}</button>` : ''}
      ${url ? `<p><a href="${esc(url)}" target="_blank" rel="noopener">Official help page (needs internet)</a></p>` : ''}` };
  },
  guide(id) {
    const g = GUIDE.get(id); if (!g) return missing();
    return { top: `${back}<h1 data-say>${esc(g.title)}</h1>${listenButton('Read it to me')}`,
      body: `<p class="lead" data-say>${esc(g.intro)}</p>${g.needs?.length ? `<h2 data-say>Have this ready</h2><div class="panel">${ticks(id + '-needs', g.needs)}</div>` : ''}
      <h2>The route</h2><ul class="list">${g.stages.map((st, i) => `<li><button class="item" data-jump="part-${i}"><i class="dot">${i + 1}</i><span>${esc(st.title)}<small>${esc(st.app)}</small></span></button></li>`).join('')}</ul>
      ${g.stages.map((st, i) => { const d = DIAGRAM.get(st.diagram); return `<section id="part-${i}"><h2 data-say="Stage ${i + 1}, in ${esc(st.app)}. ${esc(st.title)}.">${i + 1}. ${esc(st.title)}</h2><span class="badge" data-s="${esc(APP_ID[st.app] || '')}">${esc(st.app)}</span><p class="lead" data-say>${esc(st.goal)}</p><p data-say>${esc(st.why)}</p>${d ? figure(d) : ''}
        <h3 data-say>Do this</h3>${ticks(`${id}-${i}`, st.steps)}
        ${st.settings?.length ? `<div class="panel"><h3 data-say>Settings</h3>${st.settings.map(x => `<div class="set"><b data-say="${esc(x[0])}: ${esc(x[1])}."><span>${esc(x[0])}</span><em>${esc(x[1])}</em></b><p data-say>${esc(x[2])}</p></div>`).join('')}</div>` : ''}
        <h3 data-say>Before you move on</h3>${ticks(`${id}-${i}-check`, st.check || [])}
        ${st.fix?.length ? `<div class="note"><h3 data-say>If it goes wrong</h3>${st.fix.map(x => `<p data-say><b>${esc(x[0])}</b><br>${esc(x[1])}</p>`).join('')}</div>` : ''}</section>`; }).join('')}
      ${(g.sources || []).filter(safeUrl).length ? `<h2>Where this comes from</h2>${g.sources.filter(safeUrl).map(u => `<p><a href="${esc(u)}" target="_blank" rel="noopener">${esc(new URL(u).hostname.replace('www.', ''))}</a></p>`).join('')}` : ''}` };
  },
  review() {
    const s = sub(), top = t => `<h1>${t}</h1>`; if (!s.lessons.length) return { top: top('Review'), body: emptySubject(s) };
    if (session) return { top: top('Quick review'), body: reviewHtml() };
    if (exam) return { top: top('Practice exam'), body: examHtml() };
    const due = dueCards(s).length, hist = state.exams.filter(x => x.subject === s.id).slice(-10).reverse();
    return { top: top('Let’s see what stuck'), body: `<h2 style="margin-top:0">Quick review</h2><p>${due ? `${plural(due, 'question')} waiting. The ones you find hard come back sooner.` : 'You’re all caught up. Come back tomorrow, or try an exam.'}</p>${due ? '<button class="primary wide" data-do="start-review">Ask me</button>' : ''}
      <h2>Practice exam</h2><p><label>Topic<select id="examGroup">${['All', ...groups(s)].map(g => `<option>${esc(g)}</option>`).join('')}</select></label></p><p><label>How many questions<select id="examCount"><option>10</option><option>25</option><option>50</option></select></label></p><button class="wide" data-do="start-exam">Start exam</button>
      ${hist.length ? `<h2>Your last exams</h2><table>${hist.map(x => `<tr><td>${esc(x.group)}</td><td>${x.score} of ${x.total}</td><td class="muted">${esc(new Date(x.date).toLocaleDateString())}</td></tr>`).join('')}</table>` : ''}` };
  },
  progress() {
    const s = sub(); if (!s.lessons.length) return { top: '<h1>Your progress</h1>', body: emptySubject(s) };
    const noted = s.lessons.filter(l => state.notes[l.id]), n = s.lessons.filter(l => isDone(l.id)).length;
    return { top: `<h1>${n ? `${plural(n, 'lesson')} learned` : 'Your progress starts here'}</h1><p>${s.lessons.filter(l => state.quiz[l.id]).length} of ${s.lessons.length} questions answered right at least once.</p>`,
      body: `<h2 style="margin-top:0">By topic</h2><div class="panel">${groups(s).map(g => { const a = s.lessons.filter(l => l.group === g); return `<p>${esc(g)} <small>${a.filter(l => isDone(l.id)).length} of ${a.length}</small></p>${bar(pct(a))}`; }).join('')}</div>
      ${noted.length ? `<h2>Your notes</h2>${noted.map(l => `<div class="panel"><h3>${esc(l.title)}</h3><p style="white-space:pre-wrap">${esc(state.notes[l.id])}</p><button class="plain" data-go="lesson-${esc(l.id)}">Open lesson</button></div>`).join('')}` : ''}` };
  },
  setup() {
    const refs = sub().refs.filter(r => safeUrl(r.url)), v = voices(), cur = bestVoice();
    return { top: '<h1>Settings</h1>', body: `<h2 style="margin-top:0">Reading aloud</h2>${canSpeak || clips ? `${v.length || clips ? `<p><label>Voice<select id="voice">${clips ? `<option value="" ${state.voice.name ? '' : 'selected'}>${esc(clips.voice)} (natural)</option>` : ''}${v.map(x => `<option value="${esc(x.voiceURI)}" ${x === cur && !recorded() ? 'selected' : ''}>${clips ? 'iPhone voice: ' : ''}${esc(x.name)} (${esc(accent(x.lang))})${x.localService === false ? ', needs internet' : ''}</option>`).join('')}</select></label></p>` : '<p>The voices are still loading. Tap Hear it once, then come back here.</p>'}
      <p><label>Speed<select id="rate">${RATES.map(x => `<option value="${x}" ${x === state.voice.rate ? 'selected' : ''}>${RATE_NAME[x]}</option>`).join('')}</select></label></p>
      <label class="tick"><input type="checkbox" id="autonext" ${state.voice.next ? 'checked' : ''}><span>Go straight on to the next lesson</span></label><button data-do="try-voice" style="margin-top:12px">Hear it</button>${clips ? `<h3 style="margin-top:22px">Save the recordings for offline</h3><p>Lessons you’ve listened to are saved on their own. To have everything with no connection, save a whole subject on Wi-Fi.</p>${[...SUBJECTS.values()].map(x => `<div class="set"><b><span>${esc(x.name)}</span></b><p id="save-${esc(x.id)}">${plural(clipsFor(x).length, 'recording')}</p><button data-do="save-clips" data-id="${esc(x.id)}">Save ${esc(x.name)}</button></div>`).join('')}` : '<p><small>The voice comes from your phone. Keep the app open while it reads, because an iPhone can stop it when the screen locks.</small></p>'}` : '<p>This browser can’t read aloud.</p>'}
      <h2>Look</h2><div class="seg">${[['auto', 'Automatic'], ['light', 'Light'], ['dark', 'Dark']].map(([k, t]) => `<button data-look="${k}" aria-pressed="${state.look === k}">${t}</button>`).join('')}</div>
      <h2>Keep your progress safe</h2><p>Your progress and notes live only in this app on this phone, so save a backup now and then.</p><button class="primary wide" data-do="backup">Save a backup</button><p><label>Bring back a backup<input type="file" id="restore" accept="application/json,.json"></label></p><div id="restoring" hidden><p>This replaces the progress and notes in the app with the backup.</p><button class="wide" data-do="apply-restore">Replace with backup</button></div>
      <h2>Put it on your iPhone</h2><ol class="steps"><li>Open this page in Safari.</li><li>Tap Share, then Add to Home Screen.</li><li>Open BK Academy from the new icon while you’re online. Wait until this page says it’s ready offline.</li></ol><p>Always study from the icon. Safari and the icon keep separate progress.</p><p id="offline" class="good">${esc(offline)}</p>
      ${refs.length ? `<h2>Official help (needs internet)</h2>${refs.map(r => `<p><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.label)}</a></p>`).join('')}` : ''}
      <p><small>Version ${esc(self.ACADEMY_VERSION)}. Menus can differ between software versions.</small></p>` };
  }
};
function nextLesson(l) {
  const s = SUBJECTS.get(l.subject), st = s.path.find(p => p.lessons.includes(l.id));
  const order = st ? s.path.flatMap(p => p.lessons) : s.lessons.filter(x => x.group === l.group).map(x => x.id);
  return LESSON.get(order[order.indexOf(l.id) + 1]);
}
const missing = () => ({ top: '<h1>That page isn’t here</h1>', body: '<p>It may have moved.</p><button data-go="learn">Browse lessons</button>' });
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
  if (session.pos >= session.ids.length) return `<div class="panel"><h3>That’s it for now</h3><p>${session.right} of ${session.ids.length} right the first time.</p><button class="primary wide" data-do="end-review">Finish</button></div>`;
  const l = LESSON.get(asked.review.id);
  return `<p class="muted">${session.pos + 1} of ${session.ids.length} · ${esc(l.title)}</p><div class="panel">${questionHtml('review', ok => ok
    ? '<p>How did that feel?</p><div class="row"><button data-grade="1">Hard</button><button class="primary" data-grade="2">Good</button></div>'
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
  const y = scrollY, tab = ['lesson', 'stage'].includes(route[0]) ? 'learn' : route[0] === 'guide' ? 'home' : route[0], page = SCREENS[route[0]](route[1]);
  document.body.dataset.s = sub().id;
  $('top').innerHTML = `<div class="wrap bar1"><strong>BK Academy</strong><select id="subj" aria-label="Subject">${[...SUBJECTS.values()].map(s => `<option value="${esc(s.id)}" ${s === sub() ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select></div>${route[0] === 'home' ? page.top : `<div class="wrap title">${page.top}</div>`}`;
  $('nav').innerHTML = TABS.map(([k, t, p]) => `<button data-go="${k}" ${k === tab ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>${t}</button>`).join('');
  $('main').innerHTML = page.body;
  document.querySelector('meta[name=theme-color]').content = getComputedStyle(document.body).getPropertyValue('--hero').trim();
  scrollTo(0, keep ? y : 0); mark(); showSaved();
}
function applyLook() { if (state.look === 'auto') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = state.look; }

/* ---------- reading aloud: walks every [data-say] on the screen in order ---------- */
const canSpeak = 'speechSynthesis' in self && 'SpeechSynthesisUtterance' in self;
const RATE_NAME = { 0.8: 'Slow', 1: 'Normal', 1.2: 'A little faster', 1.4: 'Fast' };
const NOVELTY = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Eddy|Flo|Fred|Good News|Grandma|Grandpa|Jester|Junior|Kathy|Organ|Ralph|Reed|Rocko|Sandy|Shelley|Superstar|Trinoids|Whisper|Wobble|Zarvox)\b/;
const read = { clip: '', cue: -1, on: false, playing: false, at: 0, bit: 0, turn: 0, page: '', utter: null, lock: null };
/* Recordings: one mp3 per lesson or workflow, with a start time and a text hash for every part. */
const CLIPS = 'academy-audio', player = new Audio();
let clips = null, held = null;                 // held: the next recording, fetched early so there is no gap
const hashText = t => { let h = 0x811c9dc5; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); };
const recorded = () => !!clips && !state.voice.name;
async function clipBlob(url, wait) {             // wait: finish saving before returning
  const box = self.caches ? await caches.open(CLIPS).catch(() => null) : null, hit = box && await box.match(url);
  if (hit) return hit.blob();
  const got = await fetch(url); if (!got.ok) throw new Error('missing recording');
  const blob = await got.blob(); const put = box?.put(url, new Response(blob, { headers: { 'content-type': 'audio/mpeg' } })).catch(() => {}); if (wait) await put;
  return blob;
}
function clipFits(page) {                      // a recording that no longer matches the text is not used
  const c = clips.pages[page]; if (!c) return false; const known = new Set(c.c.map(x => x[1]));
  return lines().every(el => el.closest('#q-lesson') || known.has(hashText(textOf(el))));
}
function playBlob(page, blob) {
  if (player.src.startsWith('blob:')) URL.revokeObjectURL(player.src);
  read.clip = page; read.cue = -1; player.src = URL.createObjectURL(blob); player.defaultPlaybackRate = player.playbackRate = state.voice.rate;
  if ('mediaSession' in navigator && self.MediaMetadata) navigator.mediaSession.metadata = new MediaMetadata({ title: LESSON.get(page.slice(7))?.title || GUIDE.get(page.slice(6))?.title || '', artist: 'BK Academy', artwork: [{ src: 'icon-512.png', sizes: '512x512', type: 'image/png' }] });
  return player.play();
}
function followClip() {
  const cues = clips.pages[read.clip]?.c; if (!cues || !read.on) return;
  let i = cues.length - 1; while (i > 0 && cues[i][0] > player.currentTime + 0.05) i--;
  if (i === read.cue || here() !== read.clip) return; read.cue = i;
  const same = cues.slice(0, i).filter(c => c[1] === cues[i][1]).length;   // headings such as "Do this" come up more than once
  const at = lines().map((el, n) => hashText(textOf(el)) === cues[i][1] ? n : -1).filter(n => n >= 0)[same];
  if (at >= 0) { read.at = at; mark(true); }
}
function holdNext() {
  held = null; const l = route[0] === 'lesson' && LESSON.get(route[1]), next = l && state.voice.next && nextLesson(l), page = next && 'lesson-' + next.id;
  if (page && clips.pages[page]) clipBlob(clips.pages[page].f).then(blob => { held = { page, blob }; }).catch(() => {});
}
player.addEventListener('timeupdate', followClip);
player.addEventListener('playing', () => { if (read.on && read.clip) { read.playing = true; mark(); } });
player.addEventListener('pause', () => { if (read.on && read.clip && !player.ended) { read.playing = false; mark(); } });
player.addEventListener('ended', () => { if (read.on && read.clip) finished(); });
if ('mediaSession' in navigator) for (const [k, f] of Object.entries({ play: () => player.play(), pause: () => player.pause(), previoustrack: () => skip(-1), nexttrack: () => skip(1) })) try { navigator.mediaSession.setActionHandler(k, f); } catch (e) { /* not supported */ }
async function savedClips() { try { const box = await caches.open(CLIPS); return new Set((await box.keys()).map(q => new URL(q.url).pathname.split('/').pop())); } catch (e) { return new Set(); } }
const clipsFor = s => clips ? [...s.lessons.map(l => 'lesson-' + l.id), ...s.guides.map(g => 'guide-' + g.id)].map(p => clips.pages[p]).filter(Boolean) : [];
let saving = '';
async function saveClips(id) {
  if (saving) return; const s = SUBJECTS.get(id), have = await savedClips(), todo = clipsFor(s).filter(c => !have.has(c.f.split('/').pop())); let done = 0, bad = 0; saving = id; navigator.storage?.persist?.().catch(() => {});
  const tell = t => { const el = $('save-' + id); if (el) el.textContent = t; };
  const work = async () => { for (let c; (c = todo.shift());) { try { await clipBlob(c.f, true); done++; } catch (e) { bad++; } tell(`Saving, ${done} done, ${todo.length} to go`); } };
  const total = todo.length; await Promise.all([work(), work(), work()]); saving = '';
  const now = await savedClips(), left = clipsFor(s).filter(c => !now.has(c.f.split('/').pop())).length;
  tell(left ? `${total - left} saved, ${left} still missing. Check your connection and free space, then try again.` : 'Saved. Works offline.');
}
async function showSaved() {
  if (route[0] !== 'setup' || !clips || saving) return; const have = await savedClips();
  for (const s of SUBJECTS.values()) { const el = $('save-' + s.id), all = clipsFor(s), n = all.filter(c => have.has(c.f.split('/').pop())).length; if (el) el.textContent = !all.length ? 'No recordings yet.' : n === all.length ? 'Saved. Works offline.' : `${n} of ${all.length} saved. ${Math.round(all.reduce((t, c) => t + c.b, 0) / 1e6)} MB in all.`; }
}
/* A blink of silence. Playing it inside the tap lets an iPhone start the real sound a moment later. */
const SILENCE = 'data:audio/wav;base64,' + btoa('RIFF\xb4\x01\0\0WAVEfmt \x10\0\0\0\x01\0\x01\0\x40\x1f\0\0\x40\x1f\0\0\x01\0\x08\0data\x90\x01\0\0' + '\x80'.repeat(400));
/* Recordings of text that has since changed are thrown away. */
async function dropOldClips() { try { const box = await caches.open(CLIPS), keep = new Set(Object.values(clips.pages).map(c => c.f.split('/').pop())); for (const q of await box.keys()) if (!keep.has(new URL(q.url).pathname.split('/').pop())) await box.delete(q); } catch (e) { /* no storage here */ } }
const accent = lang => { try { return new Intl.DisplayNames(['en'], { type: 'region' }).of(lang.replace('_', '-').split('-').pop()); } catch (e) { return lang; } };
function voices() {
  if (!canSpeak) return [];
  const all = speechSynthesis.getVoices().filter(v => /^en\b/i.test(v.lang.replace('_', '-'))), good = all.filter(v => !NOVELTY.test(v.name));
  return [...new Map((good.length ? good : all).map(v => [v.name + v.lang, v])).values()];
}
function bestVoice() {
  const v = voices(), score = x => (/premium/i.test(x.name) ? 40 : /enhanced/i.test(x.name) ? 30 : 0) + (/^(Samantha|Ava|Allison|Daniel|Karen|Moira)/.test(x.name) ? 10 : 0) + (x.name.startsWith('Samantha') ? 5 : 0) + (x.localService !== false ? 50 : 0);
  return v.find(x => x.voiceURI === state.voice.name) || v.sort((a, b) => score(b) - score(a))[0];
}
/* How the software words should sound. */
const SOUNDS = [[/\s>\s/g, ', then '], [/\bZBrush/g, 'Zee Brush'], [/\bZ(Remesh\w*|Spheres?|Modeler|Sketch|Add|Sub|Plugin)\b/g, 'Zee $1'], [/\bGoZ\b/g, 'Go Zee'], [/\bUVs\b/g, 'you vees'], [/\bUV\b/g, 'you vee'],
  [/\bSubTool/g, 'sub tool'], [/\bPolyF(rame)?\b/g, 'poly frame'], [/\bSDiv\b/g, 'S Div'], [/\bSmt\b/g, 'Smooth'], [/\bCtrl\b/g, 'Control'], [/(\w)\s?\+\s?(?=\w)/g, '$1 plus '], [/(\d)\s?mm\b/g, '$1 millimeters'], [/(\d)\s?cm\b/g, '$1 centimeters'], [/(\d)\s?px\b/g, '$1 pixels'], [/\b(OBJ|FBX|USD|ZPR|ZTL|ZBP|IMM|LODs?|AO|BPR)\b/g, m => m.split('').join(' ').replace(' s', 's')], [/\s\/\s/g, ' or '], [/×/g, ' by ']];
const spoken = t => SOUNDS.reduce((s, [a, b]) => s.replace(a, b), t).replace(/\s+/g, ' ').trim();
/* Short pieces, because iPhones can cut off long ones. */
function bits(t) {
  const out = []; let cur = '';
  for (const s of spoken(t).match(/[^.!?]+(?:[.!?]+(?=\s|$)|[.!?]+|$)/g) || []) { if (cur && (cur + s).length > 180) { out.push(cur.trim()); cur = ''; } cur += s; }
  if (cur.trim()) out.push(cur.trim()); return out;
}
const lines = () => [...document.querySelectorAll('#top [data-say],#main [data-say]')];
const textOf = el => el.dataset.say || [...el.childNodes].map(n => n.textContent).join(' ');
function mark(move) {
  document.querySelectorAll('.now').forEach(e => e.classList.remove('now'));
  document.body.classList.toggle('reading', read.on); const bar = $('player'); bar.hidden = !read.on; if (!read.on) return;
  const el = lines()[read.at]; el?.classList.add('now');
  if (move && el) el.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  $('playing').textContent = el ? textOf(el) : ''; $('playpause').setAttribute('aria-label', read.playing ? 'Pause' : 'Play');
  $('playpause').innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${read.playing ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M7 4l13 8-13 8z'}"/></svg>`;
}
function speakNow(move = true) {
  const turn = ++read.turn, all = lines(), el = all[read.at]; speechSynthesis.cancel();
  if (!el) return finished();
  const parts = bits(textOf(el)); mark(move);
  if (read.bit >= parts.length) { read.at++; read.bit = 0; return speakNow(); }
  const u = read.utter = new SpeechSynthesisUtterance(parts[read.bit]), v = bestVoice();
  if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-US';
  u.rate = state.voice.rate;
  u.onend = () => { if (turn !== read.turn || !read.playing) return; read.bit++; if (read.bit >= parts.length) { read.at++; read.bit = 0; speakNow(); } else speakNow(false); };
  u.onerror = e => { if (turn !== read.turn || ['canceled', 'interrupted'].includes(e.error)) return; pauseReading(); notify('Your phone couldn’t start the voice. Tap play to try again, or pick another voice in Settings.'); };
  speechSynthesis.speak(u);
}
function finished() {
  const l = route[0] === 'lesson' && LESSON.get(route[1]), next = l && state.voice.next && nextLesson(l);
  if (!next) return stopReading();
  if (read.clip && held?.page === 'lesson-' + next.id) playBlob(held.page, held.blob).catch(() => {});
  read.carry = true; go('lesson-' + next.id);
}
async function keepAwake(on) {
  try { if (on && !read.lock) { read.lock = await navigator.wakeLock?.request('screen') || null; read.lock?.addEventListener('release', () => { read.lock = null; }); if (!read.playing) read.lock?.release(); } else if (!on) await read.lock?.release(); } catch (e) { /* the screen may sleep; reading still works */ }
}
async function startReading() {
  const page = read.page = here(), turn = ++read.turn; read.on = read.playing = true; read.at = 0; read.bit = 0;
  if (recorded() && clipFits(page)) {
    if (canSpeak) speechSynthesis.cancel();
    if (read.clip === page && !player.paused) { mark(true); holdNext(); return; }
    read.clip = ''; mark(true);
    if (player.paused) { player.src = SILENCE; player.play().catch(() => {}); }
    try {
      const blob = await clipBlob(clips.pages[page].f); if (turn !== read.turn || !read.on) return;
      await playBlob(page, blob); holdNext(); return;
    } catch (e) {
      if (turn !== read.turn || !read.on) return; read.clip = '';
      if (e.name === 'NotAllowedError') { read.playing = false; read.clip = page; mark(); return notify('Tap play to start.'); }
      notify('This recording isn’t saved on your phone, so you’re hearing the phone’s voice. You can save them all in Settings.');
    }
  } else { read.clip = ''; player.pause(); }
  if (!canSpeak) return stopReading();
  keepAwake(true); speakNow();
}
function pauseReading() { read.playing = false; read.turn++; player.pause(); if (canSpeak) speechSynthesis.cancel(); keepAwake(false); mark(); }
function stopReading() { read.on = false; pauseReading(); read.clip = ''; held = null; }
function playOn() { if (!read.clip && recorded() && clipFits(here())) return startReading(); read.playing = true; if (read.clip) { player.play().catch(() => {}); mark(); } else { keepAwake(true); speakNow(); } }
function skip(n) {
  if (read.clip) { const c = clips.pages[read.clip].c, i = Math.max(0, Math.min(c.length - 1, read.cue + n)); player.currentTime = c[i][0]; read.cue = -1; followClip(); return; }
  read.at = Math.max(0, Math.min(lines().length - 1, read.at + n)); read.bit = 0; if (read.playing) speakNow(); else mark(true); }
if (canSpeak) {
  speechSynthesis.getVoices();
  speechSynthesis.addEventListener?.('voiceschanged', () => { if (route[0] === 'setup' && !document.activeElement?.closest?.('select')) render(true); });
  addEventListener('pagehide', () => speechSynthesis.cancel());
  document.addEventListener('visibilitychange', () => { if (!document.hidden && read.playing && !read.clip) { keepAwake(true); setTimeout(() => { if (read.playing && !speechSynthesis.speaking) speakNow(); }, 400); } });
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
  if (read.on && !read.carry && read.page !== here()) stopReading();
  notify(''); render();
  if (read.carry) { read.carry = false; startReading(); return; }
  if (restoreY !== null) { scrollTo(0, restoreY); restoreY = null; }
  else $('main').focus({ preventScroll: true });
}
function switchSubject(id) {
  if (!SUBJECTS.has(id)) return; stopReading();
  state.subject = id; save(); query = ''; filter = 'All'; learnMode = null; exam = session = null;
  if (route[0] === 'lesson' || route[0] === 'stage') go('learn'); else if (route[0] === 'guide') go('home'); else render();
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
  listen() { startReading(); }, 'read-toggle'() { if (read.playing) pauseReading(); else playOn(); },
  'read-back'() { skip(-1); }, 'read-next'() { skip(1); }, 'read-stop': stopReading,
  'save-clips': b => saveClips(b.dataset.id),
  'try-voice'() { stopReading(); if (recorded()) { player.src = clips.sample; player.playbackRate = state.voice.rate; player.play().catch(() => notify('Connect to the internet to hear this voice.')); return; } speechSynthesis.cancel(); const u = read.utter = new SpeechSynthesisUtterance('Hi. This is how I sound when I read your lessons.'), v = bestVoice(); if (v) { u.voice = v; u.lang = v.lang; } u.rate = state.voice.rate; speechSynthesis.speak(u); },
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
  else if (d.jump) $(d.jump).scrollIntoView({ behavior: 'smooth' });
  else if (d.look) { state.look = d.look; save(); applyLook(); render(true); }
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
  else if (t.id === 'voice') { state.voice.name = t.value; save(); stopReading(); }
  else if (t.id === 'rate') { state.voice.rate = player.defaultPlaybackRate = player.playbackRate = +t.value; save(); }
  else if (t.id === 'autonext') { state.voice.next = t.checked; save(); }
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
  exam = session = null; save(); applyLook(); render(); notify('Backup restored.'); scrollTo(0, 0);
}

/* ---------- start ---------- */
let offline = '';
function setOffline(t) { offline = t; if ($('offline')) $('offline').textContent = t; }
function start() {
  indexContent();
  if (!SUBJECTS.has(state.subject)) state.subject = 'zbrush';
  applyLook(); onRoute();
  if (self.ACADEMY_AUDIO) fetch(self.ACADEMY_AUDIO).then(x => x.json()).then(x => { clips = x; if (!state.voice.natural) { state.voice.natural = true; state.voice.name = ''; save(); } dropOldClips(); if (!read.on && !document.activeElement?.matches?.('input,textarea,select')) render(true); }).catch(() => {});
  if (!('serviceWorker' in navigator) || !/^http/.test(location.protocol)) { setOffline('Offline use is not available at this address.'); return; }
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (had) { $('notice').hidden = false; $('notice').innerHTML = 'New lessons are ready. <button data-do="reload">Update now</button>'; }
  });
  navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(() => setOffline('Ready offline.'))
    .catch(() => setOffline('Not ready offline yet. Connect to the internet and open the app again.'));
  navigator.storage?.persist?.().catch(() => {});
}
function load(files) {
  let left = files.length, failed = 0;
  const one = bad => { failed += bad; if (!--left) { start(); if (failed) notify('Some lessons could not be loaded. Close the app and open it again.'); } };
  for (const f of files) {
    const s = document.createElement('script'); s.src = f; s.async = false;
    s.onload = () => one(0); s.onerror = () => one(1); document.head.append(s);
  }
}
(function ready(tries) {
  if (self.ACADEMY_SUBJECT_FILES) return load(self.ACADEMY_SUBJECT_FILES);
  if (!tries) { $('main').innerHTML = '<p>The lessons did not load. Close the app and open it again.</p>'; return; }
  const s = document.createElement('script'); s.src = 'files.js?again=' + tries;
  s.onload = s.onerror = () => ready(tries - 1); document.head.append(s);
})(3);
