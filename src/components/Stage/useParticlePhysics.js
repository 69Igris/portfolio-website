import { useEffect, useRef } from 'react'
import { waveY } from './shapes'

// Interactive elements never start a drag or a scatter.
export const isFree = (t) =>
  t instanceof Element && !t.closest('a,button,input,textarea,select,form,label,.card,.job,.term')

/**
 * One physics tick for every point (CPU spring, numbers from the prototype):
 *   vel += (target - pos) * .018        spring toward the current shape
 *   if |pos - mouse|² < 1.1: push away  hover repulsion
 *   vel *= .90; pos += vel              damping + integrate
 */
export function springStep(pos, vel, target, N, mx, my, mz, wave, t) {
  for (let i = 0; i < N; i++) {
    const j = i * 3
    const tx = target[j]
    const tz = target[j + 2]
    const ty = wave ? waveY(tx, tz, t) : target[j + 1]
    let vx = vel[j] + (tx - pos[j]) * 0.018
    let vy = vel[j + 1] + (ty - pos[j + 1]) * 0.018
    let vz = vel[j + 2] + (tz - pos[j + 2]) * 0.018
    const dx = pos[j] - mx
    const dy = pos[j + 1] - my
    const dz = pos[j + 2] - mz
    const d2 = dx * dx + dy * dy + dz * dz
    if (d2 < 1.1) {
      const d = Math.sqrt(d2) || 1
      const f = (1 - d2 / 1.1) * 0.06
      vx += (dx / d) * f
      vy += (dy / d) * f
      vz += (dz / d) * f
    }
    vel[j] = vx * 0.9
    vel[j + 1] = vy * 0.9
    vel[j + 2] = vz * 0.9
    pos[j] += vel[j]
    pos[j + 1] += vel[j + 1]
    pos[j + 2] += vel[j + 2]
  }
}

// Push every point outward from the cloud centre; the springs pull it back.
export function scatterAll(pos, vel, N, force) {
  for (let i = 0; i < N; i++) {
    const j = i * 3
    const x = pos[j]
    const y = pos[j + 1]
    const z = pos[j + 2]
    const l = Math.hypot(x, y, z) || 1
    const k = force * (0.4 + Math.random())
    vel[j] += (x / l) * k
    vel[j + 1] += (y / l) * k
    vel[j + 2] += (z / l) * k
  }
}

/**
 * Window-level pointer handling: cursor position in NDC (for repulsion),
 * drag-to-spin on empty space, and click-to-scatter (< 6px of movement).
 * Returns a ref the frame loop reads; nothing here causes a React render.
 */
export function usePointerControls(onScatter) {
  const ctl = useRef({ mx: 9, my: 9, drag: false, moved: 0, lx: 0, ly: 0, vry: 0, vrx: 0 })

  useEffect(() => {
    const c = ctl.current
    const away = () => {
      c.mx = 9
      c.my = 9
    }
    const move = (e) => {
      c.mx = (e.clientX / innerWidth) * 2 - 1
      c.my = -(e.clientY / innerHeight) * 2 + 1
      if (!c.drag) return
      const dx = e.clientX - c.lx
      const dy = e.clientY - c.ly
      c.moved += Math.abs(dx) + Math.abs(dy)
      c.vry = dx * 0.005
      c.vrx = dy * 0.003
      c.lx = e.clientX
      c.ly = e.clientY
    }
    const down = (e) => {
      if (!isFree(e.target)) return
      c.drag = true
      c.moved = 0
      c.lx = e.clientX
      c.ly = e.clientY
    }
    const up = (e) => {
      if (c.drag && c.moved < 6 && isFree(e.target)) onScatter(0.35)
      c.drag = false
      // Touch has no hover, so don't leave a permanent hole where the finger lifted.
      if (e.pointerType !== 'mouse') away()
    }
    const cancel = () => {
      c.drag = false
      away()
    }
    addEventListener('pointermove', move, { passive: true })
    addEventListener('pointerdown', down, { passive: true })
    addEventListener('pointerup', up, { passive: true })
    addEventListener('pointercancel', cancel, { passive: true })
    document.documentElement.addEventListener('pointerleave', away)
    return () => {
      removeEventListener('pointermove', move)
      removeEventListener('pointerdown', down)
      removeEventListener('pointerup', up)
      removeEventListener('pointercancel', cancel)
      document.documentElement.removeEventListener('pointerleave', away)
    }
  }, [onScatter])

  return ctl
}
