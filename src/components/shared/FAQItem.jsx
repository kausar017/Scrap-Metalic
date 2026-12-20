import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export default function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="faq-item">
      <button className="faq-button" onClick={() => setOpen(!open)}>
        <span>{question}</span>
        <ChevronDown size={18} style={{ transform: open ? 'rotate(180deg)' : 'none', transition: '0.2s' }} />
      </button>
      {open && <div className="faq-answer">{answer}</div>}
    </div>
  )
}
