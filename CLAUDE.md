# avdrav.com

Artist site for Avdrav (mantra pop, Philadelphia). Vite + React 18 + TypeScript + Tailwind 3. Deployed to GitHub Pages by `.github/workflows/deploy.yml` on push to `main`. Domain set in `public/CNAME`.

## Current work

A full redesign is in progress. Read these before changing anything:

1. `docs/redesign/BRIEF.md` : what to build and the design rules
2. `docs/redesign/TASKS.md` : build order with acceptance checks
3. `docs/redesign/mockups/` : the two approved screens

## Commands

- `npm run dev` : local dev server on port 5173
- `npm run build` : production build to `dist/`
- `npm run preview` : serve the build

## Rules

- `src/data/catalog.ts` is the source of truth for releases, tracks and links. Do not rename or remove its exports. Add to it; do not restructure it.
- Every music link goes to YouTube. No SoundCloud links anywhere.
- Never invent liner notes, credits or lyrics. If a field is empty, hide its section.
- No new runtime dependencies without asking. No router library; use the hash routes in the brief.
- Work on a branch named `redesign`. Do not push to `main`; pushing deploys the live site.
- Run `npm run build` before you call a task done. It must pass with no TypeScript errors.
- Keep prose in the UI brief and plain. No em dashes.
