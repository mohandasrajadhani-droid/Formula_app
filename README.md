# Formula Sheet: Class 10 to 12

Physics, chemistry and maths formulas for CBSE and Kerala State, with revision cards, quizzes, narration and progress. One code base makes the web app and the Android app. No login and no server: everything a student does stays on their device.

## Put the web app online
- **Quick:** drop the `www` folder (or the ready zip) on https://app.netlify.com/drop
- **Linked to GitHub:** import the repository in Netlify. `netlify.toml` has the settings.

Open the address once in Chrome on the phone, then menu > Add to Home screen. After that it opens with no internet.

## Make the Android APK
Push to the `main` branch, or run "Android APK" from the Actions tab. The APK appears under Releases. It is a test build signed with `signing/test.keystore`, which is not secret. Google Play needs a release build with your own private key; never put that key in this repository.

## Correct a formula
Files are in `src/content`. A line is `name ;; TeX ;; note ;; spoken words (optional)`. A note starting with `*` marks an extra.
1. Edit the line, and raise `CONTENT.version` in `src/js/library.js`.
2. Run `npm test`. It checks every formula, ID, spoken line and quiz question.
3. Push. Phones with the web app offer the update by themselves.

Worked examples are in `src/content/examples.js`: `formula name ;; question ;; step | step ;; answer ;; check`. The check is a small calculation that `npm test` runs to confirm the arithmetic.

Situation notes are in `src/content/explain.js`: `formula name ;; what is going on ;; why this formula fits`.

Biology, Accountancy, Economics and Computer Science are in their own files in `src/content`. A formula that starts with `~` is shown as words.

The "Know more" links are built in `src/js/library.js` (`links`).

**Keep names and order.** A formula's name is how each phone remembers progress on it, and its position gives the ID used in the review sheet. Add new formulas at the end of a chapter.

Set `reviewed:true` in `src/js/library.js` only after teachers have approved the content. It removes the notice on the home screen.

## Code
| File | What it does |
| --- | --- |
| `src/js/learn.js` | Revision dates and quiz questions |
| `src/js/store.js` | Saving on the device (IndexedDB) and backup |
| `src/js/voice.js` | Reading aloud |
| `src/js/speech.js` | Turning formulas into words |
| `src/js/app.js` | Screens |
| `tools/build.js` | Makes `www`, including the offline file list |

Commands (Node 24): `npm ci`, `npm test`, `npm start`.
