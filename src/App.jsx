import { useCallback, useEffect, useRef, useState } from 'react'
import AskSection from './components/AskAaryan/AskSection'
import Contact from './components/Contact'
import Cursor from './components/Cursor'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Nav from './components/Nav'
import Preloader from './components/Preloader'
import StageLoader from './components/Stage/StageLoader'
import Work from './components/Work'
import { prefersReducedMotion, revealHero, setupMotion, trackSections } from './motion/motion'

const finePointer = () => matchMedia('(hover: hover) and (pointer: fine)').matches

function NotFound() {
  return (
    <main id="main">
      <section className="lost">
        <div className="wrap">
          <h1>404</h1>
          <p className="lead" style={{ margin: '24px auto 32px' }}>
            Nothing lives at this address.
          </p>
          <a className="btn p" href="/">
            Back home →
          </a>
        </div>
      </section>
    </main>
  )
}

export default function App() {
  const glowRef = useRef()
  const [reducedMotion] = useState(prefersReducedMotion)
  const [intro, setIntro] = useState(() => document.documentElement.classList.contains('intro'))
  const isHome = location.pathname === '/' || location.pathname === import.meta.env.BASE_URL
  const onIntroDone = useCallback(() => {
    revealHero()
    setIntro(false)
  }, [])

  useEffect(() => {
    if (!isHome) return
    const untrack = trackSections()
    const unmotion = setupMotion()
    return () => (untrack(), unmotion())
  }, [isHome])

  if (!isHome) return <NotFound />

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="glow" ref={glowRef} aria-hidden="true" />
      <StageLoader glowRef={glowRef} reducedMotion={reducedMotion} />
      <Nav />
      <main id="main">
        <Hero />
        <Experience />
        <Work />
        <AskSection />
        <Contact />
      </main>
      <Footer />
      {intro && (
        <Preloader onDone={onIntroDone} />
      )}
      {!reducedMotion && finePointer() && <Cursor />}
    </>
  )
}
