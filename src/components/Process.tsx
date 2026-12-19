import { Reveal } from '../hooks/useReveal'
import SectionHeading from './SectionHeading'
import { PROCESS } from '../data/content'

export default function Process() {
  return (
    <section id="process" className="bg-charcoal-950 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="Workflow" title="Our Development Process" text="A clear, step-by-step workflow from the first idea to launch and support." />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROCESS.map((p, i) => (
            <Reveal as="li" key={p.title} delay={(i % 3) * 90}>
              <div className="card relative h-full overflow-hidden p-7 hover:border-lime/40">
                <span className="font-display text-5xl font-bold text-olive/50" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 font-display text-xl font-medium"><span className="sr-only">Step {i + 1}: </span>{p.title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-white/65">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
