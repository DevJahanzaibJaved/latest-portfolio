import { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence, useScroll } from 'framer-motion'
import { FiExternalLink, FiX, FiChevronRight, FiChevronLeft, FiArrowRight, FiActivity, FiTarget, FiZap, FiAward, FiLayers } from 'react-icons/fi'
import Tilt from './ui/Tilt'
import { stopScroll, startScroll } from '../lib/scroll'

const projects = [
  {
    name: 'Capture Proof',
    type: 'HealthTech / Mobile',
    category: ['Healthcare'],
    pinned: true,
    desc: 'Telehealth platform with an AI-powered smart medical camera that helps providers capture and organise patient photos and videos.',
    tech: ['Mobile App APIs', 'Backend', 'Feature Development', 'Bug Fixes'],
    link: 'https://captureproof.com/',
    color: '#F59E0B',
    pattern: 'grid',
    details: {
      overview: 'CaptureProof is a healthcare platform built around an AI-powered "smart medical camera". It helps providers — clinics, health systems and physical therapy practices — capture, organise and review patient photos and videos for telehealth, remote monitoring and on-site documentation. It is available on iOS and Android.',
      contributions: [
        'Built new product features across the platform',
        'Developed the backend APIs that power the iOS and Android mobile app',
        'Investigated and fixed bugs to keep the platform stable and reliable',
      ],
    },
  },
  {
    name: 'WeGuide',
    type: 'HealthTech / Clinical Research',
    category: ['Healthcare', 'Rails'],
    pinned: true,
    desc: 'Patient management platform for clinical and research teams to collect patient data, automate study management and run digital health programs.',
    tech: ['Ruby on Rails', 'RSpec', 'Patient Flow', 'Bug Fixes'],
    link: 'https://www.weguide.health/',
    color: '#14B8A6',
    pattern: 'circles',
    details: {
      overview: 'WeGuide is a TGA-registered patient management platform that helps clinical and research teams collect patient data, automate study management and run digital health programs. Participants engage through a branded app, and the platform covers eConsent, screening, wearable data collection and integrations with EDC, EMR and PAS systems.',
      contributions: [
        'Developed new features for the platform',
        'Wrote RSpec test cases to cover key behaviour',
        'Investigated and fixed bugs in the patient flow',
      ],
    },
  },
  {
    name: 'ForceBrands',
    type: 'Web App',
    category: 'Rails',
    desc: 'Full-stack talent recruitment marketplace for the CPG industry connecting brands with top-tier professionals.',
    tech: ['Ruby on Rails', 'JavaScript', 'jQuery', 'Sass'],
    link: 'https://forcebrands.com/',
    color: '#6C63FF',
    pattern: 'dots',
    details: {
      overview: 'ForceBrands is a comprehensive talent recruitment marketplace designed specifically for the Consumer Packaged Goods (CPG) industry. The platform connects brands with top-tier professionals across various roles, from executive leadership to creative and marketing positions.',
      challenge: 'The CPG industry had a fragmented hiring landscape with no dedicated platform for connecting brands with niche talent. ForceBrands needed to create a seamless experience for both recruiters and job seekers while handling complex role requirements and company cultures.',
      solution: 'Built a full-stack solution with advanced filtering, candidate matching algorithms, and real-time messaging. Implemented role-specific assessment workflows and integrated with major job boards for extended reach.',
      contributions: [
        'Developed the core recruitment workflow system with drag-and-drop kanban boards for candidate tracking',
        'Built real-time messaging system with WebSocket integration for instant communication',
        'Implemented advanced search with Elasticsearch for filtering candidates by skills, experience, and industry vertical',
        'Created an admin dashboard with analytics and reporting for hiring managers',
        'Optimized database queries reducing page load times by 60%',
        'Implemented automated email workflows for candidate engagement',
      ],
      impact: 'Platform now serves over 500+ CPG brands and has facilitated thousands of successful placements in the consumer goods industry.',
    },
  },
  {
    name: 'Dear Brightly',
    type: 'SaaS / Ecommerce',
    category: ['Healthcare', 'MERN'],
    desc: 'Custom retinoid skincare subscription platform with AI-driven product recommendations and telemedicine integrations.',
    tech: ['React', 'Rails', 'Microservices', 'Stripe'],
    link: 'https://www.dearbrightly.com/',
    color: '#EC4899',
    pattern: 'dots',
    details: {
      overview: 'Dear Brightly is a subscription-based skincare platform offering personalized retinoid treatments with AI-powered product recommendations and telemedicine consultations with dermatologists.',
      challenge: 'Building a complex e-commerce platform with subscription management, AI integration for personalized recommendations, and HIPAA-compliant telemedicine features for prescription consultations.',
      solution: 'Created a microservices architecture with React frontend, Rails API, and dedicated services for subscriptions, recommendations, and telemedicine. Implemented Stripe billing with complex subscription logic.',
      contributions: [
        'Built subscription management system with multiple billing cycles',
        'Developed AI recommendation engine for personalized skincare routines',
        'Integrated telemedicine platform with video consultations',
        'Created prescription management and renewal workflow',
        'Implemented personalized dashboard with progress tracking',
        'Built review system with verified purchase validation',
      ],
      impact: 'Platform has served over 100,000 subscribers with personalized skincare solutions.',
    },
  },
  {
    name: 'Doctors Galaxy',
    type: 'HealthTech',
    category: ['Healthcare', 'MERN'],
    desc: 'Healthcare ecosystem connecting patients with medical professionals for appointments, records, and consultations.',
    tech: ['Node.js', 'React', 'MongoDB', 'Socket.io'],
    link: 'https://www.doctorsgalaxy.com/',
    color: '#10B981',
    pattern: 'grid',
    details: {
      overview: 'Doctors Galaxy is a comprehensive healthcare platform connecting patients with medical professionals for appointments, teleconsultations, and health record management. The platform streamlines the entire healthcare journey.',
      challenge: 'Building a HIPAA-compliant healthcare platform with real-time appointment booking, video consultations, and secure health record management while maintaining an intuitive patient experience.',
      solution: 'Developed a MERN stack application with Socket.io for real-time features, encrypted database storage for health records, and WebRTC integration for video consultations.',
      contributions: [
        'Built appointment booking system with calendar sync and reminders',
        'Developed video consultation platform with WebRTC',
        'Created patient health record management with encryption',
        'Implemented doctor search with specialty and availability filters',
        'Built prescription management and pharmacy integration',
        'Designed notification system for appointments and reminders',
      ],
      impact: 'Platform connects thousands of patients with healthcare providers across multiple specialties.',
    },
  },
  {
    name: 'WellFunded',
    type: 'FinTech / SaaS',
    category: 'Rails',
    desc: 'Philanthropy and Donor Advised Fund platform for Canadian nonprofits with automated compliance reporting.',
    tech: ['Ruby on Rails', 'React', 'PostgreSQL', 'Stripe'],
    link: 'https://www.wellfunded.io/',
    color: '#3B82F6',
    pattern: 'diagonal',
    details: {
      overview: 'WellFunded is a philanthropy platform enabling Canadian nonprofits to manage Donor Advised Funds (DAFs) with automated compliance reporting. The platform simplifies charitable giving for individuals and organizations.',
      challenge: 'Building a financial platform with complex fund management, Canadian tax compliance automation, and integration with multiple payment providers while ensuring bank-level security.',
      solution: 'Developed a Ruby on Rails application with React frontend, PostgreSQL for financial data, Stripe for payments, and custom compliance reporting tools specific to Canadian charity regulations.',
      contributions: [
        'Built Donor Advised Fund management with contribution tracking',
        'Created automated tax receipt generation for Canadian regulations',
        'Developed grant management and disbursement workflow',
        'Implemented investment tracking for fund growth',
        'Built compliance reporting dashboard for nonprofits',
        'Integrated with Canadian payment processors and banks',
      ],
      impact: 'Platform manages millions in charitable donations for Canadian nonprofits.',
    },
  },
  {
    name: 'iRevise',
    type: 'EdTech',
    category: ['AI'],
    desc: 'Online study platform for Junior and Leaving Certificate students, teachers and schools, now with AI-powered exams, revision and MCQs.',
    tech: ['UI/UX Revamp', 'AI Features', 'Exams & MCQs'],
    link: 'https://irevise.com/',
    color: '#F97316',
    pattern: 'circles',
    details: {
      overview: "iRevise is an online study platform for Ireland's Junior Certificate and Leaving Certificate students, teachers and schools. It offers past exam papers with marking schemes, an Exam Creator for building personalised exams, and teacher-created notes, videos and MCQs.",
      contributions: [
        'Revamped the complete UI/UX of the platform',
        'Added AI features to exams and exam preparation',
        'Added AI features for MCQs, serving both teachers and students',
      ],
    },
  },
  {
    name: 'BooqX',
    type: 'SaaS',
    category: 'Rails',
    desc: 'Appointment automation system for German service businesses with smart scheduling and calendar sync.',
    tech: ['Ruby on Rails', 'JavaScript', 'PostgreSQL', 'Stripe'],
    link: 'https://booqx.de/',
    color: '#6366F1',
    pattern: 'dots',
    details: {
      overview: 'BooqX is an appointment scheduling platform designed for German service businesses. The platform offers smart scheduling, calendar sync, and automated reminders to streamline booking operations.',
      challenge: 'Building a scheduling system that handles German business requirements, multiple time zones, GDPR compliance, and seamless integration with popular calendar applications.',
      solution: 'Developed a Ruby on Rails application with iCal integration, multi-language support, and a customizable booking widget that can be embedded on any website.',
      contributions: [
        'Built smart scheduling engine with availability management',
        'Created multi-language support for German and English',
        'Integrated with Google Calendar and Outlook for sync',
        'Developed automated SMS and email reminders',
        'Implemented online payment processing with Stripe',
        'Designed embeddable booking widget for client websites',
      ],
      impact: 'Used by hundreds of German service businesses for appointment management.',
    },
  },
]

function getInitials(name) {
  const words = name.replace(/[^a-zA-Z\s]/g, '').trim().split(/\s+/)
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase()
  return (words[0][0] + words[1][0]).toUpperCase()
}

function getPattern(type, color) {
  const c = color + '28'
  switch (type) {
    case 'dots':
      return {
        backgroundImage: `radial-gradient(circle, ${c} 1.5px, transparent 1.5px)`,
        backgroundSize: '22px 22px',
      }
    case 'grid':
      return {
        backgroundImage: `linear-gradient(${c} 1px, transparent 1px), linear-gradient(90deg, ${c} 1px, transparent 1px)`,
        backgroundSize: '28px 28px',
      }
    case 'diagonal':
      return {
        backgroundImage: `repeating-linear-gradient(45deg, ${c} 0, ${c} 1px, transparent 0, transparent 50%)`,
        backgroundSize: '18px 18px',
      }
    case 'circles':
      return {
        backgroundImage: `radial-gradient(circle at 50% 50%, transparent 30%, ${c} 31%, ${c} 32%, transparent 33%), radial-gradient(circle at 50% 50%, transparent 55%, ${c} 56%, ${c} 57%, transparent 58%)`,
        backgroundSize: '60px 60px',
      }
    default:
      return {}
  }
}

function getVideoEmbedUrl(url) {
  if (!url) return null
  
  const youtubeMatch = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/)
  if (youtubeMatch) {
    return `https://www.youtube.com/embed/${youtubeMatch[1]}`
  }
  
  const vimeoMatch = url.match(/vimeo\.com\/(\d+)/)
  if (vimeoMatch) {
    return `https://player.vimeo.com/video/${vimeoMatch[1]}`
  }
  
  if (url.includes('youtube.com') || url.includes('youtu.be') || url.includes('vimeo.com')) {
    return url
  }
  
  return null
}

// Cover images live in /public/projects/. Drop a file named after the project
// (e.g. dear-brightly.webp / .jpg / .png) and it is picked up automatically.
// Set `cover: '/projects/custom-name.png'` on a project to override the path.
function slugOf(project) {
  return project.slug || project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

function ProjectCover({ project }) {
  const slug = slugOf(project)
  const candidates = project.cover
    ? [project.cover]
    : ['webp', 'jpg', 'jpeg', 'png'].map((ext) => `/projects/${slug}.${ext}`)
  const [idx, setIdx] = useState(0)

  if (idx < candidates.length) {
    return (
      <img
        src={candidates[idx]}
        alt={`${project.name} cover`}
        loading="lazy"
        draggable={false}
        onError={() => setIdx((i) => i + 1)}
        className="w-full h-full object-cover"
      />
    )
  }

  // placeholder until a cover image is added
  return (
    <div
      className="relative w-full h-full flex items-center justify-center"
      style={{ background: `linear-gradient(135deg, ${project.color}30 0%, ${project.color}0d 100%)` }}
    >
      <div className="absolute inset-0" style={getPattern(project.pattern, project.color)} />
      <span
        className="relative font-heading font-black select-none"
        style={{ fontSize: '6rem', color: project.color, opacity: 0.35, letterSpacing: '-0.04em' }}
      >
        {getInitials(project.name)}
      </span>
    </div>
  )
}

function ProjectCard({ project, index, onOpen }) {
  const ref = useRef(null)
  const healthcare = [].concat(project.category).includes('Healthcare')
  const hasLink = project.link && project.link !== '#'

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
    ref.current.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
  }

  return (
    <Tilt max={5} className="h-full">
      <article
        ref={ref}
        onMouseMove={onMove}
        onClick={() => onOpen(project)}
        onKeyDown={(e) => { if (e.key === 'Enter') onOpen(project) }}
        tabIndex={0}
        role="button"
        aria-label={`Open ${project.name} case study`}
        className="group relative h-full rounded-3xl overflow-hidden cursor-pointer flex flex-col outline-none"
        style={{
          background: 'linear-gradient(160deg, rgba(26,26,34,0.94), rgba(12,12,16,0.96))',
          border: `1px solid ${project.color}33`,
          boxShadow: '0 24px 60px rgba(0,0,0,0.45)',
          transition: 'border-color 0.3s, box-shadow 0.3s',
        }}
      >
        {/* cover */}
        <div className="relative aspect-[16/10] overflow-hidden">
          <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.07]">
            <ProjectCover project={project} />
          </div>
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to top, rgba(12,12,16,0.9) 0%, transparent 32%)' }} />
          {/* cursor glare */}
          <div
            className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ background: 'radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.2), transparent 55%)' }}
          />

          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg text-[11px] font-heading font-bold backdrop-blur-md" style={{ background: 'rgba(0,0,0,0.5)', color: '#fff', border: '1px solid rgba(255,255,255,0.15)' }}>
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="px-2.5 py-1 rounded-lg text-[11px] font-heading font-semibold backdrop-blur-md" style={{ background: 'rgba(0,0,0,0.55)', color: '#fff', border: `1px solid ${project.color}` }}>
              {project.type}
            </span>
          </div>
          {healthcare && (
            <span className="absolute top-4 right-4 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-heading font-semibold backdrop-blur-md" style={{ background: 'rgba(4,38,28,0.8)', color: '#6EE7B7', border: '1px solid rgba(16,185,129,0.7)' }}>
              <FiActivity size={12} /> Healthcare
            </span>
          )}

          <span
            className="absolute left-1/2 bottom-4 -translate-x-1/2 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-heading font-bold text-white whitespace-nowrap"
            style={{ background: project.color, boxShadow: `0 10px 30px ${project.color}77` }}
          >
            View case study <FiArrowRight size={14} />
          </span>
        </div>

        {/* body */}
        <div className="p-6 flex flex-col flex-1">
          <h3 className="font-heading font-bold text-2xl text-white mb-2 group-hover:text-accentAlt transition-colors">
            {project.name}
          </h3>
          <p className="text-textSecondary font-body text-sm leading-relaxed mb-5">{project.desc}</p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded-full text-xs font-body font-medium"
                style={{ background: `${project.color}14`, border: `1px solid ${project.color}38`, color: project.color }}
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-white/10">
            <span className="inline-flex items-center gap-1.5 text-sm font-heading font-semibold" style={{ color: project.color }}>
              Case study <FiChevronRight size={16} />
            </span>
            {hasLink && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-heading font-semibold text-white transition-all hover:-translate-y-0.5"
                style={{ background: `linear-gradient(135deg, ${project.color}, ${project.color}bb)`, boxShadow: `0 6px 20px ${project.color}40` }}
              >
                Visit live site <FiExternalLink size={14} />
              </a>
            )}
          </div>
        </div>
      </article>
    </Tilt>
  )
}

function SectionLabel({ color, children }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="h-px w-8" style={{ background: color }} />
      <h3 className="font-heading font-bold text-xs uppercase tracking-[0.2em]" style={{ color }}>
        {children}
      </h3>
    </div>
  )
}

function ProjectModal({ project, projects, onClose, onNavigate }) {
  const scrollRef = useRef(null)
  const { scrollYProgress } = useScroll({ container: scrollRef })

  const list = projects.some((p) => p.name === project.name) ? projects : [project, ...projects]
  const idx = list.findIndex((p) => p.name === project.name)
  const prev = list[(idx - 1 + list.length) % list.length]
  const next = list[(idx + 1) % list.length]

  const d = project.details || {}
  const color = project.color
  const categories = [].concat(project.category)
  const healthcare = categories.includes('Healthcare')
  const hasLink = project.link && project.link !== '#'

  // lock the page behind the modal; Lenis (smooth scroll) must be paused too,
  // otherwise it swallows wheel events and scrolls the page instead of the modal
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    stopScroll()
    return () => {
      document.body.style.overflow = 'unset'
      startScroll()
    }
  }, [])

  // keyboard: Esc closes, arrows move between projects
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight' && list.length > 1) onNavigate(next)
      if (e.key === 'ArrowLeft' && list.length > 1) onNavigate(prev)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, onNavigate, next, prev, list.length])

  // back to the top when switching project
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 })
  }, [project.name])

  const iconBtn = 'w-10 h-10 rounded-full flex items-center justify-center text-white backdrop-blur-md transition-colors hover:bg-white/20'

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      data-lenis-prevent
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/75 backdrop-blur-md" />

      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.98, transition: { duration: 0.18, ease: 'easeIn' } }}
        transition={{ type: 'spring', damping: 26, stiffness: 260 }}
        role="dialog"
        aria-modal="true"
        aria-label={`${project.name} case study`}
        className="relative w-full max-w-5xl max-h-[92vh] rounded-3xl overflow-hidden flex flex-col"
        style={{
          background: '#121217',
          border: `1px solid ${color}44`,
          boxShadow: `0 40px 120px rgba(0,0,0,0.65), 0 0 90px ${color}22`,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* scroll progress */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-[3px] z-30 origin-left"
          style={{ scaleX: scrollYProgress, background: `linear-gradient(90deg, ${color}, ${color}66)` }}
        />

        {/* controls */}
        <div className="absolute top-4 right-4 z-30 flex items-center gap-2">
          <span className="hidden sm:inline px-3 py-2 rounded-full text-xs font-heading font-semibold text-white bg-black/50 backdrop-blur-md border border-white/15">
            {String(idx + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}
          </span>
          {list.length > 1 && (
            <>
              <button onClick={() => onNavigate(prev)} aria-label="Previous project" className={`${iconBtn} bg-black/50 border border-white/15`}>
                <FiChevronLeft size={18} />
              </button>
              <button onClick={() => onNavigate(next)} aria-label="Next project" className={`${iconBtn} bg-black/50 border border-white/15`}>
                <FiChevronRight size={18} />
              </button>
            </>
          )}
          <button onClick={onClose} aria-label="Close" className={`${iconBtn} bg-black/50 border border-white/15`}>
            <FiX size={18} />
          </button>
        </div>

        <div ref={scrollRef} className="overflow-y-auto flex-1 overscroll-contain">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={project.name}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.25 }}
            >
              {/* hero */}
              <div className="relative h-64 sm:h-[340px] overflow-hidden">
                <motion.div className="absolute inset-0" initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 1.4, ease: 'easeOut' }}>
                  <ProjectCover project={project} />
                </motion.div>
                <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to top, #121217 4%, rgba(18,18,23,0.55) 45%, rgba(18,18,23,0.1) 100%)' }} />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full text-xs font-heading font-semibold text-white bg-black/55 backdrop-blur-md" style={{ border: `1px solid ${color}` }}>
                      {project.type}
                    </span>
                    {healthcare && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-heading font-semibold backdrop-blur-md" style={{ background: 'rgba(4,38,28,0.8)', color: '#6EE7B7', border: '1px solid rgba(16,185,129,0.7)' }}>
                        <FiActivity size={12} /> Healthcare
                      </span>
                    )}
                  </div>
                  <h2 className="font-heading font-bold text-3xl sm:text-5xl text-white leading-tight">{project.name}</h2>
                </div>
              </div>

              {/* body */}
              <div className="grid lg:grid-cols-[minmax(0,1fr)_300px] gap-10 p-6 sm:p-10 pt-4 sm:pt-6">
                {/* story */}
                <div className="space-y-10 min-w-0">
                  <section>
                    <SectionLabel color={color}>Overview</SectionLabel>
                    <p className="text-lg leading-relaxed text-[#D4D4D8]">{d.overview || project.desc}</p>
                  </section>

                  {project.videoUrl && (
                    <section>
                      <SectionLabel color={color}>Project demo</SectionLabel>
                      <div className="relative rounded-2xl overflow-hidden" style={{ paddingTop: '56.25%' }}>
                        <iframe
                          src={getVideoEmbedUrl(project.videoUrl)}
                          title={`${project.name} demo video`}
                          className="absolute inset-0 w-full h-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                    </section>
                  )}

                  {(d.challenge || d.solution) && (
                    <section className="grid sm:grid-cols-2 gap-4">
                      {d.challenge && (
                        <div className="rounded-2xl p-5" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                          <div className="flex items-center gap-2 mb-3 font-heading font-bold text-white">
                            <span className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${color}22`, color }}><FiTarget size={16} /></span>
                            The challenge
                          </div>
                          <p className="text-sm leading-relaxed text-textSecondary">{d.challenge}</p>
                        </div>
                      )}
                      {d.solution && (
                        <div className="rounded-2xl p-5" style={{ background: `${color}0f`, border: `1px solid ${color}40` }}>
                          <div className="flex items-center gap-2 mb-3 font-heading font-bold text-white">
                            <span className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${color}30`, color }}><FiZap size={16} /></span>
                            The solution
                          </div>
                          <p className="text-sm leading-relaxed text-[#C9C9D1]">{d.solution}</p>
                        </div>
                      )}
                    </section>
                  )}

                  {d.contributions?.length > 0 && (
                    <section>
                      <SectionLabel color={color}>What I did</SectionLabel>
                      <ol className="relative ml-3 border-l" style={{ borderColor: `${color}44` }}>
                        {d.contributions.map((c, i) => (
                          <li key={i} className="relative pl-8 pb-5 last:pb-0">
                            <span
                              className="absolute -left-[13px] top-0 w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-heading font-bold text-white"
                              style={{ background: color, boxShadow: `0 0 0 4px #121217, 0 0 16px ${color}66` }}
                            >
                              {i + 1}
                            </span>
                            <p className="text-[15px] leading-relaxed text-[#D4D4D8]">{c}</p>
                          </li>
                        ))}
                      </ol>
                    </section>
                  )}

                  {d.impact && (
                    <section
                      className="rounded-2xl p-6 flex gap-4 items-start"
                      style={{ background: `linear-gradient(135deg, ${color}1f, transparent)`, border: `1px solid ${color}55` }}
                    >
                      <span className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${color}33`, color }}>
                        <FiAward size={22} />
                      </span>
                      <div>
                        <div className="font-heading font-bold text-white mb-1">Impact</div>
                        <p className="leading-relaxed text-[#D4D4D8]">{d.impact}</p>
                      </div>
                    </section>
                  )}
                </div>

                {/* at a glance */}
                <aside className="lg:sticky lg:top-20 self-start space-y-4">
                  <div className="rounded-2xl p-5" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                    <div className="flex items-center gap-2 mb-4 font-heading font-bold text-sm text-white">
                      <FiLayers size={16} style={{ color }} /> At a glance
                    </div>

                    <div className="mb-4">
                      <div className="text-[11px] uppercase tracking-widest text-textSecondary mb-1.5">Type</div>
                      <div className="font-heading font-semibold text-white">{project.type}</div>
                    </div>

                    <div className="mb-4">
                      <div className="text-[11px] uppercase tracking-widest text-textSecondary mb-2">Industry / focus</div>
                      <div className="flex flex-wrap gap-1.5">
                        {categories.map((c) => (
                          <span key={c} className="px-2.5 py-1 rounded-md text-xs font-heading font-semibold" style={{ background: `${color}1a`, color }}>
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="text-[11px] uppercase tracking-widest text-textSecondary mb-2">Stack &amp; scope</div>
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((t) => (
                          <span key={t} className="px-2.5 py-1 rounded-full text-xs font-body font-medium" style={{ background: `${color}14`, border: `1px solid ${color}38`, color }}>
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {hasLink && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full px-5 py-3.5 rounded-xl font-heading font-semibold text-white transition-all hover:-translate-y-0.5"
                      style={{ background: `linear-gradient(135deg, ${color}, ${color}bb)`, boxShadow: `0 10px 30px ${color}44` }}
                    >
                      Visit live site <FiExternalLink size={16} />
                    </a>
                  )}

                  {list.length > 1 && (
                    <button
                      onClick={() => onNavigate(next)}
                      className="group w-full text-left rounded-2xl p-4 flex items-center justify-between gap-3 transition-colors hover:bg-white/5"
                      style={{ border: '1px solid rgba(255,255,255,0.1)' }}
                    >
                      <div className="min-w-0">
                        <div className="text-[11px] uppercase tracking-widest text-textSecondary mb-1">Next project</div>
                        <div className="font-heading font-bold text-white truncate">{next.name}</div>
                      </div>
                      <span className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-transform group-hover:translate-x-1" style={{ background: `${next.color}33`, color: next.color }}>
                        <FiArrowRight size={16} />
                      </span>
                    </button>
                  )}
                </aside>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  )
}

const filters = ['All', 'Healthcare', 'AI', 'Rails', 'MERN']

export default function Projects({ darkMode }) {
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)
  const headColor = darkMode ? 'text-white' : 'text-gray-900'

  const isHealthcare = (p) => [].concat(p.category).includes('Healthcare')
  // Pinned projects lead, then healthcare work; the rest keep their original order.
  const ordered = [...projects].sort(
    (a, b) => Number(!!b.pinned) - Number(!!a.pinned) || Number(isHealthcare(b)) - Number(isHealthcare(a))
  )

  const filtered = activeFilter === 'All'
    ? ordered
    : ordered.filter((p) =>
        Array.isArray(p.category)
          ? p.category.includes(activeFilter)
          : p.category === activeFilter
      )

  return (
    <>
      <section id="projects" className={`py-24 px-6 `}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-accent font-heading font-semibold text-sm uppercase tracking-widest mb-3">Portfolio</p>
            <h2 className={`section-heading ${headColor}`}>Selected Work</h2>
            <p className="section-subheading mx-auto text-center">
              Healthcare platforms, AI tools and SaaS products I&apos;ve shipped. Open any project for the full case study, or jump straight to the live site.
            </p>
            <div className="w-16 h-1 accent-gradient rounded-full mx-auto" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className="px-5 py-2 rounded-full text-sm font-heading font-semibold transition-all duration-300"
                style={{
                  background: activeFilter === filter
                    ? 'linear-gradient(135deg, #6C63FF, #00D4FF)'
                    : darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
                  color: activeFilter === filter
                    ? '#fff'
                    : darkMode ? '#A0A0A0' : '#666',
                  border: activeFilter === filter
                    ? 'none'
                    : darkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
                  boxShadow: activeFilter === filter ? '0 0 20px rgba(108,99,255,0.4)' : 'none',
                }}
              >
                {filter}
              </button>
            ))}
          </motion.div>

          <motion.div layout className="grid lg:grid-cols-2 gap-8">
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <motion.div
                  key={project.name}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                >
                  <ProjectCard project={project} index={i} onOpen={setSelectedProject} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {createPortal(
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            projects={filtered}
            onClose={() => setSelectedProject(null)}
            onNavigate={setSelectedProject}
          />
        )}
      </AnimatePresence>,
        document.body
      )}
    </>
  )
}
