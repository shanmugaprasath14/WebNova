import { Zap } from 'lucide-react'

export default function Logo({ className = '' }: { className?: string }) {
  return (
    <a href="#home" aria-label="WebNova home" className={`inline-flex items-center gap-2 font-display text-xl font-bold tracking-tight ${className}`}>
      <span className="grid h-8 w-8 place-items-center rounded bg-olive text-white"><Zap size={18} fill="currentColor" aria-hidden /></span>
      <span>Web<span className="text-lime">Nova</span></span>
    </a>
  )
}
