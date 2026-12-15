# 05: Spending Session and Debt

**What to build:** A person can spend time. Tapping a Spending Tag opens the Duration picker, which also shows the current Balance and, when the chosen Duration is more than the Balance, the warning "This goes 0:25 into Debt." Starting is still allowed. Start takes the full Duration off the Balance at once and shows the burnt-orange running takeover (never red, even in Debt). When the Balance is negative, Home reads "You owe **0:25**. Go earn it back." with the number in the Debt color and no minus sign.

Covers acceptance scenario 3.

**Blocked by:** 04 (Earning Session, start to completion)

**Status:** ready-for-agent

- [ ] Domain: all Spending Sessions count against the Balance, including the Running one, from the moment they start (rules 15–16). Unit-tested.
- [ ] Domain: the Balance can go negative and never resets (rule 17). Unit-tested.
- [ ] Picker for a Spending Tag: "spends", the current Balance, and the same presets 15 / 30 / 45 / 60 (no "All" option).
- [ ] When the chosen Duration is more than the Balance, the picker shows "This goes h:mm into Debt." in the Debt color. Start stays enabled.
- [ ] Running takeover uses the Spending color (`#a14f17`), the same in both themes and regardless of Debt.
- [ ] Completing a Spending Session with the app open shows "Time's up" with a negative result (e.g. "Gaming · −0:45") and doesn't change the Balance again.
- [ ] Home idle in Debt: "You owe **h:mm**. Go earn it back.", with the number in the Debt color and no minus sign. Large values use the `Nd Nh` format.
- [ ] Scenario 3 passes.
