import { registerSW } from 'virtual:pwa-register'

/**
 * Registers the offline service worker (scope /time-balance/, from Vite's base).
 *
 * An installed app on iOS often resumes from the background without a page load,
 * so the browser never looks for a new deploy. Checking whenever the app comes
 * back to the foreground fixes that. When a new version takes over, the page
 * reloads into it; that is safe mid-Session because Sessions live in IndexedDB
 * as start and end times.
 */
export function registerServiceWorker(): void {
  registerSW({
    immediate: true,
    onRegisteredSW(_url, registration) {
      if (!registration) return
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && navigator.onLine) void registration.update()
      })
    },
  })
}
