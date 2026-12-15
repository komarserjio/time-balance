import { isCompleted } from './session'
import type { SessionLog } from './types'

/**
 * The Balance in minutes at `now` (rule 15): completed Earning Sessions minus
 * all Spending Sessions, including the running one and stopped ones.
 * A Running Earning Session is pending and not counted. Archived tags count.
 */
export function balance(log: SessionLog, now: Date): number {
  const kindOf = new Map(log.tags.map((t) => [t.id, t.kind]))
  let total = 0
  for (const s of log.sessions) {
    const kind = kindOf.get(s.tagId)
    if (kind === 'spending') total -= s.durationMinutes
    else if (kind === 'earning' && isCompleted(s, now)) total += s.durationMinutes
  }
  return total
}
