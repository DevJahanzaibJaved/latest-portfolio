let lenis = null

export const setLenis = (instance) => {
  lenis = instance
}

// Pause / resume the smooth-scroll engine (used while a modal is open)
export const stopScroll = () => lenis?.stop()
export const startScroll = () => lenis?.start()

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true })
  else window.scrollTo(0, 0)
}

export function scrollToSelector(selector, offset = -72) {
  const el = document.querySelector(selector)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset, duration: 1.5 })
  else el.scrollIntoView({ behavior: 'smooth' })
}
