import { links, nav } from '../content/site'
import { useActiveSection } from '../store/stage'

const SECTION_INDEX = { exp: 1, work: 2, ask: 3, contact: 4 }

export default function Nav() {
  const active = useActiveSection()
  return (
    <header className="site-header">
      <div className="wrap">
        <nav className="nav" aria-label="Main">
          <a className="mark" href="#hero" aria-label="Aaryan Yadav, back to top">
            AY<b>.</b>
          </a>
          {nav.map(({ id, label }) => (
            <a
              key={id}
              className={`l${active === SECTION_INDEX[id] ? ' on' : ''}`}
              href={`#${id}`}
              aria-current={active === SECTION_INDEX[id] ? 'true' : undefined}
            >
              {label}
            </a>
          ))}
          <a className="btn p" href={links.github} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        </nav>
      </div>
    </header>
  )
}
