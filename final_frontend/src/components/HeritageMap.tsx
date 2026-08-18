import React, { useState, useMemo, useEffect, useCallback } from 'react'
import {
  Globe as GlobeIcon,
  Compass,
  ArrowLeft,
  Network,
  Layers,
  Sparkles,
  RefreshCw,
  Search,
  Volume2,
  BookOpen,
  Filter,
  CheckCircle2,
  ChevronRight,
  Maximize2
} from 'lucide-react'
import { EarthGlobe } from '@/components/EarthGlobe'
import { HeritageGraph } from '@/components/HeritageGraph'
import { CountryPanel } from '@/components/CountryPanel'
import { InfoPanel } from '@/components/InfoPanel'
import { COUNTRIES_DATA, CountryHeritageData, HeritageEntry } from '@/data'
import { useAccessibility } from '@/context/AccessibilityContext'

interface HeritageMapProps {
  onNavigateHome: () => void
  onOpenEntryModal?: (entry: HeritageEntry) => void
}

export const HeritageMap: React.FC<HeritageMapProps> = ({
  onNavigateHome,
  onOpenEntryModal
}) => {
  const { speakText, stopSpeech, isSpeaking } = useAccessibility()
  const [selectedCountry, setSelectedCountry] = useState<CountryHeritageData | null>(
    COUNTRIES_DATA['India'] || Object.values(COUNTRIES_DATA)[0]
  )
  const [selectedEntry, setSelectedEntry] = useState<HeritageEntry | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeRightTab, setActiveRightTab] = useState<'graph' | 'overview'>('graph')
  const [layoutMode, setLayoutMode] = useState<'split' | 'globe-only' | 'graph-only'>('split')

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

  // List of all countries
  const countriesList = useMemo(() => Object.values(COUNTRIES_DATA), [])

  // Filtered countries based on search
  const filteredCountries = useMemo(() => {
    if (!searchQuery.trim()) return countriesList
    const q = searchQuery.toLowerCase()
    return countriesList.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.region.toLowerCase().includes(q) ||
        c.featuredEntries.some(
          (e) =>
            e.title.toLowerCase().includes(q) ||
            e.category.toLowerCase().includes(q) ||
            e.tags.some((t) => t.toLowerCase().includes(q))
        )
    )
  }, [countriesList, searchQuery])

  // Select country: Smoothly zooms 3D globe AND opens knowledge graph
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

  // Spoken voice narration
  const handleQuickNarrate = () => {
    if (isSpeaking) {
      stopSpeech()
    } else if (selectedEntry) {
      speakText(`${selectedEntry.title}. ${selectedEntry.summary}. ${selectedEntry.detailedText}`)
    } else if (selectedCountry) {
      speakText(
        `${selectedCountry.name}, located in ${selectedCountry.region}. ${selectedCountry.overview}. Preserving ${selectedCountry.stats.medicines} medicinal formulations, ${selectedCountry.stats.folklore} oral epics, and ${selectedCountry.stats.traditions} sacred rites.`
      )
    } else {
      speakText(
        'Smriti Kosha Interactive 3D Blue Earth. Choose any colored beacon or country tab to fly the globe to that region and unfold its knowledge graph of traditional medicines, folklore, and sacred culture.'
      )
    }
  }

  return (
    <div className="relative min-h-screen w-full bg-background text-foreground flex flex-col justify-between selection:bg-primary/20">
      {/* Top Header Navigation Bar */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-2xl bg-background/90 border-b border-border px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4 shadow-lg">
        {/* Left: Back to Home + Page Title */}
        <div className="flex items-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={handleNavigateHome}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted/70 hover:bg-muted text-foreground text-xs font-semibold border border-border transition-all hover:scale-105 cursor-pointer shadow-sm"
          >
            <ArrowLeft className="w-4 h-4 text-primary" /> Back to Home
          </button>

          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary">
              <Compass className="w-4 h-4" />
            </div>
            <div>
              <div className="font-serif text-lg sm:text-xl font-bold text-foreground leading-tight">
                Heritage Spatial Matrix
              </div>
              <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">
                NASA 3D Blue Earth • Synchronized Knowledge DAG
              </div>
            </div>
          </div>
        </div>

        {/* Center: Quick Search Bar */}
        <div className="relative flex-1 max-w-xs sm:max-w-sm min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search regions, lore, remedies..."
            className="w-full pl-9 pr-4 py-1.5 rounded-full bg-card border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary shadow-inner"
          />
        </div>

        {/* Right: Layout Switcher & Voice AI */}
        <div className="flex items-center gap-2.5">
          {/* Layout Mode Selector */}
          <div className="flex items-center p-1 rounded-full bg-muted/60 border border-border shadow-sm">
            <button
              type="button"
              onClick={() => {
                stopSpeech()
                setLayoutMode('split')
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                layoutMode === 'split'
                  ? 'bg-primary text-primary-foreground shadow-md font-bold'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              title="Synchronized Split View (3D Earth + Knowledge Graph)"
            >
              <Layers className="w-3.5 h-3.5" /> <span className="hidden md:inline">Split View</span>
            </button>
            <button
              type="button"
              onClick={() => {
                stopSpeech()
                setLayoutMode('globe-only')
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                layoutMode === 'globe-only'
                  ? 'bg-primary text-primary-foreground shadow-md font-bold'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              title="Focus 3D Earth Globe"
            >
              <GlobeIcon className="w-3.5 h-3.5" /> <span className="hidden md:inline">3D Earth</span>
            </button>
            <button
              type="button"
              onClick={() => {
                stopSpeech()
                setLayoutMode('graph-only')
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                layoutMode === 'graph-only'
                  ? 'bg-primary text-primary-foreground shadow-md font-bold'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              title="Focus Knowledge Graph DAG"
            >
              <Network className="w-3.5 h-3.5" /> <span className="hidden md:inline">Graph DAG</span>
            </button>
          </div>

          {/* Spoken Narration Button */}
          <button
            type="button"
            onClick={handleQuickNarrate}
            className={`p-2.5 rounded-full border transition-all cursor-pointer shadow-sm ${
              isSpeaking
                ? 'bg-primary text-primary-foreground border-primary animate-pulse'
                : 'bg-muted/70 text-foreground border-border hover:bg-primary hover:text-primary-foreground'
            }`}
            title={isSpeaking ? 'Stop voice narration' : 'Listen to lore overview'}
            aria-label="Audio narration"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Country Selection Ribbon Carousel */}
      <section className="w-full bg-card/60 backdrop-blur-md border-b border-border/80 px-4 sm:px-8 py-2.5 z-30">
        <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto pb-1 custom-scrollbar">
          <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap mr-1 flex items-center gap-1">
            <Compass className="w-3.5 h-3.5 text-primary" /> Preserved Habitats:
          </span>

          {filteredCountries.map((country) => {
            const isSelected = selectedCountry?.id === country.id
            return (
              <button
                key={country.id}
                type="button"
                onClick={() => handleSelectCountry(country)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border cursor-pointer ${
                  isSelected
                    ? 'bg-primary text-primary-foreground border-primary shadow-lg scale-105 font-bold ring-2 ring-primary/30'
                    : 'bg-muted/40 border-border/80 text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                <span className="text-base">{country.flag}</span>
                <span>{country.name}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                    isSelected ? 'bg-black/30 text-white' : 'bg-black/10 text-muted-foreground'
                  }`}
                >
                  {country.featuredEntries.length}
                </span>
              </button>
            )
          })}
        </div>
      </section>

      {/* Main Synchronized Workspace */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-6">
        {layoutMode === 'split' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: 3D Blue Earth Globe Canvas */}
            <div className="lg:col-span-6 flex flex-col gap-4">
              <div className="relative w-full h-[520px] sm:h-[600px] rounded-3xl bg-card border border-border overflow-hidden shadow-2xl backdrop-blur-2xl flex items-center justify-center">
                <EarthGlobe
                  selectedCountry={selectedCountry}
                  onSelectCountry={handleSelectCountry}
                />

                {/* Top Active Region Tag Overlay */}
                {selectedCountry && (
                  <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-black/75 backdrop-blur-md px-3.5 py-1.5 rounded-2xl border border-white/10 shadow-lg pointer-events-auto">
                    <span className="text-lg">{selectedCountry.flag}</span>
                    <div>
                      <div className="text-xs font-bold text-white font-serif">{selectedCountry.name}</div>
                      <div className="text-[9px] text-amber-400 font-mono">
                        {selectedCountry.lat.toFixed(2)}°N, {selectedCountry.lng.toFixed(2)}°E
                      </div>
                    </div>
                  </div>
                )}

                {/* Bottom Overlay Instructions HUD */}
                <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-auto bg-black/60 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10 text-[11px] text-white/90 font-mono">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>Click any beacon to zoom in & open knowledge DAG</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetGlobe}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer text-[10px]"
                  >
                    <RefreshCw className="w-3 h-3 text-primary" /> Global View
                  </button>
                </div>
              </div>

              {/* Quick Status Ribbon */}
              <div className="p-3.5 rounded-2xl bg-muted/30 border border-border flex items-center justify-between text-xs text-muted-foreground">
                <span className="flex items-center gap-2">
                  <GlobeIcon className="w-4 h-4 text-primary" />
                  NASA Blue Marble Photorealistic Cartography • 2048x1024
                </span>
                <span className="font-mono text-[11px] text-primary">
                  {selectedCountry ? `${selectedCountry.name} Active` : 'World View'}
                </span>
              </div>
            </div>

            {/* Right Column: Synchronized Knowledge Graph DAG + Lore Inspector */}
            <div className="lg:col-span-6 flex flex-col gap-4">
              {/* Right Panel View Toggle (Graph vs List Overview) */}
              <div className="flex items-center justify-between p-2 rounded-2xl bg-card border border-border shadow-sm">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      stopSpeech()
                      setActiveRightTab('graph')
                    }}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      activeRightTab === 'graph'
                        ? 'bg-primary text-primary-foreground shadow-md'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Network className="w-3.5 h-3.5" /> Regional Knowledge DAG
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      stopSpeech()
                      setActiveRightTab('overview')
                    }}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      activeRightTab === 'overview'
                        ? 'bg-primary text-primary-foreground shadow-md'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5" /> Preserved Lore & Remedies
                  </button>
                </div>

                {selectedCountry && (
                  <span className="text-[11px] font-mono text-muted-foreground px-2">
                    {selectedCountry.name}
                  </span>
                )}
              </div>

              {/* Right Panel Main View */}
              {selectedEntry ? (
                <InfoPanel
                  entry={selectedEntry}
                  onClose={() => {
                    stopSpeech()
                    setSelectedEntry(null)
                  }}
                  onSelectRelated={handleSelectEntry}
                />
              ) : selectedCountry ? (
                activeRightTab === 'graph' ? (
                  <div className="w-full h-[540px]">
                    <HeritageGraph
                      country={selectedCountry}
                      onSelectEntry={handleSelectEntry}
                    />
                  </div>
                ) : (
                  <CountryPanel
                    country={selectedCountry}
                    onSelectEntry={handleSelectEntry}
                  />
                )
              ) : (
                <div className="p-12 rounded-3xl bg-card border border-border text-center space-y-4 shadow-xl">
                  <Compass className="w-12 h-12 text-primary mx-auto opacity-80 animate-spin-slow" />
                  <h3 className="font-serif text-2xl font-bold text-foreground">
                    Universal Knowledge Navigator
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed">
                    Select any country from the top ribbon or click a glowing beacon on the 3D Blue Earth to zoom directly to that cultural habitat and open its interconnected knowledge DAG.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {layoutMode === 'globe-only' && (
          <div className="w-full h-[700px] rounded-3xl bg-card border border-border overflow-hidden shadow-2xl relative">
            <EarthGlobe
              selectedCountry={selectedCountry}
              onSelectCountry={handleSelectCountry}
            />

            {/* Floating Side Info Overlay */}
            {selectedCountry && (
              <div className="absolute top-6 right-6 w-80 max-h-[580px] overflow-y-auto custom-scrollbar z-20">
                <CountryPanel
                  country={selectedCountry}
                  onSelectEntry={handleSelectEntry}
                />
              </div>
            )}
          </div>
        )}

        {layoutMode === 'graph-only' && selectedCountry && (
          <div className="w-full h-[700px]">
            <HeritageGraph
              country={selectedCountry}
              onSelectEntry={handleSelectEntry}
            />
          </div>
        )}
      </main>
    </div>
  )
}

export default HeritageMap
