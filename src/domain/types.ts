export type TagKind = 'earning' | 'spending'

export interface Tag {
  id: string
  name: string
  kind: TagKind
  archived: boolean
}

export interface Session {
  id: string
  tagId: string
  /** Start time, to the second, in epoch milliseconds. */
  startedAt: number
  /** Whole minutes, 1–240. */
  durationMinutes: number
  stopped: boolean
}

/** Everything the domain needs to compute the Balance: plain data, no storage. */
export interface SessionLog {
  tags: Tag[]
  sessions: Session[]
}
