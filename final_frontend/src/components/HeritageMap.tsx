import React, { useState, useEffect, useCallback } from 'react'
import {
  Globe as GlobeIcon,
  Compass,
  ArrowLeft,
  Sparkles,
  RefreshCw,
  Volume2
} from 'lucide-react'
import { EarthGlobe } from '@/components/EarthGlobe'
import { KnowledgeAccordion } from '@/components/KnowledgeAccordion'
import { InfoPanel } from '@/components/InfoPanel'
import { COUNTRIES_DATA, CountryHeritageData, HeritageEntry, RegionData } from '@/data'
import { useAccessibility } from '@/context/AccessibilityContext'

interface HeritageMapProps {
  onNavigateHome: () => void
  onNavigateToStories?: () => void
  onOpenEntryModal?: (entry: HeritageEntry) => void
}

export const HeritageMap: React.FC<HeritageMapProps> = ({
  onNavigateHome,
  onNavigateToStories,
  onOpenEntryModal
}) => {
  const { speakText, stopSpeech, isSpeaking } = useAccessibility()
  const [selectedCountry, setSelectedCountry] = useState<CountryHeritageData | null>(
    (COUNTRIES_DATA['India'] as CountryHeritageData) || (Object.values(COUNTRIES_DATA)[0] as CountryHeritageData)
  )
  const [selectedEntry, setSelectedEntry] = useState<HeritageEntry | null>(null)
  const [selectedContinentId, setSelectedContinentId] = useState<string | null>('asia')
  const [selectedRegionId, setSelectedRegionId] = useState<string | null>('south_asia')

  // Stop narration on unmount
  useEffect(() => {
    return () => {
      stopSpeech()
    }
  }, [stopSpeech])

  const handleNavigateHome = useCallback(() => {
    stopSpeech()
    onNavigateHome()
  }, [stopSpeech, onNavigateHome])

  // Select country: Smoothly zooms 3D globe AND highlights in accordion
  const handleSelectCountry = (country: CountryHeritageData) => {
    stopSpeech()
    setSelectedCountry(country)
    setSelectedEntry(null)
  }

  // Select entry: opens info panel and triggers modal
  const handleSelectEntry = (entry: HeritageEntry) => {
    stopSpeech()
    setSelectedEntry(entry)
    if (onOpenEntryModal) onOpenEntryModal(entry)
  }

  // Reset to global overview
  const handleResetGlobe = () => {
    stopSpeech()
    setSelectedCountry(null)
    setSelectedEntry(null)
  }

  // Fly to coordinates
  const handleFlyToCoords = (lat: number, lng: number) => {
    const list = Object.values(COUNTRIES_DATA) as CountryHeritageData[]
    const matched = list.find(
      (c: CountryHeritageData) => Math.abs(c.lat - lat) < 6 && Math.abs(c.lng - lng) < 6
    )
    if (matched) {
      setSelectedCountry(matched)
    }
  }

  const handleSelectRegion = (region: RegionData) => {
    setSelectedRegionId(region.id)
    handleFlyToCoords(region.lat, region.lng)
  }

  // Spoken voice narration
  const handleQuickNarrate = () => {
    if (isSpeaking) {
      stopSpeech()
    } else if (selectedEntry) {
      speakText(`${selectedEntry.title}. ${selectedEntry.summary}. ${selectedEntry.detailedText}`)
    } else if (selectedCountry) {
      speakText(
        `${selectedCountry.name}, located in ${selectedCountry.region}. ${selectedCountry.overview}. Preserving authentic traditions and oral epics.`
      )
    } else {
      speakText(
        'Smriti Kosha Interactive 3D Earth. Choose any beacon or region to rotate the globe and explore its authentic folklore, natural medicine, and traditions.'
      )
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(196,145,58,0.15),rgba(255,255,255,0))]" />

      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={handleNavigateHome}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border bg-card/60 hover:bg-card text-foreground text-xs font-medium transition-all shadow-sm cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-primary" />
              <span>Back Home</span>
            </button>
            <div className="h-4 w-px bg-border hidden sm:block" />
            <div className="flex items-center gap-2">
              <Compass className="w-5 h-5 text-primary animate-pulse" />
              <span className="font-serif font-bold text-sm tracking-wide text-primary">
                Universal Heritage Globe & Accordion Archive
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleQuickNarrate}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                isSpeaking
                  ? 'bg-amber-500 text-stone-950 border-amber-400 animate-pulse font-bold'
                  : 'bg-primary/10 border-primary/30 text-primary hover:bg-primary/20'
              }`}
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>{isSpeaking ? 'Stop Audio' : 'Voice Assistant'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Grid View: 3D Earth Globe on Left + 3-Tier Regional Knowledge Accordion on Right */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: 3D Photorealistic Earth Globe */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="relative w-full h-[580px] rounded-3xl bg-black/90 border border-border overflow-hidden shadow-2xl backdrop-blur-xl">
              <EarthGlobe
                selectedCountry={selectedCountry}
                onSelectCountry={handleSelectCountry}
                className="w-full h-full"
              />

              {/* Active Country HUD */}
              {selectedCountry && (
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2.5 bg-black/80 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/15 shadow-xl pointer-events-auto">
                  <span className="text-xl">{selectedCountry.flag}</span>
                  <div>
                    <div className="text-sm font-bold text-white font-serif">{selectedCountry.name}</div>
                    <div className="text-[10px] text-amber-400 font-mono">
                      {selectedCountry.lat.toFixed(2)}°N, {selectedCountry.lng.toFixed(2)}°E • {selectedCountry.capital}
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom Instructions HUD */}
              <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-auto bg-black/70 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/10 text-[11px] text-white/90 font-mono">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Click beacons to explore cultural regions & synchronize accordion</span>
                </div>
                <button
                  type="button"
                  onClick={handleResetGlobe}
                  className="flex items-center gap-1 px-3 py-1 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer text-[10px]"
                >
                  <RefreshCw className="w-3 h-3 text-primary" /> Global Reset
                </button>
              </div>
            </div>

            {/* Status Info */}
            <div className="p-3.5 rounded-2xl bg-card/50 border border-border flex items-center justify-between text-xs text-muted-foreground">
              <span className="flex items-center gap-2">
                <GlobeIcon className="w-4 h-4 text-primary" />
                Photorealistic 3D Spatial Spherical Matrix
              </span>
              <span className="font-mono text-[11px] text-primary font-bold">
                {selectedCountry ? `${selectedCountry.name} Selected` : 'World Overview'}
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Knowledge Accordion (Continent -> Cultural Region -> 4 Pillars) */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {selectedEntry ? (
              <InfoPanel
                entry={selectedEntry}
                onClose={() => {
                  stopSpeech()
                  setSelectedEntry(null)
                }}
                onSelectRelated={handleSelectEntry}
              />
            ) : (
              <KnowledgeAccordion
                selectedContinentId={selectedContinentId}
                selectedRegionId={selectedRegionId}
                onSelectContinent={setSelectedContinentId}
                onSelectRegion={handleSelectRegion}
                onSelectEntry={handleSelectEntry}
                onFlyToCoordinates={handleFlyToCoords}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default HeritageMap
