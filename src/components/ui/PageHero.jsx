import { motion } from 'framer-motion'

export default function PageHero({ eyebrow, title, subtitle, children }) {
  return (
    <header className="pt-36 pb-12 px-6">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-4xl mx-auto text-center">
        {eyebrow && <p className="text-accent font-heading font-semibold text-sm uppercase tracking-widest mb-3">{eyebrow}</p>}
        <h1 className="font-heading font-bold text-4xl sm:text-5xl leading-[1.1] text-white mb-5">{title}</h1>
        {subtitle && <p className="font-body text-lg text-textSecondary max-w-2xl mx-auto">{subtitle}</p>}
        {children}
      </motion.div>
    </header>
  )
}
