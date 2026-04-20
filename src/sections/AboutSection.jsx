import { useRef } from 'react'
import SectionTitle from '../components/ui/SectionTitle'
import { useGsapReveal } from '../hooks/useGsapReveal'

function AboutSection() {
  const sectionRef = useRef(null)

  useGsapReveal(sectionRef)

  return (
    <section id="about" ref={sectionRef} className="section-shell section-spacing">
      <SectionTitle
        eyebrow="About"
        title="Design-minded engineering, built for impact"
        description="I merge UI direction with robust frontend architecture to craft interfaces that are bold, intuitive, and production-ready."
      />

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <article className="glass-card p-6" data-reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-300/75">Approach</p>
          <h3 className="mt-3 font-display text-xl text-text-100">Experience First</h3>
          <p className="muted-copy mt-3 text-sm">
            Every layout, animation, and interaction is designed around clarity, flow, and emotional resonance for the user.
          </p>
        </article>

        <article className="glass-card p-6" data-reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-300/75">Engineering</p>
          <h3 className="mt-3 font-display text-xl text-text-100">Scalable Foundations</h3>
          <p className="muted-copy mt-3 text-sm">
            I structure apps with reusable modules, clear ownership boundaries, and performance-first rendering patterns.
          </p>
        </article>

        <article className="glass-card p-6" data-reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-300/75">Collaboration</p>
          <h3 className="mt-3 font-display text-xl text-text-100">Product Partnership</h3>
          <p className="muted-copy mt-3 text-sm">
            I work closely with product, design, and backend teams to turn high-level goals into polished, measurable outcomes.
          </p>
        </article>
      </div>
    </section>
  )
}

export default AboutSection