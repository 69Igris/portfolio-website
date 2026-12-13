/** A project's shape at a glance: what goes in → the core → its parts → what holds it together. */
function Structure({ entry, core, parts, base }) {
  return (
    <figure className="arch" aria-label={`How it works: ${entry}, then ${core}`}>
      <div className="arch-node in">{entry}</div>
      <span className="arch-arrow" aria-hidden="true" />
      <div className="arch-node core">{core}</div>
      <span className="arch-arrow" aria-hidden="true" />
      <ul className="arch-agents">
        {parts.map((a) => (
          <li key={a.name}>
            <b>{a.name}</b>
            <span className="arch-role">{a.role}</span>
            <small>{a.detail}</small>
          </li>
        ))}
      </ul>
      <figcaption className="arch-node base">{base}</figcaption>
    </figure>
  )
}

/**
 * Pinned horizontal gallery: on wide screens with motion allowed, vertical
 * scroll moves the track sideways (wired in motion.js → setupPageMotion).
 * Otherwise it is a normal swipeable row with scroll snapping.
 *
 * The outer div is owned by React so GSAP's pin-spacer never wraps a node
 * React needs to remove on route change.
 */
export default function HorizontalGallery({ id, shape, heading, items }) {
  return (
    <div className="hs-wrap">
      <section className="hscroll" id={id} data-shape={shape} aria-labelledby={`${id}-title`}>
        <div className="wrap hs-head">
          <h2 id={`${id}-title`}>{heading}</h2>
          <div className="hs-bar" aria-hidden="true">
            <i />
          </div>
        </div>
        <div className="hs-viewport">
          <ol className="hs-track">
            {items.map((b, i) => (
              <li className="build" key={b.title}>
                <span className="b-no" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="no">{b.label}</span>
                <h3>{b.title}</h3>
                <p>{b.summary}</p>
                {b.structure && <Structure {...b.structure} />}
                <ul className="tags" aria-label="Tech and features">
                  {b.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                {(b.demo || b.code) && (
                  <div className="links">
                    {b.demo && (
                      <a href={b.demo} target="_blank" rel="noopener noreferrer">
                        Live demo ↗<span className="sr-only"> of {b.title}</span>
                      </a>
                    )}
                    {b.code && (
                      <a href={b.code} target="_blank" rel="noopener noreferrer">
                        Code ↗<span className="sr-only"> for {b.title}</span>
                      </a>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  )
}
