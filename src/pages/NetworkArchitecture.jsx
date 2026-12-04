import SovereignTiers from './SovereignTiers'
import BookDiscoveryButton from '../components/BookDiscoveryButton'

export default function NetworkArchitecture({ onRequestQuote, onBookDiscovery }) {
  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8 lg:py-12 space-y-12">
      <div className="border-b border-hairline pb-6 space-y-2">
        <div className="text-xs text-cyan font-bold uppercase tracking-widest">Services</div>
        <h1 className="text-3xl lg:text-4xl font-black uppercase text-white">Network Architecture</h1>
        <p className="text-sm text-muted max-w-3xl">
          Design the structural backbone of your network — topology, VLANs, routing, switching, Wi-Fi placement, and clean physical/logical layout.
        </p>
        <BookDiscoveryButton onClick={() => onBookDiscovery()} />
      </div>

      <section className="space-y-6">
        <h2 className="text-xl font-bold uppercase text-white">What we design</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-surface border border-hairline rounded-xl p-5">
            <h3 className="text-sm font-bold text-cyan uppercase mb-2">Topology & Segmentation</h3>
            <p className="text-xs text-muted">Proper network layout with VLANs isolating home, office, IoT, and guest traffic.</p>
          </div>
          <div className="bg-surface border border-hairline rounded-xl p-5">
            <h3 className="text-sm font-bold text-cyan uppercase mb-2">Routing & Switching</h3>
            <p className="text-xs text-muted">Clean routing paths and switch configurations that match how you actually use the network.</p>
          </div>
          <div className="bg-surface border border-hairline rounded-xl p-5">
            <h3 className="text-sm font-bold text-cyan uppercase mb-2">Wi-Fi Placement</h3>
            <p className="text-xs text-muted">Access point placement and channel planning for coverage without unnecessary overlap.</p>
          </div>
          <div className="bg-surface border border-hairline rounded-xl p-5">
            <h3 className="text-sm font-bold text-cyan uppercase mb-2">Physical Layout</h3>
            <p className="text-xs text-muted">Cable runs, rack placement, and logical diagrams you can actually follow later.</p>
          </div>
        </div>
      </section>

      <SovereignTiers embedded onRequestQuote={onRequestQuote} />

      <section className="bg-panel border border-cyan/30 rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-bold uppercase text-white">How this differs from IT and Cybersecurity</h2>
        <p className="text-sm text-muted">
          Network Architecture is the structural design — how the network is laid out and segmented. IT and Cybersecurity is locking down and defending what runs on that structure. We design the backbone first; hardening comes after (or alongside).
        </p>
        <BookDiscoveryButton onClick={() => onBookDiscovery()} />
      </section>
    </div>
  )
}
