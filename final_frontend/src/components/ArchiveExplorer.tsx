import React, { useState, useEffect } from 'react'
import { Search, Filter, Volume2, Sparkles, MapPin, Grid, List, ChevronLeft, ChevronRight, RefreshCw, X, Shield, BookOpen, Clock, CheckCircle2 } from 'lucide-react'
import { HeritageItem, fetchHeritage, fetchTaxonomy } from '@/lib/api'
import { useAccessibility } from '@/context/AccessibilityContext'

interface ArchiveExplorerProps {
  onOpenItem: (item: HeritageItem) => void
  initialCategory?: string
  initialRegion?: string
}

export const ArchiveExplorer: React.FC<ArchiveExplorerProps> = ({
  onOpenItem,
  initialCategory = 'All',
  initialRegion = 'All'
}) => {
  const { speakText, stopSpeech, isSpeaking, bilingualScript } = useAccessibility()
  const [items, setItems] = useState<HeritageItem[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [isLoading, setIsLoading] = useState(false)

  // Filters
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [selectedRegion, setSelectedRegion] = useState(initialRegion)
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'verified' | 'to-be-verified'>('all')
  const [featuredOnly, setFeaturedOnly] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  // Taxonomies
  const [categories, setCategories] = useState<string[]>([
    "All",
    "Traditional Medicine",
    "Traditional Culture",
    "Folklores & Myths",
    "Regional History",
    "Traditional Cuisine"
  ])
  const [regions, setRegions] = useState<string[]>([
    "All",
    "South Asia",
    "East Asia",
    "West Africa",
    "Native America",
    "Oceania & Australia",
    "Europe & Nordic",
    "Latin America & Andes",
    "Middle East & North Africa"
  ])

  // Stop narration on unmount
  useEffect(() => {
    return () => {
      stopSpeech()
    }
  }, [stopSpeech])

  // Sync if initial props change
  useEffect(() => {
    if (initialCategory) setSelectedCategory(initialCategory)
  }, [initialCategory])

  useEffect(() => {
    if (initialRegion) setSelectedRegion(initialRegion)
  }, [initialRegion])

  // Load taxonomy categories & regions
  useEffect(() => {
    fetchTaxonomy().then(tax => {
      if (tax.categories && tax.categories.length > 0) {
        setCategories(["All", ...tax.categories.filter((c, i, arr) => arr.indexOf(c) === i)])
      }
      if (tax.regions && tax.regions.length > 0) {
        setRegions(["All", ...tax.regions.filter((r, i, arr) => arr.indexOf(r) === i)])
      }
    })
  }, [])

  // Load heritage items on query change
  useEffect(() => {
    let active = true
    setIsLoading(true)

    const timer = setTimeout(() => {
      fetchHeritage({
        search: searchTerm.trim() || undefined,
        category: selectedCategory !== 'All' ? selectedCategory : undefined,
        region: selectedRegion !== 'All' ? selectedRegion : undefined,
        featured: featuredOnly ? true : undefined,
        status: selectedStatus !== 'all' ? selectedStatus : undefined,
        page,
        limit: 12
      }).then(res => {
        if (!active) return
        setItems(res.items)
        setTotal(res.total)
        setTotalPages(res.totalPages)
        setIsLoading(false)
      })
    }, 150)

    return () => {
      active = false
      clearTimeout(timer)
    }
  }, [searchTerm, selectedCategory, selectedRegion, featuredOnly, selectedStatus, page])

  const handleClearFilters = () => {
    stopSpeech()
    setSearchTerm('')
    setSelectedCategory('All')
    setSelectedRegion('All')
    setSelectedStatus('all')
    setFeaturedOnly(false)
    setPage(1)
  }

  const handleAudioNarrate = (e: React.MouseEvent, item: HeritageItem) => {
    e.stopPropagation()
    if (isSpeaking) {
      stopSpeech()
    } else {
      speakText(`${item.title}. ${item.summary}`)
    }
  }

  const handleOpenRecord = (item: HeritageItem) => {
    stopSpeech()
    onOpenItem(item)
  }

  const isToBeVerified = (status?: string) => {
    if (!status) return false
    const s = status.toLowerCase()
    return s.includes('to-be') || s.includes('pending') || s.includes('community')
  }

  return (
    <section id="stories" className="relative z-10 w-full py-20 px-6 sm:px-12 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 border-b border-border pb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider mb-3">
            <BookOpen className="w-3.5 h-3.5" /> Living Oral & Traditional Knowledge Index
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-foreground">
            Search the Universal Archive
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mt-2 font-light">
            Explore centuries of verified ancient manuscripts alongside community oral lore marked as to-be verified.
          </p>
        </div>

        {/* View mode toggle & total badge */}
        <div className="flex items-center gap-4 self-start md:self-auto">
          <span className="text-xs font-mono text-muted-foreground bg-muted/60 px-3 py-1.5 rounded-full border border-border">
            {total} records preserved
          </span>
          <div className="flex items-center p-1 rounded-lg bg-muted/60 border border-border">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-md text-xs transition-colors cursor-pointer ${viewMode === 'grid' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
              aria-label="Grid view"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-md text-xs transition-colors cursor-pointer ${viewMode === 'list' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
              aria-label="List view"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div className="space-y-4 mb-10">
        {/* Main Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => { setSearchTerm(e.target.value); setPage(1); }}
            placeholder="Search by folklore title, herbal ingredient, deity, village, or keyword (e.g. Tulsi, Anansi, Siddha, Dreamtime)..."
            className="w-full pl-12 pr-10 py-4 rounded-2xl bg-card border border-border text-foreground placeholder:text-muted-foreground text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-primary shadow-lg transition-all"
          />
          {searchTerm && (
            <button
              onClick={() => { setSearchTerm(''); setPage(1); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Verification Status Filter Tabs */}
        <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-muted/40 border border-border max-w-xl">
          <button
            type="button"
            onClick={() => { stopSpeech(); setSelectedStatus('all'); setPage(1); }}
            className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer text-center ${
              selectedStatus === 'all'
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            All Lore ({total})
          </button>
          <button
            type="button"
            onClick={() => { stopSpeech(); setSelectedStatus('verified'); setPage(1); }}
            className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer text-center flex items-center justify-center gap-1 ${
              selectedStatus === 'verified'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Shield className="w-3.5 h-3.5 text-emerald-300" /> Verified Ancient
          </button>
          <button
            type="button"
            onClick={() => { stopSpeech(); setSelectedStatus('to-be-verified'); setPage(1); }}
            className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer text-center flex items-center justify-center gap-1 ${
              selectedStatus === 'to-be-verified'
                ? 'bg-amber-500 text-black shadow-sm font-bold'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Clock className="w-3.5 h-3.5 text-amber-300" /> To-be Verified
          </button>
        </div>

        {/* Filter Pills: Category */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 custom-scrollbar">
          <span className="text-xs font-semibold uppercase text-muted-foreground whitespace-nowrap mr-1 flex items-center gap-1">
            <Filter className="w-3 h-3 text-primary" /> Category:
          </span>
          {categories.map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => { stopSpeech(); setSelectedCategory(cat); setPage(1); }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-primary text-primary-foreground border-primary shadow-md font-bold'
                  : 'bg-muted/30 border-border text-muted-foreground hover:bg-muted/70 hover:text-foreground'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Filter Row: Region Dropdown & Featured Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold uppercase text-muted-foreground flex items-center gap-1">
              <MapPin className="w-3 h-3 text-primary" /> Region:
            </span>
            <select
              value={selectedRegion}
              onChange={(e) => { stopSpeech(); setSelectedRegion(e.target.value); setPage(1); }}
              className="px-3 py-1.5 rounded-xl bg-card border border-border text-foreground text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
            >
              {regions.map(r => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => { stopSpeech(); setFeaturedOnly(!featuredOnly); setPage(1); }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                featuredOnly
                  ? 'bg-primary/20 border-primary text-foreground font-bold'
                  : 'bg-muted/20 border-border text-muted-foreground hover:text-foreground'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-primary" /> Featured Gems
            </button>

            {(searchTerm || selectedCategory !== 'All' || selectedRegion !== 'All' || selectedStatus !== 'all' || featuredOnly) && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="text-xs text-muted-foreground hover:text-primary transition-colors underline flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" /> Reset Filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Content Feed */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="h-64 rounded-2xl bg-muted/30 border border-border" />
          ))}
        </div>
      ) : items.length > 0 ? (
        viewMode === 'grid' ? (
          /* Grid View */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map(item => {
              const pending = isToBeVerified(item.preservation_status)
              return (
                <article
                  key={item.id}
                  onClick={() => handleOpenRecord(item)}
                  className={`group relative bg-card border rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 cursor-pointer ${
                    pending
                      ? 'border-amber-500/50 hover:border-amber-500 ring-1 ring-amber-500/20'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  {/* Thumbnail Image */}
                  <div className="relative h-44 w-full overflow-hidden bg-muted/60">
                    {item.image_url ? (
                      <img
                        src={item.image_url}
                        alt={item.accessible_alt_text || item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          ;(e.target as HTMLElement).style.display = 'none'
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-muted text-muted-foreground text-xs font-mono">
                        [Archival Record #{item.id}]
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-80" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-black/60 backdrop-blur-md text-white border border-white/20">
                          {item.category}
                        </span>
                        {pending ? (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-black shadow-sm flex items-center gap-1">
                            <Clock className="w-3 h-3" /> To-be Verified
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-950/80 text-emerald-300 border border-emerald-500/40">
                            Verified
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={(e) => handleAudioNarrate(e, item)}
                        className="p-1.5 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/20 hover:bg-primary hover:text-primary-foreground transition-all cursor-pointer flex-shrink-0"
                        title="Read lore aloud"
                        aria-label="Narrate story"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1.5">
                        <MapPin className="w-3 h-3 text-primary flex-shrink-0" />
                        <span className="truncate">{item.sub_region || item.region}</span>
                      </div>

                      <h3 className="font-serif text-lg font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                        {item.title}
                      </h3>

                      {bilingualScript && item.original_name && (
                        <div className="text-xs font-serif text-primary/90 mt-1 line-clamp-1">
                          {item.original_name}
                        </div>
                      )}

                      <p className="text-xs sm:text-sm text-muted-foreground mt-2 line-clamp-3 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>

                    {/* Card Footer */}
                    <div className="mt-4 pt-3 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                      <span className="font-mono text-[11px] opacity-75">
                        {pending ? 'Community Lore' : item.date_of_origin || 'Ancient Era'}
                      </span>
                      <span className="font-medium text-primary group-hover:underline">Read Record →</span>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          /* List View */
          <div className="space-y-3">
            {items.map(item => {
              const pending = isToBeVerified(item.preservation_status)
              return (
                <article
                  key={item.id}
                  onClick={() => handleOpenRecord(item)}
                  className={`group p-4 rounded-2xl bg-card border hover:border-primary/50 hover:bg-muted/30 transition-all cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                    pending ? 'border-amber-500/50 ring-1 ring-amber-500/20' : 'border-border'
                  }`}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-primary/10 text-primary border border-primary/20">
                        {item.category}
                      </span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-primary" /> {item.sub_region || item.region}
                      </span>
                      {pending ? (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500 text-black font-bold flex items-center gap-1">
                          <Clock className="w-3 h-3" /> To-be Verified
                        </span>
                      ) : (
                        <span className="text-[11px] text-emerald-400 font-medium hidden md:inline">
                          • {item.preservation_status || 'Verified'}
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif text-base sm:text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                      {item.title} {bilingualScript && item.original_name ? `(${item.original_name})` : ''}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground line-clamp-1 mt-0.5">
                      {item.summary}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={(e) => handleAudioNarrate(e, item)}
                      className="p-2 rounded-lg border border-border bg-muted/60 text-foreground hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
                      title="Narrate"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-medium hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      Explore
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        )
      ) : (
        /* Empty State */
        <div className="p-12 text-center bg-card border border-border rounded-3xl space-y-4">
          <BookOpen className="w-12 h-12 text-muted-foreground mx-auto opacity-50" />
          <h3 className="text-lg font-serif font-bold text-foreground">No Knowledge Records Found</h3>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            We couldn't find matches for &ldquo;{searchTerm}&rdquo; with the active filters. Try searching for broader terms or reset filters.
          </p>
          <button
            type="button"
            onClick={handleClearFilters}
            className="px-6 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 cursor-pointer"
          >
            Clear All Filters
          </button>
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="mt-12 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => { stopSpeech(); setPage(p => Math.max(1, p - 1)); }}
            disabled={page === 1}
            className="flex items-center gap-1 px-4 py-2 rounded-xl border border-border bg-card text-foreground disabled:opacity-40 disabled:cursor-not-allowed hover:bg-muted text-xs font-medium transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" /> Previous
          </button>

          <span className="text-xs font-mono text-muted-foreground px-3">
            Page {page} of {totalPages}
          </span>

          <button
            type="button"
            onClick={() => { stopSpeech(); setPage(p => Math.min(totalPages, p + 1)); }}
            disabled={page === totalPages}
            className="flex items-center gap-1 px-4 py-2 rounded-xl border border-border bg-card text-foreground disabled:opacity-40 disabled:cursor-not-allowed hover:bg-muted text-xs font-medium transition-colors cursor-pointer"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  )
}

export default ArchiveExplorer
