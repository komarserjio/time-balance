# 01: Walking skeleton, deployed

**What to build:** The thinnest end-to-end app, live on GitHub Pages. Opening `https://komarserjio.github.io/time-balance/` shows Home with the Balance as a sentence ("You have **0:00** to spend."), computed by the domain core from the Sessions stored in IndexedDB (none yet). A bottom bar switches between Home, Log and Tags (Log and Tags can be empty placeholders). This sets up every layer later tickets build on: the framework-free domain core with unit tests, the IndexedDB repository, the UI shell, the theme, and deployment. See the spec's Platform, Storage, Visual design and Display formats sections, and ADR-0001 and ADR-0002.

**Blocked by:** None (can start immediately)

**Status:** done

- [x] TypeScript + React + Vite app, laid out as a domain core, a storage layer and a UI layer. The domain core has no React, DOM or storage imports.
- [x] A unit-test runner is set up, and `npm test` (or equivalent) runs the domain tests.
- [x] The domain core computes the Balance from plain Tag and Session data (rule 15). Unit tests cover an empty Session Log.
- [x] Balance display format is a pure, tested function: `h:mm` below 24 hours; `Nd Nh` from 24 hours up, dropping zero hours (`3d`); negative values handled (`−1d 2h`). Tests cover the boundaries.
- [ ] IndexedDB repository with stores for Tags, Sessions and the last Duration per Tag, plus a stored schema version number. Ids are UUIDs.
- [x] `navigator.storage.persist()` is called on first launch. Nothing breaks if it is refused.
- [x] Home idle shows the Balance sentence, centered vertically. Balance number and sentence use the type sizes from the spec, including the smaller size above 5 characters.
- [x] Bottom bar with Home, Log and Tags. Navigation uses hash routing or in-state screens, and reloading on any screen gives no 404 on GitHub Pages.
- [x] Theme tokens from the spec, following the system light/dark setting. Content is at most 440px wide and centered. Safe-area insets respected. Tabular numerals for numbers.
- [x] A GitHub Actions workflow builds and deploys to GitHub Pages on push to `main`. Vite's `base` uses the `/time-balance/` sub-path.
- [x] Pushing to `main` results in the live site showing Home with "You have 0:00 to spend."

## Comments

**2026-12-15:** Implemented in `15aa52b` and `b9a4a4e`, deployed to https://komarserjio.github.io/time-balance/. Checked there: Home shows "You have 0:00 to spend.", and loading `#/log` and `#/tags` directly gives no 404.

The IndexedDB criterion stays unticked for one part: "Ids are UUIDs" can't be checked yet, because nothing creates Tags or Sessions. Check it in ticket 03 (Create Tags and Home chips), when the first records are created.

Known gap from the code review, left for ticket 06 (Stop with confirmation): `isCompleted` ignores the `stopped` flag, so the glossary's "Completed Session" isn't fully modelled yet.
