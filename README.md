# BK Academy

An offline study app for ZBrush, Maya and Marvelous Designer. Plain HTML, CSS and JavaScript with no build step.

- On an iPhone: open the site in Safari, tap Share, then Add to Home Screen. Open it once from the icon while online.
- Lessons are in `subjects/`. `FORMAT.md` describes the format.
- After any change, run `node check.mjs --stamp`. Phones only pick up an update when the version in `files.js` changes.
- The Gabarito font in `fonts/` is under the SIL Open Font License.

## The reading voice

Lessons are read from recordings in `audio/`, made with the Kokoro voice "Heart" (free to use, Apache 2.0). If a lesson's text changes, its old recording is skipped and the phone's own voice reads it until it is recorded again:

1. `node tools/export.cjs` lists the text of every page in `tools/parts.json`.
2. `python tools/record.py af_heart RECORDINGS` records only the pages that changed. How special words are said is set in `tools/say.py`.
3. `python tools/build-audio.py RECORDINGS Heart` copies the recordings into the app.
4. `node check.mjs --stamp`
