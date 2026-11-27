import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'

// Internal links use the router; anything else opens normally. No contact details are ever rendered here.
export function SmartLink({ to, className, style, children }) {
  return /^https?:\/\//.test(to) ? (
    <a href={to} target="_blank" rel="noopener noreferrer" className={className} style={style}>{children}</a>
  ) : (
    <Link to={to} className={className} style={style}>{children}</Link>
  )
}

export default function CtaBlock({ eyebrow = "Let's build it", title, text, ctaText = 'See selected work', ctaLink = '/#projects' }) {
  return (
    <section
      className="relative rounded-3xl p-[1px] overflow-hidden"
      style={{ background: 'linear-gradient(135deg, rgba(108,99,255,0.9), rgba(255,255,255,0.06) 45%, rgba(0,212,255,0.8))' }}
    >
      <div className="relative rounded-[23px] px-8 py-12 text-center overflow-hidden" style={{ background: 'linear-gradient(160deg, rgba(22,22,34,0.97), rgba(10,10,16,0.97))' }}>
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[28rem] h-48 rounded-full blur-3xl opacity-40 pointer-events-none" style={{ background: 'radial-gradient(circle, #6C63FF, transparent 70%)' }} />
        <p className="relative text-accentAlt font-heading font-semibold text-sm uppercase tracking-widest mb-3">{eyebrow}</p>
        <h2 className="relative font-heading font-bold text-2xl sm:text-3xl text-white mb-3">{title}</h2>
        {text && <p className="relative font-body text-textSecondary max-w-xl mx-auto mb-7">{text}</p>}
        <SmartLink to={ctaLink} className="relative btn-primary text-base">
          {ctaText} <FiArrowRight size={18} />
        </SmartLink>
      </div>
    </section>
  )
}
