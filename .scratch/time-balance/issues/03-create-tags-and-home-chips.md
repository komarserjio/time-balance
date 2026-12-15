# 03: Create Tags and Home chips

**What to build:** A person can create Tags and see them on Home. On the Tags screen they create a Tag with a name and a kind (Earning or Spending) and can rename it. On Home, a single horizontal, scrolling row of Tag chips sits above the bottom bar: every non-archived Tag, Earning Tags first, each with a dot in its kind's color. When no Tags exist, the chip row is replaced by an empty state that adds the starter set in one tap or leads to creating a Tag. Tapping a chip does nothing yet (the Duration picker arrives in 04).

**Blocked by:** 02 (Installable offline PWA)

**Status:** ready-for-agent

- [ ] Domain: a Tag has a stable id, a name and a kind `earning` | `spending` (rule 1).
- [ ] Domain: names are non-empty after trimming, and two non-archived Tags can't share a name, case-insensitive (rule 2). Unit-tested.
- [ ] Domain: a Tag can be renamed at any time, subject to rule 2 (rule 3). Unit-tested.
- [ ] Tags screen lists Tags grouped by kind, with a form to create a Tag (name + kind) and a way to rename one. Validation errors are shown.
- [ ] Tags are persisted through the repository and survive a reload.
- [ ] New Tags get UUID ids (carried over from ticket 01, which had nothing to create yet).
- [ ] Home shows the chip row: Earning Tags first, then Spending, each with its kind's dot color. Chips are 52px-tall pills, and the row scrolls horizontally.
- [ ] Home empty state (no Tags): one tap adds the starter set (Earning: Reading, Training, Learning; Spending: Gaming, Scrolling), or the person can go create a Tag.
- [ ] Starter-set Tags are ordinary Tags afterwards (renameable like any other).
