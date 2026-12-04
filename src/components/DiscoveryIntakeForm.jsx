import { useEffect, useRef, useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { useForm, ValidationError } from '@formspree/react'
import { CARE_PLANS, NOT_SURE, carePlanById, planOptionLabel } from '../data/carePlans'

const BEST_TIMES = [
  'Weekday morning',
  'Weekday afternoon',
  'Weekday evening',
  'Weekend',
  'Flexible',
]

const SETTINGS = ['Home', 'Home office', 'Small business']

const PEOPLE_RANGES = ['1–5', '6–15', '16–50', '50+']
const DEVICE_RANGES = ['1–10', '11–25', '26–75', '75+']

const ENVIRONMENTS = [
  'ISP router only',
  'Separate firewall/router',
  'NAS or home server',
  'Cloud backups',
  'Microsoft 365/Google Workspace',
  'Smart home or cameras',
  'Not sure',
]

const SERVER_INTEREST = ['Not right now', 'Desk Node', 'SOHO Vault', 'Home Core', NOT_SURE]

const fieldClass =
  'w-full p-2.5 bg-obsidian border border-hairline rounded text-sm text-white focus:border-cyan outline-none'
const labelClass = 'block text-[11px] font-bold text-slate-300 uppercase tracking-wide mb-1'

export default function DiscoveryIntakeForm({ planId, onPlanIdChange }) {
  const [state, handleSubmit] = useForm('xgawyenw')
  const [setting, setSetting] = useState('')
  const [environment, setEnvironment] = useState([])
  const [formError, setFormError] = useState('')
  const emailRef = useRef(null)
  const phoneRef = useRef(null)
  const selected = carePlanById(planId)
  const isBusiness = setting === 'Small business'

  useEffect(() => {
    const email = emailRef.current
    const phone = phoneRef.current
    if (!email || !phone) return

    const sync = () => {
      const hasEmail = email.value.trim().length > 0
      const hasPhone = phone.value.trim().length > 0
      const message = hasEmail || hasPhone ? '' : 'Enter an email or a phone number.'
      email.setCustomValidity(message)
      phone.setCustomValidity(message)
    }

    sync()
    email.addEventListener('input', sync)
    phone.addEventListener('input', sync)
    return () => {
      email.removeEventListener('input', sync)
      phone.removeEventListener('input', sync)
    }
  }, [state.succeeded])

  const toggleEnvironment = (item) => {
    setEnvironment((current) =>
      current.includes(item) ? current.filter((entry) => entry !== item) : [...current, item],
    )
  }

  if (state.succeeded) {
    return (
      <div className="bg-panel border border-cyan/40 rounded-xl p-8 text-center space-y-3">
        <CheckCircle2 className="w-10 h-10 text-emerald mx-auto" />
        <h2 className="text-lg font-bold text-white uppercase">Request received</h2>
        <p className="text-sm text-slate-200 leading-relaxed">
          A $150 payment link will be sent before the meeting.
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={(event) => {
        setFormError('')
        handleSubmit(event)
      }}
      onInvalidCapture={() => {
        setFormError('Please complete the required fields. Email or phone — at least one is required.')
      }}
      className="bg-panel border border-hairline rounded-xl p-6 lg:p-8 space-y-6"
    >
      <input type="hidden" name="Form_Type" value="discovery" />

      <div className="space-y-1">
        <h2 className="text-lg font-bold uppercase text-white">Discovery intake</h2>
        <p className="text-xs text-muted leading-relaxed">
          Tell us what you need. This request does not take payment. A $150 payment link is sent before the meeting.
        </p>
      </div>

      <Field label="Plan" htmlFor="discovery-plan">
        <select
          id="discovery-plan"
          name="Plan"
          required
          value={selected?.name || ''}
          onChange={(event) => onPlanIdChange(event.target.value)}
          className={fieldClass}
        >
          <option value="">Select a plan</option>
          {CARE_PLANS.map((plan) => (
            <option key={plan.id} value={plan.name}>
              {planOptionLabel(plan)}
            </option>
          ))}
        </select>
        {selected?.scope && <p className="text-[11px] text-muted leading-relaxed mt-1">{selected.scope}</p>}
      </Field>

      <Field label="What do you need help with?" htmlFor="discovery-intent">
        <textarea id="discovery-intent" name="Intent" required rows={4} className={`${fieldClass} resize-y`} />
        <ValidationError prefix="Intent" field="Intent" errors={state.errors} className="text-red-400 text-[11px] mt-1 block" />
      </Field>

      <Field label="Best time to reach you" htmlFor="discovery-time">
        <select id="discovery-time" name="Best_Time" required defaultValue="" className={fieldClass}>
          <option value="">Select a time</option>
          {BEST_TIMES.map((time) => (
            <option key={time} value={time}>
              {time}
            </option>
          ))}
        </select>
      </Field>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Name" htmlFor="discovery-name">
          <input id="discovery-name" name="name" type="text" required autoComplete="name" className={fieldClass} />
        </Field>
        <Field label="Setting" htmlFor="discovery-setting">
          <select
            id="discovery-setting"
            name="Setting"
            required
            value={setting}
            onChange={(event) => setSetting(event.target.value)}
            className={fieldClass}
          >
            <option value="">Select a setting</option>
            {SETTINGS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </Field>
      </div>

      {isBusiness && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="People" htmlFor="discovery-people">
            <select id="discovery-people" name="People_Range" required defaultValue="" className={fieldClass}>
              <option value="">Select a range</option>
              {PEOPLE_RANGES.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Devices" htmlFor="discovery-devices">
            <select id="discovery-devices" name="Device_Range" required defaultValue="" className={fieldClass}>
              <option value="">Select a range</option>
              {DEVICE_RANGES.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
          </Field>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Email" htmlFor="discovery-email" hint="Email or phone — at least one is required.">
          <input ref={emailRef} id="discovery-email" name="email" type="email" autoComplete="email" className={fieldClass} />
          <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-400 text-[11px] mt-1 block" />
        </Field>
        <Field label="Phone" htmlFor="discovery-phone">
          <input ref={phoneRef} id="discovery-phone" name="phone" type="tel" autoComplete="tel" className={fieldClass} />
        </Field>
      </div>

      <fieldset className="space-y-2">
        <legend className={labelClass}>Current environment</legend>
        <input type="hidden" name="Current_Environment" value={environment.join(', ')} readOnly />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {ENVIRONMENTS.map((item) => (
            <label key={item} className="flex items-center gap-2 text-sm text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={environment.includes(item)}
                onChange={() => toggleEnvironment(item)}
                className="accent-cyan"
              />
              <span>{item}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <Field label="What prompted this?" htmlFor="discovery-prompt">
        <textarea id="discovery-prompt" name="Prompt" rows={3} className={`${fieldClass} resize-y`} />
      </Field>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Server interest" htmlFor="discovery-server">
          <select id="discovery-server" name="Server_Interest" defaultValue="" className={fieldClass}>
            <option value="">Select…</option>
            {SERVER_INTEREST.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Care interest" htmlFor="discovery-care">
          <select id="discovery-care" name="Care_Interest" defaultValue="" className={fieldClass}>
            <option value="">Select…</option>
            {CARE_PLANS.map((plan) => (
              <option key={plan.id} value={plan.name}>
                {plan.name}
              </option>
            ))}
            <option value={NOT_SURE}>{NOT_SURE}</option>
          </select>
        </Field>
      </div>

      <Field label="Anything urgent?" htmlFor="discovery-urgent">
        <input id="discovery-urgent" name="Urgent" type="text" className={fieldClass} />
      </Field>

      <label className="flex items-start gap-3 text-sm text-slate-200 leading-relaxed cursor-pointer">
        <input type="checkbox" name="Discovery_Fee_Acknowledged" value="Yes" required className="mt-1 accent-cyan shrink-0" />
        <span>I understand the Discovery Call is $150 and a separate hardware quote may follow.</span>
      </label>

      {formError && (
        <p role="alert" className="text-sm text-red-400">
          {formError}
        </p>
      )}

      <button
        type="submit"
        disabled={state.submitting}
        className="w-full py-3.5 bg-cyan hover:bg-cyan/80 disabled:opacity-50 text-obsidian font-black uppercase text-xs tracking-wider rounded transition-all cursor-pointer"
      >
        {state.submitting ? 'Sending…' : 'Request Discovery Call'}
      </button>
    </form>
  )
}

function Field({ label, htmlFor, hint, children }) {
  return (
    <div>
      <label htmlFor={htmlFor} className={labelClass}>
        {label}
      </label>
      {children}
      {hint && <p className="text-[11px] text-muted mt-1">{hint}</p>}
    </div>
  )
}
