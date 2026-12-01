import { Component, lazy, Suspense, useEffect, useState } from 'react'
import { finishIntro } from '../../store/stage'

const ParticleStage = lazy(() => import('./ParticleStage'))

const hasWebGL = () => {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

// If WebGL or the stage throws, drop the canvas; the page reads fine without it.
class StageBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.onFail()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

/** Loads Three/R3F after first paint so the hero text never waits on it. */
export default function StageLoader({ glowRef, reducedMotion }) {
  const [load, setLoad] = useState(false)

  useEffect(() => {
    const fail = () => {
      glowRef.current?.classList.add('off')
      finishIntro()
    }
    if (!hasWebGL()) {
      fail()
      return
    }
    let idle
    const raf = requestAnimationFrame(() => {
      idle = setTimeout(() => setLoad(true), 0)
    })
    return () => (cancelAnimationFrame(raf), clearTimeout(idle))
  }, [glowRef])

  if (!load) return null
  return (
    <StageBoundary
      onFail={() => {
        glowRef.current?.classList.add('off')
        finishIntro()
      }}
    >
      <Suspense fallback={null}>
        <ParticleStage glowRef={glowRef} reducedMotion={reducedMotion} />
      </Suspense>
    </StageBoundary>
  )
}
