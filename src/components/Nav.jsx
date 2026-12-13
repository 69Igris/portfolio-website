import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { links, nav } from '../content/site'

export default function Nav() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)

  // Close the phone menu on Escape (tapping a link closes it too).
  useEffect(() => {
    if (!open) return
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [open])

  const isOn = (to) => pathname === to

  const items = nav.map(({ to, label }) => (
    <NavLink key={to} to={to} className={() => `l${isOn(to) ? ' on' : ''}`} aria-current={isOn(to) ? 'page' : undefined}>
      {label}
    </NavLink>
  ))

  return (
    <header className={`site-header${open ? ' open' : ''}`}>
      <div className="wrap">
        <nav className="nav" aria-label="Main">
          <Link className="mark" to="/" aria-label="Aaryan Yadav, home">
            AY<b>.</b>
          </Link>
          {items}
          <a className="btn p gh" href={links.github} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </nav>
      </div>
      <div className="mobile-menu" id="mobile-menu" hidden={!open} onClick={() => setOpen(false)}>
        <div className="wrap">{items}</div>
      </div>
    </header>
  )
}
