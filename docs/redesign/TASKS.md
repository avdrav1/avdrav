# Build order

Do these in order. One commit per task on the `redesign` branch. After each, run `npm run build` and show the screen in `npm run dev`.

## 1. Foundation
- Create the `redesign` branch.
- Replace tokens, Tailwind theme, fonts and base styles per the brief.
- Strip `App.tsx` to header, an empty main and footer on the paper background.
- **Check:** build passes; the page is paper and ink with the new wordmark and footer.

## 2. Hash router
- Add a small `useRoute()` hook that parses `location.hash` into `{ page: "shelf" }` or `{ page: "gatefold", slug, track }` and listens for `hashchange`.
- Add helpers `shelfHref()`, `gatefoldHref(slug, track?)`.
- **Check:** typing `#/r/jeevan/2` and `#/nonsense` both resolve as specified.

## 3. The shelf
- Build `Shelf`, `Sleeve`, `SinglesTile`, `Disc`.
- Sleeves come from `albumsAndEps`, discs from `singles`. Counts come from the data.
- Cover fallback chain: `cover` file, then YouTube thumbnail, then tinted placeholder.
- **Check:** matches `mockups/Home.dc.html` at 1440px; holds together at 390px.

## 4. The gatefold
- Build `Gatefold` with `TrackList`, `NotesPanel`, `Credits`, `Lyrics`.
- Create the empty `src/data/notes.ts`.
- Sections hide when empty. Previous and next links cross track boundaries within the release only.
- **Check:** matches `mockups/Notes.dc.html` when a test entry is added to `notes.ts`; looks complete with no entry. Remove the test entry before committing.

## 5. Player
- Wire "Play on YouTube" to `usePlayer().play`.
- Restyle the player bar: paper background, 2px ink top rule, mono type, no rounded corners.
- **Check:** a song plays from a gatefold and keeps playing while moving between routes.

## 6. Cleanup and polish
- Delete unused components, classes, icons and the `popular` usage.
- Update `index.html` meta. Set per-route `document.title`.
- Reduced-motion and focus styles. Keyboard through both screens.
- **Check:** no unused exports reported by `tsc --noEmit`; Lighthouse accessibility 95+.

## 7. Hand back
- Write a short summary in the PR description: what changed, what Avniel still needs to supply.
- Open a pull request from `redesign` to `main`. Do not merge it.
