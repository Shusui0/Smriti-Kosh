import React, { useState, useEffect, useRef, useCallback } from 'react'
import gsap from 'gsap'
import { AccessibilityProvider, useAccessibility } from '@/context/AccessibilityContext'
import { VideoBackground } from '@/components/VideoBackground'
import { Navigation } from '@/components/Navigation'
import { HeroSection } from '@/components/HeroSection'
import { ArchiveExplorer } from '@/components/ArchiveExplorer'
import { KnowledgeGraphView } from '@/components/KnowledgeGraphView'
import { HeritageMap } from '@/components/HeritageMap'
import { SubmitScreen } from '@/components/SubmitScreen'
import { AccessibilityModal } from '@/components/AccessibilityModal'
import { VoiceAssistantModal } from '@/components/VoiceAssistantModal'
import { ContributionModal } from '@/components/ContributionModal'
import { AdminModerationModal } from '@/components/AdminModerationModal'
import { EntryDetailModal } from '@/components/EntryDetailModal'
import { HeritageItem, fetchHeritage } from '@/lib/api'
import { HeritageEntry } from '@/data'
import { Sparkles, Globe, Compass, ArrowRight, PlusCircle } from 'lucide-react'

type RouteState = 'home' | 'map' | 'submit'

function AppContent() {
  const { isAccessibilityModalOpen, setIsAccessibilityModalOpen } = useAccessibility()
  const pageContainerRef = useRef<HTMLDivElement>(null)

  // Route State ('home' | 'map' | 'submit')
  const [route, setRoute] = useState<RouteState>(() => {
    const isMap = window.location.pathname === '/heritage-map' || window.location.hash === '#map'
    const isSubmit = window.location.pathname === '/submit' || window.location.hash === '#submit'
    if (isMap) return 'map'
    if (isSubmit) return 'submit'
    return 'home'
  })

  // Modals state
  const [isVoiceOpen, setIsVoiceOpen] = useState(false)
  const [isContributeOpen, setIsContributeOpen] = useState(false)
  const [isAdminOpen, setIsAdminOpen] = useState(false)
  const [selectedEntry, setSelectedEntry] = useState<HeritageItem | null>(null)
  const [allItems, setAllItems] = useState<HeritageItem[]>([])

  useEffect(() => {
    fetchHeritage({ limit: 50 }).then((res) => {
      setAllItems(res.items)
    })
  }, [])

  // Sync route with browser history & hashchange
  useEffect(() => {
    const syncRouteFromLocation = () => {
      const isMap = window.location.pathname === '/heritage-map' || window.location.hash === '#map'
      const isSubmit = window.location.pathname === '/submit' || window.location.hash === '#submit'
      if (isMap) setRoute('map')
      else if (isSubmit) setRoute('submit')
      else setRoute('home')
    }

    window.addEventListener('popstate', syncRouteFromLocation)
    window.addEventListener('hashchange', syncRouteFromLocation)

    return () => {
      window.removeEventListener('popstate', syncRouteFromLocation)
      window.removeEventListener('hashchange', syncRouteFromLocation)
    }
  }, [])

  // GSAP Route Transition: Fade out main/header, swap route, fade back in
  const performRouteTransition = useCallback(
    (nextRoute: RouteState) => {
      if (nextRoute === route) return

      const container = pageContainerRef.current
      if (!container) {
        setRoute(nextRoute)
        if (nextRoute === 'map') {
          window.history.pushState(null, '', '#map')
        } else if (nextRoute === 'submit') {
          window.history.pushState(null, '', '#submit')
        } else {
          window.history.pushState(null, '', '#')
        }
        return
      }

      const tl = gsap.timeline()

      // 1. Fade out current content
      tl.to(container, {
        opacity: 0,
        y: -10,
        duration: 0.6,
        ease: 'power2.inOut',
        onComplete: () => {
          // 2. Swap Route & Update URL
          setRoute(nextRoute)
          if (nextRoute === 'map') {
            window.history.pushState(null, '', '#map')
          } else if (nextRoute === 'submit') {
            window.history.pushState(null, '', '#submit')
          } else {
            window.history.pushState(null, '', '#')
          }
          window.scrollTo({ top: 0 })
        }
      })

      // 3. Fade back in new content
      tl.fromTo(
        container,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }
      )
    },
    [route]
  )

  const navigateToMap = () => performRouteTransition('map')
  const navigateToHome = () => performRouteTransition('home')
  const navigateToSubmit = () => performRouteTransition('submit')

  // Global Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && (e.key === 'a' || e.key === 'A')) {
        e.preventDefault()
        setIsAccessibilityModalOpen(!isAccessibilityModalOpen)
      } else if (e.altKey && (e.key === 'v' || e.key === 'V')) {
        e.preventDefault()
        setIsVoiceOpen((prev) => !prev)
      } else if (e.altKey && (e.key === 's' || e.key === 'S')) {
        e.preventDefault()
        navigateToSubmit()
      } else if (e.key === 'Escape') {
        setIsAccessibilityModalOpen(false)
        setIsVoiceOpen(false)
        setIsContributeOpen(false)
        setIsAdminOpen(false)
        setSelectedEntry(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isAccessibilityModalOpen, setIsAccessibilityModalOpen, navigateToSubmit])

  // Convert HeritageEntry to HeritageItem for modal viewer
  const handleOpenHeritageDataEntry = (entry: HeritageEntry) => {
    const converted: HeritageItem = {
      id: parseInt(entry.id.replace(/\D/g, '')) || Math.floor(Math.random() * 1000),
      title: entry.title,
      original_name: entry.originalName,
      phonetic_pronunciation: entry.phonetic,
      category: entry.category,
      region: entry.region,
      sub_region: entry.country,
      geo_coordinates: `${entry.lat}, ${entry.lng}`,
      summary: entry.summary,
      detailed_explanation: entry.detailedText,
      instructions_or_remedy: entry.remedyOrProtocol,
      cultural_significance: entry.culturalSignificance,
      cultural_community: entry.custodians,
      preservation_status: entry.preservationStatus,
      source_citations: entry.citations,
      image_url: entry.imageUrl,
      tags: Array.isArray(entry.tags) ? entry.tags.join(', ') : entry.tags,
      is_featured: 1
    }
    setSelectedEntry(converted)
  }

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-background text-foreground flex flex-col justify-between selection:bg-primary/20 selection:text-foreground">
      {/* Route Animation Wrapper */}
      <div ref={pageContainerRef} className="w-full flex-1 flex flex-col justify-between">
        {route === 'map' ? (
          /* PAGE 2 — Heritage Map (route 'map') */
          <HeritageMap
            onNavigateHome={navigateToHome}
            onOpenEntryModal={handleOpenHeritageDataEntry}
          />
        ) : route === 'submit' ? (
          /* PAGE 3 — Dedicated Submit Wisdom Screen (route 'submit') */
          <SubmitScreen
            onNavigateHome={navigateToHome}
            onNavigateToMap={navigateToMap}
            onSuccess={() => {
              fetchHeritage({ limit: 50 }).then((res) => setAllItems(res.items))
            }}
          />
        ) : (
          /* PAGE 1 — Landing (route 'home') */
          <>
            {/* Cinematic Background Video with Parallax */}
            <VideoBackground />

            {/* Navigation Header */}
            <Navigation
              onNavigateToMap={navigateToMap}
              onNavigateToHome={navigateToHome}
              onNavigateToSubmit={navigateToSubmit}
              onOpenVoiceAssistant={() => setIsVoiceOpen(true)}
              onOpenContribute={navigateToSubmit}
              onOpenAdmin={() => setIsAdminOpen(true)}
            />

            {/* Main Content Sections */}
            <main className="flex-1 flex flex-col relative z-10">
              {/* Hero Section */}
              <HeroSection
                onExplore={navigateToMap}
                onOpenVoiceAssistant={() => setIsVoiceOpen(true)}
                onOpenContribute={navigateToSubmit}
              />

              {/* 3D Earth Feature Callout Card */}
              <section className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 my-6">
                <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-blue-950/70 via-card to-card border border-blue-500/30 shadow-2xl backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="space-y-2 text-center md:text-left">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-semibold uppercase tracking-wider">
                      <Compass className="w-3.5 h-3.5" /> Spatial Memory Matrix
                    </div>
                    <h3 className="font-serif text-2xl sm:text-4xl font-bold text-foreground">
                      Explore Living Knowledge on the 3D Blue Earth Globe
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl">
                      Traverse oceans and continents in interactive 3D. Zoom into Western Ghats, Ashanti, or the Australian Red Centre to unfold regional medicines, oral epics, and sacred rites.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
                    <button
                      type="button"
                      onClick={navigateToMap}
                      className="px-7 py-3.5 rounded-full bg-primary text-primary-foreground text-sm font-bold shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <Globe className="w-4 h-4" />
                      <span>Launch 3D Earth</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={navigateToSubmit}
                      className="px-6 py-3.5 rounded-full bg-muted/80 hover:bg-muted text-foreground border border-border text-sm font-semibold hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <PlusCircle className="w-4 h-4 text-primary" />
                      <span>Submit Lore</span>
                    </button>
                  </div>
                </div>
              </section>

              {/* Living Archive Explorer */}
              <ArchiveExplorer onOpenItem={(item) => setSelectedEntry(item)} />

              {/* Knowledge Graph DAG */}
              <KnowledgeGraphView />
            </main>

            {/* Cultural Footer */}
            <footer className="relative z-10 w-full border-t border-border bg-card/70 backdrop-blur-xl py-12 px-6 sm:px-12 mt-20">
              <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-xs text-muted-foreground">
                <div className="flex flex-col items-center md:items-start gap-2 text-center md:text-left">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-primary" />
                    <span className="font-serif text-lg font-bold text-foreground">
                      Smriti-Kosha (स्मृति-कोष)
                    </span>
                  </div>
                  <p className="max-w-md text-muted-foreground leading-relaxed">
                    Universal multi-parent living archive of indigenous medicine, oral folklore, and traditional knowledge.
                  </p>
                </div>

                <div className="flex flex-wrap justify-center items-center gap-6">
                  <button
                    onClick={navigateToMap}
                    className="hover:text-foreground transition-colors underline cursor-pointer"
                  >
                    3D Earth Memory Map
                  </button>
                  <button
                    onClick={navigateToSubmit}
                    className="hover:text-foreground transition-colors underline cursor-pointer"
                  >
                    Submit Screen & Voice Dictation
                  </button>
                  <button
                    onClick={() => setIsAccessibilityModalOpen(true)}
                    className="hover:text-foreground transition-colors underline cursor-pointer"
                  >
                    Accessibility Settings
                  </button>
                  <button
                    onClick={() => setIsVoiceOpen(true)}
                    className="hover:text-foreground transition-colors underline cursor-pointer"
                  >
                    Smriti Vani (Voice AI)
                  </button>
                  <button
                    onClick={() => setIsAdminOpen(true)}
                    className="hover:text-foreground transition-colors underline cursor-pointer"
                  >
                    Curator Moderation
                  </button>
                </div>

                <div className="text-center md:text-right font-mono text-[11px]">
                  <div>Preserved with Living Care</div>
                  <div className="text-primary mt-0.5">Universal Knowledge Archive • 2026</div>
                </div>
              </div>
            </footer>
          </>
        )}
      </div>

      {/* Shared Modals */}
      <AccessibilityModal />

      <VoiceAssistantModal
        isOpen={isVoiceOpen}
        onClose={() => setIsVoiceOpen(false)}
        onOpenItem={(item) => setSelectedEntry(item)}
      />

      <ContributionModal
        isOpen={isContributeOpen}
        onClose={() => setIsContributeOpen(false)}
        onSuccess={() => {
          fetchHeritage({ limit: 50 }).then((res) => setAllItems(res.items))
        }}
      />

      <AdminModerationModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        onPublishSuccess={() => {
          fetchHeritage({ limit: 50 }).then((res) => setAllItems(res.items))
        }}
      />

      <EntryDetailModal
        item={selectedEntry}
        onClose={() => setSelectedEntry(null)}
        onSelectRelated={(item) => setSelectedEntry(item)}
        allItems={allItems}
      />
    </div>
  )
}

export function App() {
  return (
    <AccessibilityProvider>
      <AppContent />
    </AccessibilityProvider>
  )
}

export default App
