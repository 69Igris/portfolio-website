import { Link } from 'react-router-dom'
import { work } from '../content/site'
import WinsStrip from './WinsStrip'

export default function Work() {
  return (
    <section id="work" data-shape="2" aria-labelledby="work-title">
      <div className="wrap">
        <div className="head-row">
          <h2 id="work-title">{work.heading}</h2>
          <Link className="more" to="/projects">
            All projects →
          </Link>
        </div>
        <div className="grid">
          {work.projects.map((p) => (
            <article className="card" key={p.title}>
              <span className="no">{p.label}</span>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <ul>
                {p.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <ul className="tags" aria-label="Tech used">
                {p.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="links">
                <a href={p.demo} target="_blank" rel="noopener noreferrer">
                  Live demo ↗<span className="sr-only"> of {p.title}</span>
                </a>
                <a href={p.code} target="_blank" rel="noopener noreferrer">
                  Code ↗<span className="sr-only"> for {p.title}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
        <WinsStrip />
      </div>
    </section>
  )
}
