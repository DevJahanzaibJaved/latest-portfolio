import { motion } from 'framer-motion'
import { scrollToSelector } from '../lib/scroll'
import Logo from './Logo'

const navLinks = [
  { label: 'Healthcare', href: '#healthcare' },
  { label: 'AI Agents', href: '#agents' },
  { label: 'Work', href: '#projects' },
  { label: 'About', href: '#about' },
]

export default function Footer({ darkMode }) {
  const borderColor = darkMode ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.07)'
  const textColor = darkMode ? 'text-textSecondary' : 'text-gray-500'
  const bg = 'bg-[#0A0A0A]/70 backdrop-blur-md'

  return (
    <footer className={`${bg} py-12 px-6 border-t`} style={{ borderColor }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Logo */}
          <div className="text-center md:text-left">
            <Logo showTagline className="justify-center md:justify-start" />
          </div>

          {/* Nav */}
          <div className="flex flex-wrap justify-center gap-5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); scrollToSelector(link.href) }}
                className={`text-sm font-heading font-medium transition-colors hover:text-accent ${textColor}`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 text-center" style={{ borderTop: `1px solid ${borderColor}` }}>
          <p className={`text-xs font-body ${textColor}`}>
            © {new Date().getFullYear()} Jahanzaib Javed. Built with React + Vite + Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  )
}
