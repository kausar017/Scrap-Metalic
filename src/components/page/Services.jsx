import { ArrowRight, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import CTA from '../shared/CTA'
import PageHero from '../shared/PageHero'
import { scrapServices } from '../../data/scrapServices'

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Full service catalogue" title="Scrap Metal Services" text="Explore the metals, equipment, and industrial scrap enquiries we can review. Each request is assessed according to material, quantity, location, site access, and approved service scope." />
      <section className="section service-catalogue">
        <div className="container-shell">
          <div className="section-heading service-intro">
            <span className="eyebrow">Explore our services</span>
            <h2>One place for your scrap-metal requirements</h2>
            <p>Choose a category to start an enquiry. Hover over a card (or focus it using your keyboard) to see what may be included.</p>
          </div>
          <div className="service-card-grid">
            {scrapServices.map(({ title, category, label, description, image, restricted }) => (
              <Link to="/contact" className={`service-visual-card${restricted ? ' service-visual-card-restricted' : ''}`} key={title}>
                <img src={image.startsWith('https://') ? image : `https://images.unsplash.com/${image}?auto=format&fit=crop&w=800&q=80`} alt={title} loading="lazy" />
                <span className="service-card-number">{label}</span>
                <span className="service-card-category">{category}</span>
                <div className="service-card-content">
                  <span className="service-card-title">{title}</span>
                  <span className="service-card-description">{description}</span>
                  <span className="service-card-link">{restricted ? 'Enquire for guidance' : 'Discuss this material'} <ArrowRight size={15} /></span>
                </div>
              </Link>
            ))}
          </div>
          <div className="service-scope-note">
            <ShieldCheck size={22} />
            <p><strong>Service scope and acceptance are confirmed case by case.</strong> This catalogue is not a claim that every service is currently available. Regulated materials, including batteries, e-waste, oils, chemicals, and end-of-life vehicles, are enquiry-only and require the relevant approvals and authorised handling.</p>
          </div>
        </div>
      </section>
      <CTA />
    </>
  )
}
