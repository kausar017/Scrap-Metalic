import { Phone } from 'lucide-react'
import { contactDisplay, contactPhone } from '../../data/site'

export default function FloatingCallButton() {
  return (
    <a
      className="floating-call-button"
      href={`tel:${contactPhone}`}
      aria-label={`Call Dammam Scrap at ${contactDisplay}`}
      title={`Call ${contactDisplay}`}
    >
      <Phone size={25} aria-hidden="true" />
    </a>
  )
}
