import React, { useState, useEffect } from 'react'
import {
  Globe as GlobeIcon,
  Compass,
  MapPin,
  Sparkles,
  BookOpen,
  Volume2,
  Layers,
  ChevronRight,
  ArrowLeft,
  Search,
  CheckCircle2,
  RefreshCw,
  Eye
} from 'lucide-react'
import { Realistic3DGlobe, CULTURAL_REGIONS, GlobeMarker } from '@/components/Realistic3DGlobe'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import { HeritageItem, fetchHeritage } from '@/lib/api'
import { useAccessibility } from '@/context/AccessibilityContext'

interface HeritageMapPageProps {
  onBackToArchive: () => void
  onOpenItem: (item: HeritageItem) => void
}

export const HeritageMapPage: React.FC<HeritageMapPageProps> = ({
  onBackToArchive,
  onOpenItem
}) => {
  const { speakText, stopSpeech, isSpeaking, reducedMotion, bilingualScript } = useAccessibility()
  const [selectedRegion, setSelectedRegion] = useState<GlobeMarker>(CULTURAL_REGIONS[0])
  const [regionItems, setRegionItems] = useState<HeritageItem[]>([])
  const [activeCategoryTab, setActiveCategoryTab] = useState<string>('All')
  const [isLoading, setIsLoading] = useState(false)
  const [searchFilter, setSearchFilter] = useState('')
  const [viewMode, setViewMode] = useState<'3d-globe' | '2d-matrix'>('3d-globe')

  // Load heritage entries for the active selected region
  useEffect(() => {
    setIsLoading(true)
    fetchHeritage({
      region: selectedRegion.region,
      limit: 12
    }).then(res => {
      setRegionItems(res.items)
      setIsLoading(false)
    })
  }, [selectedRegion])

  const handleSelectRegion = (region: GlobeMarker) => {
    setSelectedRegion(region)
    setActiveCategoryTab('All')
  }

  const handleNarrateRegion = () => {
    if (isSpeaking) {
      stopSpeech()
    } else {
      const text = `${selectedRegion.name}, in ${selectedRegion.country}. ${selectedRegion.description}`
      speakText(text)
    }
  }

  // Filter items by category tab and search query
  const filteredItems = regionItems.filter(item => {
    if (activeCategoryTab !== 'All' && item.category !== activeCategoryTab) return false
    if (searchFilter.trim()) {
      const q = searchFilter.toLowerCase()
      return item.title.toLowerCase().includes(q) || item.summary.toLowerCase().includes(q)
    }
    return true
  })

  // Group items by category for the graph view
  const categoriesList = [
    'All',
    'Traditional Medicine',
    'Traditional Culture',
    'Folklores & Myths',
    'Regional History'
  ]

  return (
    <div className="relative min-h-screen w-full bg-background text-foreground flex flex-col justify-between selection:bg-amber-500/20">
      {/* Top Header Navigation Bar */}
      <header className="sticky top-0 z-30 w-full backdrop-blur-xl bg-background/85 border-b border-border px-6 sm:px-10 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onBackToArchive}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted/60 hover:bg-muted text-foreground text-xs font-semibold border border-border transition-all hover:scale-105 cursor-pointer shadow-sm"
          >
            <ArrowLeft className="w-4 h-4 text-primary" /> Back to Archive
          </button>

          <div className="hidden sm:flex items-center gap-2">
            <span className="font-serif text-xl font-bold text-foreground">
              3D Living Earth Matrix
            </span>
            <span className="text-[10px] uppercase font-mono tracking-widest text-primary bg-primary/10 px-2.5 py-0.5 rounded-full border border-primary/20">
              Spatial Graph View
            </span>
          </div>
        </div>

        {/* View Mode & Reset Controls */}
        <div className="flex items-center gap-3">
          <div className="flex items-center p-1 rounded-full bg-muted/50 border border-border">
            <button
              type="button"
              onClick={() => setViewMode('3d-globe')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                viewMode === '3d-globe'
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <GlobeIcon className="w-3.5 h-3.5" /> 3D Blue Earth
            </button>
            <button
              type="button"
              onClick={() => setViewMode('2d-matrix')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                viewMode === '2d-matrix'
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Layers className="w-3.5 h-3.5" /> Regional Matrix
            </button>
          </div>
        </div>
      </header>

      {/* Main Full-Screen Split Experience */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: 3D Blue Earth Globe Canvas */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="relative w-full h-[520px] sm:h-[580px] rounded-3xl bg-card border border-border overflow-hidden shadow-2xl backdrop-blur-2xl flex items-center justify-center">
            {viewMode === '3d-globe' ? (
              <ErrorBoundary fallbackTitle="3D Earth Visualizer">
                <Realistic3DGlobe
                  selectedRegionId={selectedRegion.id}
                  onSelectRegion={handleSelectRegion}
                  reducedMotion={reducedMotion}
                />
              </ErrorBoundary>
            ) : (
              /* 2D Geographic Grid */
              <div className="p-6 w-full h-full overflow-y-auto custom-scrollbar space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-border">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    All Preserved Cultural Ecosystems ({CULTURAL_REGIONS.length})
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {CULTURAL_REGIONS.map(reg => (
                    <button
                      key={reg.id}
                      type="button"
                      onClick={() => handleSelectRegion(reg)}
                      className={`p-4 rounded-2xl border text-left transition-all group ${
                        selectedRegion.id === reg.id
                          ? 'bg-primary/15 border-primary text-foreground ring-2 ring-primary/40'
                          : 'bg-muted/30 border-border text-muted-foreground hover:bg-muted/70 hover:text-foreground'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-primary">{reg.country}</span>
                        <span className="text-[10px] font-mono opacity-70">
                          {reg.lat.toFixed(1)}°, {reg.lng.toFixed(1)}°
                        </span>
                      </div>
                      <div className="font-serif text-base font-bold text-foreground mt-1 group-hover:text-primary transition-colors">
                        {reg.name}
                      </div>
                      <div className="text-xs text-muted-foreground line-clamp-2 mt-1">
                        {reg.description}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Floating Region Badges Ribbon on 3D Globe */}
            <div className="absolute top-4 left-4 right-4 flex items-center gap-1.5 overflow-x-auto pb-1 custom-scrollbar pointer-events-auto z-10">
              {CULTURAL_REGIONS.map(reg => (
                <button
                  key={reg.id}
                  type="button"
                  onClick={() => handleSelectRegion(reg)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap backdrop-blur-md border transition-all cursor-pointer ${
                    selectedRegion.id === reg.id
                      ? 'bg-primary text-primary-foreground border-primary shadow-lg scale-105 font-bold'
                      : 'bg-black/60 text-white/90 border-white/10 hover:bg-black/80'
                  }`}
                >
                  📍 {reg.name}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Guidance Card */}
          <div className="p-4 rounded-2xl bg-muted/20 border border-border flex items-center justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-primary" />
              Click any pin or badge to smoothly zoom the blue 3D Earth to that cultural habitat.
            </span>
            <button
              type="button"
              onClick={() => setSelectedRegion(CULTURAL_REGIONS[0])}
              className="text-xs text-primary font-medium hover:underline flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" /> Reset View
            </button>
          </div>
        </div>

        {/* Right Side: Selected Region Knowledge Graph & Lore Matrix */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          {/* Active Cultural Region Banner */}
          <div className="p-6 rounded-3xl bg-card border border-border shadow-2xl backdrop-blur-xl space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-primary/10 text-primary border border-primary/20">
                    {selectedRegion.country}
                  </span>
                  <span className="text-xs text-muted-foreground font-mono">
                    {selectedRegion.region}
                  </span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mt-1.5">
                  {selectedRegion.name}
                </h2>
              </div>

              {/* Read Aloud Button */}
              <button
                type="button"
                onClick={handleNarrateRegion}
                className={`p-2.5 rounded-full border transition-all cursor-pointer ${
                  isSpeaking
                    ? 'bg-primary text-primary-foreground border-primary animate-pulse'
                    : 'bg-muted/60 text-foreground border-border hover:bg-primary hover:text-primary-foreground'
                }`}
                title={isSpeaking ? 'Stop narration' : 'Listen to regional lore overview'}
                aria-label="Narrate regional overview"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {selectedRegion.description}
            </p>

            {/* Knowledge Domain Metrics Grid */}
            <div className="grid grid-cols-4 gap-2 pt-2 border-t border-border/80 text-center">
              <div className="p-2 rounded-xl bg-muted/40 border border-border/60">
                <div className="font-serif text-base font-bold text-foreground">
                  {selectedRegion.categorySummary.medicine}
                </div>
                <div className="text-[10px] text-emerald-400 uppercase font-semibold mt-0.5">Medicine</div>
              </div>
              <div className="p-2 rounded-xl bg-muted/40 border border-border/60">
                <div className="font-serif text-base font-bold text-foreground">
                  {selectedRegion.categorySummary.folklore}
                </div>
                <div className="text-[10px] text-amber-400 uppercase font-semibold mt-0.5">Folklore</div>
              </div>
              <div className="p-2 rounded-xl bg-muted/40 border border-border/60">
                <div className="font-serif text-base font-bold text-foreground">
                  {selectedRegion.categorySummary.culture}
                </div>
                <div className="text-[10px] text-rose-400 uppercase font-semibold mt-0.5">Culture</div>
              </div>
              <div className="p-2 rounded-xl bg-muted/40 border border-border/60">
                <div className="font-serif text-base font-bold text-foreground">
                  {selectedRegion.categorySummary.history}
                </div>
                <div className="text-[10px] text-blue-400 uppercase font-semibold mt-0.5">History</div>
              </div>
            </div>
          </div>

          {/* Category Filter Pills & Search */}
          <div className="space-y-3">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 custom-scrollbar">
              {categoriesList.map(cat => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategoryTab(cat)}
                  className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-all border ${
                    activeCategoryTab === cat
                      ? 'bg-primary text-primary-foreground border-primary shadow-sm font-semibold'
                      : 'bg-muted/30 border-border text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Quick search input */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
              <input
                type="text"
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                placeholder={`Search lore & remedies in ${selectedRegion.name}...`}
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-card border border-border text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          {/* Lore Items List */}
          <div className="space-y-3 max-h-[460px] overflow-y-auto custom-scrollbar pr-1">
            {isLoading ? (
              <div className="p-8 text-center text-xs text-muted-foreground animate-pulse">
                Unfolding regional knowledge graph...
              </div>
            ) : filteredItems.length > 0 ? (
              filteredItems.map(item => (
                <div
                  key={item.id}
                  onClick={() => onOpenItem(item)}
                  className="p-4 rounded-2xl bg-card border border-border hover:border-primary/50 hover:bg-muted/40 transition-all cursor-pointer group shadow-md"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-primary/10 text-primary border border-primary/20">
                          {item.category}
                        </span>
                        <span className="text-[11px] text-muted-foreground truncate">
                          {item.sub_region || item.region}
                        </span>
                      </div>
                      <h4 className="font-serif text-base font-bold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                        {item.title}
                      </h4>
                      {bilingualScript && item.original_name && (
                        <div className="text-xs font-serif text-primary/90 mt-0.5 line-clamp-1">
                          {item.original_name}
                        </div>
                      )}
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>

                    {item.image_url && (
                      <img
                        src={item.image_url}
                        alt={item.title}
                        className="w-16 h-16 rounded-xl object-cover border border-border flex-shrink-0 group-hover:scale-105 transition-transform"
                      />
                    )}
                  </div>

                  <div className="mt-3 pt-2 border-t border-border/60 flex items-center justify-between text-xs text-primary font-medium">
                    <span>Inspect Record #{item.id}</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-xs text-muted-foreground bg-muted/20 rounded-2xl border border-border">
                No entries match the active search or category filter in {selectedRegion.name}.
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
