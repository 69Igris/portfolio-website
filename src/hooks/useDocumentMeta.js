import { useEffect } from 'react'

const DEFAULT_TITLE =
  'Aaryan Yadav — Creative Frontend Engineer & 3D Web Developer'

/**
 * Lightweight document <head> manager.
 *
 * Sets <title>, the canonical link, and the description meta tag for the
 * current route. We avoid pulling in react-helmet to keep the bundle lean
 * — this portfolio doesn't need nested head-merging semantics.
 */
export function useDocumentMeta({ title, description, canonicalPath } = {}) {
  useEffect(() => {
    if (typeof document === 'undefined') return

    const resolvedTitle = title ? `${title} — Aaryan Yadav` : DEFAULT_TITLE
    const previousTitle = document.title
    document.title = resolvedTitle

    const descMeta = ensureMeta('name', 'description')
    const previousDesc = descMeta.getAttribute('content')
    if (description) descMeta.setAttribute('content', description)

    const ogTitle = ensureMeta('property', 'og:title')
    const previousOgTitle = ogTitle.getAttribute('content')
    if (title) ogTitle.setAttribute('content', resolvedTitle)

    const ogDesc = ensureMeta('property', 'og:description')
    const previousOgDesc = ogDesc.getAttribute('content')
    if (description) ogDesc.setAttribute('content', description)

    let previousCanonical
    let canonicalLink
    if (canonicalPath) {
      canonicalLink = document.querySelector('link[rel="canonical"]')
      if (canonicalLink) {
        previousCanonical = canonicalLink.getAttribute('href')
        canonicalLink.setAttribute(
          'href',
          new URL(canonicalPath, window.location.origin).toString(),
        )
      }
    }

    return () => {
      document.title = previousTitle
      if (description && previousDesc != null) {
        descMeta.setAttribute('content', previousDesc)
      }
      if (title && previousOgTitle != null) {
        ogTitle.setAttribute('content', previousOgTitle)
      }
      if (description && previousOgDesc != null) {
        ogDesc.setAttribute('content', previousOgDesc)
      }
      if (canonicalLink && previousCanonical != null) {
        canonicalLink.setAttribute('href', previousCanonical)
      }
    }
  }, [title, description, canonicalPath])
}

function ensureMeta(attr, value) {
  const existing = document.querySelector(`meta[${attr}="${value}"]`)
  if (existing) return existing
  const created = document.createElement('meta')
  created.setAttribute(attr, value)
  document.head.appendChild(created)
  return created
}
