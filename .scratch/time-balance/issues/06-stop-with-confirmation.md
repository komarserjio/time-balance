# 06: Stop with confirmation

**What to build:** A person can stop the Running Session from the takeover. Stop always asks first. Stopping an Earning Session discards it completely: it earns nothing and leaves no trace. Stopping a Spending Session marks it stopped: it still spends its full Duration and stays in the Session Log. After this ticket Home is visually complete, so the temporary prototype is removed from `main`.

Covers acceptance scenarios 4 and 5.

**Blocked by:** 05 (Spending Session and Debt)

**Status:** ready-for-agent

- [ ] Domain: stopping a Running Earning Session removes it entirely. Stopping a Running Spending Session sets its stopped flag and keeps its full Duration in the Balance (rule 12). Only the Running Session can be stopped. Unit-tested.
- [ ] Stop opens a confirmation. Earning: "Stop Reading? You'll earn nothing." Spending: "Stop Gaming? The full 0:45 is still spent."
- [ ] On the takeover, the confirmation's explanation is white like its title (not muted). Its Stop button is white text with a white outline (not red), and "Keep going" is the solid white primary button.
- [ ] "Keep going" returns to the countdown unchanged. Confirming returns Home to idle, and no "Time's up" is shown.
- [ ] Scenario 4: stopping a Gaming 45 Session after 5 min keeps the Balance at `−0:25`, and the stored Session remains, marked stopped.
- [ ] Scenario 5: stopping a Reading 30 Session after 20 min earns nothing, and no Reading Session remains stored.
- [ ] Delete the `prototypes/` directory and remove the spec's link to the Home prototype (the design history stays on the `design/v1-spec` branch).
- [ ] Domain: a stopped Session is never a Completed Session, even after its planned end has passed. The domain's completion check honours the `stopped` flag (gap found in ticket 01's review). Unit-tested.
