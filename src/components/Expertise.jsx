import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { FiCheck } from 'react-icons/fi'

// Ordered top → bottom, the way a request travels through a healthcare product.
const layers = [
  {
    id: 'experience',
    title: 'Product Experience',
    color: '#00D4FF',
    meta: '6 yrs · React',
    tagline: 'Interfaces clinicians and patients enjoy using.',
    tech: ['Next.js', 'React', 'Vue.js', 'JavaScript', 'Tailwind CSS'],
    points: [
      'Patient portals, scheduling and intake flows',
      'Clinician dashboards and admin consoles',
      'Fast, accessible UIs with Next.js SSR/SSG and React Query',
    ],
  },
  {
    id: 'agents',
    title: 'AI Agents & Voice',
    color: '#EC4899',
    meta: '2 yrs · AI-integrated apps',
    tagline: 'Voice and chat agents that do real work.',
    tech: ['Retell AI', 'Vapi', 'ElevenLabs', 'OpenAI', 'Claude', 'LangChain', 'Twilio'],
    points: [
      'Voice agents for scheduling, reminders and call routing',
      'Clinical documentation, intake and triage assistants',
      'Guardrails: PHI redaction, evals and human hand-off',
    ],
  },
  {
    id: 'services',
    title: 'Services & APIs',
    color: '#6C63FF',
    meta: '7 yrs · Ruby on Rails',
    tagline: 'The business logic that keeps everything reliable.',
    tech: ['Python', 'Node.js', 'Express.js', 'Ruby on Rails', 'GraphQL', 'Sidekiq'],
    points: [
      'REST and GraphQL APIs, plus real-time with WebSockets',
      'Background jobs and queues for long-running work',
      'Microservices where they genuinely pay off',
    ],
  },
  {
    id: 'data',
    title: 'Data & Integrations',
    color: '#10B981',
    meta: '7 yrs · Database design',
    tagline: 'Your data, connected to the systems that matter.',
    tech: ['PostgreSQL', 'MongoDB', 'FHIR', 'HL7', 'EMR / EHR APIs', 'Webhooks'],
    points: [
      'Schema design, indexing strategy and safe migrations',
      'Two-way EMR/EHR sync through FHIR, HL7 and vendor APIs',
      'Reporting-ready data models',
    ],
  },
  {
    id: 'security',
    title: 'Security & Compliance',
    color: '#F59E0B',
    meta: 'HIPAA-first',
    tagline: 'Patient data protected by design, not by afterthought.',
    tech: ['HIPAA', 'Encryption', 'RBAC', 'Audit logs', 'OAuth2 / SSO'],
    points: [
      'PHI-safe architecture from the first commit',
      'Role-based access, audit trails and secrets management',
      'BAA-aware choices of vendors and cloud services',
    ],
  },
  {
    id: 'infra',
    title: 'Cloud & DevOps',
    color: '#8B5CF6',
    meta: '5 yrs · Cloud & CI/CD',
    tagline: 'Deployed, monitored and easy to run.',
    tech: ['AWS', 'Docker', 'GitHub Actions', 'Heroku', 'Capistrano'],
    points: [
      'AWS deployments with EC2, S3 and RDS',
      'CI/CD pipelines with automated tests',
      'Monitoring, backups and ongoing server management',
    ],
  },
]

const alsoBuilt = [
  { name: 'MERN stack', years: '5 yrs' },
  { name: 'Shopify development', years: '4 yrs' },
  { name: 'WordPress & WooCommerce', years: '6 yrs' },
]

const GAP = 66 // vertical distance between plates, in px

function Plate({ layer, index, active, onSelect, reduce }) {
  const on = active === layer.id
  const activeIndex = layers.findIndex((l) => l.id === active)
  // the active plate and everything above it lift together, so the stack "splits open" below the active plate
  const z = (layers.length - 1 - index) * GAP + (index <= activeIndex ? 40 : 0)

  return (
    <motion.button
      type="button"
      onMouseEnter={() => onSelect(layer.id)}
      onFocus={() => onSelect(layer.id)}
      onClick={() => onSelect(layer.id)}
      aria-label={`${layer.title}: ${layer.tagline}`}
      aria-pressed={on}
      initial={false}
      animate={{ z }}
      transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 140, damping: 18 }}
      className="absolute block text-left focus:outline-none"
      style={{ width: 270, height: 270, left: -135, top: -135, transformStyle: 'preserve-3d', cursor: 'pointer' }}
    >
      <div
        className="relative w-full h-full rounded-[22px] overflow-hidden transition-all duration-300"
        style={{
          background: `linear-gradient(135deg, ${layer.color}${on ? '55' : '22'}, rgba(14,14,22,0.94) 68%)`,
          border: `1px solid ${layer.color}${on ? 'ff' : '55'}`,
          boxShadow: on
            ? `0 0 46px ${layer.color}66, inset 0 0 34px ${layer.color}22`
            : `inset 0 0 26px ${layer.color}14`,
          opacity: on ? 1 : 0.82,
        }}
      >
        {/* grid texture */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `linear-gradient(${layer.color}33 1px, transparent 1px), linear-gradient(90deg, ${layer.color}33 1px, transparent 1px)`,
            backgroundSize: '27px 27px',
          }}
        />
        <div className="absolute left-5 bottom-4 right-4">
          <div className="text-[10px] font-heading font-bold tracking-[0.2em] uppercase" style={{ color: layer.color }}>
            Layer 0{index + 1}
          </div>
          <div className="font-heading font-bold text-white text-[19px] leading-tight">{layer.title}</div>
        </div>
        <span
          className="absolute top-4 right-4 w-2.5 h-2.5 rounded-full"
          style={{ background: layer.color, boxShadow: `0 0 14px ${layer.color}` }}
        />
      </div>
    </motion.button>
  )
}

function IsoStack({ active, onSelect }) {
  const reduce = useReducedMotion()
  return (
    <div
      className="relative mx-auto w-[340px] h-[540px] origin-top scale-[0.78] sm:scale-100 -mb-24 sm:mb-0"
      style={{ perspective: 1800 }}
    >
      {/* floor glow */}
      <div
        className="absolute left-1/2 top-[78%] w-[300px] h-[120px] -translate-x-1/2 rounded-[50%] blur-3xl opacity-60 transition-colors duration-500"
        style={{ background: `radial-gradient(ellipse, ${layers.find((l) => l.id === active).color}88, transparent 70%)` }}
      />
      <div
        className="absolute left-1/2 top-[62%]"
        style={{ transformStyle: 'preserve-3d', transform: 'translate(-50%, -50%) rotateX(58deg) rotateZ(-38deg)' }}
      >
        {layers.map((l, i) => (
          <Plate key={l.id} layer={l} index={i} active={active} onSelect={onSelect} reduce={reduce} />
        ))}
      </div>
    </div>
  )
}

export default function Expertise() {
  const [active, setActive] = useState('agents')
  const layer = layers.find((l) => l.id === active)

  return (
    <section id="expertise" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-accent font-heading font-semibold text-sm uppercase tracking-widest mb-3">The Stack</p>
          <h2 className="section-heading text-white">Expertise, layer by layer</h2>
          <p className="section-subheading mx-auto text-center">
            From the screen a patient taps to the audit log behind it — every layer of a healthcare product and the AI agents that run on it.
          </p>
          <div className="w-16 h-1 accent-gradient rounded-full mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_1.05fr] gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <IsoStack active={active} onSelect={setActive} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {/* layer selector */}
            <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Stack layers">
              {layers.map((l) => {
                const on = l.id === active
                return (
                  <button
                    key={l.id}
                    role="tab"
                    aria-selected={on}
                    onClick={() => setActive(l.id)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-heading font-semibold transition-all"
                    style={{
                      background: on ? `${l.color}22` : 'rgba(255,255,255,0.04)',
                      border: `1px solid ${on ? l.color : 'rgba(255,255,255,0.1)'}`,
                      color: on ? '#fff' : '#A0A0A0',
                      boxShadow: on ? `0 0 18px ${l.color}44` : 'none',
                    }}
                  >
                    <span className="w-2 h-2 rounded-full" style={{ background: l.color }} />
                    {l.title}
                  </button>
                )
              })}
            </div>

            {/* detail panel */}
            <div className="relative rounded-3xl p-[1px]" style={{ background: `linear-gradient(145deg, ${layer.color}aa, rgba(255,255,255,0.05) 45%, ${layer.color}44)`, transition: 'background 0.4s' }}>
              <div className="rounded-[23px] p-7 sm:p-8 min-h-[340px]" style={{ background: 'linear-gradient(160deg, rgba(24,24,32,0.97), rgba(12,12,16,0.97))' }}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={layer.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <h3 className="font-heading font-bold text-2xl text-white">{layer.title}</h3>
                      <span
                        className="text-xs font-heading font-semibold px-2.5 py-1 rounded-full"
                        style={{ background: `${layer.color}1a`, border: `1px solid ${layer.color}55`, color: layer.color }}
                      >
                        {layer.meta}
                      </span>
                    </div>
                    <p className="font-body text-textSecondary mb-6">{layer.tagline}</p>

                    <ul className="space-y-3 mb-6">
                      {layer.points.map((p) => (
                        <li key={p} className="flex items-start gap-3 font-body text-sm text-[#D4D4D8] leading-relaxed">
                          <span
                            className="mt-0.5 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                            style={{ background: `${layer.color}22`, color: layer.color }}
                          >
                            <FiCheck size={12} />
                          </span>
                          {p}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {layer.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 rounded-full text-sm font-body font-medium"
                          style={{ background: `${layer.color}14`, border: `1px solid ${layer.color}40`, color: layer.color }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* other builds */}
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="text-xs font-heading font-semibold uppercase tracking-widest text-textSecondary">Also experienced with</span>
              {alsoBuilt.map((a) => (
                <span key={a.name} className="text-sm font-body text-[#B4B4BC]">
                  {a.name} <span className="text-textSecondary">· {a.years}</span>
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
