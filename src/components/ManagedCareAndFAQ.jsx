import React, { useState } from 'react'
import { HelpCircle, ChevronDown, Wrench } from 'lucide-react'
import CarePlanCards from './CarePlanCards'

export default function ManagedCareAndFAQ({ onRequestQuote }) {
  const [openFaq, setOpenFaq] = useState(null)

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  const FAQS = [
    {
      q: "If you have remote access to maintain my server, can you see my files or AI prompts?",
      a: "No. We separate system health (the hardware pipe) from user data (the encrypted payload). Your storage pools and databases are encrypted with keys that only you hold. Furthermore, remote access is disabled by default; you must manually toggle the encrypted tunnel open from your local dashboard whenever maintenance is scheduled."
    },
    {
      q: "What happens if a hard drive fails on my on-premise server?",
      a: "With Zero-Trust Managed Care, our outbound health telemetry alerts us to S.M.A.R.T. disk errors before the drive actually dies. Because your storage runs in a redundant ZFS array, zero data is lost. We dispatch a pre-configured replacement drive directly to your door or schedule an on-site hot-swap."
    },
    {
      q: "Can I cancel Managed Care and maintain the server myself later?",
      a: "Absolutely. You own the hardware outright from day one. There are no contract lock-ins or software kill-switches. If you decide to cancel care, we simply disconnect the health telemetry feed, hand over full root documentation, and your server continues running locally without interruption."
    },
    {
      q: "How do operating system and security patches get applied?",
      a: "We test all OS and container updates in our lab environment first to ensure zero regressions. Once verified, we schedule a maintenance window with you, you enable the support tunnel, and we push the updates cleanly without taking down your core local services."
    },
    {
      q: "Why pay for maintenance if I'm trying to avoid monthly subscriptions?",
      a: "Cloud SaaS subscriptions charge you rent forever just to access software and harvest your data. Steele TECH. Managed Care is optional human labor—like hiring a lawn care company or mechanic. You own the asset outright; you're simply paying for expert hands to keep the hardware running smoothly."
    }
  ]

  return (
    <section id="managed-care-section" className="bg-obsidian border-t border-hairline py-16 px-4 lg:px-8 text-slate-200">
      <div className="max-w-6xl mx-auto space-y-20">

        {/* SECTION 1: MANAGED CARE SERVICES & PRICING */}
        <div className="space-y-10">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 text-cyan font-mono text-xs font-bold uppercase tracking-wider px-3 py-1 rounded bg-cyan/10 border border-cyan/30">
              <Wrench className="w-3.5 h-3.5" />
              <span>Zero-Trust Infrastructure Maintenance</span>
            </div>
            <h2 className="text-2xl lg:text-3xl font-bold text-white tracking-tight">
              We Maintain the Furnace. You Hold the Keys.
            </h2>
            <p className="text-xs lg:text-sm text-muted leading-relaxed">
              Physical ownership shouldn't mean taking on a second job as a sysadmin. Get enterprise-grade uptime with 100% data privacy.
            </p>
          </div>

          <CarePlanCards onRequestQuote={onRequestQuote} />
        </div>

        {/* SECTION 2: FREQUENTLY ASKED QUESTIONS (ACCORDION) */}
        <div id="faq-section" className="space-y-8 pt-10 border-t border-hairline">
          <div className="flex items-center gap-2 text-gold font-mono text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-4 h-4" />
            <span>Frequently Asked Questions</span>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {FAQS.map((faq, idx) => (
              <div 
                key={idx} 
                className="bg-panel border border-hairline rounded overflow-hidden transition-colors hover:border-slate-700"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 text-left flex justify-between items-center gap-4 text-sm font-bold text-white font-mono"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-cyan transition-transform duration-200 shrink-0 ${openFaq === idx ? 'rotate-180' : ''}`} />
                </button>

                {openFaq === idx && (
                  <div className="px-5 pb-5 text-xs text-slate-300 leading-relaxed font-sans border-t border-hairline/50 pt-4 bg-surface/50">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
