import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { buildShapes } from './shapes'
import { SCENES, store, voice } from '../../lib/sceneStore'

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uPR;
  uniform vec2 uNdc;
  uniform float uTan;
  uniform float uAspect;
  uniform vec3 uColA;
  uniform vec3 uColB;
  uniform float uBins[24];
  uniform float uPhone;
  attribute float aRand;
  attribute vec2 aWave; // x: waveform bar index (-1 = none), y: offset from the bar's centre
  varying vec3 vColor;
  varying float vTw;

  void main() {
    vec3 p = position;
    float phoneAmt = uPhone * (aWave.x > -0.5 ? 1.0 : 0.0); // 1 for waveform dots while the phone is shown
    // audio-reactive waveform bars on the phone screen
    if (aWave.x > -0.5 && uPhone > 0.001) {
      int bi = int(aWave.x + 0.5);
      p.y += aWave.y * (uBins[bi] - 1.0) * uPhone;
    }
    p += vec3(
      sin(uTime * 0.6 + aRand * 40.0),
      cos(uTime * 0.5 + aRand * 30.0),
      sin(uTime * 0.4 + aRand * 20.0)
    ) * 0.035 * (1.0 - 0.92 * phoneAmt);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);

    // cursor repulsion, evaluated at this particle's depth
    float depth = -mv.z;
    vec2 mouse = vec2(uNdc.x * uAspect, uNdc.y) * uTan * depth;
    vec2 d = mv.xy - mouse;
    float dist = length(d);
    // on the phone, repulsion is gentler and the waveform bars ignore it entirely
    float push = smoothstep(mix(1.5, 0.9, uPhone), 0.0, dist) * (1.0 - phoneAmt);
    mv.xy += normalize(d + 0.0001) * push * mix(0.7, 0.3, uPhone);

    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPR * (0.55 + aRand * 0.9) / depth * mix(1.0, 0.62, phoneAmt);

    float t = clamp(p.y * 0.14 + 0.5 + (aRand - 0.5) * 0.3, 0.0, 1.0);
    vColor = mix(uColA, uColB, t) + push * 0.35;
    vTw = 0.6 + 0.4 * sin(uTime * 1.5 + aRand * 50.0);
  }
`

const fragmentShader = /* glsl */ `
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vTw;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.05, d);
    gl_FragColor = vec4(vColor, a * uOpacity * vTw);
  }
`

function Particles({ count }) {
  const group = useRef()
  const spin = useRef(0)
  const progress = useRef(0)

  const { shapes, wave } = useMemo(() => buildShapes(count), [count])

  const { geometry, speeds } = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const pos = new Float32Array(count * 3)
    const rand = new Float32Array(count)
    const spd = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      // start scattered so the first scene "assembles" on load
      const v = new THREE.Vector3().randomDirection().multiplyScalar(6 + Math.random() * 6)
      pos.set([v.x, v.y, v.z], i * 3)
      rand[i] = Math.random()
      spd[i] = 0.9 + rand[i] * 2.6
    }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage))
    g.setAttribute('aRand', new THREE.BufferAttribute(rand, 1))
    g.setAttribute('aWave', new THREE.BufferAttribute(wave, 2))
    return { geometry: g, speeds: spd }
  }, [count, wave])

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSize: { value: 44 },
      uPR: { value: 1 },
      uNdc: { value: new THREE.Vector2() },
      uTan: { value: Math.tan(THREE.MathUtils.degToRad(25)) },
      uAspect: { value: 1 },
      uOpacity: { value: 0 },
      uColA: { value: new THREE.Color('#6C63FF') },
      uColB: { value: new THREE.Color('#00D4FF') },
      uBins: { value: voice.bins },
      uPhone: { value: 0 },
    }),
    []
  )
  const tmp = useMemo(() => new THREE.Color(), [])

  useFrame((state, rawDt) => {
    const dt = Math.min(rawDt, 0.05)
    const cfg = SCENES[store.active] || SCENES.hero
    const target = shapes[cfg.shape]
    const mobile = state.size.width < 768

    // morph every particle toward its target, each at its own speed
    const pos = geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      const k = Math.min(1, dt * speeds[i])
      const j = i * 3
      pos[j] += (target[j] - pos[j]) * k
      pos[j + 1] += (target[j + 1] - pos[j + 1]) * k
      pos[j + 2] += (target[j + 2] - pos[j + 2]) * k
    }
    geometry.attributes.position.needsUpdate = true

    // group transform
    const g = group.current
    const ease = 1 - Math.exp(-dt * 2.5)
    // with the transcript open on a wide screen, the phone slides left to make room for it
    const shift = cfg.shape === 'phone' && voice.panelOpen && state.size.width >= 1280 ? 1.45 : 0
    const tx = mobile ? 0 : cfg.x - shift
    const ty = mobile ? 1.6 : cfg.y
    const ts = cfg.scale * (mobile ? 0.62 : 1)
    g.position.x += (tx - g.position.x) * ease
    g.position.y += (ty - g.position.y) * ease
    g.scale.setScalar(g.scale.x + (ts - g.scale.x) * ease)
    g.rotation.x += (cfg.tilt - g.rotation.x) * ease
    spin.current += dt * cfg.spin
    progress.current += (store.progress - progress.current) * (1 - Math.exp(-dt * 3))
    // phone scene sways (so the screen always faces the visitor); other scenes spin with scroll
    const t = state.clock.elapsedTime
    const targetRotY = cfg.sway ? Math.sin(t * 0.6) * cfg.sway + store.ndc.x * 0.35 : spin.current + progress.current * 3.2
    g.rotation.y += (targetRotY - g.rotation.y) * (1 - Math.exp(-dt * (cfg.sway ? 4 : 8)))

    // waveform bar heights: real audio when playing, a ripple on click, otherwise a calm idle breath
    const bins = voice.bins
    const live = voice.analyser && voice.playing
    if (live) voice.analyser.getByteFrequencyData(voice.data)
    const rippling = performance.now() < voice.pulseUntil
    for (let i = 0; i < bins.length; i++) {
      let goal
      if (live) {
        // speech lives in the lowest bins: spread the bars over bins 1..32 (~0.2-6 kHz)
        const d = voice.data[1 + Math.floor((i * 31) / (bins.length - 1))] / 255
        goal = 0.08 + Math.min(1, Math.pow(d, 0.7) * 1.25 * (1 + i * 0.025)) * 0.92
      } else if (rippling) {
        goal = 0.15 + 0.75 * Math.abs(Math.sin(t * 7 + i * 0.7) * Math.sin(t * 3 + i * 0.3))
      } else {
        goal = 0.3 + 0.12 * Math.sin(t * 1.6 + i * 0.5) + 0.06 * Math.sin(t * 0.7 + i * 1.3)
      }
      bins[i] += (goal - bins[i]) * Math.min(1, dt * 14)
    }
    uniforms.uPhone.value += ((cfg.shape === 'phone' ? 1 : 0) - uniforms.uPhone.value) * (1 - Math.exp(-dt * 4))

    // uniforms
    uniforms.uTime.value = state.clock.elapsedTime
    uniforms.uPR.value = state.viewport.dpr
    uniforms.uAspect.value = state.size.width / state.size.height
    uniforms.uNdc.value.set(store.ndc.x, store.ndc.y)
    const targetOpacity = cfg.opacity * (mobile ? 0.55 : 1)
    uniforms.uOpacity.value += (targetOpacity - uniforms.uOpacity.value) * (1 - Math.exp(-dt * 3))
    uniforms.uColA.value.lerp(tmp.set(cfg.colA), 1 - Math.exp(-dt * 3))
    uniforms.uColB.value.lerp(tmp.set(cfg.colB), 1 - Math.exp(-dt * 3))

    // gentle camera parallax from the pointer
    const cam = state.camera
    cam.position.x += (store.ndc.x * 0.5 - cam.position.x) * 0.04
    cam.position.y += (store.ndc.y * 0.3 - cam.position.y) * 0.04
    cam.lookAt(0, 0, 0)
  })

  return (
    <group ref={group}>
      <points geometry={geometry} frustumCulled={false}>
        <shaderMaterial
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  )
}

export default function BackgroundScene({ lite = false }) {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
      <Canvas
        dpr={lite ? 1 : [1, 1.5]}
        camera={{ position: [0, 0, 9], fov: 50 }}
        gl={{ alpha: true, antialias: false, powerPreference: 'high-performance' }}
      >
        <Particles count={lite ? 2600 : 6000} />
      </Canvas>
    </div>
  )
}
