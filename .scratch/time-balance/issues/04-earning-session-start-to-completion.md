# 04: Earning Session, start to completion

**What to build:** A person can run an Earning Session end to end. Tapping an Earning Tag chip opens the Duration picker. Start switches Home to the full-screen green running takeover, which counts down to zero. When it reaches zero with the app open, a sound plays, the device vibrates where supported, "Time's up" shows the result (e.g. "Reading · +0:30"), and the Balance rises by the Duration. While the Session runs, it is pending: shown, but not in the Balance. The Stop button is shown but is wired up in 06.

Covers acceptance scenarios 1 and 2. See the spec's "Starting a Session", "Ending a Session" and Home "Running" sections.

**Blocked by:** 03 (Create Tags and Home chips)

**Status:** ready-for-agent

- [ ] Domain: a Session has a stable id, a Tag id, a start timestamp to the second, a Duration in whole minutes, and an end time set to `start + Duration` at Start (rule 7). This replaces the `stopped` flag in `src/domain/types.ts`; no Sessions are stored yet, so no migration is needed.
- [ ] Domain: one function gives a Session's state at a given time (running, completed or stopped), calculated from its end time and never stored (rule 11). Every caller uses it rather than comparing times itself.
- [ ] Domain: Duration must be 1–240 whole minutes (rule 8).
- [ ] Domain: start requires a non-archived Tag and a valid Duration, and is refused while another Session is running (rules 9–10).
- [ ] Domain: a Session whose end time has been reached is complete. Completed Earning Sessions add their full Duration to the Balance, and a Running Earning Session is pending and not counted (rules 15–16, 18). Unit-tested with an injected clock.
- [ ] Duration picker sheet: Tag name and "earns", presets 15 / 30 / 45 / 60, custom Duration with − / + in whole minutes clamped to 1–240, and a Start button.
- [ ] The last Duration used per Tag is stored and pre-selected; a never-used Tag defaults to 30.
- [ ] Running takeover: full screen in the Earning takeover color (`#1f6b4a`) with white text, bottom bar hidden; time remaining counting down every second (`m:ss` under an hour, `h:mm:ss` from an hour up, with the smaller font for `h:mm:ss`); a progress bar; the Tag name only; a 64px full-width Stop button. The Balance is not shown and no Tag chips are reachable.
- [ ] Reloading the app during a Session returns to the takeover with the correct time remaining.
- [ ] On reaching zero with the app open: short sound, vibration where supported, "Time's up" with "Reading · +0:30". One tap dismisses it, Home returns to idle, and the Balance has risen by the Duration.
- [ ] Scenarios 1 and 2 pass.
