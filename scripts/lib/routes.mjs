// Shared by the sitemap and pre-render scripts: reads the Markdown content straight from disk.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { load as loadYaml } from 'js-yaml'

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
export const site = JSON.parse(fs.readFileSync(path.join(ROOT, 'site.config.json'), 'utf8'))

const iso = (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v ? String(v) : '')

function readCollection(dir) {
  const full = path.join(ROOT, 'src/content', dir)
  if (!fs.existsSync(full)) return []
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const raw = fs.readFileSync(path.join(full, f), 'utf8')
      const m = /^﻿?---\r?\n([\s\S]*?)\r?\n---/.exec(raw)
      const data = m ? loadYaml(m[1]) || {} : {}
      return { ...data, slug: data.slug || f.replace(/\.md$/, ''), file: f }
    })
    .filter((d) => d.published)
}

export function getRoutes() {
  const services = readCollection('services')
  const blog = readCollection('blog')
  return [
    { path: '/', changefreq: 'monthly', priority: '1.0' },
    { path: '/services', changefreq: 'monthly', priority: '0.9' },
    ...services.map((s) => ({ path: `/services/${s.slug}`, lastmod: iso(s.updatedDate), changefreq: 'monthly', priority: '0.8' })),
    { path: '/blog', changefreq: 'weekly', priority: '0.7' },
    ...blog.map((p) => ({ path: `/blog/${p.slug}`, lastmod: iso(p.updatedDate) || iso(p.publishDate), changefreq: 'monthly', priority: '0.6' })),
  ]
}
