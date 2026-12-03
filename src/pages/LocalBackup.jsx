import { ChevronRight } from 'lucide-react'

const primaryBtn =
  'bg-cyan text-obsidian font-bold px-6 py-3.5 rounded text-xs uppercase tracking-wider hover:bg-cyan/80 transition-all shadow-[0_0_20px_rgba(0,229,255,0.3)] flex items-center gap-2'

export default function LocalBackup({ setActiveTab }) {
  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8 lg:py-12 space-y-12">
      <div className="border-b border-hairline pb-6 space-y-2">
        <div className="text-xs text-cyan font-bold uppercase tracking-widest">Services</div>
        <h1 className="text-3xl lg:text-4xl font-black uppercase text-white">Local Backup & Storage</h1>
        <p className="text-sm text-muted max-w-3xl">
          Mirrored local storage so one drive failing doesn’t lose your files, plus optional encrypted off-site targets for disaster recovery.
        </p>
      </div>

      <section className="space-y-4">
        <p className="text-sm text-muted">
          Every Desk Node, SOHO Vault, and Home Core includes private local backup as a core capability. Storage is mirrored on your property. You own the hardware and the data.
        </p>
        <p className="text-sm text-muted">
          Optional zero-knowledge off-site mirrors are available for clients who want a secondary copy without handing keys to a third party.
        </p>
      </section>

      <div className="text-center">
        <button onClick={() => setActiveTab('tiers')} className={primaryBtn}>
          <span>See Server Plans</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
