// Single source of truth for server care plans.
// Names, prices, and scope must match everywhere they appear.
// Do not add tiers or promises beyond this list.

export const CARE_PLANS = [
  {
    id: 'none',
    aliases: ['self', 'self-managed', 'selfmanaged'],
    option: 'Option 01',
    name: 'Self-Managed',
    tagline: 'No care plan.',
    monthly: 0,
    tone: 'emerald',
    scope:
      'You run your own server. No monitoring or included support; any help is billed at $150/hr.',
    features: [
      'You run your own server.',
      'No monitoring or included support.',
      'Any help is billed at $150/hr.',
    ],
  },
  {
    id: 'sentinel',
    aliases: [],
    option: 'Option 02',
    name: 'Sentinel Server Care',
    monthly: 49,
    tone: 'cyan',
    scope:
      'Automated health and drive monitoring with alerts, plus a monthly remote update window. No hands-on hours.',
    features: [
      'Automated health and drive monitoring with alerts.',
      'A monthly remote update window.',
      'No hands-on hours.',
    ],
  },
  {
    id: 'enterprise',
    aliases: [],
    option: 'Option 03',
    name: 'Enterprise Server Care',
    monthly: 149,
    tone: 'gold',
    scope:
      'Everything in Sentinel, plus priority drive swap, up to 1 hr/mo remote hands-on (no rollover), and a quarterly backup-restore test. Beyond that, $150/hr.',
    features: [
      'Everything in Sentinel.',
      'Priority drive swap.',
      'Up to 1 hr/mo remote hands-on (no rollover).',
      'A quarterly backup-restore test.',
      'Beyond that, $150/hr.',
    ],
  },
]

export const NOT_SURE = 'Not sure'

export function formatPlanPrice(monthly) {
  return monthly === 0 ? '$0' : `$${monthly}/mo`
}

export function planOptionLabel(plan) {
  const price = formatPlanPrice(plan.monthly)
  if (plan.tagline) return `${plan.name} — ${plan.tagline} (${price})`
  return `${plan.name} (${price})`
}

export function resolveCarePlanId(value) {
  if (value == null) return null
  const key = String(value).trim().toLowerCase()
  if (!key) return null
  for (const plan of CARE_PLANS) {
    if (plan.id === key || plan.aliases.includes(key) || plan.name.toLowerCase() === key) {
      return plan.id
    }
  }
  return null
}

export function carePlanById(value) {
  const id = resolveCarePlanId(value)
  if (!id) return null
  return CARE_PLANS.find((plan) => plan.id === id) || null
}

// Display name for quotes and form posts. Never returns a raw id.
export function carePlanDisplayName(value) {
  return carePlanById(value)?.name || null
}
