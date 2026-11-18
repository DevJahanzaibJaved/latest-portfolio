import { motion } from 'framer-motion'
import { FiVideo, FiDatabase, FiActivity, FiShield, FiArrowRight } from 'react-icons/fi'
import Tilt from './ui/Tilt'
import { scrollToSelector } from '../lib/scroll'

const products = [
  {
    icon: FiVideo,
    title: 'Patient portals & telehealth',
    desc: 'Scheduling, secure messaging, records access and video visits that patients can use without calling the front desk.',
    color: '#10B981',
  },
  {
    icon: FiDatabase,
    title: 'EMR / EHR integrations',
    desc: 'Two-way sync with your system of record through FHIR, HL7 and vendor APIs — no rip-and-replace migration.',
    color: '#00D4FF',
  },
  {
    icon: FiActivity,
    title: 'Clinical & admin dashboards',
    desc: 'Care-team workspaces, intake and referral queues, reporting and billing workflows that remove manual re-entry.',
    color: '#6C63FF',
  },
  {
    icon: FiShield,
    title: 'HIPAA-ready by design',
    desc: 'Encryption, role-based access, audit trails and compliant cloud deployment built in from the first commit.',
    color: '#F59E0B',
  },
]

const chips = ['FHIR', 'HL7', 'SMART on FHIR', 'OAuth2 / SSO', 'Audit logging', 'AWS', 'PostgreSQL', 'Next.js', 'React', 'Node.js', 'Python', 'Ruby on Rails']

export default function Healthcare() {
  return (
    <section id="healthcare" className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="lg:ml-auto lg:w-[58%]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <p className="font-heading font-semibold text-sm uppercase tracking-widest mb-3" style={{ color: '#10B981' }}>
              01 · Healthcare Products
            </p>
            <h2 className="section-heading">Software that clinicians and patients actually use.</h2>
            <p className="text-textSecondary text-lg leading-relaxed">
              Healthcare is unforgiving: legacy systems, strict compliance and users with no time to spare. I build
              products that fit into that reality — secure, integrated and genuinely easy to use.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-5 mb-8">
            {products.map((p, i) => {
              const Icon = p.icon
              return (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                >
                  <Tilt className="h-full rounded-2xl p-6 glass-card" style={{ border: `1px solid ${p.color}33` }}>
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                      style={{ background: `${p.color}1f`, color: p.color, border: `1px solid ${p.color}55` }}
                    >
                      <Icon size={22} />
                    </div>
                    <h3 className="font-heading font-bold text-lg text-white mb-2">{p.title}</h3>
                    <p className="font-body text-sm leading-relaxed text-textSecondary">{p.desc}</p>
                  </Tilt>
                </motion.div>
              )
            })}
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {chips.map((c) => (
              <span key={c} className="skill-pill-alt">{c}</span>
            ))}
          </div>

          <a
            href="#projects"
            onClick={(e) => { e.preventDefault(); scrollToSelector('#projects') }}
            className="inline-flex items-center gap-2 font-heading font-semibold text-sm text-accentAlt hover:gap-3 transition-all"
          >
            See healthcare projects <FiArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
