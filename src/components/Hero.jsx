import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { FiArrowRight, FiLayers } from 'react-icons/fi'
import { scrollToSelector } from '../lib/scroll'
import { store, subscribe, voice } from '../lib/sceneStore'
import { callTranscript } from '../data/callTranscript'
import { useAgentCall } from '../lib/agentCall'
import CallChip from './ui/CallChip'
import TranscriptPanel from './ui/TranscriptPanel'
import { FiFileText } from 'react-icons/fi'

const stats = [
  { value: '7+', label: 'Years Experience' },
  { value: '112', label: 'Projects Delivered' },
  { value: '78', label: 'Happy Clients' },
  { value: '17+', label: 'Countries Served' },
]

const stack = {
  web: ['Next.js', 'React', 'Node.js', 'Python', 'Ruby on Rails'],
  agents: ['Retell AI', 'Vapi', 'ElevenLabs', 'OpenAI', 'Claude'],
}

const go = (selector) => (e) => {
  e.preventDefault()
  scrollToSelector(selector)
}

export default function Hero() {
  const call = useAgentCall()
  // the phone is drawn by the fixed background canvas, so its click target is fixed too
  const [heroActive, setHeroActive] = useState(store.active === 'hero')
  useEffect(() => subscribe((id) => setHeroActive(id === 'hero')), [])

  // transcript panel
  const hasTranscript = callTranscript.length > 0
  const [open, setOpen] = useState(false)
  const started = call.status === 'playing' || call.status === 'paused'
  useEffect(() => {
    voice.panelOpen = open
    return () => { voice.panelOpen = false }
  }, [open])

  // the fixed click-target must sit exactly where the phone is drawn:
  // camera z=9, fov 50 -> half-height 9*tan(25deg); phone world-x maps to a % of the viewport width
  const [vp, setVp] = useState({ w: window.innerWidth, h: window.innerHeight })
  useEffect(() => {
    const onResize = () => setVp({ w: window.innerWidth, h: window.innerHeight })
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  const wide = vp.w >= 1280
  const phoneX = 2.9 - (open && wide ? 1.45 : 0)
  const phoneLeft = 50 + (50 * phoneX) / (9 * Math.tan((25 * Math.PI) / 180) * (vp.w / vp.h))
  const panelProps = { lines: callTranscript, current: call.time.current, started, onSeek: call.seek, onClose: () => setOpen(false) }
  const toggleBtn = hasTranscript && (
    <button
      type="button"
      onClick={() => setOpen((o) => !o)}
      aria-expanded={open}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-heading font-semibold text-white/80 hover:text-white bg-white/5 hover:bg-white/10 border border-white/15 transition-colors"
    >
      <FiFileText size={14} /> {open ? 'Hide transcript' : 'View transcript'}
    </button>
  )

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-28 pb-16 px-6">
      <div className="max-w-7xl mx-auto w-full">
        <div className="max-w-2xl text-center lg:text-left mx-auto lg:mx-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-body"
            style={{ background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.3)', color: '#A89FFF' }}
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Healthcare software &amp; AI engineer
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-heading font-bold text-4xl sm:text-5xl xl:text-6xl leading-[1.08] mb-5 text-white"
          >
            Healthcare products and AI agents,{' '}
            <span className="text-gradient">engineered to be trusted.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl font-heading font-semibold mb-4 min-h-[2rem]"
            style={{ color: '#00D4FF' }}
          >
            <TypeAnimation
              sequence={[
                'Patient portals & clinical dashboards', 2200,
                'EMR / EHR integrations (FHIR · HL7)', 2200,
                'AI voice & chat agents (Retell · Vapi · ElevenLabs)', 2200,
                'Next.js · React · Node.js · Python · Rails', 2200,
                'Clinical documentation automation', 2200,
                'HIPAA-ready architecture', 2200,
              ]}
              wrapper="span"
              speed={55}
              deletionSpeed={75}
              repeat={Infinity}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-base md:text-lg mb-8 max-w-xl mx-auto lg:mx-0 font-body leading-relaxed text-textSecondary"
          >
            I&apos;m Jahanzaib — a senior full-stack engineer with 7+ years shipping secure software across
            Next.js, React, Node.js, Python and Rails. I build the platforms, the integrations and the AI voice
            and chat agents on top of them, so clinics and health-tech teams automate real work without putting
            patient data at risk.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8"
          >
            <a href="#projects" onClick={go('#projects')} className="btn-primary text-base justify-center">
              See selected work <FiLayers size={18} />
            </a>
            <a href="#healthcare" onClick={go('#healthcare')} className="btn-outline text-base justify-center">
              Explore what I build <FiArrowRight size={18} />
            </a>
          </motion.div>
          {/* phone is behind the text on small screens, so the player lives in the flow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="lg:hidden flex flex-col items-center gap-3 mb-8"
          >
            <CallChip status={call.status} time={call.time} onClick={call.toggle} />
            {toggleBtn}
          </motion.div>

          {/* inline transcript: phones, tablets and mid-width laptops (wide screens get the side panel) */}
          <AnimatePresence>
            {hasTranscript && open && !wide && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden mb-8"
              >
                <TranscriptPanel {...panelProps} className="h-[380px] text-left" />
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="flex flex-wrap gap-2 justify-center lg:justify-start mb-8 max-w-xl mx-auto lg:mx-0"
          >
            {stack.web.map((t) => <span key={t} className="skill-pill">{t}</span>)}
            {stack.agents.map((t) => <span key={t} className="ai-pill">{t}</span>)}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto lg:mx-0"
          >
            {stats.map((s) => (
              <div key={s.label} className="glass-card rounded-xl p-3 glow-border text-center">
                <div className="font-heading font-bold text-2xl text-gradient mb-0.5">{s.value}</div>
                <div className="text-[11px] font-body text-textSecondary">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* desktop: click the 3D phone to play the call */}
      <AnimatePresence>
        {heroActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, delay: 0.8 }}
            className="hidden lg:block fixed z-30"
            style={{ left: `${phoneLeft}%`, top: '50%', transform: 'translate(-50%, -50%)', width: 'min(330px, 24vw)', height: '60vh', transition: 'left 0.8s cubic-bezier(0.22,1,0.36,1)' }}
          >
            <button
              type="button"
              onClick={call.toggle}
              aria-label="Play sample call from my AI voice agent"
              className="absolute inset-0 rounded-[44px] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-accentAlt"
            />
            <div className="absolute left-1/2 -translate-x-1/2 top-full mt-4 flex flex-col items-center gap-2.5">
              <CallChip status={call.status} time={call.time} onClick={call.toggle} />
              {toggleBtn}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* wide screens: transcript docks on the right while the phone slides left */}
      <AnimatePresence>
        {heroActive && hasTranscript && open && wide && (
          <motion.div
            initial={{ opacity: 0, x: 40, y: '-50%' }}
            animate={{ opacity: 1, x: 0, y: '-50%' }}
            exit={{ opacity: 0, x: 40, y: '-50%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed z-30 right-6"
            style={{ top: '50%', width: 'min(390px, 28vw)' }}
          >
            <TranscriptPanel {...panelProps} className="h-[min(72vh,620px)]" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-xs font-body text-[#777]">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border-2 border-[#333] flex items-start justify-center pt-1"
        >
          <div className="w-1 h-2 rounded-full bg-accent" />
        </motion.div>
      </motion.div>
    </section>
  )
}
