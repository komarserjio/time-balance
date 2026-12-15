import { describe, expect, it } from 'vitest'
import { balance } from './balance'
import type { Session, Tag } from './types'

const now = new Date('2026-12-15T12:00:00Z')
const minutesAgo = (m: number) => now.getTime() - m * 60_000

const reading: Tag = { id: 'reading', name: 'Reading', kind: 'earning', archived: false }
const gaming: Tag = { id: 'gaming', name: 'Gaming', kind: 'spending', archived: false }

const session = (tag: Tag, startedAt: number, durationMinutes: number, stopped = false): Session => ({
  id: `${tag.id}-${startedAt}`,
  tagId: tag.id,
  startedAt,
  durationMinutes,
  stopped,
})

describe('balance', () => {
  it('is zero for an empty Session Log', () => {
    expect(balance({ tags: [], sessions: [] }, now)).toBe(0)
  })

  it('adds the Duration of a Completed Earning Session', () => {
    const log = { tags: [reading], sessions: [session(reading, minutesAgo(60), 30)] }
    expect(balance(log, now)).toBe(30)
  })

  it('does not count a Running Earning Session (it is pending)', () => {
    const log = { tags: [reading], sessions: [session(reading, minutesAgo(10), 30)] }
    expect(balance(log, now)).toBe(0)
  })

  it('takes off every Spending Session in full: completed, running and stopped', () => {
    const log = {
      tags: [reading, gaming],
      sessions: [
        session(reading, minutesAgo(300), 120),
        session(gaming, minutesAgo(150), 30), // completed
        session(gaming, minutesAgo(100), 45, true), // stopped after a few minutes
        session(gaming, minutesAgo(5), 15), // running
      ],
    }
    expect(balance(log, now)).toBe(120 - 30 - 45 - 15)
  })
})
