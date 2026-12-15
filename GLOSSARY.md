# Time Balance

A personal time tracker where time spent on worthwhile activities earns time that can then be spent on indulgent ones.

## Language

### Activities

**Tag**:
A named activity (e.g. Reading, Gaming) that is either an Earning tag or a Spending tag, never both.
_Avoid_: Category, activity type, label

**Earning tag**:
A Tag whose Sessions add their Duration to the Balance.
_Avoid_: Good activity, productive tag

**Spending tag**:
A Tag whose Sessions subtract their Duration from the Balance.
_Avoid_: Bad activity, reward tag

**Archived tag**:
A Tag that can no longer be picked for new Sessions but whose past Sessions remain in the Session Log and the Balance.
_Avoid_: Deleted tag, hidden tag

### Time

**Session**:
One uninterrupted countdown of a single Tag, from its Duration down to zero. It earns or spends depending on its Tag, and it either completes or is stopped.
_Avoid_: Entry, record, log item, pomodoro

**Duration**:
The length of a Session, chosen when it starts and never changed afterwards. It is always the amount a Session earns or spends; there is no partial amount.
_Avoid_: Planned length, elapsed time, target

**End time**:
The moment a Session stops running. At Start it is the start plus the Duration. Stopping a Spending Session moves it to the moment of Stop. It never changes the amount earned or spent, which is always the Duration.
_Avoid_: Finish time, stop time

**Running Session**:
A Session that has started and has neither completed nor been stopped. At most one exists at any moment, and while it runs no other Session can start.
_Avoid_: Active timer, current timer

**Completed Session**:
A Session whose countdown reached zero. It earns or spends its full Duration.
_Avoid_: Finished pomodoro, done session

**Stopped Session**:
A Spending Session ended by Stop before it reached zero. It still spends its full Duration and appears in the Session Log like any other Spending Session, but it never shows "Time's up" or a "finished while away" note. There are no stopped Earning Sessions: they are discarded.
_Avoid_: Cancelled session, aborted session

**Stop**:
To end a Running Session before it reaches zero. A stopped Earning Session is discarded and earns nothing. A stopped Spending Session still spends its full Duration, and its End time moves to the moment of Stop.
_Avoid_: Cancel, abort, pause

**Earn**:
To add time to the Balance with a Session of an Earning tag. Always 1:1 with the Session's Duration.
_Avoid_: Accumulate, gain

**Spend**:
To subtract time from the Balance with a Session of a Spending tag. Always 1:1 with the Session's Duration.
_Avoid_: Use, consume

**Balance**:
All earned time minus all spent time, across all history. It may be negative, and it never resets or expires.
_Avoid_: Credit, bank, budget

**Debt**:
A negative Balance: more time has been spent than earned.
_Avoid_: Overdraft, deficit

**Session Log**:
The full history of Sessions, which is the only source of the Balance.
_Avoid_: History, journal, timeline
