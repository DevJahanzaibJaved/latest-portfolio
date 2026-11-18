import { useEffect, useRef } from 'react'
import { FiX, FiCpu, FiUser } from 'react-icons/fi'

const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

// Chat-style transcript that follows the audio. Click a line to jump to it.
export default function TranscriptPanel({ lines, current, started, onSeek, onClose, className = '', bodyClassName = '' }) {
  const bodyRef = useRef(null)
  const userScrollUntil = useRef(0)

  // index of the line being spoken now (-1 before playback starts)
  let active = -1
  if (started) for (let i = 0; i < lines.length; i++) if (lines[i].t <= current + 0.2) active = i

  // keep the active line centred, unless the visitor is scrolling by hand
  useEffect(() => {
    const body = bodyRef.current
    if (!body || active < 0 || performance.now() < userScrollUntil.current) return
    const el = body.querySelector(`[data-line="${active}"]`)
    if (!el) return
    body.scrollTo({ top: el.offsetTop - body.clientHeight / 2 + el.clientHeight / 2, behavior: 'smooth' })
  }, [active])

  const pause = () => { userScrollUntil.current = performance.now() + 4000 }

  return (
    <div
      className={`flex flex-col rounded-3xl overflow-hidden ${className}`}
      style={{
        background: 'linear-gradient(160deg, rgba(24,24,34,0.96), rgba(10,10,16,0.97))',
        border: '1px solid rgba(108,99,255,0.45)',
        boxShadow: '0 30px 80px rgba(0,0,0,0.55), 0 0 50px rgba(108,99,255,0.18)',
      }}
      role="region"
      aria-label="Call transcript"
    >
      <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-white/10">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="relative flex w-2.5 h-2.5">
            {started && <span className="absolute inset-0 rounded-full animate-ping bg-green-400 opacity-60" />}
            <span className={`relative w-2.5 h-2.5 rounded-full ${started ? 'bg-green-400' : 'bg-white/30'}`} />
          </span>
          <span className="font-heading font-bold text-sm text-white truncate">Live transcript</span>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-heading font-semibold uppercase tracking-wider text-accentAlt border border-accentAlt/40">
            Demo call
          </span>
        </div>
        <button onClick={onClose} aria-label="Close transcript" className="w-8 h-8 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors">
          <FiX size={16} />
        </button>
      </div>

      <div
        ref={bodyRef}
        data-lenis-prevent
        onWheel={pause}
        onTouchMove={pause}
        onPointerDown={pause}
        className={`flex-1 overflow-y-auto overscroll-contain px-4 py-4 space-y-3 ${bodyClassName}`}
      >
        {lines.map((l, i) => {
          const isAgent = l.who === 'agent'
          const on = i === active
          return (
            <div key={i} data-line={i} className={`flex ${isAgent ? 'justify-start' : 'justify-end'}`}>
              <button
                type="button"
                onClick={() => onSeek(l.t)}
                aria-label={`Jump to ${fmt(l.t)}`}
                className="text-left max-w-[88%] rounded-2xl px-3.5 py-2.5 transition-all duration-300"
                style={{
                  background: isAgent ? 'rgba(108,99,255,0.16)' : 'rgba(255,255,255,0.07)',
                  border: `1px solid ${on ? (isAgent ? '#8f88ff' : 'rgba(255,255,255,0.45)') : isAgent ? 'rgba(108,99,255,0.35)' : 'rgba(255,255,255,0.1)'}`,
                  boxShadow: on ? `0 0 24px ${isAgent ? 'rgba(108,99,255,0.45)' : 'rgba(255,255,255,0.12)'}` : 'none',
                  opacity: started ? (on ? 1 : 0.55) : 0.92,
                  transform: on ? 'scale(1.015)' : 'scale(1)',
                }}
              >
                <span className="flex items-center gap-1.5 mb-1 text-[10.5px] font-heading font-semibold uppercase tracking-wider" style={{ color: isAgent ? '#A89FFF' : '#B4B4BC' }}>
                  {isAgent ? <FiCpu size={11} /> : <FiUser size={11} />}
                  {isAgent ? 'AI agent' : 'Caller'}
                  <span className="font-body normal-case tracking-normal text-white/40">· {fmt(l.t)}</span>
                </span>
                <span className="block font-body text-[13.5px] leading-relaxed text-[#E4E4EA]">{l.text}</span>
              </button>
            </div>
          )
        })}
      </div>

      <div className="px-5 py-2.5 border-t border-white/10 text-[11px] font-body text-white/40">
        Tap any line to jump to that moment in the call.
      </div>
    </div>
  )
}
