import { defineConfig, minimal2023Preset } from '@vite-pwa/assets-generator/config'

// Regenerates the PNG icons in public/ from public/icon.svg: npm run icons
export default defineConfig({
  headLinkOptions: { preset: '2023' },
  preset: {
    ...minimal2023Preset,
    maskable: { ...minimal2023Preset.maskable, resizeOptions: { background: '#fafaf7' } },
    apple: { ...minimal2023Preset.apple, resizeOptions: { background: '#fafaf7' } },
  },
  images: ['public/icon.svg'],
})
