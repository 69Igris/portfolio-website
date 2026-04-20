import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Button from '../components/ui/Button'
import { useGsapReveal } from '../hooks/useGsapReveal'

function HomeIntroSection() {
  const sectionRef = useRef(null)

  useGsapReveal(sectionRef)

  return (
    <section ref={sectionRef} className="section-shell section-spacing pt-8">
      <div className="glass-panel grid gap-6 p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.32em] text-accent-300/80" data-reveal>
            Brief Intro
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-text-100 sm:text-4xl" data-reveal>
            I craft premium web experiences where visual storytelling meets engineering precision.
          </h2>
          <p className="muted-copy mt-4 max-w-2xl text-sm sm:text-base" data-reveal>
            My work focuses on design systems, motion architecture, and performant implementation that helps products feel memorable and trustworthy.
          </p>
        </div>

        <div className="flex flex-wrap gap-3" data-reveal>
          <Button as={Link} to="/about" variant="ghost" className="gap-2 text-sm">
            About Me
            <ArrowUpRight size={14} />
          </Button>
          <Button as={Link} to="/experience" className="gap-2 text-sm">
            View Experience
            <ArrowUpRight size={14} />
          </Button>
        </div>
      </div>
    </section>
  )
}

export default HomeIntroSection