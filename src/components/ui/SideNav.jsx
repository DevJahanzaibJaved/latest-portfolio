import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { store, subscribe } from '../../lib/sceneStore'
import { scrollToSelector } from '../../lib/scroll'

const items = [
  { scene: 'hero', label: 'Intro', target: '#hero' },
  { scene: 'healthcare', label: 'Healthcare', target: '#healthcare' },
  { scene: 'agents', label: 'AI Agents', target: '#agents' },
  { scene: 'projects', label: 'Work', target: '#projects' },
  { scene: 'expertise', label: 'Expertise', target: '#expertise' },
  { scene: 'process', label: 'Process', target: '#process' },
  { scene: 'about', label: 'About', target: '#about' },
]

// Order used to decide which dot is "current" for in-between sections.
const ORDER = ['hero', 'proof', 'healthcare', 'agents', 'projects', 'testimonials', 'expertise', 'process', 'about']

function dotFor(active) {
  const idx = ORDER.indexOf(active)
  let current = items[0].scene
  for (const it of items) if (ORDER.indexOf(it.scene) <= idx) current = it.scene
  return current
}

export default function SideNav() {
  const [current, setCurrent] = useState(dotFor(store.active))

  useEffect(() => subscribe((id) => setCurrent(dotFor(id))), [])

  return (
    <nav className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col gap-4" aria-label="Section navigation">
      {items.map((it) => {
        const on = it.scene === current
        return (
          <button
            key={it.scene}
            onClick={() => scrollToSelector(it.target)}
            aria-label={`Go to ${it.label}`}
            className="group flex items-center justify-end gap-3"
          >
            <span className="text-xs font-heading font-medium text-white/0 group-hover:text-white/80 transition-colors">{it.label}</span>
            <motion.span
              animate={{ scale: on ? 1.5 : 1, backgroundColor: on ? '#00D4FF' : 'rgba(255,255,255,0.25)' }}
              className="block w-2 h-2 rounded-full"
              style={{ boxShadow: on ? '0 0 12px #00D4FF' : 'none' }}
            />
          </button>
        )
      })}
    </nav>
  )
}
