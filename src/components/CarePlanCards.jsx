import { Check } from 'lucide-react'
import { CARE_PLANS } from '../data/carePlans'

const TONE = {
  emerald: 'text-emerald',
  cyan: 'text-cyan',
  gold: 'text-gold',
}

export default function CarePlanCards({ onRequestQuote }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {CARE_PLANS.map((plan) => (
        <div
          key={plan.id}
          className={`bg-panel p-6 rounded flex flex-col justify-between space-y-6 relative ${
            plan.featured
              ? 'border-2 border-cyan/50 shadow-[0_0_20px_rgba(0,229,255,0.1)]'
              : 'border border-hairline'
          }`}
        >
          {plan.badge && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-cyan text-obsidian text-[10px] font-mono font-bold uppercase px-3 py-0.5 rounded-full">
              {plan.badge}
            </div>
          )}
          <div className="space-y-4">
            <div className={`text-xs font-mono uppercase ${plan.featured ? 'text-cyan' : plan.tone === 'gold' ? 'text-gold' : 'text-muted'}`}>
              {plan.option}
            </div>
            <h3 className="text-lg font-bold text-white">{plan.name}</h3>
            <div className={`text-2xl font-bold font-mono ${plan.featured ? 'text-cyan' : 'text-white'}`}>
              ${plan.monthly} <span className="text-xs font-normal text-muted">/ month</span>
            </div>
            <p className={`text-xs leading-relaxed ${plan.featured ? 'text-slate-300' : 'text-muted'}`}>{plan.description}</p>
            <ul className="space-y-2.5 pt-4 border-t border-hairline text-xs font-sans">
              {plan.features.map((feature) =>
                feature.included ? (
                  <li key={feature.label} className={`flex items-center gap-2 ${plan.featured ? 'text-slate-200' : 'text-slate-300'}`}>
                    <Check className={`w-4 h-4 shrink-0 ${TONE[plan.tone]}`} />
                    {feature.label}
                  </li>
                ) : (
                  <li key={feature.label} className="flex items-center gap-2 text-muted line-through">
                    {feature.label}
                  </li>
                ),
              )}
            </ul>
          </div>
          {plan.footnote && (
            <div className="text-xs font-mono text-center text-muted py-2 bg-surface rounded border border-hairline">
              {plan.footnote}
            </div>
          )}
          {plan.cta && (
            <button
              type="button"
              onClick={onRequestQuote}
              className={
                plan.featured
                  ? 'w-full bg-cyan hover:bg-cyan/80 text-obsidian font-bold py-2.5 rounded text-xs uppercase tracking-wider transition-all'
                  : 'w-full border border-hairline hover:border-gold text-slate-300 hover:text-gold font-bold py-2.5 rounded text-xs uppercase tracking-wider transition-all'
              }
            >
              {plan.cta}
            </button>
          )}
        </div>
      ))}
    </div>
  )
}
