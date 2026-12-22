import { ShieldCheck } from 'lucide-react'
import CTA from '../shared/CTA'
import PageHero from '../shared/PageHero'

const values = [
  ['Integrity', 'Communicate clearly and represent material details honestly.'],
  ['Safety', 'Consider site conditions, safe handling, and agreed responsibilities.'],
  ['Practicality', 'Build arrangements around the real material and site requirements.'],
  ['Responsibility', 'Work within relevant approvals and suitable recovery pathways.'],
  ['Partnership', 'Maintain respectful, responsive relationships.'],
]

export default function About() {
  return (
    <>
      <PageHero eyebrow="Company overview" title="About Dammam Scrap" text="A practical approach to metal recovery starts with understanding the material, the site, and the customer’s needs." />
      <section className="section">
        <div className="container-shell split-layout">
          <div className="section-heading">
            <span className="eyebrow">Our story</span>
            <h2>Making Scrap Enquiries Easier to Manage</h2>
            <p>Dammam Scrap was established to make scrap-metal enquiries easier to manage for businesses. We focus on clear communication, careful material review, and workable arrangements that respect your site conditions and operational priorities.</p>
          </div>
          <div className="image-frame"><img src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=85" alt="Industrial team reviewing materials" /></div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container-shell">
          <div className="cards-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
            <div className="card-box"><div className="card-icon"><ShieldCheck /></div><h3>Our Mission</h3><p>To provide clear and dependable scrap-metal service arrangements that help customers manage surplus metal materials and support responsible resource recovery.</p></div>
            <div className="card-box"><div className="card-icon company-logo-card">
              <img className="logo-light" src="/dammam-scrap-logo-light.png" alt="Dammam Scrap" />
              <img className="logo-dark" src="/dammam-scrap-logo-dark.png" alt="" aria-hidden="true" />
            </div><h3>Our Vision</h3><p>To be a trusted service partner for businesses seeking practical, transparent, and responsible scrap-metal solutions in the markets we serve.</p></div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-shell">
          <div className="section-heading"><span className="eyebrow">Our values</span><h2>Principles That Guide Our Work</h2></div>
          <div className="value-grid">{values.map(([title, text]) => <div className="value-card" key={title}><h3>{title}</h3><p>{text}</p></div>)}</div>
        </div>
      </section>
      <CTA />
    </>
  )
}
