# BK Academy content format (v3)

The app is plain HTML/JS with no build step, and must work offline on an iPhone.
App: this folder. The app thread ("Review academy material for phone study app") owns
`index.html`, `app.js`, `style.css`, `sw.js`, `files.js`, `manifest.json`, `check.mjs` and `subjects/zbrush.js`.
Other threads write their files in their own folder (`academy/zbrush-path/`, `academy/maya/`, `academy/marvelous-designer/`),
then tell the app thread the file names. It copies them to `app/subjects/` and lists them in `files.js`.

Suggested names: `zbrush-path.js`, `maya.js`, `marvelous-designer.js`.
Keep each file under about 300 KB; split into `maya-2.js` etc. if needed.
Do not patch `quiz` or `practice` on t1 to t183: the app thread is rewriting those.

Official help pages: the network blocks help.maxon.net from the shell, but WebFetch reads them (try the page URL with `.md` added).

## A subject file
One plain script. No imports, no network, no DOM access. It makes one call (or more; calls for the same subject merge):

```js
ACADEMY_ADD({
  subject: 'maya',            // 'zbrush' | 'maya' | 'marvelous-designer'
  name: 'Maya',               // needed once per subject
  lessons: [ /* see below */ ],
  path: [ /* guided stages, in order */ ],
  diagrams: [ /* optional */ ],
  workflows: [ { title: 'Retopo a jacket', steps: ['...', '...'] } ],   // optional
  refs: [ { label: 'Maya help', url: 'https://...' } ],                  // optional, online only
  patch: { t45: { what: '...', steps: ['...'] } }   // optional: replaces named fields on an existing lesson
});
```

## Lesson
```js
{
  id: 'ma-quad-draw',         // unique and PERMANENT: progress and notes are saved against it
                              // prefixes: 'zb-' new ZBrush, 'ma-' Maya, 'md-' Marvelous Designer. t1..t183 are taken.
  title: 'Quad Draw',
  group: 'Retopology',        // library filter heading; reuse a small set of names
  level: 'Beginner',          // 'Beginner' | 'Intermediate' | 'Advanced'
  path: 'Modeling Toolkit > Quad Draw',   // menu location
  what: 'One or two sentences: what it is.',
  why: 'Optional. Why it matters / how it works, 2-5 sentences.',
  steps: ['Complete, doable step.', '...'],
  settings: 'Key settings and what changing them does.',
  use: 'Where this is used in game-asset production.',
  warning: 'The common mistake and how to spot or fix it.',
  keys: [['Shift + click', 'Fill a quad']],      // optional shortcuts
  practice: { task: 'What to make.', steps: ['...'], check: ['How you know it worked.'] },  // or a plain string
  quiz: [ { q: 'Question?', answers: ['A','B','C'], correct: 1, why: 'Why B is right.' } ],  // 1 to 4 questions
  diagram: 'ma-topology',     // optional diagram id
  source: 'https://...'       // official page the facts were checked against, or omit
}
```
Quiz rules: 3 or 4 answers. Wrong answers must be plausible (a neighbouring tool or a real misconception), of similar
length to the right one, never jokes. Vary the position of `correct`. Ask for a decision or a diagnosis, not a definition.

## Path stage
```js
{ id: 'ma-stage-1', title: 'Find your way around', level: 'Beginner', goal: 'What you can do afterwards.',
  lessons: ['ma-interface', 'ma-quad-draw'],     // ids in study order; existing t-ids are fine
  project: { title: 'Model a crate', steps: ['...'], check: ['...'] } }   // optional
```

## Diagram
```js
{ id: 'ma-topology', title: 'Edge flow', viewBox: '0 0 350 145',
  svg: '<path class="ln" d="..."/><text x="20" y="20">Label</text>',      // inner SVG only
  caption: 'One sentence on what to notice.' }
```
Dark background. Classes: `ln` gold line, `dim` grey line, `fill` soft gold fill, `hot` red accent line. Text is light, 12px
by default; keep it at 11px or more. No scripts, no external images, no ids inside the SVG.

## Text
All text fields are plain text (HTML is escaped). Write menu paths with ` > `. Say which version a fact depends on when it varies.
Do not copy documentation wording; write it fresh.

## Check a file
`node check.mjs /path/to/your-file.js` (pass several files if one refers to another's ids).
With no arguments it checks everything the app loads.
