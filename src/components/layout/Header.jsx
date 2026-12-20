import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, Recycle, X } from 'lucide-react'
import { contactDisplay, contactPhone, contactWhatsApp, nav } from '../../data/site'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <div className="topbar">
        <div className="container-shell topbar-inner">
          <span>Serving businesses across confirmed Saudi service areas</span>
          <span style={{ display: 'flex', gap: 18 }}>
            <a href={`tel:${contactPhone}`} style={{ color: 'inherit' }}>{contactDisplay}</a>
            <a href={`https://wa.me/${contactWhatsApp}`} style={{ color: 'inherit' }}>WhatsApp</a>
          </span>
        </div>
      </div>
      <header className="header">
        <div className="container-shell header-inner">
          <Link to="/" className="brand" onClick={() => setOpen(false)}>
            <span className="brand-mark"><Recycle size={24} /></span>
            <span>SCRAP METAL</span>
          </Link>
          <nav className="nav">
            {nav.map(([label, path]) => <NavLink key={path} to={path} end={path === '/'}>{label}</NavLink>)}
            <Link to="/contact" className="btn-primary">Request a Quote</Link>
          </nav>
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
