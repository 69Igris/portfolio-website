import { useCallback, useEffect, useRef, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import Cursor from './components/Cursor'
import Footer from './components/Footer'
import Nav from './components/Nav'
import Preloader from './components/Preloader'
import StageLoader from './components/Stage/StageLoader'
import {
  pageEnter,
  prefersReducedMotion,
  revealHero,
  scrollToRouteTarget,
  setupPageMotion,
  startSmoothScroll,
  trackSections,
} from './motion/motion'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import ExperiencePage from './pages/ExperiencePage'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import ProjectsPage from './pages/ProjectsPage'
import { scatter } from './store/stage'

const finePointer = () => matchMedia('(hover: hover) and (pointer: fine)').matches

const TITLES = {
  '/': 'Aaryan Yadav — AI Engineer',
  '/about': 'About — Aaryan Yadav',
  '/experience': 'Experience — Aaryan Yadav',
  '/projects': 'Projects — Aaryan Yadav',
  '/contact': 'Contact — Aaryan Yadav',
}

export default function App() {
  const glowRef = useRef()
  const { pathname, hash } = useLocation()
  const [reducedMotion] = useState(prefersReducedMotion)
  const [intro, setIntro] = useState(() => document.documentElement.classList.contains('intro'))
  const firstPage = useRef(true)
  const lastPath = useRef(pathname)

  const onIntroDone = useCallback(() => {
    revealHero()
    setIntro(false)
  }, [])

  // One smooth-scroll instance for the whole visit.
  useEffect(() => startSmoothScroll(), [])

  // Every page: title, scroll position, section tracking and its motion.
  useEffect(() => {
    document.title = TITLES[pathname] ?? 'Not found — Aaryan Yadav'
    scrollToRouteTarget(hash)
    if (!firstPage.current) {
      scatter(0.3) // the cloud bursts, then re-forms into the new page's shape
      pageEnter()
      revealHero()
    }
    firstPage.current = false
    lastPath.current = pathname
    const untrack = trackSections()
    const unmotion = setupPageMotion()
    return () => (untrack(), unmotion())
    // The hash is handled below when only it changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  // Same page, new #hash (e.g. the hero's "Ask my résumé" or "See the work").
  useEffect(() => {
    if (hash && lastPath.current === pathname) scrollToRouteTarget(hash)
  }, [hash, pathname])

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="glow" ref={glowRef} aria-hidden="true" />
      <StageLoader glowRef={glowRef} reducedMotion={reducedMotion} />
      <Nav />
      <main id="main" key={pathname}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      {intro && <Preloader onDone={onIntroDone} />}
      {!reducedMotion && finePointer() && <Cursor />}
      {/* Vercel page views + Core Web Vitals. Unknown paths share one "404" route. */}
      <Analytics />
      <SpeedInsights route={pathname in TITLES ? pathname : '/404'} />
    </>
  )
}
