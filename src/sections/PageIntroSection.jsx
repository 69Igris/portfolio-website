import { useRef } from 'react'
import { motion } from 'framer-motion'
import { useGsapReveal } from '../hooks/useGsapReveal'

const MotionDiv = motion.div

function PageIntroSection({ eyebrow, title, description }) {
  const sectionRef = useRef(null)

  useGsapReveal(sectionRef, { start: 'top 90%', distance: 20 })

  return (
    <section ref={sectionRef} className="section-shell pb-8 pt-32 sm:pt-36">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_240px]">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.32em] text-accent-300/80" data-reveal>
            {eyebrow}
          </p>
          <h1
            className="mt-4 font-display text-4xl font-semibold leading-tight text-text-100 sm:text-5xl"
            data-reveal
          >
            {title}
          </h1>
          <p className="muted-copy mt-5 max-w-2xl text-sm sm:text-base" data-reveal>
            {description}
          </p>
        </div>

        <div className="hidden justify-end lg:flex" data-reveal>
          <MotionDiv
            animate={{
              y: [0, -10, 0],
              rotateX: [14, 18, 14],
              rotateZ: [-10, -6, -10],
            }}
            transition={{ duration: 8, ease: 'easeInOut', repeat: Infinity }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative h-40 w-40 rounded-3xl border border-accent-300/35 bg-gradient-to-br from-accent-300/20 via-white/6 to-sun-400/20 shadow-[0_30px_80px_rgba(10,20,35,0.55)]"
          >
            <div className="absolute inset-5 rounded-2xl border border-white/15 bg-ink-900/70" />
            <div className="absolute -right-4 top-4 h-8 w-8 rounded-full bg-accent-300/65 blur-sm" />
            <div className="absolute -left-3 bottom-8 h-6 w-6 rounded-full bg-sun-400/60 blur-sm" />
          </MotionDiv>
        </div>
      </div>
    </section>
  )
}

export default PageIntroSection