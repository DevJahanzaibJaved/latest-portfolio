import { motion } from 'framer-motion'
import { FiMic, FiFileText, FiMessageSquare, FiZap, FiArrowRight, FiHeadphones, FiCpu, FiSend, FiClipboard } from 'react-icons/fi'
import Tilt from './ui/Tilt'
import { scrollToSelector } from '../lib/scroll'

const agents = [
  {
    icon: FiMic,
    title: 'Voice agents',
    desc: 'Answer, schedule, remind and route calls around the clock with Retell, Vapi or ElevenLabs — natural speech, warm hand-off to staff, full transcripts.',
    color: '#EC4899',
  },
  {
    icon: FiFileText,
    title: 'Clinical documentation',
    desc: 'Turn visit audio into structured notes, drafted for clinician review and written back to the chart.',
    color: '#6C63FF',
  },
  {
    icon: FiMessageSquare,
    title: 'Intake & triage assistants',
    desc: 'Web-chat and SMS agents that collect history, verify coverage and route each patient to the right next step.',
    color: '#00D4FF',
  },
  {
    icon: FiZap,
    title: 'Back-office automation',
    desc: 'Agents that work through referrals, paperwork and follow-ups across your systems, with a human approving the risky steps.',
    color: '#F97316',
  },
]

const loop = [
  { icon: FiHeadphones, label: 'Listen' },
  { icon: FiCpu, label: 'Reason' },
  { icon: FiSend, label: 'Act in your systems' },
  { icon: FiClipboard, label: 'Log & audit' },
]

const platforms = ['Retell AI', 'Vapi', 'ElevenLabs', 'Twilio', 'OpenAI', 'Claude', 'LangChain', 'Python', 'Node.js']

const guardrails = ['Human-in-the-loop', 'PHI redaction', 'Evaluation suites', 'Full audit trail', 'Fallback to staff']

export default function Agents() {
  return (
    <section id="agents" className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="lg:w-[58%]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <p className="font-heading font-semibold text-sm uppercase tracking-widest mb-3" style={{ color: '#EC4899' }}>
              02 · AI Agents
            </p>
            <h2 className="section-heading">AI that does real work inside care workflows.</h2>
            <p className="text-textSecondary text-lg leading-relaxed">
              Agents are only useful when they&apos;re connected to the systems where the work happens — and safe enough
              to trust with it. I build both halves: the agent and the platform it runs on.
            </p>
          </motion.div>

          {/* Agent loop */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap items-center gap-2 mb-8 p-4 rounded-2xl glass-card"
          >
            {loop.map((step, i) => {
              const Icon = step.icon
              return (
                <div key={step.label} className="flex items-center gap-2">
                  <span className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-heading font-semibold text-white"
                    style={{ background: 'rgba(236,72,153,0.12)', border: '1px solid rgba(236,72,153,0.35)' }}>
                    <Icon size={14} className="text-[#EC4899]" /> {step.label}
                  </span>
                  {i < loop.length - 1 && <FiArrowRight size={14} className="text-textSecondary" />}
                </div>
              )
            })}
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-5 mb-8">
            {agents.map((a, i) => {
              const Icon = a.icon
              return (
                <motion.div
                  key={a.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                >
                  <Tilt className="h-full rounded-2xl p-6 glass-card" style={{ border: `1px solid ${a.color}33` }}>
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                      style={{ background: `${a.color}1f`, color: a.color, border: `1px solid ${a.color}55` }}
                    >
                      <Icon size={22} />
                    </div>
                    <h3 className="font-heading font-bold text-lg text-white mb-2">{a.title}</h3>
                    <p className="font-body text-sm leading-relaxed text-textSecondary">{a.desc}</p>
                  </Tilt>
                </motion.div>
              )
            })}
          </div>

          <p className="text-xs font-heading font-semibold uppercase tracking-widest text-textSecondary mb-3">Voice &amp; chat agent platforms I build with</p>
          <div className="flex flex-wrap gap-2 mb-8">
            {platforms.map((p) => (
              <span key={p} className="skill-pill">{p}</span>
            ))}
          </div>

          <p className="text-xs font-heading font-semibold uppercase tracking-widest text-textSecondary mb-3">Built with guardrails</p>
          <div className="flex flex-wrap gap-2 mb-8">
            {guardrails.map((g) => (
              <span key={g} className="ai-pill">{g}</span>
            ))}
          </div>

          <a
            href="#projects"
            onClick={(e) => { e.preventDefault(); scrollToSelector('#projects') }}
            className="inline-flex items-center gap-2 font-heading font-semibold text-sm hover:gap-3 transition-all"
            style={{ color: '#EC4899' }}
          >
            See the work <FiArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
