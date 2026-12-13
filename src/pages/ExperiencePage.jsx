import { Link } from 'react-router-dom'
import Marquee from '../components/moving/Marquee'
import PageHero from '../components/PageHero'
import { experiencePage as xp } from '../content/site'

const pad = (n) => String(n).padStart(2, '0')

/** Hero index: every role at a glance; each row jumps to its chapter. */
function RoleIndex() {
  return (
    <nav className="xp-index rv" aria-label="Roles on this page">
      {xp.timeline.map((t, i) => (
        <a key={t.id} href={`#${t.id}`}>
          <span className="xi-no">{pad(i + 1)}</span>
          <span className="xi-org">{t.org}</span>
          <span className="xi-role">{t.role}</span>
          <span className="xi-when">{t.when}</span>
        </a>
      ))}
    </nav>
  )
}

function Chapter({ t, i }) {
  const n = xp.timeline.length
  return (
    <article className="chapter" id={t.id} aria-labelledby={`${t.id}-org`}>
      <span className="ch-dot" aria-hidden="true" />
      <header className="ch-meta">
        <span className="ch-no">
          {pad(i + 1)} / {pad(n)}
        </span>
        <h3 className="ch-org" id={`${t.id}-org`}>
          {t.org}
        </h3>
        <p className="ch-role">{t.role}</p>
        {t.school && <p className="ch-school">{t.school}</p>}
        <p className="ch-when">{t.when}</p>
        {t.tags.length > 0 && (
          <ul className="tags" aria-label="Stack">
            {t.tags.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
        )}
      </header>
      <div className="ch-body">
        <p className="ch-brief">{t.brief}</p>
        {t.shipped.length > 0 && (
          <>
            <h4 className="ch-label">What I shipped</h4>
            <ol className="shipped">
              {t.shipped.map((s, k) => (
                <li key={s.title}>
                  <span className="sh-no" aria-hidden="true">
                    {pad(k + 1)}
                  </span>
                  <div>
                    <h5>{s.title}</h5>
                    <p>{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </>
        )}
      </div>
    </article>
  )
}

export default function ExperiencePage() {
  return (
    <>
      <PageHero
        shape={1}
        align="right"
        eyebrow="Where I've worked"
        title={xp.title}
        lead={xp.lead}
        after={<RoleIndex />}
      />

      <section className="xp-section" data-shape="2" aria-labelledby="tl-title">
        <div className="wrap">
          <h2 id="tl-title">Timeline.</h2>
          <div className="timeline">
            <span className="tl-line" aria-hidden="true">
              <span className="tl-fill" />
            </span>
            {xp.timeline.map((t, i) => (
              <Chapter key={t.id} t={t} i={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="xp-section" data-shape="2" aria-labelledby="along-title">
        <div className="wrap">
          <h2 id="along-title">Alongside.</h2>
          <ul className="along">
            {xp.alongside.map((a) => (
              <li key={a.title} className="reveal">
                <h3>{a.title}</h3>
                <p>{a.body}</p>
              </li>
            ))}
          </ul>
          <div className="cta">
            <Link className="btn p magnetic" to="/projects">
              See what I built →
            </Link>
          </div>
        </div>
      </section>

      <div className="stack-strip big" aria-label="Availability">
        <Marquee
          items={['Open to AI / full-stack internships for 2027', 'Agents that check their own work']}
          variant="outline"
          label="Availability"
          duration={30}
        />
      </div>
    </>
  )
}
