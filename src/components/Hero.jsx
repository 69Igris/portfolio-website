import { hero } from '../content/site'

export default function Hero() {
  return (
    <section id="hero" className="hero" data-shape="0" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="side">
          <h1 id="hero-title">
            <span className="line">
              <span className="li">{hero.first}</span>
            </span>{' '}
            <span className="line acc">
              <span className="li">{hero.last}</span>
            </span>
          </h1>
          <p className="lead rv">{hero.lead}</p>
          <div className="meta rv">
            {hero.pills.map((p) => (
              <span className="pill" key={p}>
                {p}
              </span>
            ))}
          </div>
          <div className="cta rv">
            <a className="btn p magnetic" href={hero.primary.href}>
              {hero.primary.label}
            </a>
            <a className="btn magnetic" href={hero.secondary.href}>
              {hero.secondary.label}
            </a>
          </div>
          <p className="hint rv">
            <i aria-hidden="true" />
            {hero.hint}
          </p>
        </div>
      </div>
    </section>
  )
}
