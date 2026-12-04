import { ChevronRight } from 'lucide-react'

const base =
  'bg-cyan text-obsidian font-bold rounded uppercase tracking-wider hover:bg-cyan/80 transition-all shadow-[0_0_20px_rgba(0,229,255,0.3)] inline-flex items-center justify-center gap-2 cursor-pointer'

export default function BookDiscoveryButton({ onClick, className = 'px-6 py-3.5 text-xs' }) {
  return (
    <button type="button" onClick={onClick} className={`${base} ${className}`}>
      <span>Book a $150 Discovery Call</span>
      <ChevronRight className="w-4 h-4 shrink-0" />
    </button>
  )
}
