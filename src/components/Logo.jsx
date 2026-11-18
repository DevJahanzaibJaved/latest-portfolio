import { useId } from 'react'

// Brand mark: a "J" with a voice waveform radiating from it.
// Voice AI + healthcare (pulse) in one symbol. Keep geometry in sync with public/favicon.svg.
const BARS = [
  { x: 5, y: 12, h: 8, delay: 0 },
  { x: 10.6, y: 7, h: 18, delay: 0.25 },
  { x: 16.2, y: 10.5, h: 11, delay: 0.5 },
]

export function LogoMark({ size = 36, animated = true, className = '' }) {
  const gid = useId()
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6C63FF" />
          <stop offset="100%" stopColor="#00D4FF" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="10" fill={`url(#${gid})`} />
      <g transform="translate(3 1.2)" fill="#fff" stroke="#fff">
        {BARS.map((b) => (
          <rect
            key={b.x}
            x={b.x}
            y={b.y}
            width="3.4"
            height={b.h}
            rx="1.7"
            stroke="none"
            className={animated ? 'logo-bar' : undefined}
            style={animated ? { animationDelay: `${b.delay}s` } : undefined}
          />
        ))}
        <path
          d="M27 6 V21 C27 27.5 22.5 31.5 17 31.5 C13.5 31.5 11 30 9 27.5"
          fill="none"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  )
}

export default function Logo({ showTagline = false, nameClassName = 'block', taglineClassName = 'block', className = '' }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark size={38} />
      <span className={`leading-tight ${nameClassName}`}>
        <span className="block font-heading font-bold text-[17px] tracking-tight text-white">Jahanzaib Javed</span>
        {showTagline && (
          <span className={`font-body text-[10.5px] tracking-wide text-textSecondary ${taglineClassName}`}>Healthcare Software &amp; AI Engineer</span>
        )}
      </span>
    </span>
  )
}
