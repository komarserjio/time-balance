/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Served from GitHub Pages at https://komarserjio.github.io/time-balance/
export default defineConfig({
  base: '/time-balance/',
  plugins: [react()],
  test: {
    environment: 'node',
  },
})
