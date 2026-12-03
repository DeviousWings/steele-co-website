import { ChevronRight } from 'lucide-react'

const primaryBtn =
  'bg-cyan text-obsidian font-bold px-6 py-3.5 rounded text-xs uppercase tracking-wider hover:bg-cyan/80 transition-all shadow-[0_0_20px_rgba(0,229,255,0.3)] flex items-center gap-2'

export default function ScopedSupport({ setActiveTab }) {
  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8 lg:py-12 space-y-12">
      <div className="border-b border-hairline pb-6 space-y-2">
        <div className="text-xs text-cyan font-bold uppercase tracking-widest">Services</div>
        <h1 className="text-3xl lg:text-4xl font-black uppercase text-white">Scoped IT Support</h1>
        <p className="text-sm text-muted max-w-3xl">
          Targeted support for Steele-deployed systems and approved environments — not generic “fix anything.”
        </p>
      </div>

      <section className="space-y-4">
        <p className="text-sm text-muted">
          Ongoing or project-based help for the private systems, networks, and infrastructure we design and install. We stay focused on the environments we know and support.
        </p>
        <p className="text-sm text-muted">
          Managed Care plans (Sentinel and Enterprise) cover monitoring and patching for deployed systems. Additional scoped support is available for one-off issues or expansions.
        </p>
      </section>

      <div className="text-center">
        <button onClick={() => setActiveTab('tiers')} className={primaryBtn}>
          <span>See Care Plans</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
