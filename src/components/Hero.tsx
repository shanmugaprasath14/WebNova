import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { WhatsAppButton } from './ContactLinks'

const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n))

export default function Hero() {
  const wrap = useRef<HTMLElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const v = video.current, w = wrap.current
    if (!v || !w) return
    v.muted = true
    // unlock seeking on mobile browsers
    v.play().then(() => v.pause()).catch(() => {})
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let target = 0, current = 0, raf = 0
    const progress = () => {
      const max = w.offsetHeight - window.innerHeight
      return max > 0 ? clamp(-w.getBoundingClientRect().top / max) : 0
    }
    const tick = () => {
      const dur = v.duration || 0
      const effectiveDur = Math.min(dur, 4.5)
      const p = progress()
      target = p * effectiveDur
      current += (target - current) * (reduced ? 1 : 0.12)
      if (effectiveDur && !v.seeking && Math.abs(v.currentTime - current) > 0.016) {
        v.currentTime = current
      }
      if (textRef.current) {
        const t = clamp((p - 0.04) / 0.2)
        textRef.current.style.opacity = String(1 - t)
        textRef.current.style.transform = `translateY(${-t * 40}px)`
        textRef.current.style.pointerEvents = t > 0.7 ? 'none' : 'auto'
      }
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <section ref={wrap} id="home" className="relative h-[180vh] bg-[#050607]">
      <div className="sticky top-0 isolate flex h-screen w-full flex-col overflow-hidden lg:block">
        <div className="relative mt-[72px] aspect-video w-full shrink-0 lg:absolute lg:inset-0 lg:mt-0 lg:aspect-auto">
          <img src="/media/hero-poster.jpg" alt="" aria-hidden className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${ready ? 'opacity-0' : 'opacity-100'}`} />
          <video
            ref={video} src="/media/hero.mp4" poster="/media/hero-poster.jpg"
            muted playsInline preload="auto" aria-hidden tabIndex={-1}
            onLoadedData={() => setReady(true)}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}
          />
          <div aria-hidden className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#050607]/85 via-[#050607]/40 to-transparent lg:block" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#050607]/80 to-transparent" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#050607] to-transparent lg:hidden" />
        </div>

        <div className="container-x relative z-10 flex flex-1 items-start pb-10 pt-6 lg:absolute lg:inset-0 lg:items-center lg:py-0 lg:pt-[72px]">
          <div ref={textRef} className="max-w-xl will-change-transform lg:max-w-[560px]">
            <p className="eyebrow">WebNova</p>
            <h1 className="font-display text-[30px] font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-[56px]">
              Turning Ideas Into <span className="text-lime">Powerful Digital</span> Experiences.
            </h1>
            <p className="mt-4 max-w-lg text-base leading-7 text-white/80 sm:mt-5 sm:text-lg">
              We build innovative websites, mobile applications, and custom software solutions that help businesses grow.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
              <a href="#projects" className="btn btn-primary">Explore Our Work <ArrowRight size={16} aria-hidden /></a>
              <a href="#contact" className="btn btn-ghost">Start Your Project</a>
              <WhatsAppButton>WhatsApp</WhatsAppButton>
            </div>
          </div>
        </div>

        <div className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs uppercase tracking-widest text-white/60 sm:flex" aria-hidden>
          Scroll <ChevronDown size={16} className="animate-bounce" />
        </div>
        <div aria-hidden className="absolute inset-x-0 bottom-0 z-10 h-0.5 bg-white/10"><div ref={barRef} className="h-full origin-left scale-x-0 bg-lime" /></div>
      </div>
    </section>
  )
}
