import { siWhatsapp } from 'simple-icons'

/** The official WhatsApp logo (Lucide has no brand icons). Takes the text colour. */
export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d={siWhatsapp.path} />
    </svg>
  )
}
