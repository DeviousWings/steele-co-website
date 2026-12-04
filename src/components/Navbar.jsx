import React, { useState, useEffect, useRef } from 'react'
import { Server, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react'
import BookDiscoveryButton from './BookDiscoveryButton'
import { AI_CONSULTANT_URL } from '../data/siteLinks'

const NAV_STRUCTURE = [
  { id: 'home', type: 'link', label: 'Home', mobileLabel: 'Home' },
  {
    id: 'services',
    label: 'Services',
    items: [
      { id: 'ai', label: 'AI', mobileLabel: 'AI', href: AI_CONSULTANT_URL },
      { id: 'network-architecture', label: 'Network Architecture', mobileLabel: 'Network Architecture' },
      { id: 'cybersecurity', label: 'IT and Cybersecurity', mobileLabel: 'IT and Cybersecurity' },
    ],
  },
  { id: 'faq', type: 'link', label: 'FAQ', mobileLabel: 'FAQ' },
  { id: 'about', type: 'link', label: 'About', mobileLabel: 'About' },
  {
    id: 'learn',
    label: 'Learn',
    items: [
      { id: 'expose', label: 'Tech Exposé & Packet Inspector', mobileLabel: 'Exposé' },
      { id: 'consumer-rights', label: 'Consumer Rights (Ownership & Enjoyment)', mobileLabel: 'Consumer Rights' },
      { id: 'sdi-act', label: 'The SDI Vault & Act (2026)', mobileLabel: 'SDI Act' },
      { id: 'vision', label: 'Future Vision', mobileLabel: 'Vision' },
    ],
  },
]

export default function Navbar({ activeTab, setActiveTab }) {
  const [openDropdown, setOpenDropdown] = useState(null)
  const navRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(event) {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const toggleDropdown = (id) => {
    setOpenDropdown((prev) => (prev === id ? null : id))
  }

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId)
    setOpenDropdown(null)
  }

  const isDropdownActive = (items) => {
    return items.some((item) => item.id === activeTab)
  }

  return (
    <>
      {/* Top banner */}
      <div className="top-banner bg-panel border-b border-hairline text-xs py-2 px-4 flex justify-between items-center text-muted overflow-x-auto whitespace-nowrap gap-4">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-emerald font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald animate-pulse" />
            Local cybersecurity & IT — private systems on your network
          </span>
          <span className="text-hairline">|</span>
          <span className="text-gold font-bold">We use privacy-friendly, cookie-free site analytics (Vercel) to see aggregate traffic. Steele Tech doesn't sell customer data.</span>
        </div>
        <button onClick={() => handleSelectTab('tiers')} className="text-cyan font-semibold hover:underline">
          See plans from $1,850 →
        </button>
      </div>

      {/* Main nav */}
      <nav ref={navRef} className="no-print sticky top-0 z-40 bg-obsidian/90 backdrop-blur-md border-b border-hairline px-4 lg:px-8 py-3.5 flex justify-between items-center">
        {/* Logo */}
        <div onClick={() => handleSelectTab('home')} className="cursor-pointer flex items-center gap-2 group">
          <div className="p-2 bg-panel border border-hairline rounded group-hover:border-cyan transition-colors">
            <Server className="w-5 h-5 text-cyan" />
          </div>
          <div>
            <div className="font-bold text-base tracking-wider flex items-center gap-2 text-slate-100">
              STEELE TECH.
              <span className="text-cyan text-xs px-1.5 py-0.5 border border-cyan/30 rounded bg-cyan/10">HARDWARE</span>
            </div>
            <div className="text-[10px] text-muted tracking-widest uppercase">Cybersecurity · IT · On-Prem Systems</div>
          </div>
        </div>

        {/* Desktop Nav Items */}
        <div className="hidden md:flex items-center gap-1 lg:gap-2 text-xs">
          {NAV_STRUCTURE.map((group) => {
            if (group.type === 'link') {
              return (
                <button
                  key={group.id}
                  onClick={() => handleSelectTab(group.id)}
                  className={`px-3 py-2 rounded transition-all uppercase tracking-wide font-medium ${
                    activeTab === group.id
                      ? 'bg-panel text-cyan border border-cyan/40 shadow-[0_0_10px_rgba(0,229,255,0.15)]'
                      : 'text-muted hover:text-slate-200 hover:bg-surface'
                  }`}
                >
                  {group.label}
                </button>
              )
            }

            const isOpen = openDropdown === group.id
            const hasActiveChild = isDropdownActive(group.items)

            return (
              <div key={group.id} className="relative">
                <button
                  onClick={() => toggleDropdown(group.id)}
                  className={`px-3 py-2 rounded transition-all uppercase tracking-wide font-medium flex items-center gap-1.5 ${
                    isOpen || hasActiveChild
                      ? 'bg-panel text-cyan border border-cyan/40'
                      : 'text-muted hover:text-slate-200 hover:bg-surface'
                  }`}
                >
                  <span>{group.label}</span>
                  {isOpen ? (
                    <ChevronUp className="w-3.5 h-3.5 text-cyan" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 text-muted group-hover:text-slate-200" />
                  )}
                </button>
                {isOpen && (
                  <div className="absolute left-0 mt-2 w-72 bg-panel border border-hairline rounded shadow-2xl py-2 z-50 animate-in fade-in duration-150">
                    {group.items.map((item) => {
                      const className = `w-full text-left px-4 py-2.5 text-xs transition-colors flex items-center justify-between gap-3 ${
                        !item.href && activeTab === item.id
                          ? 'bg-surface text-cyan font-bold border-l-2 border-cyan'
                          : 'text-muted hover:text-slate-100 hover:bg-surface'
                      }`
                      const label = (
                        <>
                          <span>{item.label}</span>
                          {item.href ? <ExternalLink className="w-3 h-3 shrink-0 opacity-70" aria-hidden="true" /> : null}
                        </>
                      )
                      if (item.href) {
                        return (
                          <a
                            key={item.id}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={className}
                            onClick={() => setOpenDropdown(null)}
                          >
                            {label}
                          </a>
                        )
                      }
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelectTab(item.id)}
                          className={className}
                        >
                          {label}
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Desktop primary CTA. Mobile uses the full-width bar below. */}
        <div className="hidden md:flex items-center gap-2">
          <BookDiscoveryButton
            onClick={() => handleSelectTab('discovery-call')}
            className="px-3 py-2.5 text-[10px] lg:text-xs whitespace-nowrap"
          />
        </div>
      </nav>

      {/* Mobile primary CTA */}
      <div className="no-print md:hidden bg-panel border-b border-hairline px-2 py-2">
        <BookDiscoveryButton onClick={() => handleSelectTab('discovery-call')} className="w-full px-3 py-2.5 text-[11px]" />
      </div>

      {/* Mobile Bar */}
      <div className="no-print md:hidden bg-panel border-b border-hairline p-2 flex overflow-x-auto gap-2 text-xs items-center">
        {NAV_STRUCTURE.flatMap((group) => (group.items ? group.items : [group])).map((tab) => {
          const className = `px-3 py-1.5 rounded whitespace-nowrap text-[11px] ${
            !tab.href && activeTab === tab.id ? 'bg-cyan text-obsidian font-bold' : 'bg-surface text-muted'
          }`
          const label = tab.mobileLabel || tab.label
          if (tab.href) {
            return (
              <a
                key={tab.id}
                href={tab.href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
              >
                {label}
              </a>
            )
          }
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleSelectTab(tab.id)}
              className={className}
            >
              {label}
            </button>
          )
        })}
      </div>
    </>
  )
}
