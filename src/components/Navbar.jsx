import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'
import { scrollToSelector } from '../lib/scroll'
import Logo from './Logo'

const navLinks = [
  { label: 'Healthcare', href: '#healthcare' },
  { label: 'AI Agents', href: '#agents' },
  { label: 'Work', href: '#projects' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
]

const pageLinks = [
  { label: 'Services', to: '/services' },
  { label: 'Blog', to: '/blog' },
]

export default function Navbar() {
  const darkMode = true
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const { pathname } = useLocation()
  const navigate = useNavigate()
  const onHome = pathname === '/'

  useEffect(() => setMobileOpen(false), [pathname])

  // on the homepage: smooth-scroll to the section; elsewhere: go home, then scroll (handled by the layout)
  const handleNav = (href) => {
    setMobileOpen(false)
    if (onHome) scrollToSelector(href)
    else navigate(`/${href}`)
  }

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'py-3 backdrop-blur-xl bg-black/70 border-b border-white/5 shadow-lg shadow-black/20'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" onClick={() => onHome && scrollToSelector('#hero')} aria-label="Jahanzaib Javed, home">
            <Logo showTagline nameClassName="hidden sm:block" taglineClassName="hidden xl:block" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={onHome ? link.href : `/${link.href}`}
                onClick={(e) => { e.preventDefault(); handleNav(link.href) }}
                className={`text-sm font-heading font-medium transition-colors duration-200 hover:text-accent ${
                  darkMode ? 'text-textSecondary' : 'text-gray-600'
                }`}
              >
                {link.label}
              </a>
            ))}
            <span className="h-4 w-px bg-white/15" aria-hidden="true" />
            {pageLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `text-sm font-heading font-semibold transition-colors duration-200 hover:text-accentAlt ${isActive ? 'text-accentAlt' : 'text-white'}`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
              className={`lg:hidden p-2 rounded-lg transition-all ${
                darkMode ? 'text-textSecondary hover:text-white' : 'text-gray-600'
              }`}
            >
              {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className={`fixed top-[60px] left-0 right-0 z-40 backdrop-blur-xl border-b ${
              darkMode
                ? 'bg-black/90 border-white/5'
                : 'bg-white/95 border-gray-100'
            }`}
          >
            <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-4">
              {pageLinks.map((l) => (
                <Link key={l.to} to={l.to} className="text-base font-heading font-semibold py-2 border-b border-white/5 text-white hover:text-accentAlt transition-colors">
                  {l.label}
                </Link>
              ))}
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={onHome ? link.href : `/${link.href}`}
                  onClick={(e) => { e.preventDefault(); handleNav(link.href) }}
                  className={`text-base font-heading font-medium py-2 border-b transition-colors ${
                    darkMode
                      ? 'text-textSecondary border-white/5 hover:text-white'
                      : 'text-gray-600 border-gray-100 hover:text-gray-900'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
