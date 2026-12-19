import { Reveal } from '../hooks/useReveal'
import SectionHeading from './SectionHeading'
import { STRENGTHS } from '../data/content'

export default function WhyChoose() {
  return (
    <section id="why" className="bg-charcoal py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="Why Us" title="Why Choose WebNova?" text="The principles behind every product we build." />
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {STRENGTHS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={(i % 3) * 90}>
              <div className="flex gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded border border-lime/30 bg-olive/15 text-lime"><s.icon size={22} aria-hidden /></span>
                <div><h3 className="font-display text-lg font-medium">{s.title}</h3><p className="mt-1 text-[15px] leading-6 text-white/65">{s.text}</p></div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
