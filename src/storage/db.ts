/**
 * IndexedDB schema. The database version is the stored schema version
 * (ADR-0001): bump SCHEMA_VERSION and add a step to `migrations` to change it.
 */
export const DB_NAME = 'time-balance'
export const SCHEMA_VERSION = 1

export const STORES = {
  tags: 'tags',
  sessions: 'sessions',
  /** The last Duration used per Tag, keyed by tagId. */
  lastDurations: 'lastDurations',
} as const

type Migration = (db: IDBDatabase) => void

/** migrations[n] upgrades a database at version n to version n + 1. */
const migrations: Migration[] = [
  (db) => {
    db.createObjectStore(STORES.tags, { keyPath: 'id' })
    const sessions = db.createObjectStore(STORES.sessions, { keyPath: 'id' })
    sessions.createIndex('byTag', 'tagId')
    db.createObjectStore(STORES.lastDurations, { keyPath: 'tagId' })
  },
]

export function openDatabase(factory: IDBFactory = indexedDB): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = factory.open(DB_NAME, SCHEMA_VERSION)
    request.onupgradeneeded = (event) => {
      for (let v = event.oldVersion; v < SCHEMA_VERSION; v++) migrations[v](request.result)
    }
    request.onsuccess = () => {
      const db = request.result
      // Let a newer version (another tab after a deploy) upgrade instead of blocking it.
      db.onversionchange = () => db.close()
      resolve(db)
    }
    request.onerror = () => reject(request.error)
    request.onblocked = () => reject(new Error('Database upgrade blocked by another open tab'))
  })
}

export function promisify<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}
