import site from '../../../site.config.json'
import { abs } from './SEO'

const personRef = { '@type': 'Person', '@id': `${site.url}/#person`, name: site.name }

// Home: Person + ProfessionalService (no contact details on purpose)
export const homeSchema = () => [
  {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${site.url}/#person`,
    name: site.name,
    jobTitle: site.jobTitle,
    url: site.url,
    image: abs('/jahanzaib.webp'),
    description: site.description,
    knowsAbout: ['HIPAA', 'FHIR', 'HL7', 'EMR/EHR integration', 'AI voice agents', 'Next.js', 'React', 'Node.js', 'Python', 'Ruby on Rails'],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${site.url}/#service`,
    name: `${site.name} - Healthcare Software & AI Agents`,
    url: site.url,
    image: abs(site.defaultImage),
    description: site.description,
    provider: { '@id': `${site.url}/#person` },
    areaServed: 'Worldwide',
    serviceType: ['Healthcare software development', 'AI voice and chat agents', 'EMR/EHR integration'],
  },
]

// Service page: Service + FAQPage
export const serviceSchema = (s) => [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.title,
    description: s.metaDescription,
    url: abs(`/services/${s.slug}`),
    serviceType: s.targetKeyword,
    areaServed: 'Worldwide',
    provider: personRef,
  },
  s.faqs.length > 0 && {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: s.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  },
]

// Blog post: TechArticle when tagged technical, otherwise Article
export const articleSchema = (p) => ({
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  headline: p.title,
  description: p.metaDescription,
  keywords: [p.targetKeyword, ...p.tags].filter(Boolean).join(', '),
  datePublished: p.publishDate,
  dateModified: p.updatedDate || p.publishDate,
  mainEntityOfPage: abs(`/blog/${p.slug}`),
  image: abs(p.coverImage || site.defaultImage),
  author: personRef,
  publisher: personRef,
})
