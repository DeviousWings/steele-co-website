import DiscoveryIntakeForm from '../components/DiscoveryIntakeForm'

export default function DiscoveryCall({ planId, onPlanIdChange }) {
  return (
    <div className="max-w-3xl mx-auto px-4 lg:px-8 py-8 lg:py-12 space-y-8">
      <div className="border-b border-hairline pb-6 space-y-2">
        <div className="text-xs text-cyan font-bold uppercase tracking-widest">Services</div>
        <h1 className="text-3xl lg:text-4xl font-black text-white">Discovery Call — $150</h1>
        <p className="text-sm text-muted max-w-3xl leading-relaxed">
          A paid $150 first meeting and an IT/security assessment. We learn your environment, review what you need protected, and give you a clear next step. A separate hardware quote may follow. Payment is not collected on this page.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-sm font-bold uppercase text-white">What the meeting covers</h2>
        <ul className="text-sm text-muted space-y-2 list-disc pl-5">
          <li>IT and security assessment of the systems you have now</li>
          <li>What should stay on your property</li>
          <li>A recommended next step at the end of the meeting</li>
        </ul>
      </section>

      <DiscoveryIntakeForm planId={planId} onPlanIdChange={onPlanIdChange} />
    </div>
  )
}
