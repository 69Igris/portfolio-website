import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * SPA scroll-restoration. When the user navigates to a new route, most
 * users expect to start at the top of the page. React Router doesn't do
 * this automatically.
 *
 * We only scroll on `pathname`/`search` changes — not on `hash`, because
 * the browser handles in-page anchors natively.
 */
function ScrollToTop() {
  const { pathname, search, hash } = useLocation()

  useEffect(() => {
    if (hash) return
    if (typeof window === 'undefined') return

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant' in window ? 'instant' : 'auto',
    })
  }, [pathname, search, hash])

  return null
}

export default ScrollToTop
