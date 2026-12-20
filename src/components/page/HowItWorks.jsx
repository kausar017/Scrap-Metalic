import CTA from '../shared/CTA'
import PageHero from '../shared/PageHero'

const steps = [
  ['Share Your Details', 'Complete the enquiry form or contact the team with material type, quantity, photos, and location.'],
  ['Initial Review', 'We review the description, source, quantity, and location. Additional details may be requested.'],
  ['Site Assessment', 'For large or complex loads, access, lifting, loading, segregation, and safety are assessed.'],
  ['Confirm the Scope', 'Confirm categories, quantity basis, weighing, commercial terms, schedule, and responsibilities.'],
  ['Collection & Weighing', 'The agreed collection is completed using the confirmed arrangements and documentation.'],
  ['Handover & Close-Out', 'Both parties complete handover records and the agreed commercial close-out.'],
]

export default function HowItWorks() {
  return (
    <>
      <PageHero eyebrow="A clear process" title="How It Works" text="A good scrap-metal arrangement begins with accurate information." />
      <section className="section">
        <div className="container-shell process-grid" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
          {steps.map(([title, text], index) => (
            <div className="process-card" key={title}><span className="process-number">0{index + 1}</span><h3>{title}</h3><p>{text}</p></div>
          ))}
        </div>
      </section>
      <CTA />
    </>
  )
}
