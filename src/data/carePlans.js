// Managed-care subscription model from the existing care pricing grid.
// Prices and feature lists match that source. Do not add tiers here.

export const CARE_PLANS = [
  {
    id: 'self',
    option: 'Option 01',
    name: 'Sovereign Self-Care',
    monthly: 0,
    tone: 'emerald',
    description:
      'For IT professionals and tinkerers who want total hands-on control over their OS, backups, and thermal tuning.',
    features: [
      { label: '100% Hardware & Data Ownership', included: true },
      { label: 'Local OS Monitoring Dashboard', included: true },
      { label: 'Full System Documentation', included: true },
      { label: 'Remote Health Telemetry', included: false },
      { label: 'Managed OS Security Patching', included: false },
    ],
    footnote: 'Included Free With All Hardware',
  },
  {
    id: 'sentinel',
    option: 'Option 02',
    name: 'Sentinel Managed Care',
    monthly: 49,
    tone: 'cyan',
    featured: true,
    badge: 'Most Popular',
    description:
      'Proactive hardware health monitoring and client-gated patch management for single Desk Nodes or SOHO servers.',
    features: [
      { label: 'Everything in Self-Care', included: true },
      { label: '24/7 Read-Only Thermal & Disk Telemetry', included: true },
      { label: 'Pre-Fail S.M.A.R.T. Drive Warnings', included: true },
      { label: 'Client-Gated Remote Patching Tunnels', included: true },
      { label: 'Priority Hardware Swap Dispatch', included: true },
    ],
    cta: 'Add To Deployment',
  },
  {
    id: 'enterprise',
    option: 'Option 03',
    name: 'Enterprise Sovereign Care',
    monthly: 149,
    tone: 'gold',
    description:
      'Full white-glove support for multi-node clusters, enterprise local LLM rigs, and high-availability ZFS vaults.',
    features: [
      { label: 'Everything in Sentinel Care', included: true },
      { label: 'Multi-Node Cluster & IPMI Out-of-Band Care', included: true },
      { label: 'Quarterly On-Site Physical Maintenance', included: true },
      { label: '4-Hour Emergency Drive & Hardware Swap', included: true },
      { label: 'Custom Local AI Model Pipeline Tuning', included: true },
    ],
    cta: 'Inquire Enterprise Care',
  },
]
