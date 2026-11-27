import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiSearch, FiClock, FiArrowRight } from 'react-icons/fi'
import SEO from '../components/seo/SEO'
import PageHero from '../components/ui/PageHero'
import { posts, allTags, formatDate } from '../lib/content'

export default function BlogIndex() {
  const [tag, setTag] = useState('All')
  const [q, setQ] = useState('')
  const tags = useMemo(() => ['All', ...allTags()], [])

  const shown = useMemo(() => {
    const term = q.trim().toLowerCase()
    return posts.filter(
      (p) =>
        (tag === 'All' || p.tags.includes(tag)) &&
        (!term || [p.title, p.excerpt, p.targetKeyword, p.tags.join(' '), p.body].join(' ').toLowerCase().includes(term))
    )
  }, [tag, q])

  return (
    <>
      <SEO
        title="Blog | Healthcare AI, HIPAA and Voice Agent Engineering"
        description="Practical articles on building HIPAA-compliant AI voice agents, EMR/EHR integrations and healthcare software with React, Node.js, Python and Rails."
        path="/blog"
      />
      <PageHero eyebrow="Blog" title="Notes from building healthcare AI" subtitle="Practical, engineering-first articles on voice agents, integrations and compliance." />

      <section className="px-6 pb-24">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between mb-10">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by tag">
              {tags.map((t) => (
                <button
                  key={t}
                  onClick={() => setTag(t)}
                  aria-pressed={tag === t}
                  className="px-4 py-1.5 rounded-full text-sm font-heading font-semibold transition-all"
                  style={{
                    background: tag === t ? 'linear-gradient(135deg, #6C63FF, #00D4FF)' : 'rgba(255,255,255,0.05)',
                    color: tag === t ? '#fff' : '#A0A0A0',
                    border: tag === t ? 'none' : '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
            <label className="relative md:w-72">
              <span className="sr-only">Search articles</span>
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-textSecondary" size={16} />
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search articles"
                className="w-full pl-11 pr-4 py-2.5 rounded-xl text-sm font-body text-white placeholder:text-textSecondary outline-none focus:border-accent"
                style={{ background: 'rgba(26,26,26,0.8)', border: '1px solid rgba(255,255,255,0.1)' }}
              />
            </label>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {shown.map((p) => (
              <Link key={p.slug} to={`/blog/${p.slug}`} className="group rounded-3xl overflow-hidden glass-card glow-border flex flex-col">
                {p.coverImage && <img src={p.coverImage} alt="" loading="lazy" className="w-full aspect-[16/9] object-cover" />}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-3 text-xs font-body text-textSecondary mb-3">
                    <time dateTime={p.publishDate}>{formatDate(p.publishDate)}</time>
                    <span className="inline-flex items-center gap-1"><FiClock size={12} /> {p.readingTime} min read</span>
                  </div>
                  <h2 className="font-heading font-bold text-xl text-white mb-2 group-hover:text-accentAlt transition-colors">{p.title}</h2>
                  <p className="font-body text-sm text-textSecondary leading-relaxed mb-5 flex-1">{p.excerpt}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {p.tags.map((t) => <span key={t} className="skill-pill text-xs">{t}</span>)}
                  </div>
                  <span className="inline-flex items-center gap-2 font-heading font-semibold text-sm text-accent group-hover:gap-3 transition-all">Read article <FiArrowRight size={14} /></span>
                </div>
              </Link>
            ))}
          </div>
          {shown.length === 0 && (
            <p className="text-center text-textSecondary font-body py-16">No articles match your search. Try another tag or keyword.</p>
          )}
        </div>
      </section>
    </>
  )
}
