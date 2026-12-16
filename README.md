# Discover First Language School — DEVELOPERS, Grade 8 · FIRST TECH CLASH 2026

Static website (HTML, CSS, JavaScript). No build step, no backend, no data collected.

## Run it
- Quick look: open `index.html` in a browser.
- Recommended: in this folder run `python -m http.server 8000`, then open http://localhost:8000
- Google Fonts need internet. Without it the site falls back to system fonts.

## Pages
`index.html` Home · `about.html` · `academics.html` (National / American switch) · `achievements.html` · `events.html` · `admissions.html`

## Event photos
Real photos are in `assets/events/<event>/` (`celebrating-excellence`, `sports-camp`, `recycling-day`, `childrens-day`, `cairo-trip`), resized to 1600 px, with small previews in `thumbs/`. Each event shows its photos as an automatic carousel (about 5 s per photo; pauses on hover, focus or touch; swipe and arrow buttons; click a photo for the full-size viewer). Events with more than 8 photos also show a thumbnail grid.
To add or replace photos: copy them into the event folder, run `python tools/make-manifest.py` (it also makes missing previews; needs `pip install pillow`, or edit `assets/events/manifest.js` by hand), then refresh. The first file in each folder (alphabetical) is the opening photo.
Slide or fade style per event: `FX` in `js/app.js` (default fade). Math Day and Spelling Bee use labelled illustrations; to add real photos, create a folder, add it to `EV` and `manifest.js`, and remove the type letter (`'m'` / `'s'`) from its `EV` entry.

## Update school information
All English and Arabic text is in `js/app.js`: `T` (page text), `SUB` (subjects), `EV` (events). Each entry is `[English, Arabic]`. Phone and email are in `admissions.html` and the footer (`js/app.js`). To add a map, replace the box marked in `admissions.html` with an approved embed.

## Notes
- Logos in `assets/logos/` are the originals, unchanged.
- The admissions form is a demonstration only: it validates, shows a confirmation, and sends or stores nothing.
- The language choice is remembered in the browser (`localStorage` key `fls`).
