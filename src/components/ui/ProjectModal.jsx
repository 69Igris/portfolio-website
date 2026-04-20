import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ExternalLink, X } from 'lucide-react'

const MotionDiv = motion.div

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project || typeof window === 'undefined') {
      return undefined
    }

    const onEscape = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    // Remember what was focused so we can restore focus on close — important
    // for keyboard users. Without this, focus gets lost to <body>.
    const previouslyFocused =
      typeof document !== 'undefined' ? document.activeElement : null

    window.addEventListener('keydown', onEscape)
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', onEscape)
      document.body.style.overflow = originalOverflow

      if (
        previouslyFocused instanceof HTMLElement &&
        typeof previouslyFocused.focus === 'function'
      ) {
        previouslyFocused.focus({ preventScroll: true })
      }
    }
  }, [project, onClose])

  if (!project || typeof document === 'undefined') {
    return null
  }

  return createPortal(
    // The backdrop is a presentational overlay — use role="presentation"
    // instead of aria-hidden so we don't inadvertently hide the dialog
    // content nested inside it from assistive tech.
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center bg-ink-950/75 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <MotionDiv
        initial={{ opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 18 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="glass-panel relative max-h-[90svh] w-full max-w-3xl overflow-y-auto border border-white/12 p-5 sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full border border-white/20 p-2 text-text-100 transition hover:bg-white/10"
          aria-label="Close project details"
        >
          <X size={16} />
        </button>

        <div className="mb-6 h-52 rounded-2xl border border-white/10" style={{ background: project.gradient }} />

        <p className="font-mono text-xs uppercase tracking-[0.32em] text-accent-300/85">Featured Project</p>
        <h3 id="project-modal-title" className="mt-2 font-display text-3xl font-semibold text-text-100">
          {project.title}
        </h3>
        <p className="muted-copy mt-4 text-sm sm:text-base">{project.description}</p>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <h4 className="font-display text-base font-medium text-text-100">Core Features</h4>
            <ul className="mt-3 space-y-2">
              {project.features.map((feature) => (
                <li key={feature} className="text-sm text-text-300">
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-base font-medium text-text-100">Impact</h4>
            <ul className="mt-3 space-y-2">
              {project.impact.map((item) => (
                <li key={item} className="text-sm text-text-300">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap gap-2">
          {project.tech.map((techTag) => (
            <span
              key={techTag}
              className="rounded-full border border-accent-300/30 bg-accent-300/10 px-3 py-1 text-xs text-accent-300"
            >
              {techTag}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={project.links.live}
            target="_blank"
            rel="noopener noreferrer"
            className="button-ghost gap-2 text-sm"
          >
            <ExternalLink size={15} />
            Live Preview
          </a>

          <Link to={`/projects/${project.slug}`} onClick={onClose} className="button-primary gap-2 text-sm">
            Open Full Case Study
          </Link>
        </div>
      </MotionDiv>
    </div>,
    document.body,
  )
}

export default ProjectModal