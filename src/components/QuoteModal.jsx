import { useState } from 'react'
import { Shield, X, Cpu, CheckCircle2 } from 'lucide-react'
import { useForm, ValidationError } from '@formspree/react'
import { carePlanDisplayName } from '../data/carePlans'

function formspreeMessage(errors) {
  if (!errors) return ''
  const formErrors = errors.getFormErrors?.() ?? []
  const fieldErrors = errors.getAllFieldErrors?.() ?? []
  return [
    ...formErrors.map((error) => error.message),
    ...fieldErrors.flatMap(([, list]) => list.map((error) => error.message)),
  ]
    .filter(Boolean)
    .join(' ')
}

export default function QuoteModal({ onClose, selectedConfig }) {
  const [state, handleSubmit] = useForm('xgawyenw')
  const [submitError, setSubmitError] = useState('')

  const isDeskNode = selectedConfig?.tier === 'Desk Node'
  const isPlanOnly = Boolean(selectedConfig?.planOnly)
  const startingPriceUnset = 'Not selected (starting-price quote)'
  const maintenanceName = selectedConfig?.maintenance
    ? carePlanDisplayName(selectedConfig.maintenance) || selectedConfig.maintenance
    : 'N/A'
  const remoteError = formspreeMessage(state.errors)
  const visibleError = submitError || remoteError

  const onSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!(form instanceof HTMLFormElement)) {
      setSubmitError('The quote could not be sent. Close this window and try again.')
      return
    }
    if (!form.checkValidity()) {
      setSubmitError('Please fill in your name, email, and what you want to store.')
      form.reportValidity()
      return
    }
    setSubmitError('')
    try {
      // Pass FormData, not the event. React clears currentTarget after the handler
      // returns, and Formspree's event path then fails with no message.
      await handleSubmit(new FormData(form))
    } catch {
      setSubmitError('The quote could not be sent. Please try again.')
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="min-h-full flex justify-center items-start sm:items-center p-4">
      <div className="bg-slate-900 border border-cyan-400 rounded-xl max-w-lg w-full p-6 space-y-6 shadow-[0_0_35px_rgba(0,229,255,0.25)] text-slate-200 my-8 relative pointer-events-auto">

        {/* Modal Header */}
        <div className="flex justify-between items-center border-b border-slate-800 pb-3">
          <div className="font-bold text-sm uppercase flex items-center gap-2 text-white">
            <Shield className="w-4 h-4 text-cyan-400" />
            <span>Secure Space // Custom Deployment Booking</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors cursor-pointer p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {state.succeeded ? (
          /* Success State */
          <div className="py-8 flex flex-col items-center text-center gap-3">
            <CheckCircle2 className="w-10 h-10 text-emerald-400" />
            <div className="font-bold text-white uppercase text-sm">Request Received</div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-xs">
              Your quote was sent. No high-pressure sales calls — expect a direct response at the email you provided.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 px-5 py-2 bg-cyan-400 hover:bg-cyan-500 text-slate-950 font-black uppercase text-xs rounded transition-all"
            >
              Close
            </button>
          </div>
        ) : (
          <form noValidate onSubmit={onSubmit} className="space-y-4 text-xs">

            {/* Visual Summary Box & Hidden Config Payload */}
            {selectedConfig && (
              <div className="p-3 bg-slate-950 border border-cyan-500/40 rounded-lg space-y-2 font-mono text-[11px]">
                <div className="text-cyan-400 font-bold uppercase flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>Estimated Total: ${selectedConfig.estimatedPrice?.toLocaleString()}</span>
                </div>

                {selectedConfig.planOnly ? (
                  <div className="text-slate-400 text-[10px]">
                    Plan: <span className="text-slate-200 uppercase">{selectedConfig.tier}</span> (starting price)
                  </div>
                ) : isDeskNode ? (
                  <div className="text-slate-400 grid grid-cols-2 gap-1 text-[10px]">
                    <div>Platform: <span className="text-slate-200 uppercase">Desk Node</span></div>
                    <div>Storage: <span className="text-slate-200">{selectedConfig.storage}</span></div>
                    <div>Plan: <span className="text-amber-400">{maintenanceName}</span></div>
                    <div>Router: <span className="text-slate-200">{selectedConfig.router}</span></div>
                    <div>Smart Home: <span className="text-slate-200">{selectedConfig.smartHome}</span></div>
                    <div>SimpliSafe: <span className="text-slate-200">{selectedConfig.surveillance}</span></div>
                  </div>
                ) : (
                  <div className="text-slate-400 grid grid-cols-2 gap-1 text-[10px]">
                    <div>Platform: <span className="text-slate-200 uppercase">{selectedConfig.tier}</span></div>
                    <div>Storage: <span className="text-slate-200">{selectedConfig.storage}</span></div>
                    <div>Plan: <span className="text-amber-400">{maintenanceName}</span></div>
                    <div className="col-span-2">Upgrades: <span className="text-slate-200">{selectedConfig.upgrades}</span></div>
                  </div>
                )}

                {/* Hidden Inputs — copied into FormData on submit */}
                <input type="hidden" name="Form_Type" value="quote" />
                <input type="hidden" name="Quote_Kind" value={isPlanOnly ? 'starting_price' : 'configured'} />
                <input type="hidden" name="Selected_Tier" value={selectedConfig.tier || 'N/A'} />
                <input type="hidden" name="Storage_Capacity" value={isPlanOnly ? startingPriceUnset : (selectedConfig.storage || 'N/A')} />
                <input type="hidden" name="Maintenance_Plan" value={isPlanOnly ? startingPriceUnset : maintenanceName} />
                <input type="hidden" name="Estimated_Price" value={`$${selectedConfig.estimatedPrice?.toLocaleString()}` || 'N/A'} />
                {selectedConfig.planOnly ? null : isDeskNode ? (
                  <>
                    <input type="hidden" name="Router" value={selectedConfig.router || 'No'} />
                    <input type="hidden" name="Smart_Home" value={selectedConfig.smartHome || 'No'} />
                    <input type="hidden" name="SimpliSafe" value={selectedConfig.surveillance || 'No'} />
                  </>
                ) : (
                  <>
                    <input type="hidden" name="Upgrades" value={selectedConfig.upgrades || 'None'} />
                  </>
                )}
              </div>
            )}

            {!selectedConfig && <input type="hidden" name="Form_Type" value="quote" />}

            <p className="text-xs text-slate-400 leading-relaxed">
              Zero high-pressure sales calls. Fill out your details below to submit your custom build and installation booking request.
            </p>

            {/* Name Field */}
            <div>
              <label htmlFor="name" className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Contact Name / Business Title</label>
              <input
                id="name"
                required
                type="text"
                name="name"
                placeholder="John Doe"
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded text-white focus:border-cyan-400 outline-none pointer-events-auto"
              />
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Email Address (Secure Intake)</label>
              <input
                id="email"
                required
                type="email"
                name="email"
                placeholder="john@domain.com"
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded text-white focus:border-cyan-400 outline-none pointer-events-auto"
              />
              <ValidationError prefix="Email" field="email" errors={state.errors} className="text-alert text-[10px] mt-1 block" />
            </div>

            {/* Use Case & Data Storage Description */}
            <div>
              <label htmlFor="message" className="block text-[10px] font-bold text-slate-400 uppercase mb-1">
                Use Case & Data Storage Requirements
              </label>
              <textarea
                id="message"
                name="message"
                rows="3"
                required
                placeholder="Briefly describe what you plan to store (e.g., family media vault, legal documents, local AI/Ollama models) and any specific network constraints..."
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded text-white focus:border-cyan-400 outline-none resize-none pointer-events-auto"
              />
              <ValidationError prefix="Message" field="message" errors={state.errors} className="text-alert text-[10px] mt-1 block" />
            </div>

            {visibleError && (
              <p role="alert" className="text-red-400 text-[11px] leading-relaxed">
                {visibleError}
              </p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={state.submitting}
              className="w-full py-3 bg-cyan-400 hover:bg-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed text-slate-950 font-black uppercase text-xs rounded transition-all shadow-[0_0_15px_rgba(0,229,255,0.2)] cursor-pointer pointer-events-auto"
            >
              {state.submitting ? 'Submitting...' : 'Submit Installation Booking Request'}
            </button>
          </form>
        )}

      </div>
      </div>
    </div>
  )
}