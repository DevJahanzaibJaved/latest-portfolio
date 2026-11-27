import { lazy, Suspense, useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { setLenis, scrollToSelector, scrollToTop } from '../lib/scroll'
import { startTracking } from '../lib/sceneStore'

const BackgroundScene = lazy(() => import('../components/three/BackgroundScene'))

function canRender3D() {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

export default function SiteLayout() {
  const { pathname, hash } = useLocation()
  const [scene, setScene] = useState(null) // null | 'full' | 'lite'

  // smooth scroll + 3D background live for the whole session (they survive route changes)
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
    return () => {
      cancelAnimationFrame(raf)
      lenis?.destroy()
      setLenis(null)
    }
  }, [])

  // re-read the page's [data-scene-id] sections whenever the route changes
  useEffect(() => startTracking(), [pathname])

  // scroll to the top on navigation, or to the #hash target (e.g. /#projects from another page)
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => scrollToSelector(hash), 120)
      return () => clearTimeout(t)
    }
    scrollToTop()
  }, [pathname, hash])

  return (
    <div className="bg-bg text-textPrimary min-h-screen">
      {scene && (
        <Suspense fallback={null}>
          <BackgroundScene lite={scene === 'lite'} />
        </Suspense>
      )}
      <Navbar />
      <main className="relative z-10 overflow-x-clip">
        <Outlet />
        <Footer darkMode />
      </main>
    </div>
  )
}
