const digits = (s?: string) => (s ?? '').replace(/\D/g, '')

export const SCRIPT_URL = (import.meta.env.VITE_GOOGLE_SCRIPT_URL ?? '').trim()

const phone = digits(import.meta.env.VITE_PHONE_NUMBER)
const wa = digits(import.meta.env.VITE_WHATSAPP_NUMBER)

const pretty = (d: string) =>
  d.startsWith('91') && d.length === 12 ? `+91 ${d.slice(2, 7)} ${d.slice(7)}` : `+${d}`

export const PHONE = phone ? { href: `tel:+${phone}`, label: pretty(phone) } : null

export const WHATSAPP = wa
  ? { href: `https://wa.me/${wa}?text=${encodeURIComponent('Hello WebNova, I am interested in your services.')}` }
  : null
