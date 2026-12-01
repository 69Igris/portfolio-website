/* eslint-disable react-hooks/immutability, react-hooks/purity --
   The R3F frame loop mutates Three.js buffers, uniforms and refs in place by
   design (DESIGN.md §4: "don't re-render React per frame"), and seeds the
   random start positions once in useMemo. */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { finishIntro, registerScatter, stage, subscribeStage } from '../../store/stage'
import { fragmentShader, vertexShader } from './particle.glsl'
import { PLACEMENT, buildShapes, rnd, waveY } from './shapes'
import { scatterAll, springStep, usePointerControls } from './useParticlePhysics'

const STEP = 1 / 60 // the prototype's numbers are tuned per 60 Hz frame
const isMobile = () => innerWidth < 800

const isLight = () => {
  const forced = document.documentElement.dataset.theme
  if (forced) return forced === 'light'
  return matchMedia('(prefers-color-scheme: light)').matches
}
// Raw sRGB values: the custom shader writes colour straight to the screen.
const hexVec = (hex) => {
  const n = parseInt(hex.slice(1), 16)
  return new THREE.Vector3(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255)
}

// Where the cloud sits for a section, and how visible it is.
const placementFor = (s) => {
  const mob = isMobile()
  const [x, o] = PLACEMENT[s] ?? PLACEMENT[0]
  return [mob ? 0 : x, mob ? Math.min(o, s ? 0.4 : 0.75) : o]
}

function Cloud({ shapes, N, mobile, reducedMotion, glowRef }) {
  const group = useRef()
  const camera = useThree((s) => s.camera)
  const invalidate = useThree((s) => s.invalidate)

  const { pos, vel, geometry, material } = useMemo(() => {
    const pos = new Float32Array(N * 3)
    const vel = new Float32Array(N * 3)
    const ra = new Float32Array(N)
    for (let i = 0; i < N; i++) {
      pos[i * 3] = rnd(9)
      pos[i * 3 + 1] = rnd(6)
      pos[i * 3 + 2] = rnd(4)
      ra[i] = Math.random()
    }
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage))
    geometry.setAttribute('aR', new THREE.BufferAttribute(ra, 1))
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uSize: { value: mobile ? 26 : 30 },
        uInk: { value: new THREE.Vector3() },
        uAccent: { value: new THREE.Vector3() },
        uOpacity: { value: 1 },
      },
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    return { pos, vel, geometry, material }
  }, [N, mobile])

  useEffect(() => () => (geometry.dispose(), material.dispose()), [geometry, material])

  // Theme: bone-white + orange; additive glow in dark, normal blending in light.
  useEffect(() => {
    const apply = () => {
      const light = isLight()
      material.uniforms.uInk.value.copy(hexVec(light ? '#15161A' : '#ECEAE4'))
      material.uniforms.uAccent.value.copy(hexVec(light ? '#B83500' : '#FF5A1F'))
      material.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending
      material.needsUpdate = true
      invalidate()
    }
    apply()
    const mq = matchMedia('(prefers-color-scheme: light)')
    mq.addEventListener('change', apply)
    const mo = new MutationObserver(apply)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => (mq.removeEventListener('change', apply), mo.disconnect())
  }, [material, invalidate])

  const doScatter = useCallback(
    (force) => {
      if (!reducedMotion) scatterAll(pos, vel, N, force)
    },
    [pos, vel, N, reducedMotion],
  )
  useEffect(() => registerScatter(doScatter), [doScatter])
  const ctl = usePointerControls(doScatter)

  // Hold "AY" for 1.7s, then burst into the sphere.
  useEffect(() => {
    const id = setTimeout(
      () => {
        if (!stage.introDone) {
          finishIntro()
          doScatter(0.22)
        }
      },
      reducedMotion ? 0 : 1700,
    )
    return () => clearTimeout(id)
  }, [doScatter, reducedMotion])

  // Reduced motion: redraw once per section change instead of animating.
  useEffect(() => (reducedMotion ? subscribeStage(invalidate) : undefined), [reducedMotion, invalidate])

  const sim = useRef({ acc: 0, ry: 0, rx: 0, gx: null, op: 1, drawn: -1 })
  const ray = useMemo(() => new THREE.Raycaster(), [])
  const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), [])
  const hit = useMemo(() => new THREE.Vector3(), [])
  const ndc = useMemo(() => new THREE.Vector2(), [])

  const placeGlow = (gx, op, t) => {
    const g = glowRef.current
    if (!g) return
    const aspect = innerWidth / innerHeight
    g.style.transform = `translateX(${(gx / (6.21 * aspect)) * innerWidth}px) scale(${1 + Math.sin(t * 0.7) * 0.04})`
    g.style.opacity = op
  }

  useFrame((state, delta) => {
    const s = sim.current
    const grp = group.current
    const shape = stage.shape

    if (reducedMotion) {
      if (s.drawn === stage.version) return
      s.drawn = stage.version
      const tg = shapes[shape]
      pos.set(tg)
      if (shape === 3) for (let j = 0; j < N * 3; j += 3) pos[j + 1] = waveY(pos[j], pos[j + 2], 0)
      geometry.attributes.position.needsUpdate = true
      const [x, o] = placementFor(stage.section)
      grp.position.x = x
      grp.rotation.set(shape === 3 ? 0.35 : 0, 0, 0)
      material.uniforms.uOpacity.value = o
      placeGlow(x, o, 0)
      return
    }

    const t = state.clock.elapsedTime
    const [tgx, top] = placementFor(stage.section)
    if (s.gx === null) s.gx = tgx

    // Cursor ray → plane z=0 → the cloud's local space (so repulsion survives spinning).
    let mx = 99
    let my = 99
    let mz = 99
    ndc.set(ctl.current.mx, ctl.current.my)
    ray.setFromCamera(ndc, camera)
    if (ray.ray.intersectPlane(plane, hit)) {
      grp.worldToLocal(hit)
      mx = hit.x
      my = hit.y
      mz = hit.z
    }

    s.acc = Math.min(s.acc + delta, STEP * 3)
    let steps = 0
    while (s.acc >= STEP) {
      s.acc -= STEP
      steps++
      springStep(pos, vel, shapes[shape], N, mx, my, mz, shape === 3, t)
      const c = ctl.current
      if (!c.drag) {
        c.vry += ((shape === 3 || shape === 5 ? 0 : 0.0025) - c.vry) * 0.03
        c.vrx *= 0.92
      }
      s.ry += c.vry
      s.rx = Math.max(-0.6, Math.min(0.6, s.rx + c.vrx))
      s.gx += (tgx - s.gx) * 0.05
      s.op += (top - s.op) * 0.05
    }
    if (steps) geometry.attributes.position.needsUpdate = true

    grp.rotation.y = shape === 5 ? Math.sin(t * 0.8) * 0.15 : shape === 3 ? Math.sin(t * 0.2) * 0.15 : s.ry
    grp.rotation.x = shape === 3 ? 0.35 : s.rx * 0.6
    grp.position.x = s.gx
    material.uniforms.uOpacity.value = s.op
    placeGlow(s.gx, s.op, t)
  })

  return (
    <group ref={group}>
      <points geometry={geometry} material={material} frustumCulled={false} />
    </group>
  )
}

/**
 * Fixed full-viewport WebGL stage. Lazy-loaded after first paint; builds every
 * shape target once (after Inter Tight has loaded, for the "AY" intro).
 */
export default function ParticleStage({ glowRef, reducedMotion }) {
  const [mobile] = useState(isMobile)
  const N = mobile ? 2600 : 5200
  const [shapes, setShapes] = useState(null)
  const [visible, setVisible] = useState(() => document.visibilityState === 'visible')

  useEffect(() => {
    let live = true
    document.fonts
      .load('800 190px "Inter Tight"')
      .catch(() => {})
      .then(() => live && setShapes(buildShapes(N)))
    return () => {
      live = false
    }
  }, [N])

  useEffect(() => {
    const onVis = () => setVisible(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  if (!shapes) return null

  return (
    <Canvas
      aria-hidden="true"
      className="stage"
      style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none' }}
      dpr={[1, 2]}
      flat
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ fov: 45, near: 0.1, far: 100, position: [0, 0, 7.5] }}
      frameloop={!visible ? 'never' : reducedMotion ? 'demand' : 'always'}
    >
      <Cloud shapes={shapes} N={N} mobile={mobile} reducedMotion={reducedMotion} glowRef={glowRef} />
    </Canvas>
  )
}
