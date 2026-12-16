// Builds the app for real and checks what GitHub Pages would serve: the web app
// manifest, the service worker and its registration. Lives beside vite.config.ts,
// not in src/, because it tests the build and needs Node (see tsconfig.node.json).
import { mkdtemp, readdir, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, relative } from 'node:path'
import { build } from 'vite'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

let outDir: string

beforeAll(async () => {
  outDir = await mkdtemp(join(tmpdir(), 'time-balance-build-'))
  await build({ mode: 'production', logLevel: 'silent', build: { outDir, emptyOutDir: true } })
}, 60_000)

afterAll(async () => {
  await rm(outDir, { recursive: true, force: true })
})

const read = (file: string) => readFile(join(outDir, file), 'utf8')
const indexHtml = () => read('index.html')
const manifest = async () => JSON.parse(await read('manifest.webmanifest'))
const serviceWorker = () => read('sw.js')

/** Every file in the build, as paths relative to its root. */
async function emittedFiles(): Promise<string[]> {
  const entries = await readdir(outDir, { recursive: true, withFileTypes: true })
  return entries
    .filter((e) => e.isFile())
    .map((e) => relative(outDir, join(e.parentPath, e.name)).split('\\').join('/'))
}

describe('web app manifest', () => {
  it('installs the app at the /time-balance/ sub-path', async () => {
    const m = await manifest()

    expect(m.name).toBe('Time Balance')
    expect(m.start_url).toBe('/time-balance/')
    expect(m.scope).toBe('/time-balance/')
    expect(m.display).toBe('standalone')
  })

  it('colours the system bars and splash with the dark theme background', async () => {
    const m = await manifest()

    // Android Chrome paints its navigation bar from theme_color, which can't follow
    // the system theme; dark matches how the app is used.
    expect(m.theme_color).toBe('#0e0e0e')
    expect(m.background_color).toBe('#0e0e0e')
  })

  it('lists 192 and 512 icons, including a maskable one, that exist in the build', async () => {
    const icons: { src: string; sizes: string; purpose?: string }[] = (await manifest()).icons

    expect(icons.map((i) => i.sizes)).toEqual(expect.arrayContaining(['192x192', '512x512']))
    expect(icons.some((i) => i.purpose?.split(' ').includes('maskable'))).toBe(true)
    const files = await emittedFiles()
    for (const icon of icons) expect(files).toContain(icon.src)
  })

  it('is linked from index.html with an Apple touch icon', async () => {
    const html = await indexHtml()

    expect(html).toContain('<link rel="manifest" href="/time-balance/manifest.webmanifest"')
    const touchIcon = html.match(/<link rel="apple-touch-icon"[^>]*href="\/time-balance\/([^"]+)"/)
    expect(touchIcon).not.toBeNull()
    expect(await emittedFiles()).toContain(touchIcon![1])
  })
})

describe('service worker', () => {
  it('precaches every file the build emits, so the app loads with no network', async () => {
    const sw = await serviceWorker()
    const precached = [...sw.matchAll(/url:\s*"([^"]+)"/g)].map((m) => m[1])
    const emitted = (await emittedFiles()).filter((f) => !/^(sw|workbox-[^/]+)\.js$/.test(f))

    expect(emitted).toContain('index.html')
    expect(precached.sort()).toEqual(emitted.sort())
  })

  it('serves index.html for any navigation, so a reload on any screen works offline', async () => {
    expect(await serviceWorker()).toMatch(/createHandlerBoundToURL\("index\.html"\)/)
  })

  it('takes over from the old version as soon as a new deploy is installed', async () => {
    const sw = await serviceWorker()

    expect(sw).toContain('skipWaiting()')
    expect(sw).toContain('clientsClaim()')
    expect(sw).toContain('cleanupOutdatedCaches()')
  })

  it('is registered by the app at the /time-balance/ scope, rechecking when the app returns to the foreground', async () => {
    const entry = (await indexHtml()).match(/<script type="module"[^>]*src="\/time-balance\/([^"]+)"/)
    expect(entry).not.toBeNull()
    const app = await read(entry![1])

    expect(app).toContain('/time-balance/sw.js')
    expect(app).toMatch(/scope:\s*["'`]\/time-balance\/["'`]/)
    expect(app).toContain('visibilitychange')
  })
})
