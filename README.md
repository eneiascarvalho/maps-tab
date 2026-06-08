# Maps tab for Google Search

Restores the **Maps** option in the Google Search filter bar (next to *All*, *Images*, *Videos*, *News*, ...).
Clicking it opens your current search query in **Google Maps** in a new tab.

## How to install (Chrome / Edge / Brave / Arc / Opera)

1. Open `chrome://extensions` (or the equivalent in your browser).
2. Enable **Developer mode** (top right).
3. Click **Load unpacked**.
4. Select this folder (`google-serach-maps`).
5. Go to <https://www.google.com>, search for anything (e.g. *"coffee shops"*) and you should see a **Maps** tab in the filter bar.

## How it works

- A content script runs on Google Search result pages.
- It finds the filter bar (the row with *All / Images / Videos / News / ...*), clones an existing tab so the new entry inherits Google's current styles, replaces the label with "Maps" and the icon with a map pin, and points the link to:
  `https://www.google.com/maps/search/?api=1&query=<your query>`
- A `MutationObserver` re-injects the tab whenever Google re-renders the bar (SPA navigations, switching between tabs, etc.).

## Files

- `manifest.json` — Manifest V3 declaration.
- `content.js` — Injection logic.
- `content.css` — Tiny visual polish for the injected tab.
- `icons/` — Extension icons.

## Notes

- Google changes its markup frequently. If the button stops appearing one day, the selectors inside `findFilterBar()` in `content.js` are the place to update.
- The matched domains are listed in `manifest.json` under `content_scripts.matches`. Add more Google ccTLDs there if needed.
