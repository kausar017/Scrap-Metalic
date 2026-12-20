import CTA from '../shared/CTA'
import PageHero from '../shared/PageHero'

const photos = [
  ['Industrial steel offcuts', 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80'],
  ['Metal fabrication materials', 'https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=800&q=80'],
  ['Machinery recovery', 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'],
  ['Construction metal scrap', 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80'],
  ['Industrial yard clearance', 'https://images.unsplash.com/photo-1516939884455-1445c8652f83?auto=format&fit=crop&w=800&q=80'],
  ['Material handling', 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=800&q=80'],
]

export default function Projects() {
  return (
    <>
      <PageHero eyebrow="Real capability" title="Projects & Gallery" text="A selection of material categories and project activities, shared only with appropriate permission." />
      <section className="section">
        <div className="container-shell">
          <div className="section-heading"><span className="eyebrow">Project highlights</span><h2>Work, Materials & Project Highlights</h2></div>
          <div className="gallery-grid">
            {photos.map(([title, src]) => <div className="gallery-card" key={title}><img src={src} alt={title} /><div className="gallery-caption">{title}</div></div>)}
          </div>
        </div>
      </section>
      <CTA />
    </>
  )
}
