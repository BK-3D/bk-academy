# BK Academy

An offline study app for ZBrush, Maya and Marvelous Designer. Plain HTML, CSS and JavaScript with no build step.

- On an iPhone: open the site in Safari, tap Share, then Add to Home Screen. Open it once from the icon while online.
- Lessons are in `subjects/`. `FORMAT.md` describes the format.
- After any change, run `node check.mjs --stamp`. Phones only pick up an update when the version in `files.js` changes.
- The Gabarito font in `fonts/` is under the SIL Open Font License.
