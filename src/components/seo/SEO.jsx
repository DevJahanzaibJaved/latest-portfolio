import { Helmet } from 'react-helmet-async'
import site from '../../../site.config.json'

const abs = (p) => (/^https?:\/\//.test(p) ? p : `${site.url.replace(/\/$/, '')}${p.startsWith('/') ? p : `/${p}`}`)

// Per-page head tags: title, description, canonical, OpenGraph, Twitter, JSON-LD.
export default function SEO({ title, description, path = '/', image, type = 'website', jsonLd = [], noindex = false, publishedTime, modifiedTime, tags = [] }) {
  const url = abs(path === '/' ? '/' : path.replace(/\/$/, ''))
  const img = abs(image || site.defaultImage)
  const graphs = (Array.isArray(jsonLd) ? jsonLd : [jsonLd]).filter(Boolean)

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex, follow" />}

      <meta property="og:site_name" content={site.name} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={img} />
      {type === 'article' && publishedTime && <meta property="article:published_time" content={publishedTime} />}
      {type === 'article' && modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}
      {type === 'article' && tags.map((t) => <meta key={t} property="article:tag" content={t} />)}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={img} />

      {graphs.map((g, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify(g)}</script>
      ))}
    </Helmet>
  )
}

export { abs }
