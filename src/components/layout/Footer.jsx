import { Link } from 'react-router-dom'
import { contactDisplay, contactEmail, contactLocation, contactPhone, contactWhatsApp } from '../../data/site'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container-shell footer-main">
        <div>
          <Link to="/" className="brand" aria-label="Dammam Scrap home">
            <span className="brand-mark">
              <img className="logo-light" src="/dammam-scrap-logo-light.png" alt="Dammam Scrap logo" />
              <img className="logo-dark" src="/dammam-scrap-logo-dark.png" alt="" aria-hidden="true" />
            </span>
          </Link>
          <p style={{ marginTop: 20 }}>Scrap-metal collection, buying, trading, and recovery solutions for commercial and industrial customers across Dammam, UAE.</p>
        </div>
        <div><h4>Quick Links</h4><div className="footer-links">
          <Link to="/about">About Us</Link><Link to="/services">Services</Link><Link to="/industries">Industries</Link><Link to="/how-it-works">How It Works</Link><Link to="/projects">Projects</Link><Link to="/insights">Insights</Link><Link to="/faq">FAQ</Link>
        </div></div>
        <div><h4>Services</h4><div className="footer-links">
          <Link to="/services">Ferrous Metals</Link><Link to="/services">Non-Ferrous Metals</Link><Link to="/services">Industrial Scrap</Link><Link to="/services">Site Clearance</Link><Link to="/services">Machinery & Equipment</Link>
        </div></div>
        <div><h4>Contact</h4><div className="footer-links">
          <a href={`tel:${contactPhone}`}>{contactDisplay}</a><a href={`https://wa.me/${contactWhatsApp}`}>WhatsApp</a><a href={`mailto:${contactEmail}`}>{contactEmail}</a><span>{contactLocation}</span>
        </div></div>
      </div>
      <div className="container-shell footer-bottom">
        <span>© 2026 DAMMAM SCRAP. All rights reserved.</span>
        <Link to="/privacy" style={{ color: 'inherit' }}>Privacy Policy</Link>
      </div>
    </footer>
  )
}
