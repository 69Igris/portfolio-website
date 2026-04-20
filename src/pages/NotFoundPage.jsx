import { Link } from 'react-router-dom'
import PageTransition from '../components/PageTransition'
import Button from '../components/ui/Button'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

function NotFoundPage() {
  useDocumentMeta({
    title: 'Page not found',
    description:
      'The page you requested does not exist. Return to the homepage and continue exploring.',
  })

  return (
    <PageTransition>
      <main id="main-content" className="section-shell flex min-h-screen items-center justify-center pt-24">
        <section className="glass-panel max-w-2xl p-8 text-center sm:p-10">
          <p className="font-mono text-xs uppercase tracking-[0.32em] text-accent-300/80">404</p>
          <h1 className="mt-4 font-display text-4xl font-semibold text-text-100 sm:text-5xl">
            Page not found
          </h1>
          <p className="muted-copy mt-4 text-sm sm:text-base">
            The page you requested does not exist. Return to the homepage and continue exploring the portfolio.
          </p>

          <div className="mt-8 flex justify-center gap-3">
            <Button as={Link} to="/">
              Go Home
            </Button>
            <Button as={Link} to="/projects" variant="ghost">
              View Projects
            </Button>
          </div>
        </section>
      </main>
    </PageTransition>
  )
}

export default NotFoundPage