import { Link } from 'react-router-dom'

export default function PageHero({ eyebrow, title, text }) {
  return (
    <section className="page-hero">
      <div className="container-shell">
        <div className="breadcrumb"><Link to="/" style={{ color: 'inherit' }}>Home</Link><span>/</span><span>{title}</span></div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </section>
  )
}
