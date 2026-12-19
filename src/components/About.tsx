import { ArrowRight } from 'lucide-react'
import { Reveal } from '../hooks/useReveal'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden border-b border-white/5 bg-charcoal py-20 sm:py-28">
      <div className="container-x grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="max-w-xl">
          <SectionHeading
            center={false}
            eyebrow="About WebNova"
            title="A digital solutions company focused on what you need to build."
          />
          <Reveal delay={100}>
            <p className="lead">
              WebNova is a digital solutions company focused on building modern websites, mobile applications, and custom software. We combine thoughtful design with clean engineering to turn your ideas into products that are reliable, easy to use, and ready to grow.
            </p>
            <p className="lead mt-4">
              From the first conversation to launch and beyond, we work closely with you so the result fits your goals.
            </p>
          </Reveal>
          <Reveal delay={180}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#contact" className="btn btn-primary">
                Start Your Project <ArrowRight size={16} aria-hidden />
              </a>
              <a href="#services" className="btn btn-ghost">
                Explore Services
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={150} className="relative flex items-center justify-center lg:justify-end">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(134,194,50,0.14),rgba(97,137,47,0.06)_45%,transparent_72%)] blur-2xl"
          />
          <img
            src="/media/about-3d.png"
            alt="Abstract green 3D glass ribbon illustration"
            width={1024}
            height={576}
            loading="lazy"
            className="relative z-10 h-auto w-full max-w-xl animate-float object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.45)]"
          />
        </Reveal>
      </div>
    </section>
  )
}
