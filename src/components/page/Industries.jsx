import { Factory } from 'lucide-react'
import CTA from '../shared/CTA'
import PageHero from '../shared/PageHero'

const industries = [
  ['Manufacturing & Factories', 'Production offcuts, rejected metal parts, surplus stock, machinery components, and recurring scrap streams.'],
  ['Construction & Contracting', 'Structural steel, rebar, pipes, metal fixtures, and project or renovation materials.'],
  ['Engineering Workshops', 'Machining scrap, metal cut-offs, equipment parts, and workshop clean-outs.'],
  ['Warehousing & Logistics', 'Surplus metal, storage fixtures, damaged equipment, and warehouse clearance.'],
  ['Commercial Facilities', 'Metal fixtures, maintenance scrap, selected equipment, and refurbishment materials.'],
  ['Energy & Utilities Contractors', 'Selected metal components, cable scrap, pipework, and assets subject to project approvals.'],
]

export default function Industries() {
  return (
    <>
      <PageHero eyebrow="Sectors we serve" title="Industries" text="Every site generates different materials and has different access, safety, and scheduling requirements." />
      <section className="section industries-section">
        <div className="container-shell cards-grid" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
          {industries.map(([title, text]) => (
            <div className="card-box" key={title}><div className="card-icon"><Factory size={24} /></div><h3>{title}</h3><p>{text}</p></div>
          ))}
        </div>
      </section>
      <CTA />
    </>
  )
}
