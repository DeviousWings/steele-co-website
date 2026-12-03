import { ChevronRight } from 'lucide-react'

const primaryBtn =
  'bg-cyan text-obsidian font-bold px-6 py-3.5 rounded text-xs uppercase tracking-wider hover:bg-cyan/80 transition-all shadow-[0_0_20px_rgba(0,229,255,0.3)] flex items-center gap-2'

export default function DiscoveryCall({ onOpenQuote }) {
  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8 lg:py-12 space-y-12">
      <div className="border-b border-hairline pb-6 space-y-2">
        <div className="text-xs text-cyan font-bold uppercase tracking-widest">Services</div>
        <h1 className="text-3xl lg:text-4xl font-black uppercase text-white">Discovery Call — $150</h1>
        <p className="text-sm text-muted max-w-3xl">
          Paid intake and architecture fit session. We learn what you need, map the right scope, and give you a clear next step.
        </p>
      </div>

      <section className="space-y-4">
        <p className="text-sm text-muted">
          A focused conversation to understand your environment, goals, and constraints. Not a free consult — this is a working session that produces a concrete recommendation.
        </p>
        <ul className="text-sm text-muted space-y-2 list-disc pl-5">
          <li>Current network and systems overview</li>
          <li>What you want to keep on-prem vs. cloud</li>
          <li>Architecture fit and recommended path</li>
          <li>Clear quote or next step at the end</li>
        </ul>
      </section>

      <div className="text-center">
        <button onClick={onOpenQuote} className={primaryBtn}>
          <span>Request Discovery Call</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
