import type { Session } from './types'

/** When the Session reaches zero, in epoch milliseconds. */
export const endsAt = (s: Session): number => s.startedAt + s.durationMinutes * 60_000

/** A Session whose end time has passed is complete (rule 11). Nothing is stored. */
export const isCompleted = (s: Session, now: Date): boolean => endsAt(s) <= now.getTime()
