# Discover First Language School — DEVELOPERS, Grade 8 · FIRST TECH CLASH 2026

Static website (HTML, CSS, JavaScript). No build step, no backend, no data collected.

## Run it
- Quick look: open `index.html` in a browser.
- Recommended: in this folder run `python -m http.server 8000`, then open http://localhost:8000
- Google Fonts need internet. Without it the site falls back to system fonts.

## Pages
`index.html` Home · `about.html` · `academics.html` (National / American switch) · `achievements.html` · `events.html` · `admissions.html`

## Replace event photos
1. Copy photos into the matching folder in `assets/events/`: `celebrating-excellence`, `sports-camp`, `recycling-day`, `childrens-day`, `cairo-trip`. Resize to about 1600 px wide first.
2. Run `python tools/make-manifest.py` (or edit `assets/events/manifest.js` by hand).
3. Refresh. Empty folders show a "Photos coming soon" slot. The achievements gallery uses `celebrating-excellence`.
Math Day and Spelling Bee use labelled illustrations (no photos). To add real photos, create a folder, add it to `EV` and `manifest.js`, and remove the type letter (`'m'` / `'s'`) from its `EV` entry in `js/app.js`.

## Update school information
All English and Arabic text is in `js/app.js`: `T` (page text), `SUB` (subjects), `EV` (events). Each entry is `[English, Arabic]`. Phone and email are in `admissions.html` and the footer (`js/app.js`). To add a map, replace the box marked in `admissions.html` with an approved embed.

## Notes
- Logos in `assets/logos/` are the originals, unchanged.
- The admissions form is a demonstration only: it validates, shows a confirmation, and sends or stores nothing.
- The language choice is remembered in the browser (`localStorage` key `fls`).
