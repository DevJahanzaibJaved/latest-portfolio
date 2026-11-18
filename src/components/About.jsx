import { useRef } from 'react'
import { motion, useInView, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'

const skillGroups = [
  {
    icon: '🔷',
    label: 'Backend & Data',
    pills: ['Python', 'Node.js', 'Express.js', 'Ruby on Rails', 'PostgreSQL', 'MongoDB'],
    type: 'accent',
  },
  {
    icon: '🔷',
    label: 'Frontend',
    pills: ['Next.js', 'React.js', 'Vue.js', 'JavaScript', 'Tailwind CSS', 'Stimulus.js'],
    type: 'accent',
  },
  {
    icon: '🔷',
    label: 'AI Voice & Agents',
    pills: ['Retell AI', 'Vapi', 'ElevenLabs', 'OpenAI', 'Claude', 'LangChain', 'Twilio'],
    type: 'alt',
  },
  {
    icon: '🔷',
    label: 'Healthcare & Cloud',
    pills: ['FHIR', 'HL7', 'HIPAA', 'AWS', 'Docker', 'Supabase'],
    type: 'alt',
  },
]

const aiTools = ['Retell AI', 'Vapi', 'ElevenLabs', 'Twilio', 'OpenAI', 'Claude', 'LangChain', 'Cursor', 'GitHub Copilot']

function FadeUp({ children, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

// A floating chip that sits at its own depth in front of the portrait
function Float3D({ z, className, delay = 0, amp = 8, children }) {
  return (
    <div className={`absolute ${className}`} style={{ transform: `translateZ(${z}px)`, transformStyle: 'preserve-3d' }}>
      <motion.div
        animate={{ y: [0, -amp, 0] }}
        transition={{ duration: 3.4 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
        className="glass-card glow-border rounded-xl px-4 py-2.5 text-center whitespace-nowrap"
        style={{ boxShadow: '0 18px 40px rgba(0,0,0,0.45)' }}
      >
        {children}
      </motion.div>
    </div>
  )
}

function Orbit({ z, width, color, dur, rot, reverse = false }) {
  const path = reverse
    ? 'M199,30 a99,29 0 1,1 -198,0 a99,29 0 1,1 198,0'
    : 'M1,30 a99,29 0 1,0 198,0 a99,29 0 1,0 -198,0'
  return (
    <div
      className="absolute left-1/2 top-[58%] pointer-events-none"
      style={{ width, transform: `translate(-50%, -50%) translateZ(${z}px) rotate(${rot}deg)` }}
    >
      <svg viewBox="0 0 200 60" className="w-full overflow-visible" aria-hidden="true">
        <ellipse
          cx="100" cy="30" rx="99" ry="29" fill="none" stroke={color} strokeOpacity="0.6" strokeWidth="1.2"
          style={{ filter: `drop-shadow(0 0 6px ${color})` }}
        />
        <circle r="3.4" fill={color} style={{ filter: `drop-shadow(0 0 6px ${color})` }}>
          <animateMotion dur={`${dur}s`} repeatCount="indefinite" path={path} />
        </circle>
      </svg>
    </div>
  )
}

function Portrait3D() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-16, 16]), { stiffness: 120, damping: 18 })
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [11, -11]), { stiffness: 120, damping: 18 })

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width - 0.5)
    py.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    px.set(0)
    py.set(0)
  }

  return (
    <div
      ref={ref}
      onPointerMove={reduce ? undefined : onMove}
      onPointerLeave={onLeave}
      className="relative mx-auto w-full max-w-[420px] pt-24 pb-6 select-none"
      style={{ perspective: 1400 }}
    >
      <motion.div
        className="relative mx-auto"
        style={{
          width: '100%',
          aspectRatio: '5 / 6',
          transformStyle: 'preserve-3d',
          rotateX: reduce ? 0 : rotateX,
          rotateY: reduce ? 0 : rotateY,
        }}
        // gentle idle sway so touch devices (no hover) still feel 3D
        animate={reduce ? {} : { rotateZ: [0, 0.6, 0, -0.6, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* back glow */}
        <div
          className="absolute -inset-10 rounded-full blur-3xl opacity-60"
          style={{ transform: 'translateZ(-140px)', background: 'radial-gradient(circle at 50% 45%, #6C63FF 0%, rgba(0,212,255,0.35) 45%, transparent 70%)' }}
        />

        {/* orbit rings: flat ellipses at fixed depths (behind the frame / between frame and portrait) */}
        <Orbit z={-70} width="124%" color="#00D4FF" dur={14} rot={-14} />
        <Orbit z={45} width="104%" color="#6C63FF" dur={19} rot={10} reverse />

        {/* glass frame */}
        <div
          className="absolute inset-0 rounded-[28px] p-[1px]"
          style={{
            background: 'linear-gradient(150deg, rgba(108,99,255,0.9), rgba(255,255,255,0.08) 40%, rgba(0,212,255,0.7))',
            boxShadow: '0 40px 90px rgba(108,99,255,0.35)',
          }}
        >
          <div
            className="relative w-full h-full rounded-[27px] overflow-hidden"
            style={{ background: 'linear-gradient(165deg, #1b1a3a 0%, #0d0d18 70%)' }}
          >
            {/* grid floor */}
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(108,99,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(108,99,255,0.35) 1px, transparent 1px)',
                backgroundSize: '34px 34px',
                maskImage: 'linear-gradient(to top, black, transparent 75%)',
                WebkitMaskImage: 'linear-gradient(to top, black, transparent 75%)',
              }}
            />
            <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 30%, rgba(0,212,255,0.16), transparent 60%)' }} />
          </div>
        </div>

        {/* portrait: stands in front of the frame and pops out of the top */}
        <img
          src="/jahanzaib.webp"
          alt="Jahanzaib Javed"
          draggable={false}
          className="absolute left-1/2 bottom-0 pointer-events-none"
          style={{
            height: '124%',
            width: 'auto',
            transform: 'translateX(-50%) translateZ(90px)',
            WebkitMaskImage: 'linear-gradient(to bottom, #000 82%, transparent 100%)',
            maskImage: 'linear-gradient(to bottom, #000 82%, transparent 100%)',
            filter: 'drop-shadow(0 25px 35px rgba(0,0,0,0.55))',
          }}
        />

        {/* name plate */}
        <div
          className="absolute left-5 right-5 -bottom-6 rounded-2xl glass-card px-5 py-3 text-center"
          style={{ transform: 'translateZ(130px)', boxShadow: '0 20px 40px rgba(0,0,0,0.5)', border: '1px solid rgba(108,99,255,0.45)' }}
        >
          <div className="font-heading font-bold text-white">Jahanzaib Javed</div>
          <div className="text-xs font-body text-accentAlt">Healthcare Software &amp; AI Engineer</div>
        </div>

        {/* floating chips at different depths */}
        <Float3D z={170} className="left-1 sm:-left-10 top-[22%]" delay={0}>
          <div className="text-2xl font-heading font-bold text-gradient leading-none">7+</div>
          <div className="text-[11px] font-body text-textSecondary mt-1">Years Exp.</div>
        </Float3D>
        <Float3D z={190} className="right-1 sm:-right-10 top-[40%]" delay={0.6} amp={10}>
          <div className="text-2xl font-heading font-bold text-gradient leading-none">112</div>
          <div className="text-[11px] font-body text-textSecondary mt-1">Projects</div>
        </Float3D>
        <Float3D z={150} className="left-1 sm:-left-12 bottom-[24%]" delay={1.1} amp={7}>
          <div className="text-xs font-heading font-semibold text-[#10B981]">HIPAA-ready</div>
        </Float3D>
        <Float3D z={160} className="right-1 sm:-right-10 top-[8%]" delay={0.3} amp={9}>
          <div className="text-xs font-heading font-semibold text-[#EC4899]">Voice AI agents</div>
        </Float3D>
      </motion.div>
    </div>
  )
}

export default function About({ darkMode }) {
  const textColor = darkMode ? 'text-textSecondary' : 'text-gray-600'
  const headColor = darkMode ? 'text-white' : 'text-gray-900'
  const cardBg = darkMode ? 'glass-card' : 'bg-white shadow-sm border border-gray-100'

  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <FadeUp>
          <div className="text-center mb-10">
            <p className="text-accent font-heading font-semibold text-sm uppercase tracking-widest mb-3">About Me</p>
            <h2 className={`section-heading ${headColor}`}>The Engineer Behind the Work</h2>
            <div className="w-16 h-1 accent-gradient rounded-full mx-auto" />
          </div>
        </FadeUp>

        <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
          {/* Left: 3D portrait */}
          <FadeUp delay={0.1}>
            <Portrait3D />
          </FadeUp>

          {/* Right: Bio */}
          <FadeUp delay={0.2}>
            <div className="space-y-5">
              <h3 className={`font-heading font-bold text-2xl ${headColor}`}>
                Hi, I&apos;m Jahanzaib 👋
              </h3>
              <p className={`font-body text-base leading-relaxed ${textColor}`}>
                I&apos;m a Senior Full-Stack Developer with over <strong className="text-accent">7 years of professional experience</strong> (since 2017),
                now focused on <strong className={headColor}>healthcare software and AI agents</strong> — patient-facing products,
                EMR/EHR integrations, and the voice and chat agents that sit on top of them.
              </p>
              <p className={`font-body text-base leading-relaxed ${textColor}`}>
                My core stack spans <strong className={headColor}>Next.js, React, Node.js, Python and Ruby on Rails</strong>,
                backed by PostgreSQL and MongoDB and deployed on AWS. I design for <strong className={headColor}>HIPAA</strong> from
                the first commit: encryption, role-based access and complete audit trails.
              </p>
              <p className={`font-body text-base leading-relaxed ${textColor}`}>
                On the AI side I build <strong className="text-accent">voice and chat agents</strong> with{' '}
                <strong className={headColor}>Retell AI, Vapi and ElevenLabs</strong>, powered by models like OpenAI and Claude and
                wired into scheduling, intake and documentation workflows — always with guardrails and a human hand-off.
              </p>
              <p className={`font-body text-base leading-relaxed ${textColor}`}>
                I&apos;ve had the privilege of working with clients from{' '}
                <strong className={headColor}>USA, UK, Canada, Finland, Germany, and Pakistan</strong>,
                delivering value across HealthTech, FinTech, E-Commerce, Real Estate, and more.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                {['🇺🇸 USA', '🇬🇧 UK', '🇨🇦 Canada', '🇫🇮 Finland', '🇩🇪 Germany', '🇵🇰 Pakistan'].map((c) => (
                  <span key={c} className="skill-pill text-xs">{c}</span>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>

        {/* Skills Grid */}
        <FadeUp delay={0.1}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {skillGroups.map((group, i) => (
              <motion.div
                key={group.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`rounded-xl p-5 ${cardBg} glow-border`}
              >
                <h4 className={`font-heading font-semibold text-sm uppercase tracking-wider mb-4 ${
                  group.type === 'accent' ? 'text-accent' : 'text-accentAlt'
                }`}>
                  {group.icon} {group.label}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {group.pills.map((pill) => (
                    <span key={pill} className={group.type === 'accent' ? 'skill-pill' : 'skill-pill-alt'}>
                      {pill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </FadeUp>

        {/* AI Voice & Agent Stack */}
        <FadeUp delay={0.2}>
          <div
            className="rounded-2xl p-8 glow-border"
            style={{ background: 'linear-gradient(135deg, rgba(108,99,255,0.08) 0%, rgba(0,212,255,0.05) 100%)' }}
          >
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="text-2xl">🎙️</span>
              <h3 className={`font-heading font-bold text-xl ${headColor}`}>AI Voice &amp; Agent Stack</h3>
              <span
                className="px-3 py-1 rounded-full text-xs font-heading font-bold"
                style={{ background: 'rgba(255,165,0,0.15)', border: '1px solid rgba(255,165,0,0.4)', color: '#FFA500' }}
              >
                Superpower
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              {aiTools.map((tool) => (
                <span key={tool} className="ai-pill">{tool}</span>
              ))}
            </div>
          </div>
        </FadeUp>

        {/* Closing line (no contact details, works on any platform) */}
        <FadeUp delay={0.1}>
          <div
            className="relative mt-16 rounded-3xl p-[1px] overflow-hidden"
            style={{ background: 'linear-gradient(135deg, rgba(108,99,255,0.9), rgba(255,255,255,0.06) 45%, rgba(0,212,255,0.8))' }}
          >
            <div
              className="relative rounded-[23px] px-8 py-12 sm:py-14 text-center overflow-hidden"
              style={{ background: 'linear-gradient(160deg, rgba(22,22,34,0.97), rgba(10,10,16,0.97))' }}
            >
              <div
                className="absolute -top-24 left-1/2 -translate-x-1/2 w-[28rem] h-48 rounded-full blur-3xl opacity-40 pointer-events-none"
                style={{ background: 'radial-gradient(circle, #6C63FF, transparent 70%)' }}
              />
              <p className="relative text-accentAlt font-heading font-semibold text-sm uppercase tracking-widest mb-3">Let&apos;s build it</p>
              <h3 className="relative font-heading font-bold text-3xl sm:text-4xl text-white mb-4">
                Have a healthcare product or AI agent in mind?
              </h3>
              <p className="relative font-body text-base sm:text-lg text-textSecondary max-w-2xl mx-auto">
                Send me a message on the platform where you found this portfolio. Tell me what you&apos;re building and I&apos;ll
                come back with a clear plan and next steps.
              </p>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
