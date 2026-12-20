import CTA from '../shared/CTA'
import FAQItem from '../shared/FAQItem'
import PageHero from '../shared/PageHero'

const faqs = [
  ['What types of scrap metal do you buy?', 'We can review ferrous and non-ferrous materials such as iron, steel, copper, aluminium, stainless steel, brass, and selected industrial metal scrap. Acceptance depends on the material, condition, quantity, location, and approved service scope.'],
  ['Do you collect scrap from customer sites?', 'Collection may be available in confirmed service areas for suitable materials and quantities. Share the location, photos, quantity, and access details so the team can review feasibility.'],
  ['How is the scrap price calculated?', 'The assessment may consider metal type, grade, condition, contamination, quantity, weighing method, logistics, and current market conditions. A final offer is confirmed for the specific transaction.'],
  ['Can I send photos before arranging collection?', 'Yes. Clear photographs, an estimated quantity, the material source, and the site location are useful for an initial review. Do not include confidential information in images.'],
  ['Do you handle large industrial quantities?', 'Industrial or bulk enquiries can be reviewed as a project. A site assessment may be needed to confirm material categories, access, loading, safety, timing, and documentation.'],
  ['Do you buy machinery and equipment?', 'Selected machinery and equipment may be assessed for resale, component recovery, or scrap value. Provide photos, make and model, condition, ownership details, and site location.'],
  ['Do you accept batteries, electronic waste, or used oil?', 'These materials require separate checks and may need specialised authorised handlers. Do not assume they are accepted through the standard scrap-metal service.'],
  ['What documents may be required?', 'Requirements depend on the material, source, service, and applicable rules. The team may request proof of ownership or authority, business details, and relevant site documentation.'],
  ['Do you publish fixed scrap-metal prices?', 'Prices can change and depend on the material and transaction details. Contact the team for a current assessment.'],
  ['Which areas do you serve?', 'We serve [Confirmed Cities / Regions]. Availability depends on the material, quantity, transport requirements, and schedule.'],
  ['How do I request a quote?', 'Complete the contact form or message us on WhatsApp. Include your contact details, material type, approximate quantity, location, and photos if available.'],
]

export default function FAQ() {
  return (
    <>
      <PageHero eyebrow="Answers & guidance" title="Frequently Asked Questions" text="Common questions about sales, material assessment, collection, and documentation." />
      <section className="section">
        <div className="container-shell">
          <div className="faq-list" style={{ marginTop: 0 }}>
            {faqs.map(([question, answer]) => <FAQItem key={question} question={question} answer={answer} />)}
          </div>
        </div>
      </section>
      <CTA />
    </>
  )
}
