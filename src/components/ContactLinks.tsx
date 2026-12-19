import { MessageCircle, Phone } from 'lucide-react'
import { PHONE, WHATSAPP } from '../config'

export function PhoneLink({ className = '', label = true }: { className?: string; label?: boolean }) {
  if (!PHONE) return null
  return (
    <a href={PHONE.href} aria-label={`Call WebNova on ${PHONE.label}`} className={`inline-flex items-center gap-2 transition-colors hover:text-lime ${className}`}>
      <Phone size={16} aria-hidden />{label && <span>{PHONE.label}</span>}
    </a>
  )
}

export function WhatsAppButton({ className = '', children = 'Chat on WhatsApp' }: { className?: string; children?: string }) {
  if (!WHATSAPP) return null
  return (
    <a href={WHATSAPP.href} target="_blank" rel="noopener noreferrer" className={`btn btn-ghost ${className}`}>
      <MessageCircle size={16} aria-hidden />{children}
    </a>
  )
}

export function FloatingWhatsApp() {
  if (!WHATSAPP) return null
  return (
    <a href={WHATSAPP.href} target="_blank" rel="noopener noreferrer" aria-label="Chat with WebNova on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-olive text-white shadow-[0_10px_30px_-8px_rgba(134,194,50,.6)] transition duration-300 hover:scale-110 hover:bg-lime hover:text-charcoal">
      <MessageCircle size={26} aria-hidden />
    </a>
  )
}
