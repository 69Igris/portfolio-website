import { useRef } from 'react'
import { motion } from 'framer-motion'
import SectionTitle from '../components/ui/SectionTitle'
import { useGsapReveal } from '../hooks/useGsapReveal'
import { techStackGroups } from '../utils/constants'

const MotionDiv = motion.div

function TechStackSection() {
  const sectionRef = useRef(null)

  useGsapReveal(sectionRef)

  return (
    <section ref={sectionRef} className="section-shell section-spacing pt-8">
      <SectionTitle
        eyebrow="Tech Stack"
        title="Tools I rely on to ship premium web products"
        description="A practical stack tuned for motion-rich interfaces, maintainability, and production performance."
      />

      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        {techStackGroups.map((group) => (
          <article key={group.title} className="glass-card p-5 sm:p-6" data-reveal>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h3 className="font-display text-lg text-text-100">{group.title}</h3>
              <span className="font-mono text-xs text-accent-300">{group.progress}%</span>
            </div>

            <div className="h-2 rounded-full bg-white/10">
              <MotionDiv
                initial={{ width: 0 }}
                whileInView={{ width: `${group.progress}%` }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="h-2 rounded-full bg-gradient-to-r from-accent-400 via-accent-300 to-sun-400"
              />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {group.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-white/15 px-3 py-1 text-xs text-text-300"
                >
                  {tool}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default TechStackSection