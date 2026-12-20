import { ArrowRight } from 'lucide-react'
import CTA from '../shared/CTA'
import PageHero from '../shared/PageHero'

const articles = [
  ['Scrap Preparation', 'How to Prepare Scrap Metal for a Collection Enquiry', 'Photos, estimated quantity, separation, safe access, and source information.', 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=700&q=80'],
  ['Metal Types & Grades', 'Ferrous vs Non-Ferrous Metals: What Is the Difference?', 'Understand magnetic behaviour, common examples, and why identification matters.', 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=700&q=80'],
  ['Assessment Guide', 'What Affects the Assessment of Scrap Metal?', 'Learn how grade, condition, quantity, logistics, and timing affect review.', 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=700&q=80'],
]

export default function Insights() {
  return (
    <>
      <PageHero eyebrow="Knowledge centre" title="Insights" text="Practical guides to help businesses identify materials, prepare enquiries, and plan collections." />
      <section className="section">
        <div className="container-shell">
          <div className="blog-grid">
            {articles.map(([meta, title, text, image]) => (
              <article className="blog-card" key={title}>
                <img src={image} alt={title} />
                <div className="blog-content">
                  <span className="blog-meta">{meta}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <span className="link-arrow">Read guide <ArrowRight size={15} /></span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  )
}
