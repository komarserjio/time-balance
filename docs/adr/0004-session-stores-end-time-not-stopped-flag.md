# A Session stores its end time, not a stopped flag

A Session stores its start, its Duration and its end time. At Start the end time is `start + Duration`. Stopping a Spending Session sets it to the moment of Stop, and nothing else ever changes it. A Session's state is always calculated from the end time and the current time, never stored: it is Running until its end time, and after that it is Completed if the end time is still `start + Duration`, or Stopped if it is earlier. The amount earned or spent is always the Duration, never the time between start and end.

We first stored a `stopped` boolean instead. Ticket 01's review found that the completion check ignored it, so a stopped Session would have counted as Running until its planned end, keeping the takeover up and blocking the next Start, and as Completed after that. With an end time, "is it running?" is one comparison that every Session answers the same way, and a check can't forget to look at the stop.

## Considered Options

- **Keep the `stopped` flag**: the smallest record, but every state check has to combine the flag with the time. Forgetting to is exactly the bug the review found.
- **Store the state (`running` / `completed` / `stopped`)**: nothing runs when a Session reaches zero with the app closed ([ADR-0003](0003-no-end-alert-when-app-is-closed.md)), so a stored `completed` would be stale until a cleanup pass rewrote it. The code would still need the time check, and two answers could disagree.
- **Spending Sessions can't be stopped**: no field needed, but quitting Gaming early would block starting anything else until its planned end, up to 240 minutes.
- **Stopping a Spending Session discards it**, like Earning: no field needed, but it turns Stop into a refund and drops the rule that spent time stays spent.
- **Shorten the Duration, or move the start, on Stop**: breaks "spends its full Duration", or corrupts the start time that the Session Log and day grouping use.

## Consequences

- The end time and the Duration must never be confused. The Balance and the Session Log always use the Duration.
- An end time only ever moves earlier, and only once, at Stop. Nothing extends a Session.
- Setting the device clock back to before a stopped Session's end time makes it count as Running again until that time comes round. This is accepted: it's rare, it corrects itself, and a Session that hasn't been stopped already depends on the clock in the same way.
- The actual stop time is now on record for free, although nothing in v1 shows it.
- No migration is needed: the switch happens in ticket 04, before any Session has been stored.
