# 02: Installable offline PWA

**What to build:** Right after the shell exists, the deployed app becomes an installable PWA that works fully offline, so every later ticket ships into an app that is already installable and offline-capable. Opening the installed app in airplane mode loads the shell, shows the Balance read from IndexedDB, and reloading on any screen works. Everything is scoped to the GitHub Pages sub-path `/time-balance/`.

Covers the install-and-offline part of acceptance scenario 10. No Tags or Sessions exist yet; the full scenario, with real data, is re-checked in 09.

**Blocked by:** 01 (Walking skeleton, deployed)

**Status:** ready-for-agent

- [ ] A web app manifest with name, icons (including maskable and Apple touch icons), theme/background colors, and `start_url` and `scope` set to the `/time-balance/` sub-path.
- [ ] A service worker, scoped to the sub-path, caches the app shell so the app loads with no network.
- [ ] A new deploy is picked up by the service worker (no installed app stuck on an old version forever).
- [ ] The app is installable from mobile Safari and Chrome.
- [ ] The service worker setup caches whatever the build emits, so later tickets' new screens and assets work offline without touching it again.
- [ ] In airplane mode, the installed app opens from the home screen and shows Home with the Balance read from IndexedDB.
- [ ] Reloading on Home, Log and Tags, online or offline, gives no 404.
- [ ] Verified on a real phone against `https://komarserjio.github.io/time-balance/`: install, airplane mode, open from the home screen → the app loads.
