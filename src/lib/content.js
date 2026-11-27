import { parseFrontmatter } from './frontmatter'

const serviceFiles = import.meta.glob('../content/services/*.md', { query: '?raw', import: 'default', eager: true })
const blogFiles = import.meta.glob('../content/blog/*.md', { query: '?raw', import: 'default', eager: true })

const fileSlug = (path) => path.split('/').pop().replace(/\.md$/, '')
const iso = (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v ? String(v) : '')

function load(files, normalise) {
  return Object.entries(files)
    .map(([path, raw]) => {
      const { data, body } = parseFrontmatter(raw)
      return normalise({ ...data, slug: data.slug || fileSlug(path) }, body)
    })
    .filter((item) => item.published)
}

export const words = (text) => (text.match(/\S+/g) || []).length
export const readingTime = (text) => Math.max(1, Math.round(words(text) / 220))

export const services = load(serviceFiles, (d, body) => ({
  ...d,
  order: Number(d.order ?? 100),
  faqs: Array.isArray(d.faqs) ? d.faqs : [],
  body,
})).sort((a, b) => a.order - b.order || a.title.localeCompare(b.title))

export const posts = load(blogFiles, (d, body) => ({
  ...d,
  publishDate: iso(d.publishDate),
  updatedDate: iso(d.updatedDate),
  tags: Array.isArray(d.tags) ? d.tags : [],
  body,
  readingTime: readingTime(body),
})).sort((a, b) => b.publishDate.localeCompare(a.publishDate))

export const getService = (slug) => services.find((s) => s.slug === slug)
export const getPost = (slug) => posts.find((p) => p.slug === slug)
export const allTags = () => [...new Set(posts.flatMap((p) => p.tags))].sort((a, b) => a.localeCompare(b))

export const relatedPosts = (post, limit = 3) =>
  posts
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({ p, score: p.tags.filter((t) => post.tags.includes(t)).length + (p.relatedServiceSlug && p.relatedServiceSlug === post.relatedServiceSlug ? 2 : 0) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.p)

export const postsForService = (slug) => posts.filter((p) => p.relatedServiceSlug === slug)

export function slugify(text) {
  return String(text).toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-')
}

// "## Heading" / "### Heading" lines (outside code fences) for the table of contents
export function headingsOf(markdown) {
  const out = []
  let fence = false
  for (const line of markdown.split('\n')) {
    if (/^```/.test(line)) fence = !fence
    if (fence) continue
    const m = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line)
    if (m) out.push({ level: m[1].length, text: m[2].replace(/[*_`]/g, ''), id: slugify(m[2].replace(/[*_`]/g, '')) })
  }
  return out
}

export const formatDate = (iso) =>
  iso ? new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : ''
