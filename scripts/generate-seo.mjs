// Runs before `vite build`: writes public/sitemap.xml and public/robots.txt from the published content.
import fs from 'node:fs'
import path from 'node:path'
import { ROOT, site, getRoutes } from './lib/routes.mjs'

const base = site.url.replace(/\/$/, '')
const routes = getRoutes()
const urls = routes
  .map(
    (r) =>
      `  <url>\n    <loc>${base}${r.path === '/' ? '/' : r.path}</loc>\n${r.lastmod ? `    <lastmod>${r.lastmod}</lastmod>\n` : ''}    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`
  )
  .join('\n')

fs.writeFileSync(
  path.join(ROOT, 'public/sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
)
fs.writeFileSync(path.join(ROOT, 'public/robots.txt'), `User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: ${base}/sitemap.xml\n`)
console.log(`[seo] sitemap.xml (${routes.length} urls) and robots.txt written`)
