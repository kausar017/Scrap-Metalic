import { useState } from 'react'
import { ArrowRight, Mail, MapPin, MessageCircle, Phone, Truck } from 'lucide-react'
import FAQItem from '../shared/FAQItem'
import PageHero from '../shared/PageHero'
import { contactDisplay, contactEmail, contactLocation } from '../../data/site'

const faqs = [
  ['What types of scrap metal do you buy?', 'We can review ferrous and non-ferrous materials. Acceptance depends on material, condition, quantity, location, and approved service scope.'],
  ['Do you collect scrap from customer sites?', 'Collection may be available in confirmed service areas for suitable materials and quantities.'],
  ['How is the scrap price calculated?', 'Assessment may consider type, grade, condition, contamination, quantity, logistics, and market conditions.'],
]

export default function Contact() {
  const [submitStatus, setSubmitStatus] = useState('')

  function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const fields = Object.fromEntries(data.entries())
    const providerForm = document.createElement('form')
    providerForm.action = `https://formsubmit.co/${contactEmail}`
    providerForm.method = 'POST'
    providerForm.style.display = 'none'

    const values = {
      name: fields.fullName || '',
      company: fields.company || '',
      phone: fields.phone || '',
      email: fields.email || '',
      location: fields.location || '',
      service: fields.service || '',
      material: fields.material || '',
      quantity: fields.quantity || '',
      condition: fields.condition || '',
      details: fields.details || '',
      _subject: `Scrap enquiry from ${fields.fullName || 'website visitor'}`,
      _template: 'table',
      _captcha: 'false',
      _replyto: fields.email || contactEmail,
    }

    Object.entries(values).forEach(([name, value]) => {
      const input = document.createElement('input')
      input.name = name
      input.value = value
      providerForm.appendChild(input)
    })

    document.body.appendChild(providerForm)
    setSubmitStatus('sending')
    providerForm.submit()
  }

  return (
    <>
      <PageHero eyebrow="Quote and enquiry" title="Let's Discuss Your Scrap Metal" text="Tell us what material you have, the approximate quantity, and where it is located." />
      <section className="section">
        <div className="container-shell contact-layout">
          <aside className="contact-panel">
            <h3>Contact Details</h3>
            <div className="contact-detail"><Phone /><div><span>Phone</span><strong>{contactDisplay}</strong></div></div>
            <div className="contact-detail"><MessageCircle /><div><span>WhatsApp</span><strong>{contactDisplay}</strong></div></div>
            <div className="contact-detail"><Mail /><div><span>Email</span><strong>{contactEmail}</strong></div></div>
            <div className="contact-detail"><MapPin /><div><span>Office / Yard</span><strong>{contactLocation}</strong></div></div>
            <div className="contact-detail"><Truck /><div><span>Service Areas</span><strong>Dammam and surrounding areas</strong></div></div>
          </aside>
          <form className="quote-form" onSubmit={submit}>
            <div className="section-heading" style={{ marginBottom: 24 }}>
              <span className="eyebrow">Material enquiry</span>
              <h2 style={{ fontSize: 30 }}>Request a Scrap Quote</h2>
            </div>
            {submitStatus === 'sending' && <div style={{ background: '#edf7f1', color: '#073B27', border: '1px solid #bcd8c8', borderRadius: 7, padding: 12, marginBottom: 18, fontSize: 14 }}>Sending your enquiry...</div>}
            {submitStatus === 'sent' && <div style={{ background: '#edf7f1', color: '#073B27', border: '1px solid #bcd8c8', borderRadius: 7, padding: 12, marginBottom: 18, fontSize: 14 }}>Thank you. Your enquiry has been sent.</div>}
            {submitStatus === 'error' && <div style={{ background: '#fff1f1', color: '#9b1c1c', border: '1px solid #efbcbc', borderRadius: 7, padding: 12, marginBottom: 18, fontSize: 14 }}>Unable to send the enquiry. Please try again or email us directly.</div>}
            <div className="form-grid">
              <div className="field"><label>Full Name *</label><input name="fullName" required placeholder="Your name" /></div>
              <div className="field"><label>Company Name</label><input name="company" placeholder="Optional" /></div>
              <div className="field"><label>Phone Number *</label><input name="phone" required type="tel" placeholder="+966" /></div>
              <div className="field"><label>Email Address</label><input name="email" type="email" placeholder="name@company.com" /></div>
              <div className="field"><label>City / Site Location *</label><input name="location" required placeholder="City or exact site location" /></div>
              <div className="field">
                <label>Service Needed *</label>
                <select name="service" required defaultValue="">
                  <option value="" disabled>Select a service</option>
                  <option>Sell scrap metal</option><option>Request collection</option><option>Industrial clearance</option>
                  <option>Machinery / equipment assessment</option><option>Recurring service enquiry</option><option>Other</option>
                </select>
              </div>
              <div className="field">
                <label>Material Type *</label>
                <select name="material" required defaultValue="">
                  <option value="" disabled>Select material</option>
                  <option>Iron / steel</option><option>Copper</option><option>Aluminium</option><option>Stainless steel</option>
                  <option>Brass / bronze</option><option>Cable / wire</option><option>Machinery</option><option>Mixed metal</option><option>Other / not sure</option>
                </select>
              </div>
              <div className="field"><label>Estimated Quantity</label><input name="quantity" placeholder="Approx. weight or number" /></div>
              <div className="field full">
                <label>Material Condition</label>
                <select name="condition" defaultValue="">
                  <option value="">Select condition</option>
                  <option>Clean and separated</option><option>Mixed</option><option>Attached to equipment</option>
                  <option>Painted / coated</option><option>Insulated cable</option><option>Unknown - needs review</option>
                </select>
              </div>
              <div className="field full"><label>Upload Photos / Documents</label><input type="file" multiple /></div>
              <div className="field full"><label>Additional Details</label><textarea name="details" placeholder="Tell us about access, quantity, timing, or site requirements" /></div>
            </div>
            <label className="consent">
              <input type="checkbox" required />
              <span>I confirm that I am authorised to share the supplied information and consent to its use for this enquiry.</span>
            </label>
            <button className="btn-primary" type="submit" disabled={submitStatus === 'sending'}>{submitStatus === 'sending' ? 'Sending...' : 'Send Enquiry'} <ArrowRight size={17} /></button>
            <p style={{ color: '#7b8580', fontSize: 12, margin: '14px 0 0' }}>Submitting an enquiry does not confirm a collection or final purchase price.</p>
          </form>
        </div>
      </section>
      <section className="section map-section">
        <div className="container-shell">
          <div className="section-heading" style={{ marginBottom: 24 }}>
            <span className="eyebrow">Our location</span>
            <h2>Find Us in Dammam</h2>
          </div>
          <div className="location-map">
            <iframe
              title="Dammam Scrap location map"
              src="https://maps.google.com/maps?q=Dammam%2C%20Saudi%20Arabia&t=k&z=12&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container-shell">
          <div className="section-heading" style={{ margin: 'auto', textAlign: 'center' }}>
            <span className="eyebrow">Common questions</span><h2>Before You Enquire</h2>
          </div>
          <div className="faq-list">{faqs.map(([question, answer]) => <FAQItem key={question} question={question} answer={answer} />)}</div>
        </div>
      </section>
    </>
  )
}
