// Shared, non-reactive state read every frame by the 3D scene.
// Keeping it outside React means scrolling never triggers re-renders.

// Live state of the sample-call player, read every frame by the phone's waveform.
export const voice = {
  analyser: null, // AnalyserNode once the audio has started
  data: null,
  playing: false,
  panelOpen: false, // transcript panel open (desktop shifts the phone to make room)
  pulseUntil: 0, // timestamp: show a visual-only ripple (used when no audio file exists yet)
  bins: new Float32Array(24).fill(0.15), // smoothed bar heights, 0..1
}

export const store = {
  active: 'hero', // id of the section currently in the middle of the viewport
  progress: 0, // 0..1 page scroll progress
  ndc: { x: 0, y: 0 }, // pointer in normalised device coords (-1..1)
}

// One 3D form per section. `x` is the horizontal offset on desktop (the text
// sits on the opposite side); `opacity` is lowered where content is full-width.
export const SCENES = {
  hero:         { shape: 'phone',   x: 2.9,  y: 0, scale: 1.0,  spin: 0,    tilt: 0,    opacity: 1,    sway: 0.5, colA: '#6C63FF', colB: '#00D4FF' },
  proof:        { shape: 'sphere',  x: 0,    y: 0, scale: 1.7,  spin: 0.06, tilt: 0.2,  opacity: 0.4,  colA: '#6C63FF', colB: '#00D4FF' },
  healthcare:   { shape: 'helix',   x: -3.0, y: 0, scale: 0.95, spin: 0.35, tilt: 0,    opacity: 1,    colA: '#10B981', colB: '#00D4FF' },
  agents:       { shape: 'network', x: 3.4,  y: 0, scale: 0.9, spin: 0.1,  tilt: 0.05, opacity: 1,    colA: '#EC4899', colB: '#6C63FF' },
  projects:     { shape: 'lattice', x: 0,    y: 0, scale: 1.6,  spin: 0.05, tilt: 0.3,  opacity: 0.4,  colA: '#6C63FF', colB: '#00D4FF' },
  testimonials: { shape: 'torus',   x: 0,    y: 0, scale: 1.4,  spin: 0.08, tilt: 0.5,  opacity: 0.45, colA: '#F97316', colB: '#EC4899' },
  expertise:    { shape: 'lattice', x: 0,    y: 0, scale: 1.6,  spin: 0.05, tilt: 0.3,  opacity: 0.24, colA: '#10B981', colB: '#6C63FF' },
  process:      { shape: 'galaxy',  x: 0,    y: 0, scale: 1.45, spin: 0.07, tilt: 1.0,  opacity: 0.65, colA: '#00D4FF', colB: '#6C63FF' },
  about:        { shape: 'sphere',  x: 0,    y: 0, scale: 1.5,  spin: 0.08, tilt: 0.1,  opacity: 0.28, colA: '#6C63FF', colB: '#EC4899' },
}

export const SECTION_ORDER = Object.keys(SCENES)

const listeners = new Set()
export const subscribe = (fn) => {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export function startTracking() {
  const els = SECTION_ORDER.map((id) => [id, document.querySelector(`[data-scene-id="${id}"]`)]).filter(([, el]) => el)
  let raf

  // pages without scene sections (services, blog, 404) get a calm, centred backdrop
  if (els.length === 0 && store.active !== 'proof') {
    store.active = 'proof'
    listeners.forEach((fn) => fn('proof'))
  }

  const tick = () => {
    const mid = window.innerHeight * 0.5
    let active = store.active
    for (const [id, el] of els) {
      const r = el.getBoundingClientRect()
      if (r.top <= mid && r.bottom > mid) active = id
    }
    if (active !== store.active) {
      store.active = active
      listeners.forEach((fn) => fn(active))
    }
    const max = document.documentElement.scrollHeight - window.innerHeight
    store.progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
    raf = requestAnimationFrame(tick)
  }
  tick()

  const onMove = (e) => {
    store.ndc.x = (e.clientX / window.innerWidth) * 2 - 1
    store.ndc.y = -((e.clientY / window.innerHeight) * 2 - 1)
  }
  window.addEventListener('pointermove', onMove, { passive: true })

  return () => {
    cancelAnimationFrame(raf)
    window.removeEventListener('pointermove', onMove)
  }
}
