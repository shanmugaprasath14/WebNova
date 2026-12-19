import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import { NAV } from '../data/content'
import { PhoneLink } from './ContactLinks'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const els = NAV.map((n) => document.querySelector(n.href)).filter(Boolean) as Element[]
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => { window.removeEventListener('keydown', esc); document.body.style.overflow = '' }
  }, [open])

  const link = (href: string) =>
    `relative text-sm font-medium transition-colors duration-300 hover:text-lime ${active === href ? 'text-lime' : 'text-white/85'}`

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open ? 'border-b border-white/10 bg-charcoal/90 backdrop-blur-md' : 'border-b border-transparent bg-transparent'}`}>
      <div className="container-x flex h-[72px] items-center justify-between">
        <Logo />
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {NAV.map((n) => <a key={n.href} href={n.href} className={link(n.href)}>{n.label}</a>)}
        </nav>
        <div className="hidden items-center gap-5 lg:flex">
          <PhoneLink className="hidden text-sm font-medium text-white/85 xl:inline-flex" />
          <a href="#contact" className="btn btn-primary !py-2.5">Let's Talk</a>
        </div>
        <button
          className="grid h-10 w-10 place-items-center rounded border border-white/20 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <div id="mobile-menu" className={`grid overflow-hidden bg-charcoal transition-all duration-300 lg:hidden ${open ? 'grid-rows-[1fr] border-t border-white/10' : 'grid-rows-[0fr]'}`}>
        <nav aria-label="Mobile" className="min-h-0 overflow-hidden">
          <div className="container-x flex flex-col gap-1 py-4">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}
                className={`rounded px-3 py-3 text-base font-medium ${active === n.href ? 'bg-white/5 text-lime' : 'text-white/85'}`}>{n.label}</a>
            ))}
            <PhoneLink className="px-3 py-3 text-base font-medium text-white/85" />
            <a href="#contact" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="btn btn-primary mt-2">Let's Talk</a>
          </div>
        </nav>
      </div>
    </header>
  )
}
