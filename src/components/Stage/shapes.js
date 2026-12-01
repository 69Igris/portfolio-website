// Shape targets for the particle cloud, ported 1:1 from reference-prototype.html.
// Each returns a Float32Array of N*3 positions. Order matches stage.shape:
// 0 sphere · 1 helix · 2 clusters · 3 wave · 4 ring · 5 "AY"

export const rnd = (a = 1) => (Math.random() * 2 - 1) * a
const gauss = () => {
  let u = 0
  for (let i = 0; i < 4; i++) u += Math.random()
  return (u - 2) / 1.15
}

const make = (N, f) => {
  const o = new Float32Array(N * 3)
  for (let i = 0; i < N; i++) {
    const p = f(i)
    o[i * 3] = p[0]
    o[i * 3 + 1] = p[1]
    o[i * 3 + 2] = p[2]
  }
  return o
}

// 0: brain sphere — Fibonacci shell R=2.1 plus 1/7 inner haze
const sphere = (N) =>
  make(N, (i) => {
    if (i % 7 === 0) {
      const r = Math.cbrt(Math.random()) * 1.9
      const t = Math.random() * 6.283
      const u = rnd()
      const q = Math.sqrt(1 - u * u)
      return [r * q * Math.cos(t), r * u, r * q * Math.sin(t)]
    }
    const y = 1 - (2 * (i + 0.5)) / N
    const r = Math.sqrt(1 - y * y)
    const th = i * 2.39996
    const R = 2.1 + rnd(0.05)
    return [R * r * Math.cos(th), R * y, R * r * Math.sin(th)]
  })

// 1: double helix with rungs, height 5.6, radius 1.1
const helix = (N) =>
  make(N, (i) => {
    const t = Math.random()
    const y = (t - 0.5) * 5.6
    const a = t * 13
    if (i % 4 === 0) {
      const k = Math.round(t * 28) / 28
      const yy = (k - 0.5) * 5.6
      const aa = k * 13
      const m = Math.random()
      return [Math.cos(aa) * 1.1 * (1 - 2 * m), yy + rnd(0.02), Math.sin(aa) * 1.1 * (1 - 2 * m)]
    }
    const s = i % 2 ? Math.PI : 0
    return [Math.cos(a + s) * 1.1 + rnd(0.08), y + rnd(0.05), Math.sin(a + s) * 1.1 + rnd(0.08)]
  })

// 2: embedding clusters — 5 Gaussian blobs + 1/6 background noise
const CENTERS = [
  [-2.4, 0.9, 0],
  [2.3, 1.1, -0.6],
  [-1.2, -1.3, 0.8],
  [1.6, -1.2, 0.3],
  [0, 0.2, -1.4],
]
const clusters = (N) =>
  make(N, (i) => {
    if (i % 6 === 0) return [rnd(4), rnd(2.4), rnd(1.6)]
    const c = CENTERS[i % CENTERS.length]
    const sg = 0.38 + (i % CENTERS.length) * 0.04
    return [c[0] + gauss() * sg, c[1] + gauss() * sg, c[2] + gauss() * sg]
  })

// 3: wave field — flat grid; y is animated live by waveY()
const wave = (N) => {
  const cols = Math.round(Math.sqrt(N * 2.2))
  const rows = Math.ceil(N / cols)
  return make(N, (i) => {
    const cx = i % cols
    const cz = Math.floor(i / cols)
    return [(cx / cols - 0.5) * 9, -1.4, (cz / rows - 0.5) * 4.4]
  })
}
export const waveY = (x, z, t) => -1.2 + Math.sin(x * 1.2 + t * 1.4) * 0.35 + Math.cos(z * 1.6 + t) * 0.25

// 4: ring / torus, R=2.3, r=.42
const ring = (N) =>
  make(N, () => {
    const u = Math.random() * 6.283
    const v = Math.random() * 6.283
    const r = 0.42 * Math.sqrt(Math.random())
    return [(2.3 + r * Math.cos(v)) * Math.cos(u), (2.3 + r * Math.cos(v)) * Math.sin(u), r * Math.sin(v)]
  })

// 5: "AY" sampled from text drawn in Inter Tight 800 (call after fonts load)
const textPoints = (N, text = 'AY') => {
  const c = document.createElement('canvas')
  c.width = 420
  c.height = 200
  const x = c.getContext('2d', { willReadFrequently: true })
  x.font = '800 190px "Inter Tight", Arial, sans-serif'
  x.textAlign = 'center'
  x.textBaseline = 'middle'
  x.fillText(text, 210, 108)
  const d = x.getImageData(0, 0, 420, 200).data
  const pts = []
  for (let y = 0; y < 200; y += 2)
    for (let xx = 0; xx < 420; xx += 2)
      if (d[(y * 420 + xx) * 4 + 3] > 128) pts.push([(xx - 210) / 58, -(y - 100) / 58])
  return make(N, () => {
    const p = pts[Math.floor(Math.random() * pts.length)] || [0, 0]
    return [p[0] + rnd(0.03), p[1] + rnd(0.03), rnd(0.25)]
  })
}

export const buildShapes = (N) => [sphere(N), helix(N), clusters(N), wave(N), ring(N), textPoints(N)]

// Per-section placement: [x offset on desktop, cloud opacity]
export const PLACEMENT = [
  [1.9, 1],
  [-2.1, 0.9],
  [0, 0.4],
  [0, 0.55],
  [0, 0.75],
]
