import { experience } from '../content/site'
import RichText from './RichText'

export default function Experience() {
  return (
    <section id="exp" className="right" data-shape="1" aria-labelledby="exp-title">
      <div className="wrap">
        <div className="side">
          <h2 id="exp-title">{experience.heading}</h2>
          {experience.jobs.map((job) => (
            <article className="job" key={job.title}>
              <div className="w">
                <h3>{job.title}</h3>
                <span className="d">{job.dates}</span>
              </div>
              <ul>
                {job.points.map((p) => (
                  <li key={p}>
                    <RichText text={p} />
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
