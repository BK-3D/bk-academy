// Checks lesson files. node check.mjs [file.js ...]   |   node check.mjs --stamp  (check all, then set a new version)
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import crypto from 'node:crypto'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), args = process.argv.slice(2), stamp = args.includes('--stamp');
const box = { self: {} }; vm.runInNewContext(fs.readFileSync(path.join(here, 'files.js'), 'utf8'), box);
const loaded = box.self.ACADEMY_SUBJECT_FILES.map(f => path.join(here, f));
const extra = args.filter(a => !a.startsWith('--')).map(a => path.resolve(a)).filter(a => !loaded.includes(a));
const errs = [], warns = [], packs = [];
for (const f of [...loaded, ...extra]) {
  try { vm.runInNewContext(fs.readFileSync(f, 'utf8'), { ACADEMY_ADD: p => packs.push([path.basename(f), JSON.parse(JSON.stringify(p))]) }, { filename: f }); }
  catch (e) { errs.push(`${f}: ${e.message}`); }
  if (fs.existsSync(f) && fs.statSync(f).size > 4e5) warns.push(`${path.basename(f)} is large; consider splitting it`);
}
const L = new Map(), D = new Set(), S = new Set(), str = v => typeof v === 'string' && v.trim(), arr = v => Array.isArray(v) && v.length && v.every(str);
for (const [f, p] of packs) {
  if (!['zbrush', 'maya', 'marvelous-designer'].includes(p.subject)) errs.push(`${f}: unknown subject ${p.subject}`);
  for (const k of Object.keys(p)) if (!['subject', 'name', 'lessons', 'path', 'diagrams', 'workflows', 'refs', 'patch', 'guides'].includes(k)) errs.push(`${f}: unknown key ${k}`);
  for (const d of p.diagrams || []) { if (D.has(d.id)) errs.push(`${f}: diagram id ${d.id} used twice`); D.add(d.id); if (!str(d.svg) || !str(d.title) || !str(d.caption)) errs.push(`${f}: diagram ${d.id} is incomplete`); if (/<script|<svg|\son\w+=|href|\sid=/i.test(d.svg)) errs.push(`${f}: diagram ${d.id} has markup that is not allowed`); }
  for (const l of p.lessons || []) { if (L.has(l.id)) errs.push(`${f}: lesson id ${l.id} used twice`); L.set(l.id, l); l._f = f; }
  for (const w of p.workflows || []) if (!str(w.title) || !arr(w.steps)) errs.push(`${f}: a workflow is incomplete`);
}
for (const [f, p] of packs) for (const [id, x] of Object.entries(p.patch || {})) L.has(id) ? Object.assign(L.get(id), x) : errs.push(`${f}: patch for unknown lesson ${id}`);
const pos = {};
for (const [id, l] of L) {
  const e = m => errs.push(`${l._f}: ${id}: ${m}`);
  if (!/^[\w-]{1,70}$/.test(id)) e('bad id');
  for (const k of ['title', 'group', 'path', 'what', 'settings', 'use', 'warning']) if (!str(l[k])) e(`missing ${k}`);
  if (!arr(l.steps)) e('steps must be a list of text');
  if (l.level && !['Beginner', 'Intermediate', 'Advanced'].includes(l.level)) e('bad level');
  if (l.keys && !l.keys.every(k => Array.isArray(k) && k.length === 2 && k.every(str))) e('bad keys');
  if (l.diagram && !D.has(l.diagram)) e(`unknown diagram ${l.diagram}`);
  if (l.source && !/^https:\/\//.test(l.source)) e('source must be https');
  if (!str(l.practice) && !(l.practice && str(l.practice.task) && arr(l.practice.steps) && arr(l.practice.check))) e('practice needs task, steps and check');
  if (!Array.isArray(l.quiz) || !l.quiz.length) { e('no quiz'); continue; }
  for (const q of l.quiz) {
    if (!str(q.q) || !str(q.why) || !arr(q.answers) || q.answers.length < 3 || q.answers.length > 4 || !(q.correct in q.answers)) { e('bad quiz question'); continue; }
    if (new Set(q.answers.map(a => a.toLowerCase())).size !== q.answers.length) e('repeated answer');
    pos[q.correct] = (pos[q.correct] || 0) + 1;
  }
}
for (const [f, p] of packs) for (const s of p.path || []) {
  if (!/^[\w-]{1,60}$/.test(s.id || '') || S.has(s.id)) errs.push(`${f}: stage id ${s.id} is missing or used twice`); S.add(s.id);
  if (!str(s.title) || !str(s.goal) || !arr(s.lessons)) errs.push(`${f}: stage ${s.id} is incomplete`);
  for (const id of s.lessons || []) if (!L.has(id)) errs.push(`${f}: stage ${s.id} uses unknown lesson ${id}`);
  if (s.project && (!str(s.project.title) || !arr(s.project.steps))) errs.push(`${f}: stage ${s.id} project is incomplete`);
}
const G = new Set();
for (const [f, p] of packs) for (const g of p.guides || []) {
  const e = m => errs.push(`${f}: guide ${g.id}: ${m}`);
  if (!/^[\w-]{1,60}$/.test(g.id || '') || G.has(g.id)) e('id is missing or used twice'); G.add(g.id);
  if (!str(g.title) || !str(g.intro) || !Array.isArray(g.stages) || !g.stages.length) { e('needs title, intro and stages'); continue; }
  if (g.subjects && !g.subjects.every(x => ['zbrush', 'maya', 'marvelous-designer'].includes(x))) e('unknown subject');
  g.stages.forEach((s, i) => {
    if (!str(s.title) || !str(s.app) || !str(s.goal) || !str(s.why) || !arr(s.steps) || !arr(s.check)) e(`stage ${i + 1} needs title, app, goal, why, steps and check`);
    if (s.settings && !s.settings.every(x => Array.isArray(x) && x.length === 3 && x.every(str))) e(`stage ${i + 1}: each setting is [name, value, reason]`);
    if (s.fix && !s.fix.every(x => Array.isArray(x) && x.length === 2 && x.every(str))) e(`stage ${i + 1}: each fix is [problem, answer]`);
    if (s.diagram && !D.has(s.diagram)) e(`unknown diagram ${s.diagram}`);
  });
}
if (box.self.ACADEMY_AUDIO) {
  const f = path.join(here, box.self.ACADEMY_AUDIO), a = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null;
  if (!a) errs.push('audio/index.json is missing'); else {
    if (!fs.existsSync(path.join(here, a.sample))) errs.push('the voice sample is missing');
    for (const [p, c] of Object.entries(a.pages)) if (!fs.existsSync(path.join(here, c.f)) || fs.statSync(path.join(here, c.f)).size !== c.b) errs.push(`recording for ${p} is missing or cut short`);
    const none = [...[...L.keys()].map(i => 'lesson-' + i), ...[...G].map(i => 'guide-' + i)].filter(p => !a.pages[p]);
    if (none.length) warns.push(`${none.length} lessons have no recording and use the phone's voice: ${none.slice(0, 5).join(', ')}`);
  }
}
console.log(`${G.size} guides, ${L.size} lessons, ${S.size} stages, ${D.size} diagrams. Correct answer positions: ${JSON.stringify(pos)}`);
warns.forEach(w => console.log('note: ' + w)); errs.forEach(e => console.log('ERROR ' + e));
if (errs.length) process.exit(1);
if (stamp) {
  const h = crypto.createHash('sha256');
  for (const f of ['index.html', 'style.css', 'app.js', 'art.js', 'fonts/gabarito.woff2', 'sw.js', 'manifest.json', ...(box.self.ACADEMY_AUDIO ? [box.self.ACADEMY_AUDIO] : []), ...box.self.ACADEMY_SUBJECT_FILES]) h.update(f).update(fs.readFileSync(path.join(here, f)));
  const v = '3.0-' + h.digest('hex').slice(0, 8), p = path.join(here, 'files.js');
  fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(/ACADEMY_VERSION = '[^']*'/, `ACADEMY_VERSION = '${v}'`)); console.log('version ' + v);
}
console.log('OK');
