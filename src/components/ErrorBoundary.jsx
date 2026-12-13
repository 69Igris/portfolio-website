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
        <main id="main" role="alert">
          <section className="lost">
            <div className="wrap">
              <h2>Something went wrong.</h2>
              <p className="lead" style={{ margin: '0 auto 32px' }}>
                The page hit an unexpected snag. Try reloading — if it keeps happening, email
                work.aaryan.yadav@gmail.com.
              </p>
              <div className="cta" style={{ justifyContent: 'center' }}>
                <button type="button" onClick={this.handleReset} className="btn p">
                  Try again
                </button>
                <a href="/" className="btn">
                  Go home
                </a>
              </div>
              {import.meta.env.DEV && this.state.error ? (
                <pre style={{ textAlign: 'left', overflow: 'auto', marginTop: 24, fontSize: 13 }}>
                  {String(this.state.error?.stack || this.state.error)}
                </pre>
              ) : null}
            </div>
          </section>
        </main>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
