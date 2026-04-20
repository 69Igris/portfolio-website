import AnimatedBackground from './components/AnimatedBackground'
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'
import ScrollToTop from './components/ScrollToTop'
import NavBar from './components/ui/NavBar'
import AppRoutes from './routes/AppRoutes'

function App() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-ink-950 text-text-100">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <AnimatedBackground />
      <ScrollProgress />
      <ScrollToTop />
      <NavBar />
      <CustomCursor />

      <AppRoutes />
    </div>
  )
}

export default App
