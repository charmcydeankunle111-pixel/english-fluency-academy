# English Fluency Academy — Family Learning Edition v2

A mobile-friendly installable web app for one adult and up to four child learner profiles. Includes British English practice and a colourful children's Fun Zone with Word Wizard, Spell Sprint and Sentence Builder games.

## Publish/update on GitHub Pages
1. Open your existing repository `english-fluency-academy`.
2. Upload and replace `index.html`, `manifest.webmanifest`, and `sw.js` in the repository root.
3. Upload `icon-192.png` and `icon-512.png` if they are not already there.
4. Commit the changes. GitHub Pages will redeploy automatically.
5. Reopen the installed app while online. If the old version remains visible, close the app fully and reopen it; the updated service worker will refresh its cache.

## Included games
- Word Wizard: choose the correct meaning.
- Spell Sprint: identify the correctly unscrambled word.
- Sentence Builder: choose correct British English sentences.
- Stars, levels, and best streak are saved separately for each learner on that device.

## Important limits
Progress is stored locally in the browser/device and does not synchronise across devices. Speech playback depends on the device's installed voices. Speech recognition depends on browser support. The game questions are built-in practice activities, not an AI tutor.
