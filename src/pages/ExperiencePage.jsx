import PageTransition from '../components/PageTransition'
import ExperienceSection from '../sections/ExperienceSection'
import PageIntroSection from '../sections/PageIntroSection'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

function ExperiencePage() {
  useDocumentMeta({
    title: 'Experience',
    description:
      'Timeline of product roles, growth, and measurable outcomes across engineering leadership and frontend specialization.',
    canonicalPath: '/experience',
  })

  return (
    <PageTransition>
      <main id="main-content" className="pb-16">
        <PageIntroSection
          eyebrow="Experience"
          title="Timeline of product roles, growth, and measurable outcomes"
          description="A snapshot of my work across engineering leadership, full-stack execution, and frontend specialization."
        />

        <ExperienceSection
          id="experience-timeline"
          includeExtras
          title="Professional timeline"
          description="Work history supported by education and achievements that shaped my product engineering approach."
        />
      </main>
    </PageTransition>
  )
}

export default ExperiencePage