import { FiPlay, FiPause, FiMic } from 'react-icons/fi'

const fmt = (s) => {
  if (!s || !isFinite(s)) return ''
  const m = Math.floor(s / 60)
  return `${m}:${String(Math.floor(s % 60)).padStart(2, '0')}`
}

// Small glass pill that controls the sample-call audio.
export default function CallChip({ status, time, onClick, className = '' }) {
  const playing = status === 'playing'
  const unavailable = status === 'unavailable'
  const pct = time.duration ? Math.min(100, (time.current / time.duration) * 100) : 0

  let title = 'Hear a real call'
  let sub = time.duration ? `AI voice agent · ${fmt(time.duration)}` : 'AI voice agent in action'
  if (playing) { title = 'Playing call…'; sub = `${fmt(time.current)} / ${fmt(time.duration)}` }
  else if (status === 'paused') { title = 'Resume call'; sub = `${fmt(time.current)} / ${fmt(time.duration)}` }
  else if (unavailable) { title = 'Sample call coming soon'; sub = 'AI voice agent in action' }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={playing ? 'Pause sample call' : 'Play sample call from my AI voice agent'}
      aria-live="polite"
      className={`group relative flex items-center gap-3 pl-2 pr-5 py-2 rounded-full glass-card text-left transition-all hover:-translate-y-0.5 ${className}`}
      style={{ border: '1px solid rgba(108,99,255,0.5)', boxShadow: '0 12px 40px rgba(0,0,0,0.45), 0 0 30px rgba(108,99,255,0.25)' }}
    >
      <span className="relative flex-shrink-0">
        {!playing && !unavailable && (
          <span className="absolute inset-0 rounded-full animate-ping opacity-40" style={{ background: '#6C63FF' }} />
        )}
        <span
          className="relative w-11 h-11 rounded-full flex items-center justify-center text-white"
          style={{ background: 'linear-gradient(135deg, #6C63FF, #00D4FF)' }}
        >
          {playing ? <FiPause size={18} /> : unavailable ? <FiMic size={18} /> : <FiPlay size={18} className="ml-0.5" />}
        </span>
      </span>
      <span className="min-w-0">
        <span className="block font-heading font-semibold text-sm text-white leading-tight whitespace-nowrap">{title}</span>
        <span className="block font-body text-xs text-textSecondary whitespace-nowrap">{sub}</span>
      </span>
      {(playing || status === 'paused') && (
        <span className="absolute left-5 right-5 bottom-0 h-[2px] rounded-full bg-white/10 overflow-hidden">
          <span className="block h-full" style={{ width: `${pct}%`, background: 'linear-gradient(90deg,#6C63FF,#00D4FF)' }} />
        </span>
      )}
    </button>
  )
}
