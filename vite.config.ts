/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// Served from GitHub Pages at https://komarserjio.github.io/time-balance/
const base = '/time-balance/'

export default defineConfig({
  base,
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      // Registered from src/pwa/registerServiceWorker.ts.
      injectRegister: false,
      // The glob below already precaches every file in dist, icons included.
      includeManifestIcons: false,
      manifest: {
        name: 'Time Balance',
        short_name: 'Time Balance',
        description: 'Earn time with focused Sessions, spend it on fun ones.',
        lang: 'en',
        start_url: base,
        scope: base,
        display: 'standalone',
        // One colour only: Android Chrome paints its navigation bar from theme_color and
        // can't follow the system theme. Dark, the dark theme's --bg, matches how the
        // app is used. In the browser, the theme-color metas in index.html still follow it.
        theme_color: '#0e0e0e',
        background_color: '#0e0e0e',
        icons: [
          { src: 'pwa-64x64.png', sizes: '64x64', type: 'image/png' },
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'maskable-icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Same service worker in tests as in the deployed build.
        mode: 'production',
        // Everything the build emits, so new screens and assets work offline untouched.
        globPatterns: ['**/*'],
        // The plugin adds the manifest to the precache itself.
        globIgnores: ['manifest.webmanifest'],
        navigateFallback: 'index.html',
        cleanupOutdatedCaches: true,
        // A new deploy takes over at once and open pages reload into it, so an old
        // page never asks for files the new deploy no longer has.
        skipWaiting: true,
        clientsClaim: true,
      },
    }),
  ],
  test: {
    environment: 'node',
  },
})
