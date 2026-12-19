import Logo from './Logo'
import { NAV, SERVICES } from '../data/content'
import { PhoneLink, WhatsAppButton } from './ContactLinks'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-charcoal-950 pt-14">
      <div className="container-x grid gap-10 pb-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/65">WebNova is a digital solutions company building modern websites, mobile applications, and custom software for growing businesses.</p>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-white/80">
            <PhoneLink />
            <WhatsAppButton className="!px-4 !py-2">WhatsApp</WhatsAppButton>
          </div>
        </div>
        <nav aria-label="Footer">
          <h3 className="mb-4 font-display text-base font-medium">Navigation</h3>
          <ul className="space-y-2.5 text-sm text-white/65">
            {NAV.map((n) => <li key={n.href}><a href={n.href} className="transition hover:text-lime">{n.label}</a></li>)}
          </ul>
        </nav>
        <div>
          <h3 className="mb-4 font-display text-base font-medium">Services</h3>
          <ul className="space-y-2.5 text-sm text-white/65">
            {SERVICES.map((s) => <li key={s.title}><a href="#services" className="transition hover:text-lime">{s.title}</a></li>)}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-sm text-neutral2">
        &copy; {new Date().getFullYear()} WebNova. All rights reserved.
      </div>
    </footer>
  )
}
