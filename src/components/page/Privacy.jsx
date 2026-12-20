import PageHero from '../shared/PageHero'

export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" text="This notice explains how we may collect and use information when you contact us or request a quote." />
      <section className="section">
        <div className="container-shell body-copy" style={{ maxWidth: 800 }}>
          <h2 style={{ color: 'var(--green)' }}>Information We May Collect</h2>
          <p>We may collect your name, business name, phone number, email address, city or site location, enquiry details, material descriptions, photographs, and information you choose to provide.</p>
          <h2 style={{ color: 'var(--green)', marginTop: 30 }}>How We Use Information</h2>
          <p>We may use information to respond to enquiries, assess materials, arrange site visits or collections, prepare commercial offers, maintain records, improve the website, and meet applicable legal obligations.</p>
          <h2 style={{ color: 'var(--green)', marginTop: 30 }}>Data Security and Retention</h2>
          <p>We use reasonable organisational and technical measures designed to protect information. The company should confirm final retention periods and controls after legal review.</p>
          <h2 style={{ color: 'var(--green)', marginTop: 30 }}>Contact</h2>
          <p>For privacy questions, contact [Privacy Contact Email] or [Company Address].</p>
        </div>
      </section>
    </>
  )
}
