import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import useMedia from '../../hooks/useMedia'
import { scrollVelocity } from '../../motion/motion'

/**
 * Infinite horizontal marquee. It drifts on its own, speeds up with scroll
 * velocity and flips direction when you scroll back up; hover slows it down.
 * Reduced motion: a single static, wrapping row.
 */
export default function Marquee({ items, reverse = false, duration = 40, variant = 'pills', label }) {
  const track = useRef()
  const still = useMedia('(prefers-reduced-motion: reduce)')

  useEffect(() => {
    if (still) return
    const el = track.current
    const tween = gsap.fromTo(
      el,
      { xPercent: reverse ? -50 : 0 },
      { xPercent: reverse ? 0 : -50, duration, ease: 'none', repeat: -1 },
    )
    // Room to run backwards forever when the scroll direction flips.
    tween.totalTime(tween.duration() * 1000)

    let ts = 1
    let dir = 1
    let hover = false
    const tick = () => {
      const v = scrollVelocity()
      if (Math.abs(v) > 0.2) dir = v > 0 ? 1 : -1
      const target = dir * (hover ? 0.2 : 1) * (1 + Math.min(Math.abs(v) * 0.12, 6))
      ts += (target - ts) * 0.08
      tween.timeScale(ts)
    }
    gsap.ticker.add(tick)
    const box = el.parentElement
    const on = () => (hover = true)
    const off = () => (hover = false)
    box.addEventListener('pointerenter', on)
    box.addEventListener('pointerleave', off)
    return () => {
      gsap.ticker.remove(tick)
      tween.kill()
      box.removeEventListener('pointerenter', on)
      box.removeEventListener('pointerleave', off)
    }
  }, [still, reverse, duration])

  const group = (hidden) => (
    <ul className="mq-group" aria-hidden={hidden || undefined}>
      {items.map((it) => (
        <li key={it}>{it}</li>
      ))}
    </ul>
  )

  return (
    <div className={`marquee ${variant}`} role="group" aria-label={label}>
      <div className="mq-track" ref={track}>
        {group(false)}
        {!still && group(true)}
      </div>
    </div>
  )
}
