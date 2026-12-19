import { Reveal } from '../hooks/useReveal'
import SectionHeading from './SectionHeading'
import { TECHS } from '../data/content'

export default function Technologies() {
  return (
    <section id="technologies" className="relative overflow-hidden bg-charcoal py-20 sm:py-28">
      <img
        src="/media/tech-stack.png"
        alt=""
        aria-hidden
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-contain object-center opacity-25"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-charcoal/85 via-charcoal/70 to-charcoal/90"
      />
      <div className="container-x relative z-10">
        <SectionHeading eyebrow="Tech Stack" title="Technologies We Use" text="Reliable, modern tools chosen to fit each project." />
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {TECHS.map((t, i) => (
            <Reveal as="li" key={t} delay={(i % 5) * 60}>
              <div className="card group flex h-full flex-col items-center gap-3 bg-charcoal-900/70 px-4 py-6 text-center backdrop-blur-sm hover:-translate-y-1 hover:border-lime/50">
                <span className="grid h-12 w-12 place-items-center rounded bg-olive/20 font-display text-lg font-bold text-lime transition group-hover:bg-lime group-hover:text-charcoal" aria-hidden>{t.slice(0, 2)}</span>
                <span className="text-sm font-medium">{t}</span>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
