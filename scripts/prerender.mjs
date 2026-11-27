// Post-build pre-render: serves dist/, opens every route in headless Chromium and saves the rendered HTML
// (full content + <head> metadata + JSON-LD) next to it. Real pages for crawlers; the SPA still takes over in browsers.
// If the browser is unavailable the script warns and exits 0, so a deploy never fails: the site then works as a normal SPA.
import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import { ROOT, getRoutes } from './lib/routes.mjs'

const DIST = path.join(ROOT, 'dist')
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.xml': 'application/xml', '.txt': 'text/plain', '.woff2': 'font/woff2' }

if (!fs.existsSync(path.join(DIST, 'index.html'))) {
  console.error('[prerender] dist/index.html missing: run `vite build` first')
  process.exit(1)
}
const shell = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8') // untouched app shell, kept for the SPA fallback

// static server that always answers with the app shell for unknown paths (like Netlify's fallback)
const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0])
  let file = path.join(DIST, url)
  if (!file.startsWith(DIST)) return res.writeHead(403).end()
  if (fs.existsSync(file) && fs.statSync(file).isFile() && !url.endsWith('/index.html') && url !== '/') {
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' })
    return fs.createReadStream(file).pipe(res)
  }
  res.writeHead(200, { 'Content-Type': 'text/html' }).end(shell)
})

// 1) Playwright's own Chromium (your laptop, GitHub Actions)
// 2) @sparticuz/chromium: a Chromium build made for serverless Linux (Vercel's build machines have no browser installed)
async function launchBrowser(chromium) {
  const reasons = []
  try {
    return await chromium.launch()
  } catch (e) {
    reasons.push('playwright chromium: ' + e.message.split('\n')[0])
  }
  try {
    const sparticuz = (await import('@sparticuz/chromium')).default
    const browser = await chromium.launch({ executablePath: await sparticuz.executablePath(), args: sparticuz.args, headless: true })
    console.log('[prerender] using @sparticuz/chromium')
    return browser
  } catch (e) {
    reasons.push('@sparticuz/chromium: ' + e.message.split('\n')[0])
  }
  console.warn('[prerender] could not start any browser, skipping. Site still works as a plain SPA.')
  reasons.forEach((r) => console.warn('[prerender]   - ' + r))
  return null
}

async function main() {
  let chromium
  try {
    ;({ chromium } = await import('playwright'))
  } catch {
    console.warn('[prerender] playwright is not installed: skipping (site works as a plain SPA)')
    return
  }
  await new Promise((r) => server.listen(0, '127.0.0.1', r))
  const origin = `http://127.0.0.1:${server.address().port}`

  const browser = await launchBrowser(chromium)
  if (!browser) return

  // reduced motion => no 3D canvas / smooth-scroll in the snapshot, and animations rest in their final state
  const context = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1280, height: 900 } })
  const routes = [...getRoutes().map((r) => r.path), '/__404__']
  let ok = 0

  for (const route of routes) {
    const page = await context.newPage()
    try {
      // 'load' (not 'networkidle'): the homepage keeps the sample-call audio stream open
      await page.goto(origin + route, { waitUntil: 'load', timeout: 45000 })
      await page.waitForSelector('main h1, main h2', { timeout: 15000 })
      await page.waitForTimeout(1500)
      let html = await page.content()
      html = '<!DOCTYPE html>' + html.replace(/^<!DOCTYPE html>/i, '')
      const out = route === '/' ? path.join(DIST, 'index.html') : route === '/__404__' ? path.join(DIST, '404.html') : path.join(DIST, route, 'index.html')
      fs.mkdirSync(path.dirname(out), { recursive: true })
      fs.writeFileSync(out, html)
      ok++
      console.log(`[prerender] ${route === '/__404__' ? '404.html' : route}`)
    } catch (e) {
      console.warn(`[prerender] FAILED ${route}: ${e.message.split('\n')[0]}`)
    } finally {
      await page.close()
    }
  }
  await browser.close()
  console.log(`[prerender] ${ok}/${routes.length} pages written to dist/`)
  if (ok < routes.length) process.exitCode = 0
}

main().finally(() => server.close())
