import { Component } from 'react'

/**
 * Top-level error boundary for the app.
 *
 * Renders a minimal, accessible fallback and hides the stack trace from end
 * users in production. Errors are logged to `window.__errorLogger` if the
 * host page provides one (e.g. Sentry's `window.Sentry`), otherwise they
 * fall back to `console.error` in development only.
 */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
    this.handleReset = this.handleReset.bind(this)
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    // Hook for real telemetry in production builds.
    if (
      typeof window !== 'undefined' &&
      typeof window.__errorLogger === 'function'
    ) {
      try {
        window.__errorLogger(error, info)
      } catch {
        /* logging failures must never break the UI */
      }
    } else if (import.meta.env.DEV) {
      console.error('[ErrorBoundary]', error, info)
    }
  }

  handleReset() {
    this.setState({ hasError: false, error: null })
  }

  render() {
    if (this.state.hasError) {
      return (
        <main
          id="main-content"
          role="alert"
          className="section-shell flex min-h-screen items-center justify-center pt-24"
        >
          <section className="glass-panel max-w-2xl p-8 text-center sm:p-10">
            <p className="font-mono text-xs uppercase tracking-[0.32em] text-accent-300/80">
              Unexpected error
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold text-text-100 sm:text-5xl">
              Something went wrong
            </h1>
            <p className="muted-copy mt-4 text-sm sm:text-base">
              The page hit an unexpected snag. Try reloading — if this keeps
              happening, please get in touch.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={this.handleReset}
                className="button-primary text-sm"
              >
                Try Again
              </button>
              <a href="/" className="button-ghost text-sm">
                Go Home
              </a>
            </div>

            {import.meta.env.DEV && this.state.error ? (
              <pre className="mt-6 overflow-auto rounded-xl border border-white/10 bg-black/40 p-4 text-left text-xs text-text-300">
                {String(this.state.error?.stack || this.state.error)}
              </pre>
            ) : null}
          </section>
        </main>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
