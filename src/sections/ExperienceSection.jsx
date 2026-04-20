import { useRef } from 'react'
import SectionTitle from '../components/ui/SectionTitle'
import { useGsapReveal } from '../hooks/useGsapReveal'
import { achievements, education, timeline } from '../utils/constants'

function ExperienceSection({
  id = 'experience',
  includeExtras = false,
  title = 'A timeline of product and engineering growth',
  description =
    'From contract delivery to senior product roles, I have led frontend direction across high-stakes user experiences.',
}) {
  const sectionRef = useRef(null)

  useGsapReveal(sectionRef)

  return (
    <section id={id} ref={sectionRef} className="section-shell section-spacing">
      <SectionTitle
        eyebrow="Experience"
        title={title}
        description={description}
      />

      <div className="relative mt-10 space-y-6 pl-7 sm:pl-10">
        <div className="timeline-line absolute left-2 top-2 h-[calc(100%-0.5rem)] w-px" />

        {timeline.map((item) => (
          <article key={`${item.company}-${item.period}`} className="relative" data-reveal>
            <span
              aria-hidden="true"
              className="absolute -left-[1.93rem] top-2 h-3 w-3 rounded-full border border-accent-300/70 bg-ink-900"
            />

            <div className="glass-card p-5 sm:p-6">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent-300/80">
                {item.period}
              </p>
              <h3 className="mt-2 font-display text-xl text-text-100">{item.title}</h3>
              <p className="mt-1 text-sm text-sun-400">{item.company}</p>
              <p className="muted-copy mt-3 text-sm">{item.description}</p>
            </div>
          </article>
        ))}
      </div>

      {includeExtras ? (
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <article className="glass-card p-6" data-reveal>
            <h3 className="font-display text-xl text-text-100">Education</h3>
            <div className="mt-4 space-y-4">
              {education.map((item) => (
                <div key={`${item.period}-${item.title}`}>
                  <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent-300/75">
                    {item.period}
                  </p>
                  <p className="mt-2 text-sm font-medium text-text-100">{item.title}</p>
                  <p className="mt-1 text-xs text-sun-400">{item.institution}</p>
                  <p className="muted-copy mt-2 text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="glass-card p-6" data-reveal>
            <h3 className="font-display text-xl text-text-100">Achievements</h3>
            <ul className="mt-4 space-y-3">
              {achievements.map((achievement) => (
                <li key={achievement} className="text-sm text-text-300">
                  {achievement}
                </li>
              ))}
            </ul>
          </article>
        </div>
      ) : null}
    </section>
  )
}

export default ExperienceSection