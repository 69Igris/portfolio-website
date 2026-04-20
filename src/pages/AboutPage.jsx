import PageTransition from '../components/PageTransition'
import AboutSection from '../sections/AboutSection'
import JourneySection from '../sections/JourneySection'
import PageIntroSection from '../sections/PageIntroSection'
import SkillsSection from '../sections/SkillsSection'
import TechStackSection from '../sections/TechStackSection'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

function AboutPage() {
  useDocumentMeta({
    title: 'About',
    description:
      'Frontend engineer with a product mindset and a designer’s eye. Explore skills, toolchain, and journey.',
    canonicalPath: '/about',
  })

  return (
    <PageTransition>
      <main id="main-content" className="pb-16">
        <PageIntroSection
          eyebrow="About"
          title="Frontend engineer with a product mindset and a designer’s eye"
          description="I blend design intent with scalable implementation, crafting modern web experiences that are beautiful, fast, and maintainable."
        />

        <AboutSection />
        <SkillsSection />
        <TechStackSection />
        <JourneySection />
      </main>
    </PageTransition>
  )
}

export default AboutPage