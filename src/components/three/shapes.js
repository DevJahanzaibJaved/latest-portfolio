// Point-cloud targets the particle system morphs between. Every shape has the
// same point count; points are sorted by height so a morph sweeps coherently.

function rng(seed) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const gauss = (r) => {
  let u = 0
  while (!u) u = r()
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r())
}

function pack(pts) {
  pts.sort((a, b) => a[1] - b[1])
  const out = new Float32Array(pts.length * 3)
  pts.forEach((p, i) => {
    out[i * 3] = p[0]
    out[i * 3 + 1] = p[1]
    out[i * 3 + 2] = p[2]
  })
  return out
}

function sphere(n, r) {
  const pts = []
  for (let i = 0; i < n; i++) {
    const y = 1 - (2 * (i + 0.5)) / n
    const ring = Math.sqrt(1 - y * y)
    const phi = i * 2.399963
    const rad = 2.2 * (0.97 + 0.06 * r())
    pts.push([Math.cos(phi) * ring * rad, y * rad, Math.sin(phi) * ring * rad])
  }
  return pack(pts)
}

// DNA double helix with base-pair rungs
function helix(n, r) {
  const H = 7.2, R = 1.25, turns = 3, rungs = turns * 9
  const pts = []
  for (let i = 0; i < n; i++) {
    const k = r()
    if (k < 0.72) {
      const strand = k < 0.36 ? 0 : 1
      const t = r()
      const a = t * turns * Math.PI * 2 + strand * Math.PI
      pts.push([Math.cos(a) * R + gauss(r) * 0.05, (t - 0.5) * H, Math.sin(a) * R + gauss(r) * 0.05])
    } else {
      const t = Math.round(r() * rungs) / rungs
      const a = t * turns * Math.PI * 2
      const s = r()
      const x1 = Math.cos(a) * R, z1 = Math.sin(a) * R
      pts.push([x1 * (1 - 2 * s) + gauss(r) * 0.02, (t - 0.5) * H, z1 * (1 - 2 * s) + gauss(r) * 0.02])
    }
  }
  return pack(pts)
}

// Layered neural network: dense nodes + edges between adjacent layers
function network(n, r) {
  const layers = [3, 5, 6, 5, 3]
  const nodes = layers.map((count, li) =>
    Array.from({ length: count }, (_, j) => [
      (li - (layers.length - 1) / 2) * 1.3,
      (j - (count - 1) / 2) * (4.6 / count) * 1.15 + (r() - 0.5) * 0.3,
      (r() - 0.5) * 1.8,
    ])
  )
  const edges = []
  for (let li = 0; li < nodes.length - 1; li++) {
    for (const a of nodes[li]) {
      const picks = 2 + Math.floor(r() * 2)
      for (let k = 0; k < picks; k++) edges.push([a, nodes[li + 1][Math.floor(r() * nodes[li + 1].length)]])
    }
  }
  const flat = nodes.flat()
  const pts = []
  for (let i = 0; i < n; i++) {
    if (r() < 0.4) {
      const nd = flat[Math.floor(r() * flat.length)]
      pts.push([nd[0] + gauss(r) * 0.14, nd[1] + gauss(r) * 0.14, nd[2] + gauss(r) * 0.14])
    } else {
      const [a, b] = edges[Math.floor(r() * edges.length)]
      const t = r()
      pts.push([a[0] + (b[0] - a[0]) * t + gauss(r) * 0.02, a[1] + (b[1] - a[1]) * t + gauss(r) * 0.02, a[2] + (b[2] - a[2]) * t + gauss(r) * 0.02])
    }
  }
  return pack(pts)
}

// Cube lattice — reads as a grid of records / data
function lattice(n, r) {
  const side = Math.ceil(Math.cbrt(n))
  const total = side ** 3
  const gap = 5.4 / side
  const pts = []
  for (let i = 0; i < n; i++) {
    const g = Math.floor((i * total) / n)
    const x = g % side
    const y = Math.floor(g / side) % side
    const z = Math.floor(g / (side * side))
    pts.push([
      (x - side / 2) * gap + (r() - 0.5) * 0.03,
      (y - side / 2) * gap + (r() - 0.5) * 0.03,
      (z - side / 2) * gap + (r() - 0.5) * 0.03,
    ])
  }
  return pack(pts)
}

function torus(n, r) {
  const R = 2.3, tube = 0.75
  const pts = []
  for (let i = 0; i < n; i++) {
    const u = r() * Math.PI * 2
    const v = r() * Math.PI * 2
    pts.push([(R + tube * Math.cos(v)) * Math.cos(u), (R + tube * Math.cos(v)) * Math.sin(u), tube * Math.sin(v)])
  }
  return pack(pts)
}

// Three-arm spiral galaxy
function galaxy(n, r) {
  const pts = []
  for (let i = 0; i < n; i++) {
    const rad = Math.pow(r(), 0.65) * 3.4
    const arm = Math.floor(r() * 3) * ((Math.PI * 2) / 3)
    const a = rad * 1.7 + arm + gauss(r) * 0.18
    pts.push([Math.cos(a) * rad, gauss(r) * 0.12 * (1 - rad / 4), Math.sin(a) * rad])
  }
  return pack(pts)
}

// ---- Smartphone "voice agent" ---------------------------------------------
// Rounded-rect phone: body edge, bezel, sparse screen, AI-orb ring, call buttons and
// a row of waveform bars. Bar particles carry (barIndex, offsetFromBarCentre) so the
// vertex shader can scale each bar with live audio.
export const BAR_COUNT = 24

// point on the outline of a rounded rectangle, u in [0, perimeter)
function rrPoint(u, w, h, rad) {
  const sw = w - 2 * rad
  const sh = h - 2 * rad
  const arc = (Math.PI * rad) / 2
  const segs = [sw, arc, sh, arc, sw, arc, sh, arc]
  let k = 0
  while (k < 7 && u > segs[k]) {
    u -= segs[k]
    k++
  }
  const hw = w / 2
  const hh = h / 2
  const a = u / rad
  switch (k) {
    case 0: return [-sw / 2 + u, hh]
    case 1: return [sw / 2 + rad * Math.sin(a), sh / 2 + rad * Math.cos(a)]
    case 2: return [hw, sh / 2 - u]
    case 3: return [sw / 2 + rad * Math.cos(a), -sh / 2 - rad * Math.sin(a)]
    case 4: return [sw / 2 - u, -hh]
    case 5: return [-sw / 2 - rad * Math.sin(a), -sh / 2 - rad * Math.cos(a)]
    case 6: return [-hw, -sh / 2 + u]
    default: return [-sw / 2 - rad * Math.cos(a), sh / 2 + rad * Math.sin(a)]
  }
}
const rrPerimeter = (w, h, rad) => 2 * (w - 2 * rad) + 2 * (h - 2 * rad) + 2 * Math.PI * rad

function rrInside(x, y, w, h, rad) {
  const hw = w / 2, hh = h / 2
  const dx = Math.max(Math.abs(x) - (hw - rad), 0)
  const dy = Math.max(Math.abs(y) - (hh - rad), 0)
  return Math.abs(x) <= hw && Math.abs(y) <= hh && dx * dx + dy * dy <= rad * rad
}

function phone(n, r) {
  const W = 2.7, H = 5.2, D = 0.4, R = 0.46
  const front = D / 2
  const pts = [] // [x, y, z, barIndex, offsetFromBarCentre]
  const add = (x, y, z, b = -1, ly = 0) => pts.push([x, y, z, b, ly])
  const j = (s) => gauss(r) * s

  const take = (frac) => Math.floor(n * frac)

  // body edge (with thickness)
  const L = rrPerimeter(W, H, R)
  for (let i = 0; i < take(0.2); i++) {
    const [x, y] = rrPoint(r() * L, W, H, R)
    add(x + j(0.012), y + j(0.012), (r() - 0.5) * D)
  }
  // front bezel line
  const L2 = rrPerimeter(W - 0.2, H - 0.2, R - 0.1)
  for (let i = 0; i < take(0.1); i++) {
    const [x, y] = rrPoint(r() * L2, W - 0.2, H - 0.2, R - 0.1)
    add(x + j(0.01), y + j(0.01), front + 0.01)
  }
  // sparse glass on the front and back
  const faceFill = (count, z) => {
    for (let c = 0; c < count; ) {
      const x = (r() - 0.5) * W, y = (r() - 0.5) * H
      if (rrInside(x, y, W - 0.24, H - 0.24, R - 0.12)) { add(x, y, z + j(0.01)); c++ }
    }
  }
  faceFill(take(0.1), front)
  faceFill(take(0.05), -front)

  // speaker slot
  for (let i = 0; i < take(0.02); i++) add((r() - 0.5) * 0.7, 2.3 + j(0.01), front + 0.02)

  // AI orb: two concentric rings where the caller avatar would be
  for (let i = 0; i < take(0.1); i++) {
    const a = r() * Math.PI * 2
    const rad = r() < 0.6 ? 0.52 : 0.28
    add(Math.cos(a) * rad + j(0.008), 1.45 + Math.sin(a) * rad + j(0.008), front + 0.02)
  }

  // waveform bars (animated by audio in the shader): LED-equalizer style columns of dots
  const BAR_H = 1.5, CY = -0.15
  const perBar = Math.floor(take(0.3) / BAR_COUNT)
  const rows = Math.max(8, Math.round(perBar / 3))
  for (let b = 0; b < BAR_COUNT; b++) {
    const x = (b - (BAR_COUNT - 1) / 2) * 0.094
    for (let row = 0; row < rows; row++) {
      const ly = ((row + 0.5) / rows - 0.5) * BAR_H
      for (let k = 0; k < 3; k++) add(x + j(0.007), CY + ly + j(0.01), front + 0.03, b, ly)
    }
  }

  // call buttons
  const buttons = [[-0.78, 0.24], [0, 0.33], [0.78, 0.24]]
  for (let i = 0; i < take(0.1); i++) {
    const [bx, rad] = buttons[i % 3]
    const a = r() * Math.PI * 2
    const rr = i % 5 === 0 ? rad * 0.4 * r() : rad
    add(bx + Math.cos(a) * rr + j(0.008), -1.95 + Math.sin(a) * rr + j(0.008), front + 0.02)
  }

  // top up / trim to exactly n with extra body edge
  while (pts.length < n) {
    const [x, y] = rrPoint(r() * L, W, H, R)
    add(x + j(0.012), y + j(0.012), (r() - 0.5) * D)
  }
  pts.length = n

  pts.sort((a, b) => a[1] - b[1])
  const pos = new Float32Array(n * 3)
  const wave = new Float32Array(n * 2)
  pts.forEach((p, i) => {
    pos[i * 3] = p[0]; pos[i * 3 + 1] = p[1]; pos[i * 3 + 2] = p[2]
    wave[i * 2] = p[3]; wave[i * 2 + 1] = p[4]
  })
  return { pos, wave }
}

export function buildShapes(count) {
  const r = rng(7)
  const ph = phone(count, rng(21))
  return {
    shapes: {
      sphere: sphere(count, r),
      helix: helix(count, r),
      network: network(count, r),
      lattice: lattice(count, r),
      torus: torus(count, r),
      galaxy: galaxy(count, r),
      phone: ph.pos,
    },
    wave: ph.wave,
  }
}
