import { Link } from 'react-router-dom'
import Marquee from '../components/moving/Marquee'
import Ticker from '../components/moving/Ticker'
import PageHero from '../components/PageHero'
import { about, insights, links, stack } from '../content/site'

export default function AboutPage() {
  return (
    <>
      <PageHero shape={0} eyebrow="Who I am" title={about.title} lead={about.lead}>
        <Link className="btn p magnetic" to="/experience">
          See my experience →
        </Link>
      </PageHero>

      <section className="xp-section" data-shape="2" aria-labelledby="edu-title">
        <div className="wrap">
          <h2 id="edu-title">Education &amp; skills.</h2>

          <h3 className="block-label">Education</h3>
          <ol className="edu-rows">
            {about.education.map((e) => (
              <li key={e.title} className="reveal">
                <span className="er-years">{e.years}</span>
                <div>
                  <h4>{e.title}</h4>
                  <p>{e.place}</p>
                </div>
                <span className="er-grade">{e.grade}</span>
              </li>
            ))}
          </ol>

          <h3 className="block-label">Skills</h3>
          <dl className="skill-rows">
            {about.skills.map((g) => (
              <div key={g.group} className="reveal">
                <dt>{g.group}</dt>
                <dd>
                  <ul>
                    {g.items.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="stack-strip" aria-label="Stack">
        <Marquee items={[...stack[0], ...stack[1]]} variant="outline" label="Tools" duration={70} />
      </div>

      <section className="xp-section" data-shape="2" aria-labelledby="writing-title">
        <div className="wrap">
          <h2 id="writing-title">{about.writing.title}</h2>
          <p className="sub">{about.writing.lead}</p>
          <ul className="along writing">
            {about.writing.items.map((w) => (
              <li key={w.title} className="reveal">
                <div>
                  <span className="w-kind">{w.kind}</span>
                  <h3>{w.title}</h3>
                </div>
                <p>{w.body}</p>
              </li>
            ))}
          </ul>
          <div className="cta">
            <a className="btn magnetic" href={links.linkedin} target="_blank" rel="noopener noreferrer">
              Read on LinkedIn ↗
            </a>
          </div>
        </div>
      </section>

      <section data-shape="2" aria-labelledby="ins-title">
        <div className="wrap">
          <h2 id="ins-title">Principles &amp; wins.</h2>
          <p className="sub">Hover a column to pause it.</p>
          <Ticker items={insights} label="Principles and wins" />
        </div>
      </section>
    </>
  )
}
