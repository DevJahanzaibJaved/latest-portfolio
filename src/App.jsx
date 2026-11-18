import { lazy, Suspense, useEffect, useState } from 'react'
import Lenis from 'lenis'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Companies from './components/Companies'
import Healthcare from './components/Healthcare'
import Agents from './components/Agents'
import Projects from './components/Projects'
import Testimonials from './components/Testimonials'
import Process from './components/Process'
import About from './components/About'
import Expertise from './components/Expertise'
import Footer from './components/Footer'
import Section3D from './components/ui/Section3D'
import SideNav from './components/ui/SideNav'
import { setLenis } from './lib/scroll'
import { startTracking } from './lib/sceneStore'

const BackgroundScene = lazy(() => import('./components/three/BackgroundScene'))

function canRender3D() {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

export default function App() {
  const [scene, setScene] = useState(null) // null | 'full' | 'lite'

  useEffect(() => {
    document.documentElement.classList.add('dark')

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let lenis, raf
    if (!reduce) {
      lenis = new Lenis({ lerp: 0.09 })
      setLenis(lenis)
      const loop = (t) => {
        lenis.raf(t)
        raf = requestAnimationFrame(loop)
      }
      raf = requestAnimationFrame(loop)
    }

    if (canRender3D()) {
      const small = window.matchMedia('(max-width: 767px)').matches
      const weak = (navigator.hardwareConcurrency || 8) <= 4
      setScene(small || weak ? 'lite' : 'full')
    }

    const stopTracking = startTracking()
    return () => {
      stopTracking()
      cancelAnimationFrame(raf)
      lenis?.destroy()
      setLenis(null)
    }
  }, [])

  return (
    <div className="bg-bg text-textPrimary">
      {scene && (
        <Suspense fallback={null}>
          <BackgroundScene lite={scene === 'lite'} />
        </Suspense>
      )}

      <Navbar />
      <SideNav />

      <main className="relative z-10 overflow-x-clip">
        <Section3D id="hero" flat><Hero /></Section3D>
        <Section3D id="proof"><Companies darkMode /></Section3D>
        <Section3D id="healthcare"><Healthcare /></Section3D>
        <Section3D id="agents"><Agents /></Section3D>
        <Section3D id="projects"><Projects darkMode /></Section3D>
        <Section3D id="testimonials"><Testimonials darkMode /></Section3D>
        <Section3D id="expertise"><Expertise darkMode /></Section3D>
        <Section3D id="process"><Process darkMode /></Section3D>
        <Section3D id="about"><About darkMode /></Section3D>
        <Footer darkMode />
      </main>
    </div>
  )
}
