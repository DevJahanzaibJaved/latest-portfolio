import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import SEO from '../components/seo/SEO'
import PageHero from '../components/ui/PageHero'
import CtaBlock from '../components/ui/CtaBlock'
import { services } from '../lib/content'
import { abs } from '../components/seo/SEO'

export default function ServicesIndex() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(`/services/${s.slug}`), name: s.title })),
  }
  return (
    <>
      <SEO
        title="Services | Healthcare Software and AI Agent Development"
        description="Healthcare software and AI agent services: HIPAA-ready AI voice agents, EMR/EHR integrations and clinical web apps, built with React, Next.js, Node.js, Python and Rails."
        path="/services"
        jsonLd={schema}
      />
      <PageHero eyebrow="Services" title="What I can build for your healthcare team" subtitle="Focused, production-grade engagements. Open any service to see the problem it solves, what you receive and the stack behind it." />
      <section className="px-6 pb-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
          {services.map((s, i) => (
            <Link
              key={s.slug}
              to={`/services/${s.slug}`}
              className="group relative rounded-3xl p-7 glass-card glow-border flex flex-col"
            >
              <span className="font-heading font-bold text-xs tracking-[0.2em] text-accentAlt mb-3">{String(i + 1).padStart(2, '0')}</span>
              <h2 className="font-heading font-bold text-2xl text-white mb-3 group-hover:text-accentAlt transition-colors">{s.title}</h2>
              <p className="font-body text-textSecondary leading-relaxed mb-6 flex-1">{s.heroSubheadline}</p>
              <span className="inline-flex items-center gap-2 font-heading font-semibold text-sm text-accent group-hover:gap-3 transition-all">
                Learn more <FiArrowRight size={16} />
              </span>
            </Link>
          ))}
          {services.length === 0 && <p className="text-textSecondary text-center md:col-span-2">No services published yet.</p>}
        </div>
      </section>
      <div className="px-6 pb-24 max-w-4xl mx-auto">
        <CtaBlock title="Not sure which fits?" text="Browse the selected work to see how these services played out on real products." ctaText="See selected work" ctaLink="/#projects" />
      </div>
    </>
  )
}
