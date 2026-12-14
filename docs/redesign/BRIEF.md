# Redesign brief: the shelf and the gatefold

## Why

The current site copies a streaming platform: dark surface, orange accent, a hero and a track list. It hides five years of releases and says nothing about the songs. The redesign treats the catalog as a record shelf and gives every song liner notes.

## The two screens

Both are mocked up in `mockups/`. They are in a canvas format (`.dc.html`): read them for markup, inline styles and copy. Ignore the `support.js` script tag, `<x-dc>`, `<sc-for>`, `<helmet>` and the `Component` class. Those belong to the mockup tool. Rebuild the screens as React components.

### 1. Home: the shelf (`mockups/Home.dc.html`)

- Header: wordmark left, anchor nav right (Records, Singles, About).
- Intro: eyebrow, headline "Fifteen records on the shelf.", one line of help text. Derive the count from the catalog.
- Shelf: a grid of large square sleeves for albums and EPs, newest first, three across on desktop. Each sleeve sits on a 6px ink shelf line. Under it: title, then "kind · year · track count", then an "Open the gatefold" link.
- A final tile for singles: blue square with a drawn 45, linking to the singles section.
- The 45s: every single as a black disc with the year on the label and the title beneath, five across on desktop, newest first.
- About: one paragraph (the third `bio` paragraph in the catalog) and the three platform links.
- Footer: "Avdrav · Mantra Pop" and "Philadelphia, PA".

### 2. The gatefold (`mockups/Notes.dc.html`)

One page type serves every release, singles included.

- Left side: the cover, then the release's track list. The current track is shown inverted (ink background, paper text). Other tracks link to their own notes.
- Right side: eyebrow "Liner notes · Track N of M", song title in blue italic, release date, then three sections: About this song, Credits, Lyrics. Then listen buttons.
- Footer: previous and next track, and a link back to the shelf.
- Hide any section whose content is empty. With no notes at all, the right side still shows the title, date and listen buttons.
- "Play on YouTube" should use the existing player (`usePlayer().play`) so the song plays in the persistent bar. Restyle that bar to match.

## Routes

Hash routes, no library. GitHub Pages cannot rewrite paths.

- `#/` : the shelf
- `#/r/<release-slug>` : gatefold, first track
- `#/r/<release-slug>/<track-number>` : gatefold, that track (1-based)

Unknown routes fall back to the shelf. Scroll to top on route change. Set `document.title` per route.

## Design tokens

Replace `src/tokens.css` and the Tailwind theme with these. Drop the dark and light theme switch; the site has one theme.

| Token | Value | Use |
|---|---|---|
| paper | `#ECE3CE` | page background |
| ink | `#1B1915` | text, rules, borders, discs |
| ink-soft | `#5C564A` | eyebrows, meta text |
| blue | `#1E3A9F` | links, song title, primary button |
| red | `#B3321A` | link hover only |
| rule-soft | `rgba(27,25,21,0.3)` | hairlines inside lists |

Sleeve placeholder tints, used only while a cover is missing: `#D8C9A8`, `#C9D0C0`, `#D9BFAE`, `#BFC8D6`, `#D6CFA0`.

Type:

- Display: Instrument Serif, weight 400, roman and italic. Headlines, titles, the about paragraph.
- Text and labels: IBM Plex Mono, weights 400 and 500. Body is 14px with 1.5 line height.
- Eyebrows and buttons: Plex Mono 12px, uppercase, letter-spacing 0.08em.
- Load both from Google Fonts in `index.html`. Remove Plus Jakarta Sans.

Shape:

- No rounded corners, except discs and their labels.
- No shadows, no gradients.
- Section dividers are 2px ink rules. List dividers are 1px.
- Buttons are 44px tall rectangles: filled blue with white text, or 2px ink outline.
- Content column: max-width 1240px, side padding `clamp(20px, 5vw, 64px)`.

## Data

Keep `src/data/catalog.ts` as is and add to it.

Covers:

- Add an optional `cover?: string` to `Release`, a path under `public/covers/` (for example `/covers/jeevan.jpg`).
- If `cover` is missing, fall back to the existing `releaseArt(r)` YouTube thumbnail, displayed square with `object-fit: cover`. Check each one by eye; these thumbnails are 4:3 and may crop badly.
- If the image fails to load, show the tinted placeholder with the release title.

Notes:

- Create `src/data/notes.ts` exporting a map keyed by `videoId`:

```ts
export type Notes = {
  about?: string;                              // plain text, blank line = new paragraph
  credits?: { role: string; name: string }[];
  lyrics?: string;                             // plain text, line breaks preserved
};
export const notes: Record<string, Notes> = {};
```

- Ship it empty. Avniel fills it in. Never write placeholder notes, credits or lyrics.

The `Freight` release has `date: "2022"` with no month or day. Format dates defensively: show the full date when there is one, the year alone when there is not.

## What to delete

`Hero.tsx`, `Tracks.tsx`, `Releases.tsx`, `TrackRow.tsx`, the `popular` export's usage, the `.ctl`, `.tag`, `.eyebrow` and `.art` component classes, and the old tokens. Keep `player.tsx`, `Player.tsx`, `icons.tsx` (only the icons still used) and `About.tsx` if it is simpler to restyle than rewrite.

## Quality bar

- Works from 360px to 1440px wide. At phone width: one sleeve per row, two discs per row, the gatefold stacks cover above notes.
- Real `<a>` and `<button>` elements. Visible focus ring: 2px blue outline with 2px offset.
- Text contrast at least 4.5:1. The tokens above pass on paper; do not introduce lighter greys.
- `prefers-reduced-motion`: no smooth scrolling, no transitions.
- Update `index.html`: `theme-color` to `#ECE3CE`, remove `data-theme`, keep the JSON-LD and Open Graph tags.
- Lighthouse accessibility 95 or higher on both screens.

## Open items for Avniel

These block nothing; the site ships without them.

1. Cover art files for the five albums and EPs and ten singles.
2. Liner notes, credits and lyrics per song, added to `notes.ts` over time.
3. Whether the headline "Fifteen records on the shelf." stays.
