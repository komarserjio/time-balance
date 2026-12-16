# 02: Installable offline PWA

**What to build:** Right after the shell exists, the deployed app becomes an installable PWA that works fully offline, so every later ticket ships into an app that is already installable and offline-capable. Opening the installed app in airplane mode loads the shell, shows the Balance read from IndexedDB, and reloading on any screen works. Everything is scoped to the GitHub Pages sub-path `/time-balance/`.

Covers the install-and-offline part of acceptance scenario 10. No Tags or Sessions exist yet; the full scenario, with real data, is re-checked in 09.

**Blocked by:** 01 (Walking skeleton, deployed)

**Status:** ready-for-human

- [x] A web app manifest with name, icons (including maskable and Apple touch icons), theme/background colors, and `start_url` and `scope` set to the `/time-balance/` sub-path.
- [x] A service worker, scoped to the sub-path, caches the app shell so the app loads with no network.
- [x] A new deploy is picked up by the service worker (no installed app stuck on an old version forever).
- [ ] The app is installable from mobile Safari and Chrome.
- [x] The service worker setup caches whatever the build emits, so later tickets' new screens and assets work offline without touching it again.
- [x] In airplane mode, the installed app opens from the home screen and shows Home with the Balance read from IndexedDB.
- [x] Reloading on Home, Log and Tags, online or offline, gives no 404.
- [x] Verified on a real phone against `https://komarserjio.github.io/time-balance/`: install, airplane mode, open from the home screen → the app loads.

## Comments

**2026-12-15:** Implemented with vite-plugin-pwa (Workbox `generateSW`). `pwa.test.ts` builds the app and checks the manifest, that the service worker precaches exactly the files the build emits, and its scope and registration. Icons are generated from `public/icon.svg` with `npm run icons`.

New deploys: the app checks for a new service worker on every launch and whenever it returns to the foreground (an installed iOS app often resumes without a page load). The new worker takes over at once and the open page reloads into it. That is safe mid-Session, because Sessions are stored as start and end times.

Checked locally in a browser against `vite preview`: the service worker activates at `/time-balance/` and precaches all 12 files. With the server stopped, Home shows the Balance from IndexedDB, and reloading `#/log` and `#/tags` works. A rebuilt "deploy" was picked up, and the open page reloaded into it.

Left for a human, after this is pushed and deployed: install from mobile Safari and Chrome, turn on airplane mode, open from the home screen. The three unticked boxes cover this.

**2026-12-16:** Phone check on Android: offline works. The only problem was a light strip under the gesture handle. Android Chrome paints its navigation bar from the manifest's `theme_color`, which can't follow the system theme. Both manifest colours are now the dark `#0e0e0e`, because the app is used in dark mode. In light mode the navigation bar and launch splash are dark. Install from mobile Safari is not checked yet.
