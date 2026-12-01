import { useEffect, useRef, useState } from 'react'
import { finishIntro, stage, subscribeStage } from '../store/stage'

const EXPECTED = 2400 // ms the "AY" formation usually takes to hand over
const CAP = () => (innerWidth < 800 ? 2200 : 3200) // never hold the hero longer than this

/**
 * 0→100% counter (bottom-right) shown while the cloud forms "AY".
 * Finishes when the stage hands over to the sphere, or at the cap.
 */
export default function Preloader({ onDone }) {
  const [gone, setGone] = useState(false)
  const num = useRef()
  const box = useRef()

  useEffect(() => {
    const start = performance.now()
    let shown = 0
    let finishing = false
    let raf
    let done = false
    let safety
    const cap = setTimeout(finishIntro, CAP())

    const complete = () => {
      if (done) return
      done = true
      cancelAnimationFrame(raf)
      if (num.current) num.current.textContent = '100'
      box.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: 'forwards' })
      setTimeout(() => setGone(true), 400)
      onDone()
    }

    const frame = (now) => {
      const target = finishing ? 100 : Math.min(96, ((now - start) / EXPECTED) * 100)
      shown += (target - shown) * (finishing ? 0.25 : 0.12)
      if (num.current) num.current.textContent = Math.round(shown)
      if (finishing && shown > 99.5) return complete()
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    const check = () => {
      if (!stage.introDone || finishing) return
      finishing = true
      // Don't depend on rAF to finish (it stalls in background tabs).
      safety = setTimeout(complete, 500)
    }
    check()
    const unsub = subscribeStage(check)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(cap)
      clearTimeout(safety)
      unsub()
    }
  }, [onDone])

  if (gone) return null
  return (
    <div className="counter" ref={box} aria-hidden="true">
      <span ref={num}>0</span>
      <small>%</small>
    </div>
  )
}
