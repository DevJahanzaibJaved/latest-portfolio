import { useCallback, useEffect, useRef, useState } from 'react'
import { voice, subscribe } from './sceneStore'

// Drop your recording in /public/audio/ as agent-call.mp3 (or .m4a / .wav / .ogg).
const SOURCES = ['/audio/agent-call.mp3', '/audio/agent-call.m4a', '/audio/agent-call.wav', '/audio/agent-call.ogg']

async function findSource() {
  for (const url of SOURCES) {
    try {
      const res = await fetch(url, { method: 'HEAD' })
      const type = res.headers.get('content-type') || ''
      // a missing file falls back to index.html on SPA hosts, so check it really is audio
      if (res.ok && /audio|ogg|mpeg|mp4|wav/i.test(type) && !/html/i.test(type)) return url
    } catch {
      /* try the next one */
    }
  }
  return null
}

export function useAgentCall() {
  const audioRef = useRef(null)
  const ctxRef = useRef(null)
  const [status, setStatus] = useState('checking') // checking | ready | playing | paused | unavailable
  const [time, setTime] = useState({ current: 0, duration: 0 })

  useEffect(() => {
    let alive = true
    findSource().then((src) => {
      if (!alive) return
      if (!src) return setStatus('unavailable')
      const a = new Audio(src)
      a.preload = 'metadata'
      a.addEventListener('loadedmetadata', () => setTime((t) => ({ ...t, duration: a.duration })))
      a.addEventListener('timeupdate', () => setTime({ current: a.currentTime, duration: a.duration || 0 }))
      a.addEventListener('pause', () => { voice.playing = false })
      a.addEventListener('ended', () => {
        voice.playing = false
        setStatus('ready')
        setTime((t) => ({ ...t, current: 0 }))
      })
      audioRef.current = a
      setStatus('ready')
    })
    return () => {
      alive = false
      audioRef.current?.pause()
      voice.playing = false
    }
  }, [])

  // don't keep talking after the visitor has scrolled away from the hero
  useEffect(
    () =>
      subscribe((id) => {
        const a = audioRef.current
        if (id !== 'hero' && id !== 'proof' && a && !a.paused) {
          a.pause()
          setStatus('paused')
        }
      }),
    []
  )

  const toggle = useCallback(async () => {
    const a = audioRef.current
    if (!a) {
      voice.pulseUntil = performance.now() + 2600 // no recording yet: just ripple the waveform
      return
    }
    if (!ctxRef.current) {
      try {
        const AC = window.AudioContext || window.webkitAudioContext
        const ctx = new AC()
        const analyser = ctx.createAnalyser()
        analyser.fftSize = 256
        analyser.smoothingTimeConstant = 0.72
        ctx.createMediaElementSource(a).connect(analyser)
        analyser.connect(ctx.destination)
        ctxRef.current = ctx
        voice.analyser = analyser
        voice.data = new Uint8Array(analyser.frequencyBinCount)
      } catch {
        /* playback still works without the analyser; the bars just idle */
      }
    }
    if (ctxRef.current?.state === 'suspended') await ctxRef.current.resume()
    if (a.paused) {
      try {
        await a.play()
        voice.playing = true
        setStatus('playing')
      } catch {
        setStatus('ready')
      }
    } else {
      a.pause()
      setStatus('paused')
    }
  }, [])

  // jump to a moment (used by the transcript) and make sure it is playing
  const seek = useCallback(
    async (t) => {
      const a = audioRef.current
      if (!a) return
      a.currentTime = t
      setTime({ current: t, duration: a.duration || 0 })
      if (a.paused) await toggle()
    },
    [toggle]
  )

  return { status, time, toggle, seek }
}
