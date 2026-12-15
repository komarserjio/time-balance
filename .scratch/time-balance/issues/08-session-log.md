# 08: Session Log

**What to build:** The Log screen shows the Session Log: all Sessions, newest first, grouped under day headings by the local day each Session started on, each day with its net total. Each row shows the Tag name (its current name), start time, and a signed Duration. A Running Session sits at the top with its time remaining, marked pending if it is an Earning Session. Any Session that isn't running can be deleted, with confirmation, which removes it from the Log and the Balance. There is no add and no edit.

Covers acceptance scenarios 7 and 8.

**Blocked by:** 05 (Spending Session and Debt)

**Status:** ready-for-agent

- [ ] Domain: a Session belongs to the local calendar day (device time zone) on which it started, and a Session crossing midnight is not split (rule 19). Unit-tested, including 23:50 + 45 min.
- [ ] Domain: a day's net total is its completed Earning Durations minus its Spending Durations (consistent with rule 15). Unit-tested.
- [ ] Domain: any non-running Session can be deleted, which removes it from the Balance. A Running Session can't be deleted (rule 13). Unit-tested.
- [ ] Log lists Sessions newest first under day headings (dates in the device locale), each with its net total.
- [ ] Rows show the Tag's current name, the start time in the device locale, and `+h:mm` / `−h:mm`. Stopped Spending Sessions appear like any other Spending Session.
- [ ] A Running Session is shown at the top with a live time remaining. A Running Earning Session is marked pending.
- [ ] Swiping or tapping a non-running row offers Delete, which asks for confirmation.
- [ ] Scenario 7: deleting a past Gaming Session removes it from the Log and raises the Balance by its Duration.
- [ ] Scenario 8: a Session that started at 23:50 and ran 45 min is listed under the day it started.
