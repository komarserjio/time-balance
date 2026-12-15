# 07: "Finished while away" notes

**What to build:** When a Session reaches zero while the app is closed, nothing alerts the person (ADR-0003), but the Session still completes on time and counts toward the Balance. The next time the app opens, Home shows a one-time note for each Session that completed while it was closed, e.g. "Reading finished at 21:25 · +0:25". One tap dismisses it, and it is never shown again.

Covers acceptance scenario 6.

**Blocked by:** 04 (Earning Session, start to completion)

**Status:** ready-for-agent

- [ ] On open, every Session that completed while the app was closed and hasn't been shown yet produces a note with the Tag name, the end clock time in the device locale, and the signed Duration (e.g. "Training finished at 21:25 · +0:45"; a Spending Session shows `−`).
- [ ] The repository records which completed Sessions have already been shown, so a note appears only once, across reloads.
- [ ] A Session that completes while the app is open shows "Time's up" (from 04) and never also produces a "finished while away" note.
- [ ] Stopped Sessions never produce a note.
- [ ] Multiple notes can be shown and dismissed with one tap.
- [ ] The Balance already includes the completed Session when the note appears.
- [ ] Scenario 6 passes: start Training for 45, close the browser, reopen an hour later → one note, Balance includes +0:45; reopen again → no note.
