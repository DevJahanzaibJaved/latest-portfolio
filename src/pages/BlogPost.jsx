import { Link, useParams } from 'react-router-dom'
import { FiClock, FiCalendar, FiArrowRight } from 'react-icons/fi'
import SEO from '../components/seo/SEO'
import { articleSchema } from '../components/seo/schemas'
import Markdown from '../components/ui/Markdown'
import CtaBlock from '../components/ui/CtaBlock'
import NotFound from './NotFound'
import { getPost, getService, relatedPosts, headingsOf, formatDate } from '../lib/content'

export default function BlogPost() {
  const { slug } = useParams()
  const post = getPost(slug)
  if (!post) return <NotFound />

  const toc = headingsOf(post.body)
  const service = post.relatedServiceSlug ? getService(post.relatedServiceSlug) : null
  const related = relatedPosts(post)

  return (
    <>
      <SEO
        title={post.metaTitle || post.title}
        description={post.metaDescription || post.excerpt}
        path={`/blog/${post.slug}`}
        image={post.coverImage}
        type="article"
        publishedTime={post.publishDate}
        modifiedTime={post.updatedDate || post.publishDate}
        tags={post.tags}
        jsonLd={articleSchema(post)}
      />

      <article className="pt-36 pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          <header className="max-w-3xl mx-auto text-center mb-12">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm font-body text-textSecondary">
              <Link to="/" className="hover:text-white">Home</Link> <span className="mx-2">/</span> <Link to="/blog" className="hover:text-white">Blog</Link>
            </nav>
            <h1 className="font-heading font-bold text-4xl sm:text-5xl leading-[1.1] text-white mb-6">{post.title}</h1>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-body text-textSecondary">
              <span className="inline-flex items-center gap-1.5"><FiCalendar size={14} /> <time dateTime={post.publishDate}>{formatDate(post.publishDate)}</time></span>
              {post.updatedDate && <span>Updated <time dateTime={post.updatedDate}>{formatDate(post.updatedDate)}</time></span>}
              <span className="inline-flex items-center gap-1.5"><FiClock size={14} /> {post.readingTime} min read</span>
            </div>
            <div className="flex flex-wrap justify-center gap-2 mt-5">
              {post.tags.map((t) => <span key={t} className="skill-pill text-xs">{t}</span>)}
            </div>
          </header>

          {post.coverImage && <img src={post.coverImage} alt="" className="w-full max-w-4xl mx-auto rounded-3xl mb-12 aspect-[16/9] object-cover" />}

          <div className="grid lg:grid-cols-[minmax(0,1fr)_260px] gap-12 max-w-5xl mx-auto">
            <div className="min-w-0 rounded-3xl p-6 sm:p-10 glass-card" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
              <Markdown className="prose-lg">{post.body}</Markdown>
            </div>

            <aside className="space-y-6 lg:sticky lg:top-28 self-start order-first lg:order-none">
              {toc.length > 1 && (
                <nav aria-label="Table of contents" className="rounded-2xl p-5 glass-card" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
                  <p className="font-heading font-bold text-xs uppercase tracking-[0.2em] text-accentAlt mb-3">On this page</p>
                  <ul className="space-y-2">
                    {toc.map((h) => (
                      <li key={h.id} style={{ paddingLeft: (h.level - 2) * 14 }}>
                        <a href={`#${h.id}`} className="text-sm font-body text-textSecondary hover:text-white transition-colors leading-snug block">{h.text}</a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
              {service && (
                <Link to={`/services/${service.slug}`} className="group block rounded-2xl p-5" style={{ background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.4)' }}>
                  <p className="font-heading font-bold text-xs uppercase tracking-[0.2em] text-accentAlt mb-2">Related service</p>
                  <p className="font-heading font-bold text-white mb-2 group-hover:text-accentAlt transition-colors">{service.title}</p>
                  <span className="inline-flex items-center gap-2 text-sm font-heading font-semibold text-accent">View service <FiArrowRight size={14} /></span>
                </Link>
              )}
            </aside>
          </div>

          {related.length > 0 && (
            <section className="max-w-5xl mx-auto mt-16">
              <h2 className="font-heading font-bold text-2xl text-white mb-5">Related articles</h2>
              <div className="grid md:grid-cols-3 gap-5">
                {related.map((p) => (
                  <Link key={p.slug} to={`/blog/${p.slug}`} className="group rounded-2xl p-5 glass-card glow-border block">
                    <p className="font-heading font-bold text-white mb-2 group-hover:text-accentAlt transition-colors">{p.title}</p>
                    <p className="text-xs font-body text-textSecondary">{formatDate(p.publishDate)} · {p.readingTime} min read</p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <div className="max-w-4xl mx-auto mt-16">
            <CtaBlock
              title={service ? `Need help with ${service.title.toLowerCase()}?` : 'Building something in healthcare?'}
              text="See how this plays out on real products, then message me on the platform where you found this portfolio."
              ctaText={service ? 'View the service' : 'See selected work'}
              ctaLink={service ? `/services/${service.slug}` : '/#projects'}
            />
          </div>
        </div>
      </article>
    </>
  )
}
