import { Link } from 'react-router-dom'
import { experience, experiencePage } from '../content/site'

// Home summary: the two internships from the Experience page, one line each,
// with what was shipped as a quick list. The full story lives on /experience.
const roles = experiencePage.timeline.filter((t) => t.shipped.length > 0)

export default function Experience() {
  return (
    <section id="exp" className="right" data-shape="1" aria-labelledby="exp-title">
      <div className="wrap">
        <div className="side">
          <h2 id="exp-title">{experience.heading}</h2>
          {roles.map((t) => (
            <article className="job" key={t.id}>
              <div className="w">
                <h3>
                  {t.org} <span className="job-role">· {t.role}</span>
                </h3>
                <span className="d">{t.when}</span>
              </div>
              <p className="job-brief">{t.brief}</p>
              <ul className="job-shipped" aria-label="Shipped">
                {t.shipped.map((s) => (
                  <li key={s.title}>{s.title}</li>
                ))}
              </ul>
              <Link className="job-more" to={`/experience#${t.id}`}>
                Read more<span className="sr-only"> about {t.org}</span> →
              </Link>
            </article>
          ))}
          <Link className="more" to="/experience">
            Full timeline →
          </Link>
        </div>
      </div>
    </section>
  )
}
