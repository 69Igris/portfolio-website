import { useRef } from 'react'
import SectionTitle from '../components/ui/SectionTitle'
import { useGsapReveal } from '../hooks/useGsapReveal'
import { aboutJourney } from '../utils/constants'

function JourneySection() {
  const sectionRef = useRef(null)

  useGsapReveal(sectionRef)

  return (
    <section ref={sectionRef} className="section-shell section-spacing pt-8">
      <SectionTitle
        eyebrow="Journey"
        title="Personal story and growth path"
        description="A quick look at how my design and engineering perspective evolved through real product work."
      />

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {aboutJourney.map((step) => (
          <article key={step.year} className="glass-card p-6" data-reveal>
            <p className="font-mono text-xs uppercase tracking-[0.32em] text-accent-300/75">
              {step.year}
            </p>
            <h3 className="mt-3 font-display text-xl text-text-100">{step.title}</h3>
            <p className="muted-copy mt-3 text-sm">{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default JourneySection