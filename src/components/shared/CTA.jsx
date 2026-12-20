import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { contactPhone } from '../../data/site'

export default function CTA() {
  return (
    <section className="cta-band">
      <div className="container-shell cta-inner">
        <div>
          <span className="eyebrow" style={{ color: '#e2a270' }}>Start a conversation</span>
          <h2>Have metal scrap to sell or remove?</h2>
          <p>Send us the material type, estimated quantity, photos, and location. We will review your request and discuss available options.</p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexShrink: 0, flexWrap: 'wrap' }}>
          <Link to="/contact" className="btn-white">Request a Quote <ArrowRight size={17} /></Link>
          <a href={`tel:${contactPhone}`} className="btn-primary">Call Our Team</a>
        </div>
      </div>
    </section>
  )
}
