import { CheckCircle, ChevronRight, HardDrive, Home as HomeIcon, Lock, Server, ShieldCheck, Wrench } from 'lucide-react'
import TerminalMonitor from '../components/TerminalMonitor'
import CloudRoiCalculator from '../components/CloudRoiCalculator'
import BookDiscoveryButton from '../components/BookDiscoveryButton'
import { AI_CONSULTANT_URL } from '../data/siteLinks'
import { STORAGE_REPRICE_NOTE } from '../data/storagePricing'

const primaryBtn =
  'bg-cyan text-obsidian font-bold px-6 py-3.5 rounded text-xs uppercase tracking-wider hover:bg-cyan/80 transition-all shadow-[0_0_20px_rgba(0,229,255,0.3)] flex items-center gap-2'
const secondaryBtn =
  'bg-panel hover:bg-panel/70 text-slate-200 border border-hairline font-bold px-6 py-3.5 rounded text-xs uppercase tracking-wider transition-all flex items-center gap-2'

export default function Home({ setActiveTab }) {
  const scrollToHow = () => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8 lg:py-12 space-y-16">
      {/* Hero: offer + primary CTA above the fold */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-hairline pb-16">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan/10 border border-cyan/30 text-cyan text-xs font-semibold">
            <HomeIcon className="w-3.5 h-3.5" />
            <span>LOCAL CYBERSECURITY & IT // NETWORK + PRIVATE SYSTEMS</span>
          </div>

          <h1 className="text-3xl lg:text-5xl font-black tracking-tight leading-tight uppercase text-white">
            Your local cybersecurity & IT partner.
            <br className="hidden sm:inline" />{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan via-white to-cyan">
              We design, build, and maintain sovereign data infrastructure, on your property.
            </span>
          </h1>

          <p className="text-muted text-base leading-relaxed">
            Steele TECH. is the local cybersecurity and IT resource that also designs and installs on-prem
            infrastructure — private backup, network-wide ad blocking, segmented networks, and local control
            — so your files, photos, and camera feeds stay on your property instead of someone else's
            servers. Fixed, published pricing. No required subscription.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <BookDiscoveryButton onClick={() => setActiveTab('discovery-call')} />
            <button onClick={() => setActiveTab('tiers')} className={secondaryBtn}>
              <span>See Plans & Pricing</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            <button onClick={scrollToHow} className={secondaryBtn}>
              <span>How It Works</span>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-6 border-t border-hairline/60 text-xs">
            <Guarantee title="Fixed Pricing" desc="Published hardware BOM & labor sheets." />
            <Guarantee title="No Data, No Fee" desc="Zero charge if recovery test fails." />
            <Guarantee title="100% On-Prem" desc="Zero external telemetry reliance." />
          </div>
        </div>

        <div className="lg:col-span-5">
          <TerminalMonitor />
        </div>
      </div>

      {/* Who it's for */}
      <section className="space-y-6">
        <SectionHead kicker="// WHO IT'S FOR" title="Homes and small operations that want control" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card title="Families" desc="Keep photos, videos, and important documents backed up on a drive you own — not in a monthly cloud plan." />
          <Card title="Home offices & small teams" desc="Private file storage, segmented networks, and ad-free browsing without handing data to a third party." />
          <Card title="Privacy-minded operators" desc="People and local businesses that want local smart home or office control — and systems that stay offline when needed." />
        </div>
      </section>

      {/* What you get */}
      <section className="space-y-6">
        <SectionHead kicker="// WHAT YOU GET" title="Real hardware, designed and installed" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Benefit icon={HardDrive} title="Private backup" desc={`Mirrored drive storage (4TB–16TB) on your network, so one drive failing doesn't lose your files. ${STORAGE_REPRICE_NOTE}`} />
          <Benefit icon={ShieldCheck} title="Ad & tracker blocking" desc="Every Desk Node includes a Raspberry Pi 5 running AdGuard Home that blocks ads network-wide." />
          <Benefit icon={HomeIcon} title="Local control" desc="Optional Home Assistant hub that runs devices locally with zero cloud telemetry." />
          <Benefit icon={Server} title="Room to grow" desc="Step up to SOHO Vault (multi-VLAN office infrastructure) or Home Core (local AI / LLMs)." />
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-surface border border-hairline rounded-xl p-6 lg:p-8 space-y-6 scroll-mt-24">
        <SectionHead kicker="// HOW IT WORKS" title="Three steps to a private system on your network" />
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Step n="1" title="Pick a plan" desc="Choose Desk Node, SOHO Vault, or Home Core and configure storage and add-ons with live pricing." />
          <Step n="2" title="Request a quote" desc="Send your configuration. You get a fixed price based on published hardware and labor rates." />
          <Step n="3" title="We design, build & install" desc="We assemble, configure, and test the system on-site. It's yours — hardware, data, and keys." />
        </ol>
        <button onClick={() => setActiveTab('tiers')} className={primaryBtn + ' w-fit'}>
          <span>Configure Your System</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </section>

      {/* Proof / pricing transparency */}
      <section className="space-y-6">
        <SectionHead kicker="// WHY TRUST IT" title="Transparent by design" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Proof icon={Wrench} title="Published plans" desc="Desk Node from $1,850 · SOHO Vault from $5,500 · Home Core from $14,500." />
          <Proof icon={CheckCircle} title="Itemized labor" desc="Flat $150/hr with average hours listed per task — no hidden line items." />
          <Proof icon={Lock} title="You own it" desc="The hardware lives on your property and your data never leaves unless you send it." />
          <Proof icon={ShieldCheck} title="No Data, No Fee" desc="If the recovery test fails, you aren't charged." />
        </div>
      </section>

      {/* ROI calculator */}
      <section className="bg-surface border border-cyan/30 rounded-xl p-6 lg:p-8 space-y-6 shadow-[0_0_30px_rgba(0,229,255,0.05)]">
        <div className="border-b border-hairline pb-4 space-y-2">
          <div className="text-xs text-cyan font-bold uppercase tracking-widest">// COST COMPARISON</div>
          <h2 className="text-2xl lg:text-3xl font-black uppercase text-white">Monthly Cloud Fees vs. One-Time Hardware</h2>
          <p className="text-xs text-muted max-w-3xl">
            See how your current cloud subscriptions compare to a one-time Steele TECH. system.
          </p>
        </div>
        <CloudRoiCalculator onBuildClick={() => setActiveTab('tiers')} />
      </section>

      {/* Steele AI section */}
      <section className="bg-surface border border-hairline rounded-xl p-6 lg:p-8 space-y-6">
        <div className="space-y-2">
          <div className="text-xs text-cyan font-bold uppercase tracking-widest">// STEELE AI</div>
          <h2 className="text-2xl lg:text-3xl font-bold uppercase text-white">
            Strategy and implementation for private AI systems
          </h2>
          <p className="text-sm text-muted max-w-3xl leading-relaxed">
            Once you own the hardware, the next step is putting it to work. Steele AI helps you design,
            deploy, and operate local AI systems that keep models and data on your property.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <AiCard
            title="Private Architecture"
            desc="Design local-first AI stacks sized to your hardware and use cases — offline assistants, document tools, or internal knowledge systems."
          />
          <AiCard
            title="Deployment & Integration"
            desc="Install and configure models on your equipment, then wire them into the workflows you already use."
          />
          <AiCard
            title="Training & Advisory"
            desc="Hands-on guidance and clear runbooks so your team can operate and expand the system independently."
          />
        </div>

        <a
          href={AI_CONSULTANT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={primaryBtn + ' w-fit'}
        >
          <span>Explore AI Consulting</span>
          <ChevronRight className="w-4 h-4" />
        </a>
      </section>

      {/* Closing CTA */}
      <section className="bg-panel border border-cyan/30 rounded-xl p-8 lg:p-12 text-center space-y-5">
        <h2 className="text-2xl lg:text-4xl font-black uppercase text-white">Keep your data on your network.</h2>
        <p className="text-muted text-sm max-w-2xl mx-auto">
          Start with a Desk Node or larger system. Fixed quote, built and installed by your local cybersecurity & IT partner.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <BookDiscoveryButton onClick={() => setActiveTab('discovery-call')} />
          <button onClick={() => setActiveTab('tiers')} className={secondaryBtn}>
            <span>See Plans & Pricing</span>
            <ChevronRight className="w-4 h-4" />
          </button>
          <button onClick={() => setActiveTab('faq')} className={secondaryBtn}>
            <span>Read the FAQ</span>
          </button>
        </div>
      </section>
    </div>
  )
}

function SectionHead({ kicker, title }) {
  return (
    <div className="space-y-2">
      <div className="text-xs text-cyan font-bold uppercase tracking-widest">{kicker}</div>
      <h2 className="text-2xl lg:text-3xl font-bold uppercase text-white">{title}</h2>
    </div>
  )
}

function Card({ title, desc }) {
  return (
    <div className="bg-surface border border-hairline rounded-xl p-5 space-y-2">
      <h3 className="text-sm font-bold text-gold uppercase">{title}</h3>
      <p className="text-xs text-muted leading-relaxed">{desc}</p>
    </div>
  )
}

function Benefit({ icon: Icon, title, desc }) {
  return (
    <div className="bg-surface border border-hairline rounded-xl p-5 space-y-3">
      <Icon className="w-6 h-6 text-cyan" />
      <h3 className="text-sm font-bold text-white uppercase">{title}</h3>
      <p className="text-xs text-muted leading-relaxed">{desc}</p>
    </div>
  )
}

function Step({ n, title, desc }) {
  return (
    <li className="bg-panel border border-hairline rounded-lg p-5 space-y-2">
      <div className="text-cyan font-mono font-black text-2xl">{n}</div>
      <h3 className="text-sm font-bold text-white uppercase">{title}</h3>
      <p className="text-xs text-muted leading-relaxed">{desc}</p>
    </li>
  )
}

function Proof({ icon: Icon, title, desc }) {
  return (
    <div className="border-l-4 border-cyan bg-surface rounded p-4 space-y-2">
      <div className="flex items-center gap-2 text-white font-bold text-sm">
        <Icon className="w-4 h-4 text-emerald" />
        <span>{title}</span>
      </div>
      <p className="text-xs text-muted leading-relaxed">{desc}</p>
    </div>
  )
}

function Guarantee({ title, desc }) {
  return (
    <div>
      <div className="text-white font-bold flex items-center gap-1.5">
        <CheckCircle className="w-3.5 h-3.5 text-emerald" />
        <span>{title}</span>
      </div>
      <div className="text-[11px] text-muted mt-0.5">{desc}</div>
    </div>
  )
}

function AiCard({ title, desc }) {
  return (
    <div className="bg-panel border border-hairline rounded-xl p-5 space-y-2">
      <h3 className="text-sm font-bold text-white uppercase">{title}</h3>
      <p className="text-xs text-muted leading-relaxed">{desc}</p>
    </div>
  )
}
