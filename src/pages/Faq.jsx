import React, { useState } from 'react'
import { HelpCircle, ChevronDown, ShieldCheck, Key, Lock, Wrench, Terminal } from 'lucide-react'

export default function Faq({ setActiveTab, onOpenQuote }) {
  const [openFaq, setOpenFaq] = useState(null)

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  const FAQS = [
    {
      q: "If you have remote access to maintain my server, can you see my files or AI prompts?",
      a: "No. Care does not include access to your files or prompts. Self-Managed includes no monitoring or support. Sentinel Server Care is automated health and drive monitoring with alerts, plus a monthly remote update window, and it includes no hands-on hours. Enterprise Server Care adds priority drive swap, up to 1 hr/mo remote hands-on (no rollover), and a quarterly backup-restore test. Beyond that, help is $150/hr."
    },
    {
      q: "What happens if a hard drive fails on my on-premise server?",
      a: "Self-Managed includes no monitoring. Sentinel Server Care and Enterprise Server Care include automated health and drive monitoring with alerts. Enterprise Server Care also includes priority drive swap. That is the included response — not an on-site visit or unlimited replacement labor. Anything beyond the plan is $150/hr."
    },
    {
      q: "Can I cancel care and maintain the server myself later?",
      a: "Yes. You own the hardware. You can stop Sentinel Server Care or Enterprise Server Care and use Self-Managed instead. Self-Managed means you run your own server, with no monitoring or included support. Any help after that is $150/hr."
    },
    {
      q: "How do operating system and security patches get applied?",
      a: "Self-Managed does not include updates. Sentinel Server Care and Enterprise Server Care include a monthly remote update window, and Sentinel includes no hands-on hours. Enterprise Server Care adds up to 1 hr/mo remote hands-on, which does not roll over. Anything beyond that window is $150/hr."
    },
    {
      q: "Why pay for maintenance if I'm trying to avoid monthly subscriptions?",
      a: "You don't have to. Self-Managed is $0: you run your own server, with no monitoring or included support, and any help is $150/hr. Sentinel Server Care is $49/mo for automated health and drive monitoring with alerts, plus a monthly remote update window, and no hands-on hours. Enterprise Server Care is $149/mo and adds priority drive swap, up to 1 hr/mo remote hands-on (no rollover), and a quarterly backup-restore test. Time beyond that is $150/hr."
    },
    {
      q: "How does Steele Co. handle hardware warranties?",
      a: "All commercial tier builds use enterprise-grade components with individual manufacturer warranties (typically 3 to 5 years). We handle all RMA warranty claims directly on your behalf so you don't have to deal with component manufacturers."
    }
  ]

  return (
    <div className="max-w-4xl mx-auto px-4 lg:px-8 py-12 space-y-12 text-slate-200">
      
      {/* Header */}
      <div className="space-y-4 border-b border-hairline pb-8">
        <div className="flex items-center gap-2 text-gold font-mono text-xs uppercase tracking-wider">
          <HelpCircle className="w-4 h-4" />
          <span>Knowledge Base // Zero-Trust Security & Privacy</span>
        </div>
        <h1 className="text-3xl font-bold text-white tracking-tight">
          Frequently Asked Questions
        </h1>
        <p className="text-sm text-muted leading-relaxed max-w-2xl">
          Everything you need to know about physical hardware ownership and what the optional server care plans do — and do not — include.
        </p>
      </div>

      {/* Security Architecture Callout */}
      <div id="pipe-vs-payload" className="bg-panel border border-cyan/30 p-6 rounded space-y-4 scroll-mt-32">
        <div className="flex items-center gap-2 text-cyan font-mono text-xs font-bold uppercase">
          <ShieldCheck className="w-4 h-4" />
          <span>The Pipe vs. Payload Guarantee</span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed font-sans">
          Server care does not include access to your files. Monitoring exists only on Sentinel Server Care and Enterprise Server Care, and only as automated health and drive monitoring with alerts. Self-Managed includes no monitoring.
        </p>
      </div>

      {/* Accordion List */}
      <div className="space-y-4">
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

      {/* Conversion CTA */}
      <div className="p-6 bg-panel border border-cyan/40 rounded-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="text-base font-bold text-white">Ready to own your data?</div>
          <p className="text-xs text-muted">Compare plans or tell us about your home and we'll put together a quote.</p>
        </div>
        <div className="flex gap-2 shrink-0">
          <button onClick={() => { setActiveTab?.('tiers'); window.scrollTo({ top: 0 }) }} className="px-4 py-2.5 border border-cyan/40 text-cyan font-bold text-xs uppercase rounded hover:bg-surface">See Plans</button>
          <button onClick={onOpenQuote} className="px-4 py-2.5 bg-cyan hover:bg-cyan/80 text-obsidian font-bold text-xs uppercase rounded">Get a Quote</button>
        </div>
      </div>

      {/* Footer Banner */}
      <div className="pt-8 border-t border-hairline flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-muted">
        <div>Have a technical question not answered here?</div>
        <button
          type="button"
          onClick={onOpenQuote}
          className="text-cyan hover:underline flex items-center gap-1 font-bold"
        >
          <Terminal className="w-3.5 h-3.5" />
          <span>Contact Technical Operations</span>
        </button>
      </div>

    </div>
  )
}
