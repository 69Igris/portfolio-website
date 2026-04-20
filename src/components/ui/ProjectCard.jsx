import { memo } from 'react'
import { Link } from 'react-router-dom'
import { ExternalLink, Eye } from 'lucide-react'
import { useTiltEffect } from '../../hooks/useTiltEffect'
import Button from './Button'

const ProjectCard = memo(function ProjectCard({ project, onQuickView }) {
  const tiltRef = useTiltEffect({ max: 9, scale: 1.016 })

  return (
    <article
      ref={tiltRef}
      className="tilt-card glass-card relative overflow-hidden border p-5 sm:p-6"
      data-reveal
    >
      <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-accent-300/20 blur-2xl" />

      <div
        className="mb-5 h-44 rounded-2xl border border-white/15"
        style={{ background: project.gradient }}
        aria-hidden="true"
      />

      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="font-display text-xl font-semibold text-text-100">{project.title}</h3>
        <span className="font-mono text-xs text-text-300">{project.year}</span>
      </div>

      <p className="text-xs uppercase tracking-[0.28em] text-accent-300/75">{project.role}</p>
      <p className="muted-copy mt-3 text-sm">{project.summary}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.tech.slice(0, 4).map((techTag) => (
          <span
            key={techTag}
            className="rounded-full border border-white/15 px-3 py-1 text-xs text-text-300"
          >
            {techTag}
          </span>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Button
          type="button"
          variant="ghost"
          onClick={() => onQuickView(project)}
          className="gap-2 text-sm"
        >
          <Eye size={15} />
          Quick View
        </Button>

        <Button as={Link} to={`/projects/${project.slug}`} className="gap-2 text-sm">
          <ExternalLink size={15} />
          Case Study
        </Button>
      </div>
    </article>
  )
})

export default ProjectCard