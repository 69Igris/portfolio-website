import { lazy, Suspense } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'

const HomePage = lazy(() => import('../pages/HomePage'))
const AboutPage = lazy(() => import('../pages/AboutPage'))
const ProjectsPage = lazy(() => import('../pages/ProjectsPage'))
const ExperiencePage = lazy(() => import('../pages/ExperiencePage'))
const ContactPage = lazy(() => import('../pages/ContactPage'))
const ProjectDetailsPage = lazy(() => import('../pages/ProjectDetailsPage'))
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'))

function RouteLoader() {
  return (
    <div className="section-shell flex min-h-screen items-center justify-center pt-24">
      <div className="glass-card flex items-center gap-3 px-5 py-3 text-sm text-text-300">
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-accent-300" />
        Loading page...
      </div>
    </div>
  )
}

function AppRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<RouteLoader />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailsPage />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  )
}

export default AppRoutes