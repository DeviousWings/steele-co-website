import { ChevronRight } from 'lucide-react'
import CarePlanCards from '../components/CarePlanCards'

const primaryBtn =
  'bg-cyan text-obsidian font-bold px-6 py-3.5 rounded text-xs uppercase tracking-wider hover:bg-cyan/80 transition-all shadow-[0_0_20px_rgba(0,229,255,0.3)] flex items-center gap-2'

export default function Cybersecurity({ onOpenQuote }) {
  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8 lg:py-12 space-y-12">
      <div className="border-b border-hairline pb-6 space-y-2">
        <div className="text-xs text-cyan font-bold uppercase tracking-widest">Services</div>
        <h1 className="text-3xl lg:text-4xl font-black uppercase text-white">IT and Cybersecurity</h1>
        <p className="text-sm text-muted max-w-3xl">
          IT and cybersecurity for the systems on your network — harden configs, control access, and reduce what an attacker can reach.
        </p>
      </div>

      <section className="space-y-6">
        <h2 className="text-xl font-bold uppercase text-white">What we lock down</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-surface border border-hairline rounded-xl p-5">
            <h3 className="text-sm font-bold text-cyan uppercase mb-2">Hardening & Configs</h3>
            <p className="text-xs text-muted">Secure baseline configurations on routers, servers, and endpoints you control.</p>
          </div>
          <div className="bg-surface border border-hairline rounded-xl p-5">
            <h3 className="text-sm font-bold text-cyan uppercase mb-2">Access Controls</h3>
            <p className="text-xs text-muted">Who can reach what — least-privilege access and segmented permissions.</p>
          </div>
          <div className="bg-surface border border-hairline rounded-xl p-5">
            <h3 className="text-sm font-bold text-cyan uppercase mb-2">Perimeter & Firewall</h3>
            <p className="text-xs text-muted">Rules that keep unsolicited traffic out and control what leaves your network.</p>
          </div>
          <div className="bg-surface border border-hairline rounded-xl p-5">
            <h3 className="text-sm font-bold text-cyan uppercase mb-2">Attack Surface Reduction</h3>
            <p className="text-xs text-muted">Disable unused services, close unnecessary ports, and remove easy targets.</p>
          </div>
        </div>
      </section>

      <section className="space-y-4 max-w-3xl">
        <h2 className="text-xl font-bold uppercase text-white">Scoped IT Support</h2>
        <p className="text-sm text-muted">
          Targeted support for Steele-deployed systems and approved environments — not generic “fix anything.”
        </p>
        <p className="text-sm text-muted">
          Ongoing or project-based help for the private systems, networks, and infrastructure we design and install. We stay focused on the environments we know and support.
        </p>
        <p className="text-sm text-muted">
          Managed Care plans (Sentinel and Enterprise) cover monitoring and patching for deployed systems. Additional scoped support is available for one-off issues or expansions.
        </p>
      </section>

      <section className="space-y-6">
        <div className="space-y-2">
          <div className="text-xs text-cyan font-bold uppercase tracking-widest">Zero-Trust Infrastructure Maintenance</div>
          <h2 className="text-xl lg:text-2xl font-bold uppercase text-white">We maintain the furnace. You hold the keys.</h2>
          <p className="text-sm text-muted max-w-3xl">
            Physical ownership shouldn&apos;t mean taking on a second job as a sysadmin. Get enterprise-grade uptime with 100% data privacy.
          </p>
        </div>
        <CarePlanCards onRequestQuote={onOpenQuote} />
      </section>

      <section className="bg-panel border border-cyan/30 rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-bold uppercase text-white">How this differs from Network Architecture</h2>
        <p className="text-sm text-muted">
          Network Architecture designs the structure and segmentation. IT and Cybersecurity is the defense layer — hardening configs, access controls, and reducing what an attacker can reach. Architecture is the foundation; this is locking the doors.
        </p>
      </section>

      <div className="text-center">
        <button type="button" onClick={onOpenQuote} className={primaryBtn + ' w-fit mx-auto'}>
          <span>Get a Quote</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
