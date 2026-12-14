# React PWA now, with a framework-free domain core

The first version is a mobile-first React + Vite web app, installable as a PWA. All domain rules (Balance, Sessions, the no-overlap and single-Running-Session invariants, Tag archiving) live in a framework-free TypeScript module with no React, DOM or storage imports, so future native apps can reuse it.

## Considered Options

- **Expo / React Native with web output**: one codebase for web and native, rejected because it gives a weaker web result and a heavier toolchain while the only target today is the web.
- **React + Vite PWA with a portable core** (chosen): the best web experience at the lowest cost now. Native apps reuse the domain logic instead of the UI.
