import type { Session, SessionLog, Tag } from '../domain'
import { openDatabase, promisify, STORES } from './db'

/** The app's only way to read and write stored data. The domain never sees IndexedDB. */
export interface Repository {
  loadSessionLog(): Promise<SessionLog>
}

export async function openRepository(factory?: IDBFactory): Promise<Repository> {
  const db = await openDatabase(factory)
  return {
    async loadSessionLog() {
      const tx = db.transaction([STORES.tags, STORES.sessions], 'readonly')
      const [tags, sessions] = await Promise.all([
        promisify(tx.objectStore(STORES.tags).getAll() as IDBRequest<Tag[]>),
        promisify(tx.objectStore(STORES.sessions).getAll() as IDBRequest<Session[]>),
      ])
      return { tags, sessions }
    },
  }
}

/**
 * Ask the browser not to evict our data (ADR-0001). Called on every launch:
 * once granted it's a no-op, and a refusal needs no UI.
 */
export async function requestPersistentStorage(): Promise<void> {
  try {
    if (!navigator.storage?.persisted || !navigator.storage.persist) return
    if (await navigator.storage.persisted()) return
    await navigator.storage.persist()
  } catch {
    // Refused or unsupported: nothing to do.
  }
}
