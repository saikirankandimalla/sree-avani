import { siWhatsapp } from 'simple-icons'

const message = 'Hello Sree Avani Properties, I would like to know more about your projects.'

export function FloatingWhatsapp() {
  return (
    <a
      className="floating-whatsapp"
      href={`https://wa.me/?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open WhatsApp with a message for Sree Avani Properties"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d={siWhatsapp.path} />
      </svg>
      <span>WhatsApp</span>
    </a>
  )
}
