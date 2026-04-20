import PageTransition from '../components/PageTransition'
import PageIntroSection from '../sections/PageIntroSection'
import ProjectsSection from '../sections/ProjectsSection'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

function ProjectsPage() {
  useDocumentMeta({
    title: 'Projects',
    description:
      'A collection of immersive, high-performance product experiences with interactive previews and case studies.',
    canonicalPath: '/projects',
  })

  return (
    <PageTransition>
      <main id="main-content" className="pb-16">
        <PageIntroSection
          eyebrow="Projects"
          title="A collection of immersive, high-performance product experiences"
          description="Explore my full portfolio with interactive previews, technical context, and direct access to project case studies."
        />

        <ProjectsSection
          id="projects-grid"
          title="All projects"
          description="Filter by technology to quickly explore the stack, interaction style, and product focus behind each build."
          showFilters
        />
      </main>
    </PageTransition>
  )
}

export default ProjectsPage