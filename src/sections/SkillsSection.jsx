import { useRef } from 'react'
import SkillCard from '../components/ui/SkillCard'
import SectionTitle from '../components/ui/SectionTitle'
import { useGsapReveal } from '../hooks/useGsapReveal'
import { skills } from '../utils/constants'

function SkillsSection() {
  const sectionRef = useRef(null)

  useGsapReveal(sectionRef)

  return (
    <section id="skills" ref={sectionRef} className="section-shell section-spacing">
      <SectionTitle
        eyebrow="Skills"
        title="A blend of visual craft and deep technical execution"
        description="My toolkit is centered around building high-performance, animation-rich interfaces that stay maintainable at scale."
      />

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {skills.map((skill) => (
          <SkillCard key={skill.title} skill={skill} />
        ))}
      </div>
    </section>
  )
}

export default SkillsSection