import { useRef, useState, type FormEvent } from 'react'
import { AlertCircle, CheckCircle2, Send } from 'lucide-react'
import { PhoneLink, WhatsAppButton } from './ContactLinks'
import { submitEnquiry, SubmitError } from '../lib/submitEnquiry'
import SectionHeading from './SectionHeading'
import { Reveal } from '../hooks/useReveal'
import { SERVICE_OPTIONS } from '../data/content'

type Form = { name: string; email: string; phone: string; service: string; message: string }
const empty: Form = { name: '', email: '', phone: '', service: '', message: '' }

export default function Contact() {
  const [f, setF] = useState<Form>(empty)
  const [errors, setErrors] = useState<Partial<Form>>({})
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)
  const [failure, setFailure] = useState('')
  const lock = useRef(false)
  const [trap, setTrap] = useState('')

  const set = (k: keyof Form) => (e: { target: { value: string } }) => {
    setF((p) => ({ ...p, [k]: e.target.value }))
    setErrors((p) => ({ ...p, [k]: undefined }))
  }

  const validate = () => {
    const e: Partial<Form> = {}
    if (!f.name.trim()) e.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Please enter a valid email address.'
    if (!/^[+\d][\d\s().-]{6,}$/.test(f.phone.trim())) e.phone = 'Please enter a valid phone number.'
    if (!f.service) e.service = 'Please choose a service.'
    if (f.message.trim().length < 10) e.message = 'Please describe your project (at least 10 characters).'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = async (ev: FormEvent) => {
    ev.preventDefault()
    if (lock.current || busy) return // prevent duplicate submissions
    if (!validate()) return
    if (trap) { setSent(true); return } // honeypot: silently ignore bots
    lock.current = true; setBusy(true); setFailure('')
    try {
      await submitEnquiry({ name: f.name.trim(), email: f.email.trim(), phone: f.phone.trim(), service: f.service, description: f.message.trim() })
      setSent(true); setF(empty) // clear only after confirmed success
    } catch (e) {
      setFailure(e instanceof SubmitError ? e.message : 'Something went wrong. Please try again.') // keep entered data
    } finally {
      lock.current = false; setBusy(false)
    }
  }

  const err = (k: keyof Form) => errors[k] && <p id={`${k}-err`} className="mt-1.5 text-xs text-red-300">{errors[k]}</p>
  const a11y = (k: keyof Form) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-err` : undefined })

  return (
    <section id="contact" className="relative overflow-hidden bg-charcoal py-20 sm:py-28">
      <img
        src="/media/contact-bg.png"
        alt=""
        aria-hidden
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-left opacity-20"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/60 to-charcoal/85"
      />
      <div className="container-x relative z-10 max-w-3xl">
        <SectionHeading eyebrow="Contact" title="Let's Build Something Together" text="Tell us about your idea and we'll get back to you to discuss the next steps." />
        <Reveal className="mb-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <PhoneLink className="btn btn-ghost" />
          <WhatsAppButton />
        </Reveal>
        <Reveal>
          {sent ? (
            <div role="status" className="card flex flex-col items-center gap-3 p-10 text-center">
              <CheckCircle2 size={44} className="text-lime" aria-hidden />
              <h3 className="font-display text-2xl font-medium">Thank you for contacting WebNova!</h3>
              <p className="text-white/70">Your enquiry has been saved and our team will get back to you soon.</p>
              <button className="btn btn-ghost mt-2" onClick={() => setSent(false)}>Send another message</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="card grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium">Full Name *</label>
                <input id="name" className="field" autoComplete="name" value={f.name} onChange={set('name')} placeholder="Your name" {...a11y('name')} />{err('name')}
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium">Email Address *</label>
                <input id="email" type="email" className="field" autoComplete="email" value={f.email} onChange={set('email')} placeholder="you@example.com" {...a11y('email')} />{err('email')}
              </div>
              <div>
                <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">Phone Number *</label>
                <input id="phone" type="tel" className="field" autoComplete="tel" value={f.phone} onChange={set('phone')} placeholder="e.g. 9876543210" {...a11y('phone')} />{err('phone')}
              </div>
              <div>
                <label htmlFor="service" className="mb-1.5 block text-sm font-medium">Service Required *</label>
                <select id="service" className="field" value={f.service} onChange={set('service')} {...a11y('service')}>
                  <option value="">Select a service</option>
                  {SERVICE_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>{err('service')}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium">Project Description *</label>
                <textarea id="message" rows={5} className="field resize-y" value={f.message} onChange={set('message')} placeholder="Tell us about your project" {...a11y('message')} />{err('message')}
              </div>
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden value={trap} onChange={(e) => setTrap(e.target.value)} className="hidden" />
              {failure && (
                <div role="alert" className="flex items-start gap-3 rounded border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-200 sm:col-span-2">
                  <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden /><p>{failure} Your details have been kept, so you can try again.</p>
                </div>
              )}
              <div className="sm:col-span-2">
                <button type="submit" disabled={busy} aria-busy={busy} className="btn btn-primary w-full disabled:opacity-60 sm:w-auto">
                  {busy ? 'Sending...' : 'Submit'} <Send size={16} aria-hidden />
                </button>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}
