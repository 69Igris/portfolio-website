import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const HOT = 'a, button, .card, .job, .chips button, label'

/** Desktop-only cursor: 8px accent dot that grows into a 44px ring over links and cards. */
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
    </div>
  )
}
