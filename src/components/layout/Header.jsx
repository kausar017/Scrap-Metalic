import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { contactDisplay, contactPhone, contactWhatsApp, nav } from '../../data/site'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState(() => window.localStorage.getItem('site-theme') === 'light' ? 'light' : 'dark')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('site-theme', theme)
  }, [theme])

  return (
    <>
      <div className="topbar">
        <div className="container-shell topbar-inner">
          <span>Serving businesses across confirmed Dammam service areas</span>
          <span style={{ display: 'flex', gap: 18 }}>
            <a href={`tel:${contactPhone}`} style={{ color: 'inherit' }}>{contactDisplay}</a>
            <a href={`https://wa.me/${contactWhatsApp}`} style={{ color: 'inherit' }}>WhatsApp</a>
          </span>
        </div>
      </div>
      <header className="header">
        <div className="container-shell header-inner">
          <Link to="/" className="brand" aria-label="Dammam Scrap home" onClick={() => setOpen(false)}>
            <span className="brand-mark">
              <img src={theme === 'dark' ? '/dammam-scrap-logo-dark.png' : '/dammam-scrap-logo-light.png'} alt="Dammam Scrap logo" />
            </span>
          </Link>
          <nav className="nav">
            {nav.map(([label, path]) => <NavLink key={path} to={path} end={path === '/'}>{label}</NavLink>)}
            <Link to="/contact" className="btn-primary">Request a Quote</Link>
          </nav>
          <button
            className="theme-toggle"
            type="button"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button className="menu-button" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
          {open && <nav className="mobile-nav">
            {nav.map(([label, path]) => <NavLink key={path} to={path} end={path === '/'} onClick={() => setOpen(false)}>{label}</NavLink>)}
            <Link to="/contact" className="btn-primary" onClick={() => setOpen(false)}>Request a Quote</Link>
          </nav>}
        </div>
      </header>
    </>
  )
}
