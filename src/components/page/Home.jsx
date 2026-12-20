import { Link } from 'react-router-dom'
import {
  ArrowRight, Building2, Cable, CheckCircle2, Cog, Construction,
  Factory, HardHat, MapPin, MessageCircle, Package, Recycle, Scale,
  ShieldCheck, Warehouse, Wrench,
} from 'lucide-react'
import CTA from '../shared/CTA'
import { contactWhatsApp } from '../../data/site'
import { scrapServices } from '../../data/scrapServices'

const materialCards = [
  ['Ferrous Metals', 'Iron and steel scrap, structural steel, rebar, plates, beams, and production offcuts.', HardHat],
  ['Non-Ferrous Metals', 'Copper, aluminium, brass, bronze, lead, zinc, and other identifiable grades.', Cable],
  ['Stainless Steel', 'Offcuts, sheets, pipes, fittings, and stainless equipment components.', ShieldCheck],
  ['Cables & Wire', 'Copper and aluminium cables, wires, and cable offcuts subject to assessment.', Cable],
  ['Industrial Scrap', 'Production scrap, surplus metal stock, plant components, and assets.', Factory],
  ['Machinery & Equipment', 'Metal machinery considered for resale, dismantling, or scrap recovery.', Cog],
]

export default function Home() {
  return (
    <>
      <section className="hero-home">
        <div className="container-shell">
          <div className="hero-content">
            <span className="eyebrow">Scrap metal collection, buying & recovery</span>
            <h1>Turn Your Scrap Metal<br /><span className="hero-title-accent">into Valuable Resources</span></h1>
            <p>From everyday metal scrap to large industrial clear-outs, SCRAP METAL helps businesses assess, collect, and move recyclable metal materials through a clear and practical process.</p>
            <div className="hero-actions">
              <Link to="/contact" className="btn-primary">Request a Scrap Quote <ArrowRight size={17} /></Link>
              <a href={`https://wa.me/${contactWhatsApp}`} className="btn-white"><MessageCircle size={18} /> WhatsApp Us</a>
            </div>
          </div>
        </div>
      </section>
      <div className="trust-strip">
        <div className="container-shell trust-grid">
          {[
            ['Clear communication', CheckCircle2],
            ['Material-focused assessment', Scale],
            ['Commercial & industrial enquiries', Building2],
            ['Confirmed service areas', MapPin],
          ].map(([text, Icon]) => (
            <div className="trust-item" key={text}><Icon size={18} /><span>{text}</span></div>
          ))}
        </div>
      </div>
      <section className="section">
        <div className="container-shell split-layout">
          <div className="section-heading">
            <span className="eyebrow">Who we are</span>
            <h2>A Practical Partner for Scrap Metal</h2>
            <p>Metal scrap can take up valuable space and complicate daily operations. We help customers organise the next step by identifying the material, understanding the quantity, reviewing site access, and agreeing on a suitable collection or trading arrangement.</p>
            <Link to="/about" className="btn-secondary" style={{ marginTop: 22 }}>Discover Our Company <ArrowRight size={16} /></Link>
          </div>
          <div className="image-frame">
            <img src="https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=900&q=85" alt="Industrial steel and metal processing" />
            <div className="image-note">PRACTICAL · CLEAR · RESPONSIBLE</div>
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container-shell">
          <div className="section-heading"><span className="eyebrow">Materials we handle</span><h2>Metal Solutions for Every Requirement</h2></div>
          <div className="cards-grid">
            {materialCards.map(([title, text, Icon]) => (
              <div className="card-box" key={title}>
                <div className="card-icon"><Icon size={24} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 30, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 20 }}>
            <p className="body-copy" style={{ margin: 0 }}>Not sure what type of metal you have? Send clear photos and an approximate quantity.</p>
            <Link to="/contact" className="btn-primary">Submit Material Details</Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-shell">
          <div className="section-heading"><span className="eyebrow">How it works</span><h2>A Clear Process from Start to Handover</h2></div>
          <div className="process-grid">
            {[
              ['01', 'Send an enquiry', 'Share the material type, quantity, photos, and location.'],
              ['02', 'Material review', 'We review details and may request further information.'],
              ['03', 'Agree the arrangement', 'Confirm scope, terms, access, timing, and responsibilities.'],
              ['04', 'Collection & handover', 'The agreed material is handled, weighed, and documented.'],
            ].map(([num, title, text]) => (
              <div className="process-card" key={num}><span className="process-number">{num}</span><h3>{title}</h3><p>{text}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="section service-catalogue">
        <div className="container-shell">
          <div className="section-heading service-intro">
            <span className="eyebrow">Featured services</span>
            <h2>Scrap Buying Services</h2>
            <p>Browse our full range of material and site-service enquiries. Hover or keyboard-focus a card to reveal details; on mobile, descriptions stay visible.</p>
          </div>
          <div className="service-card-grid featured-service-card-grid">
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
            <p><strong>Service scope and acceptance are confirmed case by case.</strong> Regulated materials, including batteries, e-waste, oils, chemicals, and end-of-life vehicles, are enquiry-only and require the relevant approvals and authorised handling.</p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-shell">
          <div className="section-heading"><span className="eyebrow">Why work with us</span><h2>A straightforward, material-aware service</h2></div>
          <div className="cards-grid why-grid">
            {[
              ['Clear process', 'Know what information is needed and what happens next.'],
              ['Material-aware assessment', 'We consider material type, grade, condition, and quantity.'],
              ['Business-focused communication', 'A practical approach for site managers, procurement teams, and owners.'],
              ['Flexible discussions', 'Discuss one-off loads or recurring requirements with our team.'],
            ].map(([title, text]) => (
              <div className="card-box" key={title}><div className="card-icon"><CheckCircle2 size={24} /></div><h3>{title}</h3><p>{text}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="section dark-section">
        <div className="container-shell">
          <div className="section-heading"><span className="eyebrow">Industries</span><h2>Built for Commercial & Industrial Operations</h2></div>
          <div className="industry-grid">
            {[
              ['Manufacturing', Factory], ['Construction', Construction], ['Engineering', Wrench],
              ['Warehousing', Warehouse], ['Commercial', Building2], ['Utilities', Cable],
              ['Automotive', Cog], ['Other Industries', Package],
            ].map(([title, Icon]) => <div className="industry-item" key={title}><Icon size={26} /><h3>{title}</h3></div>)}
          </div>
        </div>
      </section>
      <CTA />
    </>
  )
}
