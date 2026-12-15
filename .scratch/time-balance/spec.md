# Time Balance: v1 (proof of concept)

Status: ready-for-human

## Problem

I want to turn time spent on worthwhile activities (reading, training, learning) into an allowance for indulgent ones (gaming, doom scrolling), and see at a glance how much allowance I have left. Terms follow [GLOSSARY.md](../../GLOSSARY.md).

## Solution

A mobile-first, installable web app with one big number, the **Balance**, and pomodoro-style countdown **Sessions** per **Tag**. You choose a Duration, and the Session counts down to zero:
- A completed Earning Session adds its Duration to the Balance.
- A Spending Session takes its Duration off the Balance the moment it starts.

Everything is stored on the device.

Architecture:
- [ADR-0001](../../docs/adr/0001-local-only-storage.md): local-only storage.
- [ADR-0002](../../docs/adr/0002-react-pwa-with-portable-domain-core.md): React PWA with a portable domain core.
- [ADR-0003](../../docs/adr/0003-no-end-alert-when-app-is-closed.md): no end-of-Session alert while the app is closed.
- [ADR-0004](../../docs/adr/0004-session-stores-end-time-not-stopped-flag.md): a Session stores its end time, not a stopped flag.

## Domain rules

These live in the framework-free domain core and must be covered by unit tests.

### Tags

1. A Tag has a stable id, a name, and a kind: `earning` or `spending`.
2. Tag names are non-empty after trimming. Two non-archived Tags can't share a name (case-insensitive).
3. A Tag can be renamed at any time. Past Sessions show the new name.
4. A Tag's kind can be changed only while it has no Sessions.
5. A Tag with Sessions can't be deleted, only **archived**. An Archived tag:
   - can't start new Sessions
   - stays visible on its existing Sessions in the Session Log
   - still counts toward the Balance
   - can be unarchived.
6. A Tag with no Sessions can be deleted permanently.

### Sessions

7. A Session has a stable id, a Tag id, a start timestamp (to the second), a Duration in whole minutes, and an **end time**. At Start, the end time is `start + Duration`.
8. A Duration is between **1 and 240 minutes**, chosen at start and never changed. There is no pause, no extension, and no editing of a Running Session.
9. **At most one Running Session** exists at any moment. While one runs, no other Session can start. It can only complete or be stopped.
10. **Start** needs a non-archived Tag and a Duration. The Session starts now.
11. **Complete**: a Session completes when its end time is reached, whether or not the app is open. Completing writes nothing and needs no running code. A Session's state is always calculated from its end time and the current time, never stored:
    - **Running**: its end time hasn't been reached yet.
    - **Completed**: its end time has been reached, and it is still `start + Duration`.
    - **Stopped**: its end time has been reached, and it is earlier than `start + Duration` because the Session was stopped (rule 12). Only Spending Sessions are ever stored stopped.
12. **Stop**: ending the Running Session before it reaches zero.
    - Stopping an **Earning** Session discards it completely. It earns nothing and leaves no trace in the Session Log.
    - Stopping a **Spending** Session sets its end time to now, so it stops running at once. Its Duration doesn't change: it still spends its full Duration and appears in the Session Log like any other Spending Session.
    - This is the only time an end time changes, and it only ever moves earlier. Nothing extends a Session (rule 8).
13. **Delete**: any Session that is not running can be deleted, which removes it from the Session Log and the Balance. Sessions can't be added or edited by hand.
14. Because Sessions only start "now" and never overlap a Running Session, no two Sessions ever overlap. No overlap checks are needed.

### Balance

15. Balance = (sum of Durations of **Completed** Earning Sessions) − (sum of Durations of **all** Spending Sessions, including the running one and stopped ones). Archived tags are included. The Balance always uses Durations, never the time between a Session's start and end time.
16. The Balance moves in steps, never continuously:
    - starting a Spending Session takes its full Duration off at once
    - completing an Earning Session adds its full Duration at that moment
    - a Running Earning Session counts as **pending**: shown, but not part of the Balance.
17. The Balance can be negative (**Debt**). It never resets or expires.
18. Every Session converts 1:1. There are no multipliers.

### Day grouping

19. A Session belongs to the local calendar day (device time zone) on which it **started**. A Session that crosses midnight is not split.

## Starting a Session: the Duration picker

Tapping a Tag opens a picker sheet with:
- The Tag's name and what it will do: "earns" or "spends".
- Preset Durations: **15 / 30 / 45 / 60** min, the same four for Earning and Spending Tags.
- A custom Duration from 1 to 240 min in whole minutes, changed with − / + steps.
- For a Spending Tag only:
  - the current Balance
  - if the chosen Duration is more than the Balance, a warning: "This goes 0:25 into Debt." Starting is still allowed.
- A **Start** button.

The Duration last used for each Tag is pre-selected. A Tag that has never been used defaults to 30.

## Ending a Session

- **Reaching zero while the app is open**: play a short sound and show "Time's up" with the result (e.g. "Reading · +0:25"). Vibrate where the device supports it. One tap dismisses it.
- **Reaching zero while the app is closed**: there is no alert ([ADR-0003](../../docs/adr/0003-no-end-alert-when-app-is-closed.md)). The next time the app opens, show a one-time note for each Session that completed while it was closed, e.g. "Reading finished at 21:25 · +0:25". One tap dismisses it, and it isn't shown again.
- **Stop** always asks for confirmation first:
  - Earning: "Stop Reading? You'll earn nothing."
  - Spending: "Stop Gaming? The full 0:45 is still spent."

## Screens

Mobile layout throughout. On wide screens the same layout is centered in a narrow column. A bottom bar switches between **Home**, **Log** and **Tags**.

### Home

Home has two states: **idle** and **running**. Visual reference: variant C of the [Home prototype](../../prototypes/home-screen/index.html) (`?variant=C`), kept on the `design/v1-spec` branch.

**Idle**
- The Balance reads as a sentence, centered vertically:
  - "You have **1:25** to spend."
  - In Debt: "You owe **0:35**. Go earn it back.", with the number in the Debt color. The number is shown without a minus sign, because the words already say it.
- **Tag chips** sit in one horizontal, scrolling row above the bottom bar, within thumb reach. They list every non-archived Tag, Earning Tags first, each with a small dot in its kind's color. Tapping a chip opens the Duration picker for that Tag.
- Nothing else is on the screen: no stats, no today's totals.
- Empty state, when no Tags exist: the chip row is replaced by a prompt to add the starter set in one tap, or to create a Tag.

**Running** (a full-screen takeover)
- The whole screen fills with the Session's kind color (see Visual design), and the bottom bar is hidden.
- From top to bottom:
  - the **time remaining**, very large, counting down every second
  - a progress bar for the Duration
  - the Tag name only, e.g. "Reading" (the color already says Earning or Spending)
  - a large **Stop** button at the bottom, which asks for confirmation (see Ending a Session). On the takeover, the confirmation's explanation ("You'll earn nothing." / "The full 0:45 is still spent.") is white like its title, not muted. Its Stop button is white text with a white outline, not red, so it stays readable on both colors. "Keep going" is the solid white primary button.
- The Balance is **not shown** on this screen. It's only Tag, countdown, progress and Stop. Debt never changes the takeover: a Spending Session stays orange even when it puts the Balance into Debt.
- When the Session completes, Home returns to idle and shows "Time's up".

### Log

- All Sessions, newest first, grouped under day headings (rule 19). Each day shows its net total.
- Each row shows the Tag name, the start time, and a signed Duration (`+0:25` / `−0:45`). A Running Session is shown at the top with its time remaining. A Running Earning Session is marked pending.
- Swipe or tap a row that isn't running to **Delete** it, with confirmation. There is no add and no edit.

### Tags

- A list of Tags grouped by kind, with archived Tags in a collapsed section.
- Create a Tag (name + kind) and rename one.
- Change a Tag's kind, only while it has no Sessions (rule 4).
- Archive or unarchive a Tag that has Sessions. Delete a Tag that has none (rules 5–6).

### Starter set

Earning: Reading, Training, Learning. Spending: Gaming, Scrolling. These are ordinary Tags afterwards.

## Visual design

Minimal and mobile-first. The values below are binding. Spacing, radii and animation follow the prototype and don't need to match exactly.

### Theme

The app follows the system light/dark setting. There is no in-app toggle in v1.

| Token | Light | Dark | Used for |
| --- | --- | --- | --- |
| Background | `#fafaf7` | `#0e0e0e` | Screens, sheets |
| Text | `#141414` | `#ededea` | Primary text, the Balance |
| Muted | `#8b8b86` | `#7d7d78` | The sentence around the Balance, secondary text |
| Line | `#e7e6e1` | `#262626` | Dividers, bottom bar border |
| Soft | `#f0efea` | `#1b1b1b` | Chip and preset backgrounds |
| Earning dot | `#2f9e6b` | `#2f9e6b` | Dot on Earning chips |
| Spending dot | `#d9822b` | `#d9822b` | Dot on Spending chips |
| Debt | `#d64545` | `#e5605b` | Balance in Debt, Debt warnings |

**Running takeover** (the same in both themes, with white text):
- Earning: `#1f6b4a` (forest green)
- Spending: `#a14f17` (burnt orange)

Both reach at least 4.5:1 contrast with white text.

### Type

- The system font stack (SF Pro on Apple devices), with tabular numerals for every number.
- **Balance number:** weight 700, tight letter-spacing, `clamp(88px, 30vw, 136px)`. Above 5 characters (e.g. `24d 3h`) it drops to `clamp(64px, 21vw, 96px)` so it always fits a 375 px screen.
- **The sentence around it:** 28px, muted.
- **Countdown:** weight 700, `clamp(80px, 27vw, 120px)`. For Sessions of an hour or more (`h:mm:ss`), it drops to `clamp(56px, 18vw, 84px)`.
- **Chips and buttons:** 17px, weight 500–700.

### Layout

- Content is at most 440px wide, centered on wide screens. Full-bleed backgrounds (the running takeover) still fill the window.
- Tap targets are at least 44px. Tag chips are 52px tall pills. Stop is a 64px-tall full-width button.
- Respect safe-area insets at the top and bottom.

## Display formats

- Durations use `h:mm`.
- The Balance uses `h:mm` below 24 hours. From 24 hours up it shows days and whole hours, `Nd Nh` (e.g. `3d 4h`, `−1d 2h`), dropping the hours when they are zero (`3d`). Minutes are not shown at that size, and the Session Log keeps the exact Durations.
- Time remaining uses `m:ss` under an hour and `h:mm:ss` from an hour up.
- Clock times and dates use the device locale.

## Storage

- IndexedDB, holding Tags, Sessions, and the last Duration used per Tag. Tags and Sessions have stable unique ids (UUIDs).
- A stored schema version number, so the data can be migrated later.
- On first launch, call `navigator.storage.persist()`. No UI is needed if it is refused.
- A Session stores its start, its Duration and its end time. Whether it is running, completed or stopped is always calculated from the end time and the current time (rule 11), never stored. See [ADR-0004](../../docs/adr/0004-session-stores-end-time-not-stopped-flag.md). This is why a Session completes correctly while the app is closed.
- Setting the device clock back to before a Session's end time makes it count as Running again until that time is reached. This is accepted: it's rare and corrects itself.
- To show each "finished while away" note only once, record which completed Sessions have already been shown.
- The domain core has no storage imports. It works on plain data, and a thin repository layer in the app reads and writes IndexedDB.

## Platform

- TypeScript, React, Vite.
- An installable PWA: a manifest, icons, and a service worker that caches the app shell so it works fully offline.
- Static hosting on GitHub Pages, deployed by a GitHub Actions workflow on push to `main`.
  - The app is served from a sub-path (`/<repo>/`), not the domain root. Vite's `base`, the manifest's `start_url`/`scope` and the service worker scope must all use that sub-path, so installing the app and using it offline work.
  - Navigation must not depend on server rewrites (GitHub Pages has none). Use hash routing, or switch screens in state, so a reload on any screen works.
- Suggested layout: `src/domain/` (pure core and its tests), `src/storage/`, `src/ui/`.

## Out of scope for v1

Open-ended (stopwatch) Sessions, pause, extending or editing a Running Session, partial credit, manually adding or editing Sessions, breaks and pomodoro cycles, multipliers or exchange rates, Balance resets or periods, accounts, a backend, sync, import/export, push notifications or any alert while the app is closed, stats and charts, goals and limits, multiple people, and a separate desktop layout.

## Acceptance scenarios

1. Fresh install → add the starter set → tap Reading → pick 30 → Start. The countdown runs from 30:00, Home switches to the green running takeover showing only the countdown, a progress bar, "Reading" and Stop. The Balance doesn't change, and no Tag chips are reachable.
2. Let the Reading Session reach zero with the app open → "Time's up · Reading +0:30" appears, and the Balance goes up by 0:30.
3. Balance 0:20 → tap Gaming → the picker shows Balance 0:20 and the presets 15 / 30 / 45 / 60, with no "All" option → choose 45 → the Debt warning "This goes 0:25 into Debt" appears → Start. The screen turns orange (not red), and back on Home after the Session the Balance reads "You owe 0:25".
4. Stop that Gaming Session after 5 min and confirm → it ends, the Balance stays `−0:25`, and the Log shows Gaming −0:45.
5. Start Reading for 30, stop after 20 min and confirm → nothing is earned and the Log has no Reading entry.
6. Start Training for 45, close the browser, reopen an hour later → a one-time note says "Training finished at … · +0:45" and the Balance includes it. Reopening again shows no note.
7. Delete a past Gaming Session → it disappears from the Log and the Balance rises by its Duration.
8. A Session that started 23:50 and ran 45 min → listed under the day it started.
9. Try to change Gaming's kind to Earning after it has Sessions → not allowed. Archive Gaming instead → it disappears from Home, and its Sessions stay in the Log and the Balance.
10. Push to `main` → the workflow deploys the app to `https://komarserjio.github.io/time-balance/`. Open it on a phone, install it, turn on airplane mode, and open it from the home screen → the app loads and the existing Tags, Sessions and Balance are still there. Reloading on any screen gives no 404.
