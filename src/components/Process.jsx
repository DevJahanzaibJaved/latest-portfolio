import { motion } from 'framer-motion'
import { FiSearch, FiPenTool, FiCode, FiShield } from 'react-icons/fi'

const steps = [
  { icon: FiSearch, title: 'Discover', desc: 'A kickoff conversation to map your workflows, systems (EMR/EHR, telephony) and compliance requirements.', time: 'Week 1' },
  { icon: FiPenTool, title: 'Design', desc: 'Conversation flows, data-flow diagrams and a scoped plan with fixed milestones — before any code ships.', time: 'Week 1–2' },
  { icon: FiCode, title: 'Build', desc: 'Iterative delivery with a working demo every week, tested against realistic (de-identified) patient scenarios.', time: 'Weeks 2–6' },
  { icon: FiShield, title: 'Launch & Support', desc: 'Secure deployment, monitoring, audit logging and a handover your team can run with. Ongoing support optional.', time: 'Ongoing' },
]

export default function Process({ darkMode }) {
  const headColor = darkMode ? 'text-white' : 'text-gray-900'
  const sub = darkMode ? '#808080' : '#666'

  return (
    <section id="process" className={`py-24 px-6 `}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-accent font-heading font-semibold text-sm uppercase tracking-widest mb-3">How We Work</p>
          <h2 className={`section-heading ${headColor}`}>A Clear Path From Kickoff to Launch</h2>
          <p className="section-subheading mx-auto text-center">
            Predictable steps, weekly demos and no surprises — especially important when patient data is involved.
          </p>
          <div className="w-16 h-1 accent-gradient rounded-full mx-auto" />
        </motion.div>

        <div className="relative grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* connector line (desktop) */}
          <div
            className="hidden lg:block absolute top-10 left-[12%] right-[12%] h-px"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(108,99,255,0.5), rgba(0,212,255,0.5), transparent)' }}
          />
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="relative glass-card glow-border rounded-2xl p-6 text-center"
              >
                <div
                  className="relative w-14 h-14 mx-auto mb-5 rounded-full flex items-center justify-center text-white accent-gradient"
                  style={{ boxShadow: '0 0 30px rgba(108,99,255,0.35)' }}
                >
                  <Icon size={22} />
                  <span
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full text-[11px] font-heading font-bold flex items-center justify-center"
                    style={{ background: darkMode ? '#0A0A0A' : '#fff', color: '#6C63FF', border: '1px solid rgba(108,99,255,0.5)' }}
                  >
                    {i + 1}
                  </span>
                </div>
                <h3 className={`font-heading font-bold text-lg mb-1 ${headColor}`}>{step.title}</h3>
                <p className="text-xs font-heading font-semibold mb-3" style={{ color: '#00D4FF' }}>{step.time}</p>
                <p className="font-body text-sm leading-relaxed" style={{ color: sub }}>{step.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
