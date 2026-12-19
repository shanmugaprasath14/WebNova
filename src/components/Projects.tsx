import { useState } from 'react'
import { ArrowUpRight, LayoutDashboard, Smartphone, Globe } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { PROJECTS, PROJECT_FILTERS } from '../data/content'

const catIcon = { Websites: Globe, 'Mobile Apps': Smartphone, 'Web Apps': LayoutDashboard } as const

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const list = PROJECTS.filter((p) => filter === 'All' || p.category === filter)
  return (
    <section id="projects" className="bg-charcoal-950 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="Portfolio" title="Featured Projects" text="A selection of the websites and software systems we build for businesses." />
        <div role="group" aria-label="Filter projects" className="mb-10 flex flex-wrap justify-center gap-2">
          {PROJECT_FILTERS.map((f) => (
            <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
              className={`rounded px-4 py-2 text-sm font-medium transition ${filter === f ? 'bg-olive text-white' : 'border border-white/15 text-white/70 hover:border-lime hover:text-lime'}`}>{f}</button>
          ))}
        </div>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => {
            const Icon = catIcon[p.category as keyof typeof catIcon]
            return (
              <li key={p.title} className="animate-fadeIn">
                <article className="card group flex h-full flex-col overflow-hidden hover:border-lime/50">
                  <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-charcoal-800 to-charcoal-950">
                    {p.image
                      ? <img src={p.image} alt={`${p.title} preview`} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                      : <div className="grid h-full w-full place-items-center text-lime/70 transition duration-700 group-hover:scale-110"><Icon size={56} strokeWidth={1.25} aria-hidden /></div>}
                    <span className="absolute left-3 top-3 rounded bg-charcoal/80 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-lime backdrop-blur">{p.category}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-medium">{p.title}</h3>
                    <p className="mt-2 flex-1 text-[15px] leading-6 text-white/65">{p.text}</p>
                    <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
                      {p.tech.map((t) => <li key={t} className="rounded bg-charcoal-800/60 px-2.5 py-1 text-xs text-white/80">{t}</li>)}
                    </ul>
                    <a href={p.href} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-lime transition-all hover:gap-2.5">View Project <ArrowUpRight size={16} aria-hidden /></a>
                  </div>
                </article>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
