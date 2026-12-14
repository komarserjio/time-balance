# No end-of-Session alert while the app is closed

Sessions count down and end on their own at zero, but in the proof of concept the app alerts you only while it is open: a sound and an on-screen "Time's up". A web app with no server can't reliably notify you while it is closed or the phone is locked, especially on iOS, where web push needs a push server. That would reverse [ADR-0001](0001-local-only-storage.md). We accept the gap: a Session that ends while the app is closed is still recorded correctly, ending exactly at its planned end, and the app reports it the next time you open it. Real alerts arrive with the native apps.

## Considered Options

- **A small push server**: rejected for now because it brings back the backend, accounts and hosting that ADR-0001 avoids.
