import { CARE_PLANS } from '../data/carePlans'

const TONE = {
  emerald: 'text-emerald',
  cyan: 'text-cyan',
  gold: 'text-gold',
}

export default function CarePlanCards({ onRequestPlan }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {CARE_PLANS.map((plan) => (
        <div
          key={plan.id}
          className="bg-panel border border-hairline p-6 rounded flex flex-col justify-between space-y-6"
        >
          <div className="space-y-4">
            <div className={`text-xs font-mono uppercase ${TONE[plan.tone] || 'text-muted'}`}>{plan.option}</div>
            <h3 className="text-lg font-bold text-white">{plan.name}</h3>
            {plan.tagline && <p className="text-xs font-semibold text-gold">{plan.tagline}</p>}
            <div className="text-2xl font-bold font-mono text-white">
              ${plan.monthly}
              <span className="text-xs font-normal text-muted"> / month</span>
            </div>
            <ul className="space-y-2.5 pt-4 border-t border-hairline text-xs text-slate-200">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 leading-relaxed">
                  <span className={`mt-0.5 ${TONE[plan.tone] || 'text-cyan'}`}>•</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          <button
            type="button"
            onClick={() => onRequestPlan(plan.id)}
            className="w-full bg-cyan hover:bg-cyan/80 text-obsidian font-bold py-2.5 rounded text-xs tracking-wide transition-all cursor-pointer"
          >
            Request {plan.name}
          </button>
        </div>
      ))}
    </div>
  )
}
