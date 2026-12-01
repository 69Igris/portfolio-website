import { useEffect, useRef, useState } from 'react'
import { ask as copy } from '../../content/site'
import { prefersReducedMotion } from '../../motion/motion'
import { scatter } from '../../store/stage'
import { CHIPS } from './kb'
import { retrieve } from './retrieve'

let nextId = 1

export default function AskTerminal() {
  const [entries, setEntries] = useState([])
  const [query, setQuery] = useState('')
  const busy = useRef(false)
  const timer = useRef()
  const logRef = useRef()

  useEffect(() => () => clearInterval(timer.current), [])
  useEffect(() => {
    const log = logRef.current
    log.scrollTop = log.scrollHeight
  }, [entries])

  const ask = (raw) => {
    const q = raw.trim()
    if (!q || busy.current) return
    busy.current = true
    const hit = retrieve(q)
    const id = nextId++
    scatter(0.18) // the cloud reacts when the "AI" thinks

    if (prefersReducedMotion()) {
      setEntries((l) => [...l, { id, q, a: hit.a, s: hit.s, shown: hit.a.length }])
      busy.current = false
      return
    }
    setEntries((l) => [...l, { id, q, a: hit.a, s: hit.s, shown: 0 }])
    let shown = 0
    timer.current = setInterval(() => {
      shown = Math.min(shown + 3, hit.a.length)
      setEntries((l) => l.map((e) => (e.id === id ? { ...e, shown } : e)))
      if (shown >= hit.a.length) {
        clearInterval(timer.current)
        busy.current = false
      }
    }, 16)
  }

  const onSubmit = (e) => {
    e.preventDefault()
    ask(query)
    setQuery('')
  }

  return (
    <div className="term">
      <div className="bar">
        <i aria-hidden="true" />
        <i aria-hidden="true" />
        <i aria-hidden="true" />
        <span>{copy.title}</span>
      </div>
      <div className="log" ref={logRef} aria-live="polite" data-lenis-prevent tabIndex={0} aria-label="Answers">
        <div className="a">{copy.greeting}</div>
        {entries.map((e) => {
          const done = e.shown >= e.a.length
          return (
            <div key={e.id}>
              <div className="q">{e.q}</div>
              {/* While typing, hide the partial text from screen readers; announce it once complete. */}
              {done ? (
                <>
                  <div className="a">{e.a}</div>
                  <div className="src">retrieved from: {e.s}</div>
                </>
              ) : (
                <div className="a" aria-hidden="true">
                  {e.a.slice(0, e.shown)}
                </div>
              )}
            </div>
          )
        })}
      </div>
      <div className="chips" data-lenis-prevent>
        {CHIPS.map((c) => (
          <button type="button" key={c} onClick={() => ask(c)}>
            {c}
          </button>
        ))}
      </div>
      <form onSubmit={onSubmit}>
        <label htmlFor="ask-input" className="sr-only">
          Your question
        </label>
        <input
          id="ask-input"
          autoComplete="off"
          placeholder={copy.placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Ask</button>
      </form>
    </div>
  )
}
