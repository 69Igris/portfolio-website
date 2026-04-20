import { lazy, Suspense, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import SectionTitle from '../components/ui/SectionTitle'
import ProjectCard from '../components/ui/ProjectCard'
import Button from '../components/ui/Button'
import { useGsapReveal } from '../hooks/useGsapReveal'
import { projects } from '../utils/constants'

const ProjectModal = lazy(() => import('../components/ui/ProjectModal'))

function ProjectsSection({
  id = 'projects',
  title = 'Selected work focused on impact and interaction',
  description =
    'Each project balances business goals with memorable design execution, from animated data products to immersive commerce journeys.',
  featuredOnly = false,
  showFilters = false,
  showViewAll = false,
}) {
  const sectionRef = useRef(null)
  const [activeProject, setActiveProject] = useState(null)
  const [activeFilter, setActiveFilter] = useState('All')

  const scopedProjects = useMemo(
    () => (featuredOnly ? projects.slice(0, 2) : projects),
    [featuredOnly],
  )

  const filterOptions = useMemo(() => {
    const techTags = new Set(projects.flatMap((project) => project.tech))
    return ['All', ...techTags]
  }, [])

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'All') {
      return scopedProjects
    }

    return scopedProjects.filter((project) => project.tech.includes(activeFilter))
  }, [activeFilter, scopedProjects])

  useGsapReveal(sectionRef)

  return (
    <section id={id} ref={sectionRef} className="section-shell section-spacing">
      <SectionTitle
        eyebrow="Projects"
        title={title}
        description={description}
      />

      {showFilters ? (
        <div className="mt-8 flex flex-wrap gap-2" data-reveal>
          {filterOptions.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setActiveFilter(option)}
              className={
                activeFilter === option
                  ? 'rounded-full border border-accent-300/70 bg-accent-300/15 px-4 py-1.5 text-xs text-accent-300'
                  : 'rounded-full border border-white/15 px-4 py-1.5 text-xs text-text-300 transition hover:border-white/30 hover:text-text-100'
              }
            >
              {option}
            </button>
          ))}
        </div>
      ) : null}

      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {visibleProjects.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            onQuickView={setActiveProject}
          />
        ))}
      </div>

      {!visibleProjects.length ? (
        <div className="glass-card mt-6 p-5 text-sm text-text-300" data-reveal>
          No projects match this filter yet. Try another technology tag.
        </div>
      ) : null}

      {showViewAll ? (
        <div className="mt-8" data-reveal>
          <Button as={Link} to="/projects" variant="ghost" className="text-sm">
            View All Projects
          </Button>
        </div>
      ) : null}

      <Suspense fallback={null}>
        {activeProject ? (
          <ProjectModal
            project={activeProject}
            onClose={() => setActiveProject(null)}
          />
        ) : null}
      </Suspense>
    </section>
  )
}

export default ProjectsSection