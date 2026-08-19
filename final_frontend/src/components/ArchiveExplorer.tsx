import React, { useState, useEffect, useMemo } from 'react'
import {
  Search,
  Volume2,
  Sparkles,
  MapPin,
  Grid,
  List,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  X,
  BookOpen
} from 'lucide-react'
import { HeritageItem, fetchHeritage, fetchTaxonomy } from '@/lib/api'
import { useAccessibility } from '@/context/AccessibilityContext'
import {
  translateHeritageEntry,
  subscribeToTranslations,
  DATE_TRANSLATIONS,
  REGION_TRANSLATIONS,
  CATEGORY_TRANSLATIONS
} from '@/utils/storyTranslations'
import { subscribeToDataChanges, getDeletedEntryIds } from '@/data'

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
  const { speakText, stopSpeech, isSpeaking, bilingualScript, language, t } = useAccessibility()
  const [items, setItems] = useState<HeritageItem[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [reloadTrigger, setReloadTrigger] = useState(0)

  // Filters
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [selectedRegion, setSelectedRegion] = useState(initialRegion)
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'verified' | 'to-be-verified'>('all')
  const [featuredOnly, setFeaturedOnly] = useState(false)
  const [sortBy, setSortBy] = useState<'default' | 'corroborated' | 'recent'>('default')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  // Taxonomies
  const [categories, setCategories] = useState<string[]>([
    'All',
    'Traditional Medicine',
    'Traditional Culture',
    'Folklores & Myths',
    'Regional History',
    'Traditional Cuisine'
  ])
  const [regions, setRegions] = useState<string[]>([
    'All',
    'South Asia',
    'East Asia',
    'West Africa',
    'Native America',
    'Oceania & Australia',
    'Europe & Nordic',
    'Latin America & Andes',
    'Middle East & North Africa'
  ])

  const [tick, setTick] = useState(0)

  // Subscribe to live background auto-translation completions
  useEffect(() => {
    return subscribeToTranslations(() => {
      setTick((prev) => prev + 1)
    })
  }, [])

  // Subscribe to living database deletions / modifications
  useEffect(() => {
    return subscribeToDataChanges(() => {
      setReloadTrigger((prev) => prev + 1)
    })
  }, [])

  // Stop narration on unmount
  useEffect(() => {
    return () => {
      stopSpeech()
    }
  }, [stopSpeech])

  // Sync if initial props change
  useEffect(() => {
    if (initialCategory) setSelectedCategory(initialCategory)
    if (initialRegion) setSelectedRegion(initialRegion)
  }, [initialCategory, initialRegion])

  // Fetch taxonomies from API
  useEffect(() => {
    fetchTaxonomy().then((tax) => {
      if (tax.categories && tax.categories.length > 0) {
        const uniqueCats = ['All', ...tax.categories.filter((c: string, i: number, arr: string[]) => arr.indexOf(c) === i)]
        setCategories(uniqueCats)
      }
      if (tax.regions && tax.regions.length > 0) {
        const uniqueRegs = ['All', ...tax.regions.filter((r: string, i: number, arr: string[]) => arr.indexOf(r) === i)]
        setRegions(uniqueRegs)
      }
    })
  }, [])

  // Main data fetching effect
  useEffect(() => {
    let active = true
    setIsLoading(true)

    const timer = setTimeout(() => {
      fetchHeritage({
        search: searchTerm || undefined,
        category: selectedCategory !== 'All' ? selectedCategory : undefined,
        region: selectedRegion !== 'All' ? selectedRegion : undefined,
        featured: featuredOnly ? true : undefined,
        status: selectedStatus !== 'all' ? selectedStatus : undefined,
        sortBy: sortBy !== 'default' ? sortBy : undefined,
        page,
        limit: 12
      }).then((res: { items: HeritageItem[]; total: number; totalPages: number }) => {
        if (!active) return
        setItems(res.items || [])
        setTotal(res.total || 0)
        setTotalPages(res.totalPages || 1)
        setIsLoading(false)
      })
    }, 200)

    return () => {
      active = false
      clearTimeout(timer)
    }
  }, [searchTerm, selectedCategory, selectedRegion, featuredOnly, selectedStatus, sortBy, page, reloadTrigger])

  const handleClearFilters = () => {
    stopSpeech()
    setSearchTerm('')
    setSelectedCategory('All')
    setSelectedRegion('All')
    setSelectedStatus('all')
    setFeaturedOnly(false)
    setSortBy('default')
    setPage(1)
  }

  // Translate story items to user's selected language
  const displayItems = useMemo(() => {
    const deletedIds = getDeletedEntryIds()
    return items
      .filter((item) => {
        if (deletedIds.has(String(item.id)) || deletedIds.has(`entry-custom-${item.id}`)) return false
        const titleLower = (item.title || '').trim().toLowerCase()
        if (titleLower === 'rand') return false
        return true
      })
      .map((item) => {
        const tagList = Array.isArray(item.tags)
          ? item.tags
          : typeof item.tags === 'string'
          ? (item.tags as string).split(',').map((s: string) => s.trim())
          : []

        const trans = translateHeritageEntry(
          {
            id: String(item.id),
            title: item.title,
            category: item.category as any,
            country: item.sub_region || item.region,
            region: item.region,
            lat: 0,
            lng: 0,
            summary: item.summary,
            detailedText: item.detailed_explanation || item.summary,
            tags: tagList
          },
          language
        )

        const localizedDate =
          DATE_TRANSLATIONS[language]?.[item.date_of_origin || ''] || item.date_of_origin

        return {
          ...item,
          title: trans.title,
          original_name: trans.originalName || item.original_name,
          summary: trans.summary,
          category: trans.category,
          sub_region: trans.country || trans.region || item.sub_region,
          region: trans.region || item.region,
          date_of_origin: localizedDate
        }
      })
  }, [items, language, tick, reloadTrigger])

  const handleAudioNarrate = (e: React.MouseEvent, item: any) => {
    e.stopPropagation()
    if (isSpeaking) {
      stopSpeech()
    } else {
      speakText(`${item.title}. ${item.summary}`, language)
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
    <section id="stories" className="relative z-10 w-full py-12 px-6 sm:px-12 max-w-7xl mx-auto flex flex-col gap-8">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border pb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Living Oral & Traditional Archive</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground tracking-tight">
            {t('nav_explore', 'Explore Memories')}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground mt-2 max-w-2xl font-light">
            Search verified medicinal manuscripts, regional folktales, and community folklore
            preserved across 6 continents.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-xs font-mono text-muted-foreground bg-card border border-border px-3 py-1.5 rounded-full">
            {total} {t('records_preserved', 'records preserved')}
          </div>
          <div className="flex items-center bg-card border border-border rounded-xl p-1">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
              title="Grid View"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
              title="List View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Search Input */}
        <div className="lg:col-span-5 relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value)
              setPage(1)
            }}
            placeholder={t('search_placeholder', 'Search by folklore title, herbal ingredient, deity, village...')}
            className="w-full pl-10 pr-10 py-3 rounded-2xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 shadow-inner"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Filter */}
        <div className="lg:col-span-3">
          <select
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value)
              setPage(1)
            }}
            className="w-full py-3 px-3.5 rounded-2xl bg-card border border-border text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 cursor-pointer shadow-inner"
          >
            {categories.map((c) => (
              <option key={c} value={c} className="bg-card text-foreground">
                {c === 'All' ? t('all_categories', 'All Categories') : (CATEGORY_TRANSLATIONS[language] as any)?.[c] || c}
              </option>
            ))}
          </select>
        </div>

        {/* Region Filter */}
        <div className="lg:col-span-2">
          <select
            value={selectedRegion}
            onChange={(e) => {
              setSelectedRegion(e.target.value)
              setPage(1)
            }}
            className="w-full py-3 px-3.5 rounded-2xl bg-card border border-border text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 cursor-pointer shadow-inner"
          >
            {regions.map((r) => (
              <option key={r} value={r} className="bg-card text-foreground">
                {r === 'All' ? t('all_regions', 'All Regions') : REGION_TRANSLATIONS[language]?.[r] || r}
              </option>
            ))}
          </select>
        </div>

        {/* Sort By Filter */}
        <div className="lg:col-span-2">
          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value as any)
              setPage(1)
            }}
            className="w-full py-3 px-3.5 rounded-2xl bg-card border border-border text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 cursor-pointer shadow-inner"
          >
            <option value="default">Default Order</option>
            <option value="corroborated">Highest Proofs</option>
            <option value="recent">Recently Added</option>
          </select>
        </div>
      </div>

      {/* Quick Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 custom-scrollbar">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => {
              setSelectedCategory(c)
              setPage(1)
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border cursor-pointer ${
              selectedCategory === c
                ? 'bg-primary text-primary-foreground border-primary shadow-sm scale-102'
                : 'bg-card/80 text-muted-foreground border-border hover:bg-muted hover:text-foreground'
            }`}
          >
            {c === 'All' ? t('all_categories', 'All Categories') : (CATEGORY_TRANSLATIONS[language] as any)?.[c] || c}
          </button>
        ))}

        <button
          type="button"
          onClick={() => {
            setFeaturedOnly((prev) => !prev)
            setPage(1)
          }}
          className={`flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border cursor-pointer ${
            featuredOnly
              ? 'bg-amber-500 text-stone-950 border-amber-500 font-bold shadow-sm'
              : 'bg-card/80 text-muted-foreground border-border hover:bg-muted hover:text-foreground'
          }`}
        >
          <Sparkles className="w-3 h-3 text-amber-400" />
          <span>{t('featured_gems', 'Curated Gems')}</span>
        </button>

        {(searchTerm || selectedCategory !== 'All' || selectedRegion !== 'All' || featuredOnly || sortBy !== 'default') && (
          <button
            type="button"
            onClick={handleClearFilters}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs text-primary hover:underline ml-auto whitespace-nowrap cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
            <span>{t('reset_filters', 'Reset All Filters')}</span>
          </button>
        )}
      </div>

      {/* Stories Results Display */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="h-80 rounded-2xl bg-card/60 border border-border" />
          ))}
        </div>
      ) : displayItems.length > 0 ? (
        viewMode === 'grid' ? (
          /* Grid View */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayItems.map((item) => {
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
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-black/70 backdrop-blur-md text-white border border-white/20">
                          {item.category}
                        </span>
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
                        <div className="text-xs font-serif text-amber-300/90 mt-1 line-clamp-1">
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
                        {pending ? t('to_be_verified', 'Community Lore') : item.date_of_origin || 'Living Lineage'}
                      </span>
                      <span className="font-medium text-primary group-hover:underline">
                        {t('read_record', 'Read Record →')}
                      </span>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          /* List View */
          <div className="space-y-3">
            {displayItems.map((item) => {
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
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-primary/10 text-primary border border-primary/20">
                        {item.category}
                      </span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-primary" /> {item.sub_region || item.region}
                      </span>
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
                      className="p-2 rounded-xl bg-muted hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
                      title="Audio narration"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                    <span className="text-xs font-semibold text-primary group-hover:translate-x-1 transition-transform">
                      {t('read_record', 'Read Record →')}
                    </span>
                  </div>
                </article>
              )
            })}
          </div>
        )
      ) : (
        /* Empty State */
        <div className="py-20 text-center border border-dashed border-border rounded-3xl p-8 space-y-4">
          <BookOpen className="w-12 h-12 text-muted-foreground mx-auto opacity-50" />
          <h3 className="font-serif text-xl font-bold text-foreground">No traditional records found</h3>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">
            Try adjusting your search keywords, switching categories, or resetting active filters.
          </p>
          <button
            type="button"
            onClick={handleClearFilters}
            className="px-6 py-2 rounded-full bg-primary text-primary-foreground text-xs font-bold shadow-md hover:scale-105 transition-all cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 pt-6 border-t border-border">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1))
              window.scrollTo({ top: 400, behavior: 'smooth' })
            }}
            className="flex items-center gap-1 px-4 py-2 rounded-xl bg-card border border-border text-xs font-medium text-foreground disabled:opacity-40 hover:bg-muted transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" /> Previous
          </button>

          <span className="text-xs font-mono text-muted-foreground px-2">
            Page {page} of {totalPages}
          </span>

          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1))
              window.scrollTo({ top: 400, behavior: 'smooth' })
            }}
            className="flex items-center gap-1 px-4 py-2 rounded-xl bg-card border border-border text-xs font-medium text-foreground disabled:opacity-40 hover:bg-muted transition-colors cursor-pointer"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  )
}

export default ArchiveExplorer
