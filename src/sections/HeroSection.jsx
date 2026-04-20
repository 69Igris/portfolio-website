import { lazy, Suspense, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { fadeUp, staggerContainer } from '../animations/framerVariants'
import { useGsapReveal } from '../hooks/useGsapReveal'
import Button from '../components/ui/Button'

const HeroScene = lazy(() => import('../components/3d/HeroScene'))
const MotionDiv = motion.div
const MotionHeading = motion.h1

function HeroSection() {
  const sectionRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useGsapReveal(sectionRef, {
    start: 'top 92%',
    distance: 22,
  })

  return (
    <section id="hero" ref={sectionRef} className="section-shell section-spacing pt-32 sm:pt-36">
      <MotionDiv
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.35 }}
        className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(360px,520px)] lg:gap-12"
      >
        <div className="space-y-6">
          <p
            data-reveal
            className="inline-flex items-center gap-2 rounded-full border border-accent-300/25 bg-accent-300/10 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.3em] text-accent-300"
          >
            <Sparkles size={14} />
            Available For Product Roles
          </p>

          <MotionHeading
            variants={fadeUp}
            className="font-display text-4xl font-semibold leading-[1.05] text-text-100 sm:text-5xl lg:text-6xl"
          >
            Building digital experiences that feel cinematic, tactile, and fast.
          </MotionHeading>

          <p data-reveal className="muted-copy max-w-xl text-sm sm:text-base">
            I design and develop modern web products with React, Three.js, GSAP, and clean engineering architecture that scales from portfolio sites to full platforms.
          </p>

          <div data-reveal className="flex flex-wrap items-center gap-3">
            <Button as={Link} to="/projects" className="gap-2">
              Explore Projects
              <ArrowRight size={16} />
            </Button>

            <Button as={Link} to="/contact" variant="ghost">
              Start a Conversation
            </Button>
          </div>

          <div data-reveal className="grid grid-cols-3 gap-3 sm:max-w-lg">
            <div className="glass-card p-4">
              <p className="font-display text-2xl font-semibold text-text-100">40+</p>
              <p className="mt-1 text-xs text-text-300">Projects Delivered</p>
            </div>
            <div className="glass-card p-4">
              <p className="font-display text-2xl font-semibold text-text-100">8+</p>
              <p className="mt-1 text-xs text-text-300">Years of Experience</p>
            </div>
            <div className="glass-card p-4">
              <p className="font-display text-2xl font-semibold text-text-100">95+</p>
              <p className="mt-1 text-xs text-text-300">Avg Lighthouse</p>
            </div>
          </div>
        </div>

        <div data-reveal className="glass-panel relative overflow-hidden border-white/12 p-2 sm:p-4">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-accent-300/8 via-transparent to-sun-400/10" />
          <div className="relative h-[320px] sm:h-[420px]">
            <Suspense
              fallback={
                <div className="flex h-full items-center justify-center text-sm text-text-300">
                  Loading immersive 3D scene...
                </div>
              }
            >
              <HeroScene reducedMotion={Boolean(reducedMotion)} />
            </Suspense>
          </div>
        </div>
      </MotionDiv>
    </section>
  )
}

export default HeroSection