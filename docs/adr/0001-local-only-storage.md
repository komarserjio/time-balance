# Local-only storage, no accounts

The first version keeps all data on the device, in the browser's IndexedDB, with no backend, no accounts and no sync. The app is single-person, and a server would add auth, hosting and privacy work before the core idea (earn time, spend time) is even proven. Syncing across devices is deferred until the native apps arrive and will be its own decision.

## Consequences

- There is no backup in the proof of concept: no export or import. If the browser wipes its storage, the Session Log is lost. This risk is accepted for now and reduced by asking the browser for persistent storage on first launch.
- A user's data on phone and laptop are separate, unrelated Session Logs.
- When sync arrives, the existing local data must be migratable into it, so Sessions carry stable unique ids and the stored data carries a schema version from day one.
