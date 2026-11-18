import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { FiStar, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import Tilt from './ui/Tilt'

const testimonials = [
  {
    name: 'Joseph Paul Silvashy',
    role: 'CTO, ForceBrands',
    avatar: 'JP',
    color: '#6C63FF',
    stars: 5,
    text: "Jahanzaib is an exceptional developer who consistently delivers high-quality work. His deep expertise in Ruby on Rails transformed our talent platform into a truly scalable marketplace. He's proactive, communicates clearly, and always goes beyond what's asked.",
  },
  {
    name: 'Jaspreet Sahota',
    role: 'Product Manager, Doctors Galaxy',
    avatar: 'JS',
    color: '#00D4FF',
    stars: 5,
    text: "Working with Jahanzaib has been a pleasure. He quickly understood our complex requirements and delivered a robust, performant solution ahead of schedule. His knowledge of full-stack development and attention to detail are outstanding.",
  },
  {
    name: 'Alda L.',
    role: 'Co-Founder, DearBrightly',
    avatar: 'AL',
    color: '#F97316',
    stars: 5,
    text: "Jahanzaib built our entire platform from scratch — clean architecture, beautiful UI, and rock-solid deployment. He's one of those rare developers who truly cares about the product, not just the code. Highly recommend for any serious project.",
  },
  {
    name: 'Gareth Cuddy',
    role: 'Capture Proof',
    avatar: 'GC',
    color: '#EC4899',
    stars: 5,
    text: "Jahanzaib did a fantastic job managing both our application infrastructure and the integration of our new AI features. If you need a reliable, top-tier developer who can handle everything from development to deployments. Highly recommended!",
  },
]

const CARD_W = 'min(430px, 80vw)'

function Stars({ count }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <FiStar key={i} size={16} className="fill-yellow-400 text-yellow-400" />
      ))}
    </div>
  )
}

// Decorative cube built from six CSS-3D faces
function Cube({ size = 56, color = '#6C63FF', className = '', duration = 18, reverse = false }) {
  const half = size / 2
  const faces = [
    'rotateY(0deg)', 'rotateY(180deg)', 'rotateY(90deg)', 'rotateY(-90deg)', 'rotateX(90deg)', 'rotateX(-90deg)',
  ]
  return (
    <div className={`absolute pointer-events-none ${className}`} style={{ perspective: 600, width: size, height: size }} aria-hidden="true">
      <div
        className="cube-spin w-full h-full relative"
        style={{ transformStyle: 'preserve-3d', animationDuration: `${duration}s`, animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        {faces.map((f) => (
          <div
            key={f}
            className="absolute inset-0"
            style={{
              transform: `${f} translateZ(${half}px)`,
              border: `1px solid ${color}88`,
              background: `linear-gradient(135deg, ${color}22, transparent)`,
              boxShadow: `inset 0 0 18px ${color}33`,
            }}
          />
        ))}
      </div>
    </div>
  )
}

function TestimonialCard({ t, focused }) {
  const body = (
    <div
      className="relative h-full rounded-3xl p-[1px]"
      style={{
        background: `linear-gradient(145deg, ${t.color}aa, rgba(255,255,255,0.05) 40%, ${t.color}44)`,
        boxShadow: focused ? `0 30px 80px ${t.color}30, 0 0 0 1px ${t.color}22` : '0 20px 50px rgba(0,0,0,0.5)',
        transformStyle: 'preserve-3d',
      }}
    >
      <div
        className="relative h-full rounded-[22px] p-7 flex flex-col gap-5"
        style={{
          background: 'linear-gradient(160deg, rgba(28,28,34,0.96), rgba(12,12,16,0.96))',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* glossy highlight */}
        <div
          className="absolute inset-0 rounded-[22px] pointer-events-none"
          style={{ background: 'linear-gradient(120deg, rgba(255,255,255,0.07) 0%, transparent 35%)' }}
        />

        {/* floating quote mark (pops forward in 3D) */}
        <div
          className="font-heading font-black leading-none select-none"
          style={{ fontSize: '5.5rem', color: t.color, opacity: 0.9, transform: 'translateZ(60px)', textShadow: `0 0 30px ${t.color}66`, height: '3.2rem' }}
        >
          &ldquo;
        </div>

        <div style={{ transform: 'translateZ(25px)' }}>
          <Stars count={t.stars} />
        </div>

        <p className="font-body text-[15px] leading-relaxed text-[#D4D4D8] flex-1" style={{ transform: 'translateZ(20px)' }}>
          {t.text}
        </p>

        <div className="flex items-center gap-3 pt-4 border-t border-white/10" style={{ transform: 'translateZ(35px)' }}>
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 font-heading font-bold text-white"
            style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}88)`, boxShadow: `0 0 0 3px ${t.color}33, 0 8px 20px ${t.color}55` }}
          >
            {t.avatar}
          </div>
          <div>
            <div className="font-heading font-semibold text-white">{t.name}</div>
            <div className="text-textSecondary text-xs font-body">{t.role}</div>
          </div>
        </div>
      </div>
    </div>
  )

  return focused ? (
    <Tilt max={7} className="h-full" style={{ transformStyle: 'preserve-3d' }}>
      {body}
    </Tilt>
  ) : (
    body
  )
}

export default function Testimonials() {
  const n = testimonials.length
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  const go = (dir) => setActive((a) => (a + dir + n) % n)

  useEffect(() => {
    if (paused || reduce) return
    const id = setInterval(() => setActive((a) => (a + 1) % n), 6500)
    return () => clearInterval(id)
  }, [paused, reduce, n])

  // shortest signed distance from the active card, so the ring wraps
  const offsetOf = (i) => {
    let d = i - active
    if (d > n / 2) d -= n
    if (d < -n / 2) d += n
    return d
  }

  return (
    <section className="relative py-24 px-6 overflow-hidden">
      {/* floating 3D cubes */}
      <Cube size={64} color="#6C63FF" className="hidden md:block left-[6%] top-24 opacity-80" duration={22} />
      <Cube size={42} color="#00D4FF" className="hidden md:block right-[9%] top-40" duration={16} reverse />
      <Cube size={30} color="#EC4899" className="hidden lg:block left-[14%] bottom-24" duration={14} />
      <Cube size={50} color="#F97316" className="hidden lg:block right-[6%] bottom-16 opacity-80" duration={20} reverse />

      <div className="max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-accent font-heading font-semibold text-sm uppercase tracking-widest mb-3">Client Feedback</p>
          <h2 className="section-heading text-white">Trusted by the teams I&apos;ve built for</h2>
          <p className="section-subheading mx-auto text-center mb-6">Words from founders, CTOs and product leads I&apos;ve shipped with.</p>
          <div className="w-16 h-1 accent-gradient rounded-full mx-auto" />
        </motion.div>

        {/* 3D coverflow */}
        <div
          className="relative mx-auto select-none"
          style={{ perspective: 1600, height: 470, touchAction: 'pan-y' }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') go(1)
            if (e.key === 'ArrowLeft') go(-1)
          }}
          aria-roledescription="carousel"
          aria-label="Client testimonials"
        >
          <motion.div
            className="absolute inset-0"
            style={{ transformStyle: 'preserve-3d' }}
            onPanEnd={(_, info) => {
              if (info.offset.x < -60) go(1)
              else if (info.offset.x > 60) go(-1)
            }}
          >
            {testimonials.map((t, i) => {
              const d = offsetOf(i)
              const abs = Math.abs(d)
              const focused = d === 0
              return (
                <motion.div
                  key={t.name}
                  initial={false}
                  animate={{
                    x: `${Math.max(-1.5, Math.min(1.5, d)) * 66}%`,
                    z: -abs * 240,
                    rotateY: -d * 34,
                    scale: 1 - abs * 0.08,
                    opacity: abs > 1 ? 0 : 1 - abs * 0.5,
                  }}
                  transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 110, damping: 20 }}
                  onClick={() => !focused && setActive(i)}
                  className="absolute top-0 h-[440px]"
                  style={{
                    width: CARD_W,
                    left: '50%',
                    marginLeft: `calc(${CARD_W} / -2)`,
                    zIndex: 10 - abs,
                    cursor: focused ? 'default' : 'pointer',
                    pointerEvents: abs > 1 ? 'none' : 'auto',
                    transformStyle: 'preserve-3d',
                  }}
                  aria-hidden={!focused}
                >
                  <TestimonialCard t={t} focused={focused} />
                </motion.div>
              )
            })}
          </motion.div>
        </div>

        {/* floor glow under the carousel */}
        <div
          className="mx-auto -mt-2 h-10 rounded-[50%] blur-2xl opacity-60 pointer-events-none"
          style={{ width: 'min(520px, 80%)', background: `radial-gradient(ellipse, ${testimonials[active].color}88, transparent 70%)`, transition: 'background 0.6s' }}
        />

        {/* controls */}
        <div className="flex items-center justify-center gap-5 mt-6">
          <button
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className="w-11 h-11 rounded-full glass-card glow-border flex items-center justify-center text-white hover:text-accentAlt transition-colors"
          >
            <FiChevronLeft size={20} />
          </button>

          <div className="flex items-center gap-2">
            {testimonials.map((t, i) => (
              <button
                key={t.name}
                onClick={() => setActive(i)}
                aria-label={`Show testimonial from ${t.name}`}
                className="h-2 rounded-full transition-all duration-300"
                style={{ width: i === active ? 28 : 8, background: i === active ? t.color : 'rgba(255,255,255,0.2)' }}
              />
            ))}
          </div>

          <button
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className="w-11 h-11 rounded-full glass-card glow-border flex items-center justify-center text-white hover:text-accentAlt transition-colors"
          >
            <FiChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  )
}
