import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'

// Wraps a section so it tilts up out of depth as it enters the viewport and
// dims as it leaves. `id` is also what the 3D background keys its scene on.
export default function Section3D({ id, flat = false, children }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()

  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ['start end', 'start 0.4'] })
  const { scrollYProgress: exit } = useScroll({ target: ref, offset: ['end 0.6', 'end start'] })

  const rotateX = useTransform(enter, [0, 1], [14, 0])
  const scale = useTransform(enter, [0, 1], [0.95, 1])
  const y = useTransform(enter, [0, 1], [60, 0])
  const fadeIn = useTransform(enter, [0, 1], [0.1, 1])
  const fadeOut = useTransform(exit, [0, 1], [1, 0.25])
  const opacity = useTransform([fadeIn, fadeOut], ([a, b]) => a * b)

  if (reduce || flat) {
    return (
      <div ref={ref} data-scene-id={id}>
        {children}
      </div>
    )
  }

  return (
    <div ref={ref} data-scene-id={id} style={{ perspective: 1400 }}>
      <motion.div style={{ rotateX, scale, y, opacity, transformOrigin: '50% 0%' }}>{children}</motion.div>
    </div>
  )
}
