import { STORAGE_OPTIONS } from './storagePricing'

// Desk Node — Tier 1. Option prices are averages (hours × $150).
// Base is the published floor ($1,850): parts + labor packaged as one starting price.
// Options below add on top of the base. Mirrored storage prices come from storagePricing.js.
export { STORAGE_OPTIONS as DESK_NODE_STORAGE }

export const LABOR_RATE = 150

export const DESK_NODE_BASE = {
  label: 'Base Build & Ad-Blocking Core',
  hours: 4,
  price: 1850, // published floor — parts + labor packaged, not hours × rate
  desc: 'Network core assembly, Raspberry Pi 5 + AdGuard Home imaging and configuration, TP-Link switch install, full system test. Hardware and labor are packaged into the published $1,850 starting price.',
  hardwareDesc: 'Raspberry Pi 5 (board/case/PSU/microSD) + TP-Link TL-SG108 8-port switch',
}

export const DESK_NODE_OPTIONS = [
  {
    key: 'router',
    label: 'Router / Firewall',
    hours: 2,
    price: 300,
    desc: 'Flat average for a typical router or firewall placement, configuration, and Wi-Fi check.',
  },
  {
    key: 'smartHome',
    label: 'Smart Home Setup',
    hours: 3,
    price: 450,
    desc: 'Home Assistant install and a typical device set. Scope moves with device count.',
  },
]

export const SIMPLISAFE_INSTALL = {
  key: 'surveillance',
  label: 'SimpliSafe Install',
  hours: 2.5,
  price: 375,
  desc: 'Install and setup only. Client buys the SimpliSafe kit and any monitoring plan.',
}

export const DESK_NODE_CARE = [
  { id: 'none', label: 'Self-Managed (No Plan)', monthly: 0, desc: 'Full root access. You handle OS updates and backups.' },
  { id: 'sentinel', label: 'Sentinel Care', monthly: 49, desc: '24/7 read-only thermals and client-gated patch tunnels.' },
  { id: 'enterprise', label: 'Enterprise Care', monthly: 149, desc: 'Priority drive swap, cluster care, and local AI tuning.' },
]
