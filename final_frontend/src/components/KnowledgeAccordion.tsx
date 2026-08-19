import React, { useState, useMemo } from 'react'
import {
  ChevronDown,
  Volume2,
  BookOpen,
  Compass,
  Leaf,
  Scroll,
  Landmark,
  Flame,
  Search,
  Globe as GlobeIcon,
  ExternalLink,
  MapPin
} from 'lucide-react'
import {
  CONTINENTS_DATA,
  ContinentData,
  RegionData,
  HeritageEntry,
  PillarCategory,
  getAllHeritageEntries,
  subscribeToDataChanges,
  getDeletedEntryIds
} from '@/data'
import { useAccessibility } from '@/context/AccessibilityContext'
import { translateHeritageEntry, subscribeToTranslations } from '@/utils/storyTranslations'

interface KnowledgeAccordionProps {
  selectedContinentId?: string | null
  selectedRegionId?: string | null
  onSelectContinent?: (continentId: string) => void
  onSelectRegion?: (region: RegionData) => void
  onSelectEntry?: (entry: HeritageEntry) => void
  onFlyToCoordinates?: (lat: number, lng: number) => void
}

export const KnowledgeAccordion: React.FC<KnowledgeAccordionProps> = ({
  selectedContinentId,
  selectedRegionId,
  onSelectContinent,
  onSelectRegion,
  onSelectEntry,
  onFlyToCoordinates
}) => {
  const { speakText, stopSpeech, isSpeaking, language } = useAccessibility()
  const [activeContinent, setActiveContinent] = useState<string>(selectedContinentId || 'asia')
  const [expandedRegion, setExpandedRegion] = useState<string | null>(
    selectedRegionId || 'south_asia'
  )
  const [expandedPillar, setExpandedPillar] = useState<string | null>('medicine')
  const [expandedEntryId, setExpandedEntryId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [transTick, setTransTick] = useState(0)
  const [dataChangeTick, setDataChangeTick] = useState(0)

  // Subscribe to live background auto-translation completions
  React.useEffect(() => {
    return subscribeToTranslations(() => {
      setTransTick((prev) => prev + 1)
    })
  }, [])

  // Subscribe to live database deletions and modifications
  React.useEffect(() => {
    return subscribeToDataChanges(() => {
      setDataChangeTick((prev) => prev + 1)
    })
  }, [])

  // Keep active continent in sync if parent changes it
  React.useEffect(() => {
    if (selectedContinentId && selectedContinentId !== activeContinent) {
      setActiveContinent(selectedContinentId)
    }
  }, [selectedContinentId, activeContinent])

  // Keep expanded region in sync if parent changes it
  React.useEffect(() => {
    if (selectedRegionId && selectedRegionId !== expandedRegion) {
      setExpandedRegion(selectedRegionId)
    }
  }, [selectedRegionId, expandedRegion])

  const allEntries = useMemo(() => getAllHeritageEntries(), [dataChangeTick, transTick])

  // Filtered entries if search query is active
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return null
    const q = searchQuery.toLowerCase()
    return allEntries.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        (e.originalName && e.originalName.toLowerCase().includes(q)) ||
        e.country.toLowerCase().includes(q) ||
        e.region.toLowerCase().includes(q) ||
        (e.continent && e.continent.toLowerCase().includes(q)) ||
        e.category.toLowerCase().includes(q) ||
        e.summary.toLowerCase().includes(q) ||
        e.tags.some((t: string) => t.toLowerCase().includes(q))
    )
  }, [allEntries, searchQuery])

  const currentContinentData: ContinentData | undefined = CONTINENTS_DATA[activeContinent]

  const handleContinentClick = (contId: string) => {
    stopSpeech()
    setActiveContinent(contId)
    const cont = CONTINENTS_DATA[contId]
    if (cont) {
      const firstRegionKey = Object.keys(cont.regions)[0]
      setExpandedRegion(firstRegionKey)
      setExpandedPillar('medicine')
      if (onSelectContinent) onSelectContinent(contId)
      if (onFlyToCoordinates) onFlyToCoordinates(cont.lat, cont.lng)
    }
  }

  const handleRegionClick = (region: RegionData) => {
    stopSpeech()
    setExpandedRegion(expandedRegion === region.id ? null : region.id)
    if (onSelectRegion) onSelectRegion(region)
    if (onFlyToCoordinates) onFlyToCoordinates(region.lat, region.lng)
  }

  const handleNarration = (e: React.MouseEvent, entry: HeritageEntry) => {
    e.stopPropagation()
    if (isSpeaking) {
      stopSpeech()
    } else {
      const textToRead = `${entry.title}. ${
        entry.phonetic ? `Pronounced: ${entry.phonetic}.` : ''
      } From ${entry.region}, ${entry.country}. ${entry.summary}. ${
        entry.remedyOrProtocol ? `Preparation protocol: ${entry.remedyOrProtocol}` : ''
      } ${entry.culturalSignificance ? `Cultural significance: ${entry.culturalSignificance}` : ''}`
      speakText(textToRead, language)
    }
  }

  return (
    <div className="w-full h-full flex flex-col bg-stone-950/95 text-stone-100 rounded-2xl border border-amber-500/20 backdrop-blur-xl overflow-hidden shadow-2xl">
      {/* 1. Header & Global Search */}
      <div className="p-4 border-b border-stone-800 bg-gradient-to-b from-stone-900/90 to-stone-950/90">
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <GlobeIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-serif font-bold text-amber-200 tracking-wide">
                Universal Heritage Archive
              </h2>
              <p className="text-xs text-stone-400">
                Continent & Regional Cultural Accordion
              </p>
            </div>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono">
            {allEntries.length} Verified Treatises
          </span>
        </div>

        {/* Search input */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search folklore, natural remedies, monuments, or traditions..."
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-stone-900/80 border border-stone-700/60 text-stone-200 placeholder-stone-500 focus:outline-none focus:border-amber-500/60 transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400 hover:text-stone-200"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* 2. Continent Selector Tabs (When not searching) */}
      {!searchQuery && (
        <div className="p-2 border-b border-stone-800/80 bg-stone-950 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {Object.values(CONTINENTS_DATA).map((cont) => {
            const isActive = activeContinent === cont.id
            return (
              <button
                key={cont.id}
                onClick={() => handleContinentClick(cont.id)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm shadow-amber-500/10'
                    : 'bg-stone-900/50 text-stone-400 hover:text-stone-200 hover:bg-stone-800/60 border border-stone-800'
                }`}
              >
                <span className="text-sm">{cont.flagIcon}</span>
                <span>{cont.name}</span>
              </button>
            )
          })}
        </div>
      )}

      {/* 3. Main Accordion Content Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {/* If Search Results are active */}
        {searchResults ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-stone-400 mb-2">
              <span>Found {searchResults.length} matching heritage records</span>
            </div>
            {searchResults.length === 0 ? (
              <div className="text-center py-12 text-stone-500 text-xs">
                No matching folklore, remedies, or traditions found for "{searchQuery}".
              </div>
            ) : (
              searchResults.map((entry) => (
                <HeritageEntryCard
                  key={entry.id}
                  entry={entry}
                  isExpanded={expandedEntryId === entry.id}
                  onToggleExpand={() =>
                    setExpandedEntryId(expandedEntryId === entry.id ? null : entry.id)
                  }
                  onSelectEntry={onSelectEntry}
                  onFlyToCoordinates={onFlyToCoordinates}
                  onNarration={handleNarration}
                  isSpeaking={isSpeaking}
                />
              ))
            )}
          </div>
        ) : (
          /* Normal Hierarchical Continent -> Cultural Region -> 4 Pillars */
          currentContinentData && (
            <div className="space-y-4">
              {/* Continent Overview Banner */}
              <div className="p-3.5 rounded-xl bg-gradient-to-r from-amber-500/10 via-stone-900 to-stone-900 border border-amber-500/20">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg">{currentContinentData.flagIcon}</span>
                  <h3 className="text-sm font-serif font-bold text-amber-200">
                    {currentContinentData.name} Cultural Sphere
                  </h3>
                </div>
                <p className="text-xs text-stone-300 leading-relaxed">
                  {currentContinentData.overview}
                </p>
              </div>

              {/* Cultural Regions Accordion */}
              <div className="space-y-3">
                {Object.values(currentContinentData.regions).map((region) => {
                  const isRegionExpanded = expandedRegion === region.id
                  const totalRegionEntries =
                    region.entries.folklore.length +
                    region.entries.medicine.length +
                    region.entries.traditions.length +
                    region.entries.history.length

                  return (
                    <div
                      key={region.id}
                      className="rounded-xl border border-stone-800/80 bg-stone-900/40 overflow-hidden transition-all"
                    >
                      {/* Region Header */}
                      <button
                        onClick={() => handleRegionClick(region)}
                        className="w-full p-3.5 flex items-center justify-between text-left hover:bg-stone-800/40 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-2 h-2 rounded-full bg-amber-400 shadow-sm shadow-amber-400/50" />
                          <div>
                            <div className="text-xs font-semibold text-stone-100 flex items-center gap-2">
                              {region.name}
                              <span className="text-[10px] text-amber-400/80 font-normal">
                                ({totalRegionEntries} items)
                              </span>
                            </div>
                            <div className="text-[11px] text-stone-400 line-clamp-1">
                              {region.countries.join(', ')}
                            </div>
                          </div>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-stone-400 transition-transform duration-200 ${
                            isRegionExpanded ? 'rotate-180 text-amber-300' : ''
                          }`}
                        />
                      </button>

                      {/* Region Expanded Body: 4 Pillars */}
                      {isRegionExpanded && (
                        <div className="p-3 border-t border-stone-800/60 bg-stone-950/60 space-y-3">
                          <p className="text-xs text-stone-300 italic mb-3 px-1">
                            "{region.description}"
                          </p>

                          {/* 4 Pillars Tabs/Accordions inside this Region */}
                          <div className="space-y-2.5">
                            {/* Pillar 1: Traditional Medicine */}
                            {region.entries.medicine.length > 0 && (
                              <PillarSection
                                id="medicine"
                                title="Indigenous Medical Treatises & Natural Remedies"
                                icon={<Leaf className="w-4 h-4 text-emerald-400" />}
                                color="border-emerald-500/30 bg-emerald-500/5 text-emerald-300"
                                badgeColor="bg-emerald-500/20 text-emerald-300"
                                entries={region.entries.medicine}
                                isExpanded={expandedPillar === 'medicine'}
                                onToggle={() =>
                                  setExpandedPillar(
                                    expandedPillar === 'medicine' ? null : 'medicine'
                                  )
                                }
                                expandedEntryId={expandedEntryId}
                                onToggleEntry={(id) =>
                                  setExpandedEntryId(expandedEntryId === id ? null : id)
                                }
                                onSelectEntry={onSelectEntry}
                                onFlyToCoordinates={onFlyToCoordinates}
                                onNarration={handleNarration}
                                isSpeaking={isSpeaking}
                              />
                            )}

                            {/* Pillar 2: Folklore & Myths */}
                            {region.entries.folklore.length > 0 && (
                              <PillarSection
                                id="folklore"
                                title="Oral Folklore, Creation Epics & Mythos"
                                icon={<Scroll className="w-4 h-4 text-amber-400" />}
                                color="border-amber-500/30 bg-amber-500/5 text-amber-300"
                                badgeColor="bg-amber-500/20 text-amber-300"
                                entries={region.entries.folklore}
                                isExpanded={expandedPillar === 'folklore'}
                                onToggle={() =>
                                  setExpandedPillar(
                                    expandedPillar === 'folklore' ? null : 'folklore'
                                  )
                                }
                                expandedEntryId={expandedEntryId}
                                onToggleEntry={(id) =>
                                  setExpandedEntryId(expandedEntryId === id ? null : id)
                                }
                                onSelectEntry={onSelectEntry}
                                onFlyToCoordinates={onFlyToCoordinates}
                                onNarration={handleNarration}
                                isSpeaking={isSpeaking}
                              />
                            )}

                            {/* Pillar 3: Traditional Culture */}
                            {region.entries.traditions.length > 0 && (
                              <PillarSection
                                id="traditions"
                                title="Sacred Traditions, Rites & Living Culture"
                                icon={<Flame className="w-4 h-4 text-rose-400" />}
                                color="border-rose-500/30 bg-rose-500/5 text-rose-300"
                                badgeColor="bg-rose-500/20 text-rose-300"
                                entries={region.entries.traditions}
                                isExpanded={expandedPillar === 'traditions'}
                                onToggle={() =>
                                  setExpandedPillar(
                                    expandedPillar === 'traditions' ? null : 'traditions'
                                  )
                                }
                                expandedEntryId={expandedEntryId}
                                onToggleEntry={(id) =>
                                  setExpandedEntryId(expandedEntryId === id ? null : id)
                                }
                                onSelectEntry={onSelectEntry}
                                onFlyToCoordinates={onFlyToCoordinates}
                                onNarration={handleNarration}
                                isSpeaking={isSpeaking}
                              />
                            )}

                            {/* Pillar 4: Regional History & Monuments */}
                            {region.entries.history.length > 0 && (
                              <PillarSection
                                id="history"
                                title="Regional History, Dynasties & Monuments"
                                icon={<Landmark className="w-4 h-4 text-sky-400" />}
                                color="border-sky-500/30 bg-sky-500/5 text-sky-300"
                                badgeColor="bg-sky-500/20 text-sky-300"
                                entries={region.entries.history}
                                isExpanded={expandedPillar === 'history'}
                                onToggle={() =>
                                  setExpandedPillar(
                                    expandedPillar === 'history' ? null : 'history'
                                  )
                                }
                                expandedEntryId={expandedEntryId}
                                onToggleEntry={(id) =>
                                  setExpandedEntryId(expandedEntryId === id ? null : id)
                                }
                                onSelectEntry={onSelectEntry}
                                onFlyToCoordinates={onFlyToCoordinates}
                                onNarration={handleNarration}
                                isSpeaking={isSpeaking}
                              />
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )
        )}
      </div>
    </div>
  )
}

// Subcomponent: Pillar Section inside a region
interface PillarSectionProps {
  id: string
  title: string
  icon: React.ReactNode
  color: string
  badgeColor: string
  entries: HeritageEntry[]
  isExpanded: boolean
  onToggle: () => void
  expandedEntryId: string | null
  onToggleEntry: (id: string) => void
  onSelectEntry?: (entry: HeritageEntry) => void
  onFlyToCoordinates?: (lat: number, lng: number) => void
  onNarration: (e: React.MouseEvent, entry: HeritageEntry) => void
  isSpeaking: boolean
}

const PillarSection: React.FC<PillarSectionProps> = ({
  title,
  icon,
  color,
  badgeColor,
  entries,
  isExpanded,
  onToggle,
  expandedEntryId,
  onToggleEntry,
  onSelectEntry,
  onFlyToCoordinates,
  onNarration,
  isSpeaking
}) => {
  return (
    <div className={`rounded-xl border ${color} overflow-hidden`}>
      <button
        onClick={onToggle}
        className="w-full p-2.5 flex items-center justify-between text-left hover:bg-white/5 transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-2">
          {icon}
          <span className="text-xs font-serif font-medium">{title}</span>
          <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${badgeColor}`}>
            {entries.length}
          </span>
        </div>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${
            isExpanded ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isExpanded && (
        <div className="p-2 space-y-2 border-t border-stone-800/40 bg-stone-950/80">
          {entries
            .filter((entry) => {
              const deleted = getDeletedEntryIds()
              if (deleted.has(String(entry.id)) || deleted.has(`entry-custom-${entry.id}`)) return false
              const titleLower = (entry.title || '').trim().toLowerCase()
              if (titleLower === 'rand') return false
              return true
            })
            .map((entry) => (
              <HeritageEntryCard
                key={entry.id}
                entry={entry}
                isExpanded={expandedEntryId === entry.id}
                onToggleExpand={() => onToggleEntry(entry.id)}
                onSelectEntry={onSelectEntry}
                onFlyToCoordinates={onFlyToCoordinates}
                onNarration={onNarration}
                isSpeaking={isSpeaking}
              />
            ))}
        </div>
      )}
    </div>
  )
}

// Subcomponent: Rich Heritage Entry Card
interface HeritageEntryCardProps {
  entry: HeritageEntry
  isExpanded: boolean
  onToggleExpand: () => void
  onSelectEntry?: (entry: HeritageEntry) => void
  onFlyToCoordinates?: (lat: number, lng: number) => void
  onNarration: (e: React.MouseEvent, entry: HeritageEntry) => void
  isSpeaking: boolean
}

const HeritageEntryCard: React.FC<HeritageEntryCardProps> = ({
  entry,
  isExpanded,
  onToggleExpand,
  onSelectEntry,
  onFlyToCoordinates,
  onNarration,
  isSpeaking
}) => {
  const { language, t } = useAccessibility()
  const displayEntry = useMemo(() => translateHeritageEntry(entry, language), [entry, language])

  const getCategoryColor = (cat: PillarCategory) => {
    switch (cat) {
      case 'Traditional Medicine':
        return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30'
      case 'Folklores & Myths':
        return 'text-amber-400 bg-amber-500/10 border-amber-500/30'
      case 'Traditional Culture':
        return 'text-rose-400 bg-rose-500/10 border-rose-500/30'
      case 'Regional History':
        return 'text-sky-400 bg-sky-500/10 border-sky-500/30'
    }
  }

  return (
    <div
      className={`rounded-xl border transition-all duration-200 overflow-hidden ${
        isExpanded
          ? 'bg-stone-900 border-amber-500/40 shadow-lg shadow-black/40'
          : 'bg-stone-900/50 border-stone-800 hover:border-stone-700 hover:bg-stone-900/80'
      }`}
    >
      {/* Header Bar */}
      <div
        onClick={onToggleExpand}
        className="p-3 cursor-pointer flex items-start justify-between gap-2"
      >
        <div className="space-y-1 flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`text-[10px] px-2 py-0.5 rounded-full border font-mono ${getCategoryColor(
                displayEntry.category
              )}`}
            >
              {displayEntry.category}
            </span>
            <span className="text-[10px] text-stone-400 flex items-center gap-1">
              <MapPin className="w-2.5 h-2.5 text-amber-400/80" />
              {displayEntry.country} ({displayEntry.region})
            </span>
          </div>

          <h4 className="text-xs font-serif font-bold text-stone-100 leading-snug">
            {displayEntry.title}
          </h4>

          {displayEntry.originalName && (
            <p className="text-[11px] text-amber-300/90 font-serif">
              {displayEntry.originalName}{' '}
              {displayEntry.phonetic && (
                <span className="text-[10px] text-stone-400 font-sans">
                  [{displayEntry.phonetic}]
                </span>
              )}
            </p>
          )}

          <p className="text-[11px] text-stone-300 line-clamp-2 leading-relaxed">
            {displayEntry.summary}
          </p>
        </div>

        {/* Action button */}
        <div className="flex items-center gap-1.5 flex-shrink-0 pt-1">
          <button
            onClick={(e) => onNarration(e, displayEntry)}
            title="Listen to pronunciation & lore"
            className="p-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 transition-colors cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5" />
          </button>
          <ChevronDown
            className={`w-4 h-4 text-stone-400 transition-transform duration-200 ${
              isExpanded ? 'rotate-180 text-amber-300' : ''
            }`}
          />
        </div>
      </div>

      {/* Expanded Detailed Accordion Drawer */}
      {isExpanded && (
        <div className="p-3.5 border-t border-stone-800 bg-stone-950/90 space-y-3 text-xs text-stone-200">
          {/* Detailed Treatise text */}
          <div>
            <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">
              Comprehensive Treatise & Mythos
            </span>
            <p className="mt-1 text-stone-300 leading-relaxed text-[11px]">
              {displayEntry.detailedText}
            </p>
          </div>

          {/* Natural Remedy / Protocol Box (For Medicine or Rites) */}
          {displayEntry.remedyOrProtocol && (
            <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-500/30">
              <div className="flex items-center gap-1.5 text-emerald-400 font-semibold text-[11px] mb-1">
                <Leaf className="w-3 h-3" />
                <span>
                  {t(
                    'preparation_protocol',
                    'Preparation Protocol & Traditional Natural Application'
                  )}
                </span>
              </div>
              <p className="text-[11px] text-stone-300 whitespace-pre-line leading-relaxed">
                {displayEntry.remedyOrProtocol}
              </p>
            </div>
          )}

          {/* Cultural Significance & Custodians */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
            {displayEntry.culturalSignificance && (
              <div className="p-2 rounded-lg bg-stone-900/80 border border-stone-800">
                <span className="text-[10px] text-amber-400/90 uppercase font-bold block mb-0.5">
                  {t('cultural_significance', 'Cultural Significance')}
                </span>
                <span className="text-stone-300 leading-relaxed">
                  {displayEntry.culturalSignificance}
                </span>
              </div>
            )}
            {displayEntry.custodians && (
              <div className="p-2 rounded-lg bg-stone-900/80 border border-stone-800">
                <span className="text-[10px] text-amber-400/90 uppercase font-bold block mb-0.5">
                  {t('custodians', 'Living Custodians')}
                </span>
                <span className="text-stone-300">{displayEntry.custodians}</span>
                {displayEntry.preservationStatus && (
                  <span className="block text-[10px] text-emerald-400 mt-1 font-mono">
                    ✓ {displayEntry.preservationStatus}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Citations & Scholarly References */}
          {displayEntry.citations && (
            <div className="text-[10px] text-stone-400 border-t border-stone-800 pt-2 flex items-start gap-1">
              <BookOpen className="w-3 h-3 text-amber-400/80 flex-shrink-0 mt-0.5" />
              <span>
                <strong className="text-stone-300">
                  {t('scholarly_citations', 'Scholarly Citations')}:
                </strong>{' '}
                {displayEntry.citations}
              </span>
            </div>
          )}

          {/* Tags & Action Bar */}
          <div className="pt-2 border-t border-stone-800 flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-1 flex-wrap">
              {displayEntry.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="text-[9px] px-1.5 py-0.5 rounded bg-stone-800 text-stone-400 font-mono"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2">
              {onFlyToCoordinates && (
                <button
                  onClick={() => onFlyToCoordinates(displayEntry.lat, displayEntry.lng)}
                  className="flex items-center gap-1 text-[11px] text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
                >
                  <Compass className="w-3 h-3" />
                  <span>Locate on 3D Globe</span>
                </button>
              )}
              {onSelectEntry && (
                <button
                  onClick={() => onSelectEntry(displayEntry)}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-[11px] font-medium transition-colors cursor-pointer"
                >
                  <span>Full View</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default KnowledgeAccordion
