import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { isFree } from './Stage/useParticlePhysics'

const HOT = 'a, button, .card, .job, .chips button, label'
const TEXT = 'p, h1, h2, h3, li, .pill, .note, .sub, .d, .no, .term'

/** Desktop-only cursor: 8px accent dot → 44px ring over links/cards → "drag" over empty canvas. */
export default function Cursor() {
  const el = useRef()

  useEffect(() => {
    const c = el.current
    const root = document.documentElement
    root.classList.add('has-cursor')
    const xTo = gsap.quickTo(c, 'x', { duration: 0.18, ease: 'power3.out' })
    const yTo = gsap.quickTo(c, 'y', { duration: 0.18, ease: 'power3.out' })

    const move = (e) => {
      if (e.pointerType !== 'mouse') return
      xTo(e.clientX)
      yTo(e.clientY)
      const t = e.target
      const overInput = t instanceof Element && t.closest('input, textarea')
      c.classList.toggle('show', !overInput)
      c.classList.toggle('ring', t instanceof Element && !!t.closest(HOT))
      c.classList.toggle('drag', isFree(t) && !t.closest(TEXT))
    }
    const hide = () => c.classList.remove('show')
    addEventListener('pointermove', move, { passive: true })
    root.addEventListener('pointerleave', hide)
    return () => {
      root.classList.remove('has-cursor')
      removeEventListener('pointermove', move)
      root.removeEventListener('pointerleave', hide)
    }
  }, [])

  return (
    <div className="cursor" ref={el} aria-hidden="true">
      <span className="dot" />
      <span className="lbl">drag</span>
    </div>
  )
}
