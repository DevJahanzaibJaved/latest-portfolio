import { Link, useParams } from 'react-router-dom'
import { FiCheck, FiAlertTriangle, FiZap, FiArrowRight } from 'react-icons/fi'
import SEO from '../components/seo/SEO'
import { serviceSchema } from '../components/seo/schemas'
import Markdown from '../components/ui/Markdown'
import Faq from '../components/ui/Faq'
import CtaBlock from '../components/ui/CtaBlock'
import NotFound from './NotFound'
import { getService, postsForService, formatDate } from '../lib/content'

// The Markdown body is split on "## " headings. Sections titled Problem / Solution /
// Deliverables / Tech stack get dedicated designs; every other section renders as normal prose.
function splitBody(body) {
  const parts = body.split(/^## +/m)
  const intro = parts.shift().trim()
  const sections = parts.map((p) => {
    const nl = p.indexOf('\n')
    return { title: p.slice(0, nl).trim(), content: p.slice(nl + 1).trim() }
  })
  return { intro, sections }
}
const bullets = (md) => md.split('\n').map((l) => /^\s*[-*]\s+(.*)$/.exec(l)?.[1]).filter(Boolean)
const kind = (t) => (/problem|challenge/i.test(t) ? 'problem' : /solution|approach/i.test(t) ? 'solution' : /deliverable|what you get|included/i.test(t) ? 'deliverables' : /tech|stack|tool/i.test(t) ? 'stack' : 'prose')

export default function ServiceDetail() {
  const { slug } = useParams()
  const s = getService(slug)
  if (!s) return <NotFound />

  const { intro, sections } = splitBody(s.body)
  const problem = sections.find((x) => kind(x.title) === 'problem')
  const solution = sections.find((x) => kind(x.title) === 'solution')
  const rest = sections.filter((x) => x !== problem && x !== solution)
  const articles = postsForService(s.slug)

  return (
    <>
      <SEO title={s.metaTitle} description={s.metaDescription} path={`/services/${s.slug}`} jsonLd={serviceSchema(s)} />

      <header className="pt-36 pb-14 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm font-body text-textSecondary">
            <Link to="/" className="hover:text-white">Home</Link> <span className="mx-2">/</span> <Link to="/services" className="hover:text-white">Services</Link>
          </nav>
          <h1 className="font-heading font-bold text-4xl sm:text-5xl leading-[1.1] mb-5 text-white">
            {s.heroHeadline || s.title}
          </h1>
          <p className="font-body text-lg text-textSecondary max-w-2xl mx-auto mb-8">{s.heroSubheadline}</p>
          {s.ctaText && (
            <Link to={s.ctaLink || '/#projects'} className="btn-primary text-base">
              {s.ctaText} <FiArrowRight size={18} />
            </Link>
          )}
        </div>
      </header>

      <div className="px-6 pb-24">
        <div className="max-w-5xl mx-auto space-y-14">
          {intro && <div className="max-w-3xl mx-auto"><Markdown className="prose-lg">{intro}</Markdown></div>}

          {(problem || solution) && (
            <section className="grid md:grid-cols-2 gap-6">
              {problem && (
                <div className="rounded-3xl p-7" style={{ background: 'rgba(236,72,153,0.06)', border: '1px solid rgba(236,72,153,0.3)' }}>
                  <div className="flex items-center gap-3 mb-4 font-heading font-bold text-xl text-white">
                    <span className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(236,72,153,0.18)', color: '#EC4899' }}><FiAlertTriangle size={18} /></span>
                    {problem.title}
                  </div>
                  <Markdown>{problem.content}</Markdown>
                </div>
              )}
              {solution && (
                <div className="rounded-3xl p-7" style={{ background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.3)' }}>
                  <div className="flex items-center gap-3 mb-4 font-heading font-bold text-xl text-white">
                    <span className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(16,185,129,0.18)', color: '#10B981' }}><FiZap size={18} /></span>
                    {solution.title}
                  </div>
                  <Markdown>{solution.content}</Markdown>
                </div>
              )}
            </section>
          )}

          {rest.map((sec) => {
            const k = kind(sec.title)
            const items = bullets(sec.content)
            if (k === 'deliverables' && items.length)
              return (
                <section key={sec.title}>
                  <h2 className="font-heading font-bold text-3xl text-white mb-6">{sec.title}</h2>
                  <ul className="grid sm:grid-cols-2 gap-4">
                    {items.map((it) => (
                      <li key={it} className="flex items-start gap-3 rounded-2xl p-4 glass-card" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
                        <span className="mt-0.5 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(0,212,255,0.15)', color: '#00D4FF' }}><FiCheck size={14} /></span>
                        <span className="font-body text-[#D4D4D8] leading-relaxed">{it}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )
            if (k === 'stack' && items.length)
              return (
                <section key={sec.title}>
                  <h2 className="font-heading font-bold text-3xl text-white mb-6">{sec.title}</h2>
                  <div className="flex flex-wrap gap-3">
                    {items.map((it) => <span key={it} className="skill-pill-alt text-sm">{it}</span>)}
                  </div>
                </section>
              )
            return (
              <section key={sec.title} className="max-w-3xl mx-auto">
                <h2 className="font-heading font-bold text-3xl text-white mb-4">{sec.title}</h2>
                <Markdown>{sec.content}</Markdown>
              </section>
            )
          })}

          {s.faqs.length > 0 && (
            <section className="max-w-3xl mx-auto">
              <h2 className="font-heading font-bold text-3xl text-white mb-6">Frequently asked questions</h2>
              <Faq items={s.faqs} />
            </section>
          )}

          {articles.length > 0 && (
            <section className="max-w-3xl mx-auto">
              <h2 className="font-heading font-bold text-2xl text-white mb-4">Related articles</h2>
              <ul className="space-y-3">
                {articles.map((p) => (
                  <li key={p.slug}>
                    <Link to={`/blog/${p.slug}`} className="group flex items-center justify-between gap-4 rounded-2xl p-4 glass-card" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
                      <span>
                        <span className="block font-heading font-semibold text-white group-hover:text-accentAlt transition-colors">{p.title}</span>
                        <span className="text-xs font-body text-textSecondary">{formatDate(p.publishDate)} · {p.readingTime} min read</span>
                      </span>
                      <FiArrowRight className="text-accentAlt flex-shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <CtaBlock
            title={s.ctaText ? `Ready to talk about ${s.title.toLowerCase()}?` : 'See how this works in practice'}
            text="Review the selected work, then send me a message on the platform where you found this portfolio."
            ctaText={s.ctaText || 'See selected work'}
            ctaLink={s.ctaLink || '/#projects'}
          />
        </div>
      </div>
    </>
  )
}
