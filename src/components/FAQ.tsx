import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { Reveal } from '../hooks/useReveal'
import { FAQS } from '../data/content'

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="relative overflow-hidden bg-charcoal-950 py-20 sm:py-28">
      <img
        src="/media/faq-bg.png"
        alt=""
        aria-hidden
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-20"
      />
      <div className="container-x relative z-10 max-w-3xl">
        <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" text="Quick answers about how we work." />
        <Reveal className="space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q} className={`card overflow-hidden bg-charcoal-900/75 backdrop-blur-sm ${isOpen ? 'border-lime/40' : ''}`}>
                <h3>
                  <button id={`faq-b-${i}`} aria-expanded={isOpen} aria-controls={`faq-p-${i}`} onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-medium sm:text-lg">
                    {f.q}
                    <ChevronDown size={20} aria-hidden className={`shrink-0 text-lime transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                </h3>
                <div id={`faq-p-${i}`} role="region" aria-labelledby={`faq-b-${i}`} className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden"><p className="px-5 pb-5 text-[15px] leading-7 text-white/70">{f.a}</p></div>
                </div>
              </div>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}
