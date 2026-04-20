import { useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { navLinks } from '../../utils/constants'
import Button from './Button'

const MotionNav = motion.nav

function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => {
    setMenuOpen(false)
  }

  const getNavClassName = ({ isActive }) => {
    const baseClassName =
      'rounded-full px-3 py-1.5 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-300/70'

    return isActive
      ? `${baseClassName} bg-accent-300/15 text-accent-300`
      : `${baseClassName} text-text-300 hover:bg-white/5 hover:text-text-100`
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="section-shell pt-4">
        <MotionNav
          initial={{ y: -28, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel relative flex items-center justify-between px-4 py-3 sm:px-6"
        >
          <Link
            to="/"
            onClick={closeMenu}
            className="font-display text-base font-semibold tracking-tight text-text-100"
          >
            Aaryan Dev
          </Link>

          <ul className="hidden items-center gap-5 lg:flex">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end={link.to === '/'} className={getNavClassName}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            <Button as={Link} to="/contact" variant="ghost" className="text-sm">
              Hire Me
            </Button>
          </div>

          <button
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((previous) => !previous)}
            className="rounded-full border border-white/20 p-2 text-text-100 lg:hidden"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </MotionNav>

        {menuOpen ? (
          <div className="glass-panel mt-2 border border-white/12 p-4 lg:hidden">
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      isActive
                        ? 'block rounded-lg bg-accent-300/15 px-3 py-2 text-sm text-accent-300 transition'
                        : 'block rounded-lg px-3 py-2 text-sm text-text-300 transition hover:bg-white/5 hover:text-text-100'
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </header>
  )
}

export default NavBar