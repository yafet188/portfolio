import { useState, useEffect, useRef } from 'react'
import { Link, NavLink } from 'react-router-dom'
import LogoAnimator from './LogoAnimator'
import './Nav.css'

const RESUME_URL = 'https://framerusercontent.com/assets/Ahj9ccl61yQCv5X48nRj6YIAXA.pdf'

const links = [
  { label: 'HOME',       to: '/'           },
  { label: 'EXPERIENCE', to: '/experience' },
  { label: 'PROJECTS',   to: '/projects'   },
  { label: 'ABOUT',      to: '/about'      },
  { label: 'CONTACT',    to: '/contact'    },
]

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  /* Close on Escape or on a click outside the menu */
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    const onDown = (e) => !menuRef.current?.contains(e.target) && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [menuOpen])

  return (
    <header className="nav">
      <div className="nav__inner">
        {/* Left: burger + dropdown menu */}
        <div className={`nav__menu${menuOpen ? ' nav__menu--open' : ''}`} ref={menuRef}>
          <button
            type="button"
            className="nav__burger"
            onClick={() => setMenuOpen(v => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="nav-links"
          >
            <span /><span /><span />
          </button>
          <nav className="nav__links" id="nav-links">
            {links.map(l => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) => `nav__link${isActive ? ' nav__link--active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Centre: logo */}
        <Link to="/" className="nav__logo" aria-label="Home">
          <LogoAnimator />
        </Link>

        {/* Right: resume */}
        <a href={RESUME_URL} target="_blank" rel="noreferrer" className="nav__resume"><span className="nav__resume-verb">Download </span>Resume</a>
      </div>
    </header>
  )
}
