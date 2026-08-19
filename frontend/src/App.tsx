import React, { useState, useEffect, useRef, useCallback } from 'react'
import gsap from 'gsap'
import { AccessibilityProvider, useAccessibility } from '@/context/AccessibilityContext'
import { VideoBackground } from '@/components/VideoBackground'
import { Navigation } from '@/components/Navigation'
import { HeroSection } from '@/components/HeroSection'
import { ArchiveExplorer } from '@/components/ArchiveExplorer'
import { HeritageMap } from '@/components/HeritageMap'
import { SubmitScreen } from '@/components/SubmitScreen'
import { SimpleView } from '@/components/SimpleView'
import { FloatingGlobeWidget } from '@/components/FloatingGlobeWidget'
import { FloatingSimpleWidget } from '@/components/FloatingSimpleWidget'
import { AccessibilityModal } from '@/components/AccessibilityModal'
import { VoiceAssistantModal } from '@/components/VoiceAssistantModal'
import { AdminModerationModal } from '@/components/AdminModerationModal'
import { EntryDetailModal } from '@/components/EntryDetailModal'
import { HeritageItem, fetchHeritage } from '@/lib/api'
import { HeritageEntry, getDeletedEntryIds, subscribeToDataChanges } from '@/data'
import { Sparkles, Heart } from 'lucide-react'

type RouteState = 'home' | 'stories' | 'map' | 'submit'

function AppContent() {
  const { isAccessibilityModalOpen, setIsAccessibilityModalOpen, uiMode } = useAccessibility()
  const pageContainerRef = useRef<HTMLDivElement>(null)

  // Route State ('home' | 'stories' | 'map' | 'submit')
  const [route, setRoute] = useState<RouteState>(() => {
    const isMap = window.location.pathname === '/heritage-map' || window.location.hash === '#map'
    const isStories = window.location.pathname === '/stories' || window.location.hash === '#stories'
    const isSubmit = window.location.pathname === '/submit' || window.location.hash === '#submit'
    if (isMap) return 'map'
    if (isStories) return 'stories'
    if (isSubmit) return 'submit'
    return 'home'
  })

  // Modals state
  const [isVoiceOpen, setIsVoiceOpen] = useState(false)
  const [isAdminOpen, setIsAdminOpen] = useState(false)
  const [selectedEntry, setSelectedEntry] = useState<HeritageItem | null>(null)
  const [allItems, setAllItems] = useState<HeritageItem[]>([])

  const loadAllItems = useCallback(() => {
    fetchHeritage({ limit: 50 }).then((res) => {
      const deleted = getDeletedEntryIds()
      const filtered = (res.items || []).filter((item) => {
        if (deleted.has(String(item.id)) || deleted.has(`entry-custom-${item.id}`)) return false
        if ((item.title || '').trim().toLowerCase() === 'rand') return false
        return true
      })
      setAllItems(filtered)
    })
  }, [])

  useEffect(() => {
    loadAllItems()
    return subscribeToDataChanges(() => {
      loadAllItems()
    })
  }, [loadAllItems])

  // Sync route with browser history & hashchange
  useEffect(() => {
    const syncRouteFromLocation = () => {
      const isMap = window.location.pathname === '/heritage-map' || window.location.hash === '#map'
      const isStories = window.location.pathname === '/stories' || window.location.hash === '#stories'
      const isSubmit = window.location.pathname === '/submit' || window.location.hash === '#submit'
      if (isMap) setRoute('map')
      else if (isStories) setRoute('stories')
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
        } else if (nextRoute === 'stories') {
          window.history.pushState(null, '', '#stories')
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
        duration: 0.4,
        ease: 'power2.inOut',
        onComplete: () => {
          // 2. Swap Route & Update URL
          setRoute(nextRoute)
          if (nextRoute === 'map') {
            window.history.pushState(null, '', '#map')
          } else if (nextRoute === 'stories') {
            window.history.pushState(null, '', '#stories')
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
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
      )
    },
    [route]
  )

  const navigateToMap = () => performRouteTransition('map')
  const navigateToHome = () => performRouteTransition('home')
  const navigateToStories = () => performRouteTransition('stories')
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
      } else if (e.altKey && (e.key === 'g' || e.key === 'G')) {
        e.preventDefault()
        navigateToMap()
      } else if (e.key === 'Escape') {
        setIsAccessibilityModalOpen(false)
        setIsVoiceOpen(false)
        setIsAdminOpen(false)
        setSelectedEntry(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isAccessibilityModalOpen, setIsAccessibilityModalOpen, navigateToSubmit, navigateToMap])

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
      submission_count: entry.submissionCount || 1,
      tags: Array.isArray(entry.tags) ? entry.tags.join(', ') : entry.tags,
      is_featured: 1
    }
    setSelectedEntry(converted)
  }

  // If user selected "Simple one" UI Mode, render the clean, accessible simple interface
  if (uiMode === 'simple') {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <SimpleView
          onOpenAccessibility={() => setIsAccessibilityModalOpen(true)}
          onOpenModeration={() => setIsAdminOpen(true)}
          onOpenEntryModal={handleOpenHeritageDataEntry}
        />

        {/* Global Modals */}
        <AccessibilityModal />

        <VoiceAssistantModal
          isOpen={isVoiceOpen}
          onClose={() => setIsVoiceOpen(false)}
          onOpenItem={(item: HeritageItem) => setSelectedEntry(item)}
        />

        <AdminModerationModal
          isOpen={isAdminOpen}
          onClose={() => setIsAdminOpen(false)}
          onPublishSuccess={() => {
            fetchHeritage({ limit: 50 }).then((res) => setAllItems(res.items))
          }}
        />

        {selectedEntry && (
          <EntryDetailModal
            item={selectedEntry}
            onClose={() => setSelectedEntry(null)}
            onSelectRelated={(related: HeritageItem) => setSelectedEntry(related)}
            allItems={allItems}
          />
        )}
      </div>
    )
  }

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-background text-foreground flex flex-col justify-between selection:bg-primary/20 selection:text-foreground">
      {/* Route Animation Wrapper */}
      <div ref={pageContainerRef} className="w-full flex-1 flex flex-col justify-between">
        {route === 'map' ? (
          /* PAGE 3 — 3D Earth Globe with Synchronized Side Accordion (route 'map') */
          <HeritageMap
            onNavigateHome={navigateToHome}
            onNavigateToStories={navigateToStories}
            onOpenEntryModal={handleOpenHeritageDataEntry}
          />
        ) : route === 'stories' ? (
          /* PAGE 2 — Dedicated Stories, Traditions & Folklore Archive (route 'stories') */
          <>
            <VideoBackground />
            <Navigation
              onNavigateToHome={navigateToHome}
              onNavigateToStories={navigateToStories}
              onNavigateToSubmit={navigateToSubmit}
              onOpenVoiceAssistant={() => setIsVoiceOpen(true)}
              onOpenAdmin={() => setIsAdminOpen(true)}
            />
            <main className="flex-1 flex flex-col relative z-10 pt-4">
              <ArchiveExplorer onOpenItem={(item) => setSelectedEntry(item)} />
            </main>
            <Footer onNavigateToStories={navigateToStories} onNavigateToSubmit={navigateToSubmit} />
          </>
        ) : route === 'submit' ? (
          /* PAGE 4 — Speaker Submission & Dictation Ingestion Flow (route 'submit') */
          <SubmitScreen
            onNavigateHome={navigateToHome}
            onNavigateToMap={navigateToMap}
            onSuccess={() => {
              fetchHeritage({ limit: 50 }).then((res) => setAllItems(res.items))
            }}
          />
        ) : (
          /* PAGE 1 — Clean Landing Hero Page (route 'home') */
          <>
            {/* Cinematic Background Video */}
            <VideoBackground />

            {/* Navigation Header */}
            <Navigation
              onNavigateToHome={navigateToHome}
              onNavigateToStories={navigateToStories}
              onNavigateToSubmit={navigateToSubmit}
              onOpenVoiceAssistant={() => setIsVoiceOpen(true)}
              onOpenAdmin={() => setIsAdminOpen(true)}
            />

            {/* Main Landing Hero (Clean, uncluttered, with 2 CTA buttons: Join as Speaker & Join as Listener) */}
            <main className="flex-1 flex flex-col relative z-10">
              <HeroSection
                onJoinAsSpeaker={navigateToSubmit}
                onJoinAsListener={navigateToStories}
                onOpenVoiceAssistant={() => setIsVoiceOpen(true)}
              />
            </main>

            <Footer onNavigateToStories={navigateToStories} onNavigateToSubmit={navigateToSubmit} />
          </>
        )}
      </div>

      {/* Floating 3D Globe Circle Widget for Quick Exploration */}
      <FloatingGlobeWidget onOpenGlobe={navigateToMap} />

      {/* Floating Simple Mode Circle Widget for Instant Exploration */}
      <FloatingSimpleWidget />

      {/* Global Modals */}
      <AccessibilityModal />

      <VoiceAssistantModal
        isOpen={isVoiceOpen}
        onClose={() => setIsVoiceOpen(false)}
        onOpenItem={(item: HeritageItem) => setSelectedEntry(item)}
      />

      <AdminModerationModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        onPublishSuccess={() => {
          fetchHeritage({ limit: 50 }).then((res) => setAllItems(res.items))
        }}
      />

      {selectedEntry && (
        <EntryDetailModal
          item={selectedEntry}
          onClose={() => setSelectedEntry(null)}
          onSelectRelated={(related: HeritageItem) => setSelectedEntry(related)}
          allItems={allItems}
        />
      )}
    </div>
  )
}

function Footer({
  onNavigateToStories,
  onNavigateToSubmit
}: {
  onNavigateToStories?: () => void
  onNavigateToSubmit?: () => void
}) {
  return (
    <footer id="about" className="relative z-10 border-t border-border/80 bg-card/60 backdrop-blur-xl py-12 px-6 sm:px-12 mt-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold font-serif text-sm">
            स्मृ
          </div>
          <div>
            <div className="font-serif font-bold text-foreground tracking-wide text-sm sm:text-base">
              SmritiKosha
            </div>
            <div className="text-xs text-muted-foreground">
              Universal Living Cultural Repository & Oral Lineage Preservation
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6 text-xs text-muted-foreground">
          <button
            type="button"
            onClick={onNavigateToStories}
            className="hover:text-foreground transition-colors cursor-pointer"
          >
            Folklore & Traditions
          </button>
          <button
            type="button"
            onClick={onNavigateToSubmit}
            className="hover:text-foreground transition-colors cursor-pointer"
          >
            Submit Oral Lore
          </button>
          <a
            href="https://ich.unesco.org"
            target="_blank"
            rel="noreferrer"
            className="hover:text-foreground transition-colors"
          >
            UNESCO ICH Protocols
          </a>
        </div>

        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <span>Preserving human memory with</span>
          <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 animate-pulse inline mx-0.5" />
          <span>for generations</span>
        </div>
      </div>
    </footer>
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
