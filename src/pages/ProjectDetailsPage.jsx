import { useMemo, useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import Button from '../components/ui/Button'
import { useGsapReveal } from '../hooks/useGsapReveal'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { projects } from '../utils/constants'

function ProjectDetailsPage() {
  const sectionRef = useRef(null)
  const { slug } = useParams()

  useGsapReveal(sectionRef, { start: 'top 90%', distance: 20 })

  const project = useMemo(() => {
    // Defensive: `slug` is URL-decoded by the router. Cap the length and
    // match against a safe character set before doing the lookup so
    // pathologically long or weird URLs can't degrade the UI.
    if (!slug || slug.length > 80 || !/^[a-z0-9-]+$/i.test(slug)) {
      return undefined
    }
    return projects.find((projectItem) => projectItem.slug === slug)
  }, [slug])

  useDocumentMeta({
    title: project ? project.title : 'Project not found',
    description: project ? project.summary : 'Requested project does not exist.',
    canonicalPath: project ? `/projects/${project.slug}` : '/projects',
  })

  if (!project) {
    return (
      <PageTransition>
        <main id="main-content" className="section-shell min-h-screen px-4 pt-36">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-300/80">Not Found</p>
          <h1 className="mt-4 font-display text-4xl text-text-100">Project not found</h1>
          <p className="muted-copy mt-4 text-sm sm:text-base">
            The project you are looking for does not exist or has been moved.
          </p>
          <Button as={Link} to="/" className="mt-8 w-fit gap-2">
            <ArrowLeft size={16} />
            Back to Home
          </Button>
        </main>
      </PageTransition>
    )
  }

  return (
    <PageTransition>
      <main id="main-content" ref={sectionRef} className="section-shell pb-20 pt-28 sm:pt-32">
        <Button as={Link} to="/" variant="ghost" className="mb-8 w-fit gap-2" data-reveal>
          <ArrowLeft size={15} />
          Back to Portfolio
        </Button>

        <section className="glass-panel overflow-hidden border-white/12" data-reveal>
          <div className="h-64 w-full sm:h-80" style={{ background: project.gradient }} />

          <div className="p-6 sm:p-8 lg:p-10">
            <p className="font-mono text-xs uppercase tracking-[0.32em] text-accent-300/80">{project.year}</p>
            <h1 className="mt-3 font-display text-4xl font-semibold text-text-100 sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-2 text-sm text-sun-400">{project.role}</p>
            <p className="muted-copy mt-6 max-w-3xl text-sm sm:text-base">{project.description}</p>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div>
                <h2 className="font-display text-xl text-text-100">Highlights</h2>
                <ul className="mt-4 space-y-2">
                  {project.features.map((feature) => (
                    <li key={feature} className="text-sm text-text-300">
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-display text-xl text-text-100">Impact</h2>
                <ul className="mt-4 space-y-2">
                  {project.impact.map((impactItem) => (
                    <li key={impactItem} className="text-sm text-text-300">
                      {impactItem}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {project.tech.map((techTag) => (
                <span
                  key={techTag}
                  className="rounded-full border border-accent-300/25 bg-accent-300/10 px-3 py-1 text-xs text-accent-300"
                >
                  {techTag}
                </span>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="button-primary gap-2 text-sm"
              >
                <ExternalLink size={15} />
                Visit Live Experience
              </a>

              <a
                href={project.links.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="button-ghost text-sm"
              >
                Source Repository
              </a>
            </div>
          </div>
        </section>
      </main>
    </PageTransition>
  )
}

export default ProjectDetailsPage