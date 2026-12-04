import { useState, useEffect } from 'react'

// Layout & Section Components
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { TIERS, UPGRADES } from './data/tiersData'
import { carePlanDisplayName, resolveCarePlanId } from './data/carePlans'

// Modals
import QuoteModal from './components/QuoteModal'
import ContractModal from './components/ContractModal'
import MasterDraftModal from './components/MasterDraftModal'
import PdfNoticeModal from './components/PdfNoticeModal'

// Pages
import Home from './pages/Home'
import SovereignTiers from './pages/SovereignTiers'
import SdiActVault from './pages/SdiActVault'
import TechExpose from './pages/TechExpose'
import About from './pages/About'
import Faq from './pages/Faq'
import FutureVision from './pages/FutureVision'
import ConsumerRights from './pages/ConsumerRights'
import NetworkArchitecture from './pages/NetworkArchitecture'
import Cybersecurity from './pages/Cybersecurity'
import DiscoveryCall from './pages/DiscoveryCall'

const KNOWN_TABS = new Set([
  'home',
  'tiers',
  'sdi-act',
  'expose',
  'about',
  'faq',
  'vision',
  'consumer-rights',
  'network-architecture',
  'cybersecurity',
  'discovery-call',
])

function readRoute() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const params = new URLSearchParams(window.location.search)
  const planId = resolveCarePlanId(params.get('plan')) || ''
  const requested = params.get('tab')
  const tabParam = requested === 'discovery' || requested === 'discovery-call' ? 'discovery-call' : requested

  if (path === '/discovery' || path === '/discovery-call') {
    return { tab: 'discovery-call', planId }
  }
  if (tabParam && KNOWN_TABS.has(tabParam)) {
    return { tab: tabParam, planId: tabParam === 'discovery-call' ? planId : '' }
  }
  if (planId) return { tab: 'discovery-call', planId }
  return { tab: 'home', planId: '' }
}

function discoveryUrl(planId) {
  return planId ? `/discovery?plan=${encodeURIComponent(planId)}` : '/discovery'
}

function tabUrl(tab) {
  return tab === 'home' ? '/' : `/?tab=${encodeURIComponent(tab)}`
}

export default function App() {
  const initialRoute = readRoute()
  const [activeTab, setActiveTab] = useState(initialRoute.tab)
  const [discoveryPlanId, setDiscoveryPlanId] = useState(initialRoute.planId)

  // Jump to top whenever the visitor switches pages (SPA has no real routes).
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [activeTab])

  useEffect(() => {
    const onPop = () => {
      const next = readRoute()
      setActiveTab(next.tab)
      setDiscoveryPlanId(next.planId)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const goToTab = (tab) => {
    if (!KNOWN_TABS.has(tab)) return
    if (tab === 'discovery-call') {
      openDiscovery('')
      return
    }
    setActiveTab(tab)
    window.history.pushState({ tab }, '', tabUrl(tab))
  }

  const openDiscovery = (planValue) => {
    const planId = resolveCarePlanId(planValue) || ''
    setDiscoveryPlanId(planId)
    setActiveTab('discovery-call')
    window.history.pushState({ tab: 'discovery-call', plan: planId }, '', discoveryUrl(planId))
  }

  const handleDiscoveryPlanChange = (planValue) => {
    const planId = resolveCarePlanId(planValue) || ''
    setDiscoveryPlanId(planId)
    window.history.replaceState({ tab: 'discovery-call', plan: planId }, '', discoveryUrl(planId))
  }

  // Modal & Drawer State
  const [quoteOpen, setQuoteOpen] = useState(false)
  const [contractOpen, setContractOpen] = useState(false)
  const [draftOpen, setDraftOpen] = useState(false)
  const [pdfNoticeOpen, setPdfNoticeOpen] = useState(false)

  // Configuration state passed from SovereignTiers
  const [currentConfig, setCurrentConfig] = useState(null)

  // Handles quote requests from BOTH configurators:
  // - Desk Node (DeskNodeConfigurator): passes { tier: 'Desk Node', smartHome, surveillance, storage }
  // - SOHO Vault / Home Core (legacy BOM configurator): passes { tier: 'tier2'|'tier3', upsUpgrade, dualGpu, ... }
  const handleOpenQuoteWithConfig = (buildData, calculatedPrice) => {
    const isDeskNode = buildData.tier === 'Desk Node'

    const maintenanceName = buildData.planOnly
      ? undefined
      : carePlanDisplayName(buildData.maintenance) ||
        carePlanDisplayName(buildData.maintenancePlan) ||
        carePlanDisplayName('none')

    if (buildData.planOnly) {
      // Plan card "Get a Quote": only send the plan + starting price, no add-ons.
      setCurrentConfig({ tier: buildData.tier, estimatedPrice: calculatedPrice, planOnly: true })
    } else if (isDeskNode) {
      setCurrentConfig({
        tier: 'Desk Node',
        storage: buildData.storage || 'None',
        maintenance: maintenanceName,
        estimatedPrice: calculatedPrice,
        router: buildData.router ? 'Yes' : 'No',
        smartHome: buildData.smartHome ? 'Yes' : 'No',
        surveillance: buildData.surveillance ? 'Yes' : 'No',
      })
    } else {
      // Only report upgrades that actually exist in the configurator.
      const upgrades = UPGRADES.filter((u) => buildData[u.key]).map((u) => u.title)
      setCurrentConfig({
        tier: TIERS.find((t) => t.id === buildData.tier)?.name || buildData.tier,
        storage: buildData.storageCapacity,
        maintenance: maintenanceName,
        estimatedPrice: calculatedPrice,
        upgrades: upgrades.length ? upgrades.join(', ') : 'None',
      })
    }
    setQuoteOpen(true)
  }

  const openQuote = () => { setCurrentConfig(null); setQuoteOpen(true) }

  return (
    <div className="min-h-screen bg-obsidian text-slate-200 flex flex-col font-sans">

      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={goToTab}
        onOpenDraft={() => setDraftOpen(true)}
        onOpenContract={() => setContractOpen(true)}
      />

      {/* Main Page Views */}
      <main className="flex-1">
        {activeTab === 'home' && <Home setActiveTab={goToTab} />}
        {activeTab === 'tiers' && <SovereignTiers onRequestQuote={handleOpenQuoteWithConfig} />}
        {activeTab === 'sdi-act' && <SdiActVault onOpenDraft={() => setDraftOpen(true)} />}
        {activeTab === 'expose' && <TechExpose />}
        {activeTab === 'about' && <About setActiveTab={goToTab} onOpenQuote={openQuote} onOpenDraft={() => setDraftOpen(true)} />}
        {activeTab === 'faq' && <Faq setActiveTab={goToTab} onOpenQuote={openQuote} />}
        {activeTab === 'vision' && <FutureVision onOpenQuote={openQuote} />}
        {activeTab === 'consumer-rights' && (
          <ConsumerRights
            onOpenDraft={() => setDraftOpen(true)}
            onOpenQuote={openQuote}
          />
        )}
        {activeTab === 'network-architecture' && (
          <NetworkArchitecture onRequestQuote={handleOpenQuoteWithConfig} onBookDiscovery={openDiscovery} />
        )}
        {activeTab === 'cybersecurity' && <Cybersecurity onBookDiscovery={openDiscovery} />}
        {activeTab === 'discovery-call' && (
          <DiscoveryCall planId={discoveryPlanId} onPlanIdChange={handleDiscoveryPlanChange} />
        )}
      </main>

      {/* Footer */}
      <Footer
        onOpenDraft={() => setDraftOpen(true)}
        onOpenContract={() => setContractOpen(true)}
        onOpenQuote={openQuote}
        setActiveTab={goToTab}
      />

      
      {/* Modals */}
      {draftOpen && (
        <MasterDraftModal
          onClose={() => setDraftOpen(false)}
          onPrintClick={() => setPdfNoticeOpen(true)}
        />
      )}
      {quoteOpen && <QuoteModal onClose={() => setQuoteOpen(false)} selectedConfig={currentConfig} />}
      {contractOpen && <ContractModal onClose={() => setContractOpen(false)} />}
      {pdfNoticeOpen && <PdfNoticeModal onClose={() => setPdfNoticeOpen(false)} />}

    </div>
  )
}
