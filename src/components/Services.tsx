import { Reveal } from '../hooks/useReveal'
import SectionHeading from './SectionHeading'
import { SERVICES } from '../data/content'

export default function Services() {
  return (
    <section id="services" className="bg-charcoal py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="What We Offer" title="Digital Services" text="End-to-end solutions, from idea and design to development and ongoing support." />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal as="li" key={s.title} delay={(i % 3) * 90}>
              <div className="card group h-full p-7 hover:-translate-y-1.5 hover:border-lime/50 hover:shadow-[0_20px_40px_-20px_rgba(134,194,50,.35)]">
                <span className="mb-5 grid h-12 w-12 place-items-center rounded bg-olive/20 text-lime transition duration-300 group-hover:bg-lime group-hover:text-charcoal"><s.icon size={24} aria-hidden /></span>
                <h3 className="font-display text-xl font-medium">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-white/65">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
