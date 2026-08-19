import React, { useState, useEffect, useMemo } from 'react'
import {
  BookOpen,
  Volume2,
  Sparkles,
  MapPin,
  Search,
  Layers,
  Leaf,
  Scroll,
  Landmark,
  Compass,
  ArrowRight,
  RefreshCw,
  Eye,
  Sliders,
  Send,
  CheckCircle2,
  Globe,
  Sun,
  Moon,
  Coffee,
  X
} from 'lucide-react'
import {
  CONTINENTS_DATA,
  HeritageEntry,
  PillarCategory,
  getAllHeritageEntries,
  registerNewContribution,
  subscribeToDataChanges
} from '@/data'
import {
  useAccessibility,
  SUPPORTED_LANGUAGES,
  SupportedLanguage,
  EyeCareTheme
} from '@/context/AccessibilityContext'
import {
  translateHeritageEntry,
  CATEGORY_TRANSLATIONS,
  REGION_TRANSLATIONS,
  pretranslateSubmittedStory,
  subscribeToTranslations
} from '@/utils/dynamicTranslation'
import { SimpleMap } from '@/components/SimpleMap'

interface SimpleViewProps {
  onOpenAccessibility: () => void
  onOpenModeration?: () => void
  onOpenEntryModal?: (entry: HeritageEntry) => void
}

export const SimpleView: React.FC<SimpleViewProps> = ({
  onOpenAccessibility,
  onOpenModeration,
  onOpenEntryModal
}) => {
  const {
    eyeCareTheme,
    setEyeCareTheme,
    language,
    setLanguage,
    speakText,
    stopSpeech,
    isSpeaking,
    toggleUiMode,
    t
  } = useAccessibility()

  const [tick, setTick] = useState(0)
  const [dataChangeTick, setDataChangeTick] = useState(0)

  // Subscribe to live background auto-translation completions
  useEffect(() => {
    return subscribeToTranslations(() => {
      setTick((prev) => prev + 1)
    })
  }, [])

  // Subscribe to live database modifications and deletions
  useEffect(() => {
    return subscribeToDataChanges(() => {
      setDataChangeTick((prev) => prev + 1)
    })
  }, [])

  const [activeTab, setActiveTab] = useState<'stories' | 'map' | 'submit'>('stories')
  const [selectedCategory, setSelectedCategory] = useState<PillarCategory | 'All'>('All')
  const [selectedContinent, setSelectedContinent] = useState<string>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedEntryId, setExpandedEntryId] = useState<string | null>(null)

  // Submission Form State
  const [submitTitle, setSubmitTitle] = useState('')
  const [submitCategory, setSubmitCategory] = useState<PillarCategory>('Traditional Medicine')
  const [submitContinent, setSubmitContinent] = useState('asia')
  const [submitRegion, setSubmitRegion] = useState('South Asia')
  const [submitCountry, setSubmitCountry] = useState('')
  const [submitText, setSubmitText] = useState('')
  const [submitProtocol, setSubmitProtocol] = useState('')
  const [submitCustodians, setSubmitCustodians] = useState('')
  const [submissionSuccess, setSubmissionSuccess] = useState(false)

  const allEntries = useMemo(() => getAllHeritageEntries(), [dataChangeTick])

  // Translate entries to active language
  const translatedEntries = useMemo(() => {
    return allEntries.map((e) => translateHeritageEntry(e, language))
  }, [allEntries, language, tick, dataChangeTick])

  // Filtered entries
  const filteredEntries = useMemo(() => {
    return translatedEntries.filter((entry) => {
      // Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        const origCat = ((entry as any).originalCategory || entry.category || '').toLowerCase()
        const origReg = ((entry as any).originalRegion || entry.region || '').toLowerCase()
        const origCountry = ((entry as any).originalCountry || entry.country || '').toLowerCase()
        const matches =
          entry.title.toLowerCase().includes(q) ||
          entry.summary.toLowerCase().includes(q) ||
          entry.detailedText.toLowerCase().includes(q) ||
          entry.country.toLowerCase().includes(q) ||
          entry.region.toLowerCase().includes(q) ||
          origCat.includes(q) ||
          origReg.includes(q) ||
          origCountry.includes(q) ||
          (entry.tags && entry.tags.some((t: string) => t.toLowerCase().includes(q)))
        if (!matches) return false
      }

      // Category matching (bilingual & canonical safe)
      if (selectedCategory !== 'All') {
        const origCat = (entry as any).originalCategory || entry.category
        const locSelectedCat = CATEGORY_TRANSLATIONS[language]?.[selectedCategory as PillarCategory]
        const matchesCategory =
          origCat === selectedCategory ||
          entry.category === selectedCategory ||
          (locSelectedCat && entry.category === locSelectedCat)
        if (!matchesCategory) return false
      }

      // Continent matching (bilingual & canonical safe)
      if (selectedContinent !== 'All') {
        const cont = CONTINENTS_DATA[selectedContinent]
        if (cont) {
          const regionNames = Object.values(cont.regions).map((r) => r.name.toLowerCase())
          const origReg = ((entry as any).originalRegion || entry.region || '').toLowerCase()
          const origCont = ((entry as any).originalContinent || entry.continent || '').toLowerCase()
          const matchesCont =
            regionNames.some((r) => origReg.includes(r) || entry.region.toLowerCase().includes(r)) ||
            origCont === selectedContinent.toLowerCase() ||
            (entry.continent && entry.continent.toLowerCase() === selectedContinent.toLowerCase())
          if (!matchesCont) return false
        }
      }

      return true
    })
  }, [translatedEntries, searchQuery, selectedCategory, selectedContinent, language])

  const handleAudio = (e: React.MouseEvent, entry: HeritageEntry) => {
    e.stopPropagation()
    if (isSpeaking) {
      stopSpeech()
    } else {
      speakText(`${entry.title}. ${entry.summary}`, language)
    }
  }

  const handleSubmitContribution = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!submitTitle.trim() || !submitText.trim()) return

    const baseEntry: HeritageEntry = {
      id: 'contrib_' + Date.now(),
      title: submitTitle,
      category: submitCategory,
      continent: submitContinent,
      region: submitRegion,
      country: submitCountry || 'Global Community',
      lat: 20.59,
      lng: 78.96,
      summary: submitText.slice(0, 180) + '...',
      detailedText: submitText,
      remedyOrProtocol: submitProtocol || undefined,
      custodians: submitCustodians || undefined,
      tags: [submitCategory.toLowerCase().replace(/\s+/g, '-'), submitRegion.toLowerCase()]
    }

    // Generate multi-language translations so the submitted story immediately works in all languages
    try {
      const generatedTranslations = await pretranslateSubmittedStory(baseEntry)
      ;(baseEntry as any).translations = generatedTranslations
    } catch (err) {
      console.warn('Auto-translation notice:', err)
    }

    registerNewContribution(baseEntry)

    setSubmissionSuccess(true)
    setTimeout(() => {
      setSubmitTitle('')
      setSubmitText('')
      setSubmitProtocol('')
      setSubmitCustodians('')
      setSubmissionSuccess(false)
      setActiveTab('stories')
    }, 2000)
  }

  const categoriesList: Array<{ id: PillarCategory | 'All'; label: string; icon: any }> = [
    { id: 'All', label: t('all_categories', 'All Categories'), icon: BookOpen },
    { id: 'Traditional Medicine', label: t('trad_med', 'Traditional Medicine'), icon: Leaf },
    { id: 'Folklores & Myths', label: t('folklore', 'Folklores & Myths'), icon: Scroll },
    { id: 'Traditional Culture', label: t('trad_cult', 'Traditional Culture'), icon: Compass },
    { id: 'Regional History', label: t('monuments', 'Regional History'), icon: Landmark }
  ]

  // Eye-Care Theme Background & Surface Styles
  const getEyeCareThemeClasses = () => {
    switch (eyeCareTheme) {
      case 'sepia':
        return {
          wrapper: 'bg-[#1c1815] text-[#f2ebe1]',
          card: 'bg-[#25201b] border-[#3d342c] text-[#f2ebe1]',
          subCard: 'bg-[#1f1a16] border-[#362e27]',
          accentText: 'text-[#d4a373]',
          accentBtn: 'bg-[#d4a373] text-[#1c1815] hover:bg-[#c69363]'
        }
      case 'soft-parchment':
        return {
          wrapper: 'bg-[#f7f4ed] text-[#2c2621]',
          card: 'bg-[#ffffff] border-[#e2dcd2] text-[#2c2621] shadow-sm',
          subCard: 'bg-[#f4efe4] border-[#dcd4c6]',
          accentText: 'text-[#9c6644]',
          accentBtn: 'bg-[#9c6644] text-white hover:bg-[#7f4f24]'
        }
      case 'high-contrast':
        return {
          wrapper: 'bg-black text-yellow-300',
          card: 'bg-[#0f0f0f] border-yellow-400 text-white shadow-sm',
          subCard: 'bg-black border-yellow-500/60',
          accentText: 'text-yellow-300',
          accentBtn: 'bg-yellow-400 text-black font-bold hover:bg-yellow-300'
        }
      case 'warm-slate':
      default:
        return {
          wrapper: 'bg-[#12161f] text-[#e8ecf2]',
          card: 'bg-[#1a202c] border-[#2d3748] text-[#e8ecf2]',
          subCard: 'bg-[#151a23] border-[#252e3d]',
          accentText: 'text-amber-400',
          accentBtn: 'bg-amber-500 text-stone-950 hover:bg-amber-400'
        }
    }
  }

  const themeStyles = getEyeCareThemeClasses()

  return (
    <div className={`min-h-screen transition-colors duration-300 ${themeStyles.wrapper} flex flex-col justify-between`}>
      {/* Top Header Bar */}
      <header className={`sticky top-0 z-40 border-b backdrop-blur-md px-6 py-4 transition-colors ${
        eyeCareTheme === 'soft-parchment' ? 'bg-[#f7f4ed]/90 border-[#e2dcd2]' : eyeCareTheme === 'high-contrast' ? 'bg-black border-yellow-400' : 'bg-[#12161f]/90 border-[#2d3748]'
      }`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo Title & Mode Pill */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 font-serif font-bold text-lg">
              स्मृ
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-serif text-xl sm:text-2xl font-bold tracking-tight">
                  SmritiKosha
                </h1>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 uppercase tracking-wider font-bold">
                  {t('ui_mode_simple', 'Simple one')}
                </span>
              </div>
              <p className="text-xs opacity-75">
                {t('simple_tagline', 'Simple, eye-friendly traditional wisdom preservation for everyone.')}
              </p>
            </div>
          </div>

          {/* Quick Toolbar Controls */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Eye-Care Theme Switcher */}
            <div className={`flex items-center p-1 rounded-2xl border ${themeStyles.card}`}>
              <button
                type="button"
                onClick={() => setEyeCareTheme('warm-slate')}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                  eyeCareTheme === 'warm-slate'
                    ? 'bg-amber-500 text-stone-950 font-bold shadow-sm'
                    : 'opacity-70 hover:opacity-100'
                }`}
                title="Warm Slate Dark Mode"
              >
                <Moon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Slate</span>
              </button>

              <button
                type="button"
                onClick={() => setEyeCareTheme('sepia')}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                  eyeCareTheme === 'sepia'
                    ? 'bg-[#d4a373] text-[#1c1815] font-bold shadow-sm'
                    : 'opacity-70 hover:opacity-100'
                }`}
                title="Soothing Sepia Heritage Mode"
              >
                <Coffee className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Sepia</span>
              </button>

              <button
                type="button"
                onClick={() => setEyeCareTheme('soft-parchment')}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                  eyeCareTheme === 'soft-parchment'
                    ? 'bg-[#9c6644] text-white font-bold shadow-sm'
                    : 'opacity-70 hover:opacity-100'
                }`}
                title="Soft Parchment Reading Mode"
              >
                <Sun className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Parchment</span>
              </button>

              <button
                type="button"
                onClick={() => setEyeCareTheme('high-contrast')}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                  eyeCareTheme === 'high-contrast'
                    ? 'bg-yellow-400 text-black font-bold shadow-sm'
                    : 'opacity-70 hover:opacity-100'
                }`}
                title="High Contrast AAA Mode"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Contrast</span>
              </button>
            </div>

            {/* Language Selector */}
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border shadow-inner ${themeStyles.card}`}>
              <Globe className="w-3.5 h-3.5 text-amber-400" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as SupportedLanguage)}
                className="bg-transparent text-xs font-bold focus:outline-none cursor-pointer"
                aria-label="Language selector"
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option
                    key={lang.code}
                    value={lang.code}
                    className={eyeCareTheme === 'soft-parchment' ? 'bg-white text-stone-900' : 'bg-stone-900 text-stone-100'}
                  >
                    {lang.nativeName} ({lang.code.toUpperCase()})
                  </option>
                ))}
              </select>
            </div>

            {/* Switch back to Standard UI */}
            <button
              type="button"
              onClick={toggleUiMode}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-bold transition-all hover:scale-105 cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{t('switch_to_complex', 'Switch to Standard UI')}</span>
            </button>

            {/* Full Accessibility Suite */}
            <button
              type="button"
              onClick={onOpenAccessibility}
              className="p-2 rounded-full border bg-amber-500 text-stone-950 font-bold shadow hover:opacity-90 transition-all cursor-pointer"
              title="Full Accessibility Suite (Alt+A)"
            >
              <Eye className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Navigation Tabs */}
      <main className="max-w-7xl mx-auto px-6 py-6 w-full flex-1 space-y-6">
        {/* Navigation Mode Tabs (Stories | 2D Map | Record Lore) */}
        <div className="flex items-center justify-center gap-3 border-b pb-4">
          <button
            type="button"
            onClick={() => setActiveTab('stories')}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-serif text-sm sm:text-base font-bold transition-all cursor-pointer ${
              activeTab === 'stories'
                ? `${themeStyles.accentBtn} shadow-md scale-105`
                : `${themeStyles.card} opacity-70 hover:opacity-100`
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>{t('tab_stories', '📜 Stories & Lore')}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('map')}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-serif text-sm sm:text-base font-bold transition-all cursor-pointer ${
              activeTab === 'map'
                ? `${themeStyles.accentBtn} shadow-md scale-105`
                : `${themeStyles.card} opacity-70 hover:opacity-100`
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>{t('tab_map', '🗺️ Interactive World Map')}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('submit')}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-serif text-sm sm:text-base font-bold transition-all cursor-pointer ${
              activeTab === 'submit'
                ? `${themeStyles.accentBtn} shadow-md scale-105`
                : `${themeStyles.card} opacity-70 hover:opacity-100`
            }`}
          >
            <Send className="w-4 h-4" />
            <span>{t('tab_submit', '🎙️ Record Wisdom')}</span>
          </button>
        </div>

        {/* TAB 1: STORIES ARCHIVE */}
        {activeTab === 'stories' && (
          <div className="space-y-6">
            {/* Search and Category Filter Bar */}
            <div className={`p-5 rounded-3xl border shadow-sm space-y-4 ${themeStyles.card}`}>
              {/* Big Search Input */}
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 opacity-60" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('search_stories', 'Search lore, herbal remedies, deities, or regions...')}
                  className={`w-full pl-12 pr-10 py-3.5 rounded-2xl border text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-amber-500 ${themeStyles.subCard}`}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 opacity-60 hover:opacity-100 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>

              {/* Category Filter Pills */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 custom-scrollbar">
                {categoriesList.map((cat) => {
                  const Icon = cat.icon
                  const isSelected = selectedCategory === cat.id

                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all border cursor-pointer ${
                        isSelected
                          ? `${themeStyles.accentBtn} font-bold shadow-sm scale-105`
                          : `${themeStyles.subCard} opacity-80 hover:opacity-100`
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{cat.label}</span>
                    </button>
                  )
                })}
              </div>

              {/* Continent Select */}
              <div className="flex items-center gap-3 pt-2 border-t border-opacity-30">
                <span className="text-xs font-bold uppercase opacity-75">
                  {t('filter_region', 'Habitat Region:')}
                </span>
                <select
                  value={selectedContinent}
                  onChange={(e) => setSelectedContinent(e.target.value)}
                  className={`px-3 py-1.5 rounded-xl border text-xs sm:text-sm font-semibold focus:outline-none focus:ring-1 focus:ring-amber-500 cursor-pointer ${themeStyles.subCard}`}
                >
                  <option value="All">{t('all_continents', 'All Continents')}</option>
                  <option value="asia">{t('continent_asia', 'Asia')}</option>
                  <option value="africa">{t('continent_africa', 'Africa')}</option>
                  <option value="europe">{t('continent_europe', 'Europe')}</option>
                  <option value="americas">{t('continent_americas', 'Americas')}</option>
                  <option value="oceania">{t('continent_oceania', 'Oceania & Australia')}</option>
                </select>

                {(searchQuery || selectedCategory !== 'All' || selectedContinent !== 'All') && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('')
                      setSelectedCategory('All')
                      setSelectedContinent('All')
                    }}
                    className="text-xs text-amber-400 hover:underline flex items-center gap-1 ml-auto cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>{t('reset_filters', 'Reset Filters')}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Stories Grid */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg sm:text-xl font-bold">
                  {filteredEntries.length} {t('records_preserved', 'records preserved')}
                </h3>
              </div>

              {filteredEntries.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {filteredEntries.map((entry) => {
                    const isExpanded = expandedEntryId === entry.id

                    return (
                      <article
                        key={entry.id}
                        className={`p-6 rounded-3xl border transition-all duration-300 flex flex-col justify-between ${
                          themeStyles.card
                        } ${isExpanded ? 'ring-2 ring-amber-500/50' : 'hover:border-amber-500/40'}`}
                      >
                        <div className="space-y-3">
                          {/* Badges Bar */}
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                              {entry.category}
                            </span>
                            <span className="text-xs opacity-75 flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 text-amber-400" />
                              {entry.country} ({entry.region})
                            </span>
                          </div>

                          {/* Title */}
                          <h4 className="font-serif text-xl sm:text-2xl font-bold leading-snug">
                            {entry.title}
                          </h4>

                          {entry.originalName && (
                            <p className="text-sm font-serif opacity-80 italic">
                              {entry.originalName} {entry.phonetic ? `[${entry.phonetic}]` : ''}
                            </p>
                          )}

                          {/* Summary */}
                          <p className="text-sm sm:text-base opacity-90 leading-relaxed">
                            {entry.summary}
                          </p>

                          {/* Expandable Detailed Lore Section */}
                          {isExpanded && (
                            <div className={`mt-4 p-4 rounded-2xl border space-y-3 text-xs sm:text-sm animate-fade-rise ${themeStyles.subCard}`}>
                              <div>
                                <h5 className="font-bold opacity-75 uppercase tracking-wide text-[11px] mb-1">
                                  {t('full_exposition', 'Full Traditional Exposition:')}
                                </h5>
                                <p className="opacity-90 leading-relaxed">{entry.detailedText}</p>
                              </div>

                              {entry.remedyOrProtocol && (
                                <div className="pt-2 border-t border-opacity-20">
                                  <h5 className="font-bold text-amber-400 uppercase tracking-wide text-[11px] mb-1">
                                    {t('preparation_protocol', 'Preparation Protocol & Application:')}
                                  </h5>
                                  <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm opacity-90 leading-relaxed bg-black/10 p-3 rounded-xl">
                                    {entry.remedyOrProtocol}
                                  </pre>
                                </div>
                              )}

                              {entry.culturalSignificance && (
                                <div className="pt-2 border-t border-opacity-20">
                                  <h5 className="font-bold opacity-75 uppercase tracking-wide text-[11px] mb-1">
                                    {t('cultural_significance', 'Cultural Significance:')}
                                  </h5>
                                  <p className="opacity-90 leading-relaxed">{entry.culturalSignificance}</p>
                                </div>
                              )}

                              {entry.custodians && (
                                <div className="pt-2 border-t border-opacity-20">
                                  <h5 className="font-bold opacity-75 uppercase tracking-wide text-[11px] mb-1">
                                    {t('custodians', 'Living Custodians:')}
                                  </h5>
                                  <p className="opacity-90">{entry.custodians}</p>
                                </div>
                              )}
                            </div>
                          )}
                        </div>

                        {/* Card Action Buttons */}
                        <div className="mt-5 pt-4 border-t border-opacity-20 flex items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={(e) => handleAudio(e, entry)}
                            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-400 border border-amber-500/30 text-xs font-bold transition-all cursor-pointer"
                          >
                            <Volume2 className="w-4 h-4" />
                            <span>{isSpeaking ? t('stop_audio', 'Stop') : t('listen_lore', 'Listen')}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setExpandedEntryId(isExpanded ? null : entry.id)}
                            className="text-xs font-bold hover:underline flex items-center gap-1 cursor-pointer"
                          >
                            <span>{isExpanded ? t('show_less', 'Show Less ↑') : t('read_full_lore', 'Read Full Lore ↓')}</span>
                          </button>
                        </div>
                      </article>
                    )
                  })}
                </div>
              ) : (
                <div className={`py-16 text-center rounded-3xl border border-dashed p-8 space-y-3 ${themeStyles.card}`}>
                  <BookOpen className="w-10 h-10 mx-auto opacity-40" />
                  <h4 className="font-serif text-lg font-bold">{t('no_matching_lore', 'No traditional lore matching filters')}</h4>
                  <p className="text-xs sm:text-sm opacity-75">
                    {t('try_other_keywords', 'Try searching other keywords or resetting active category & region filters.')}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('')
                      setSelectedCategory('All')
                      setSelectedContinent('All')
                    }}
                    className={`px-5 py-2 rounded-full text-xs font-bold shadow ${themeStyles.accentBtn}`}
                  >
                    {t('reset_filters', 'Reset Filters')}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: INTERACTIVE 2D WORLD MAP */}
        {activeTab === 'map' && (
          <SimpleMap
            onSelectRegionStories={(contId, regName) => {
              setSelectedContinent(contId)
              setSearchQuery(regName.split(' ')[0])
              setActiveTab('stories')
            }}
            onOpenEntryModal={onOpenEntryModal}
          />
        )}

        {/* TAB 3: RECORD WISDOM SUBMISSION FORM */}
        {activeTab === 'submit' && (
          <div className={`p-6 sm:p-8 rounded-3xl border shadow-md max-w-3xl mx-auto space-y-6 ${themeStyles.card}`}>
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-2">
                <Send className="w-3.5 h-3.5" />
                <span>{t('tab_submit', '🎙️ Record Wisdom')}</span>
              </div>
              <h3 className="text-2xl font-serif font-bold">
                {t('submit_wisdom_title', 'Record & Submit Traditional Lore')}
              </h3>
              <p className="text-xs sm:text-sm opacity-80 mt-1">
                {t(
                  'submit_wisdom_desc',
                  'Contribute oral folklore, botanical remedies, or regional traditions to the living global archive.'
                )}
              </p>
            </div>

            {submissionSuccess ? (
              <div className="p-6 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 space-y-2 text-center">
                <CheckCircle2 className="w-10 h-10 mx-auto text-emerald-400" />
                <h4 className="font-serif text-lg font-bold">{t('wisdom_success_title', 'Wisdom Successfully Recorded!')}</h4>
                <p className="text-xs">
                  {t('wisdom_success_desc', 'Your contribution has been preserved and placed in the curatorial queue.')}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitContribution} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1 opacity-80">
                    {t('field_title', 'Title of Lore or Remedy')} *
                  </label>
                  <input
                    type="text"
                    required
                    value={submitTitle}
                    onChange={(e) => setSubmitTitle(e.target.value)}
                    placeholder={t('search_placeholder', 'e.g., Mountain Arnica Bruise Salve or Tale of the River Spirit')}
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 ${themeStyles.subCard}`}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1 opacity-80">
                      {t('field_category', 'Category')}
                    </label>
                    <select
                      value={submitCategory}
                      onChange={(e) => setSubmitCategory(e.target.value as PillarCategory)}
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 ${themeStyles.subCard}`}
                    >
                      <option value="Traditional Medicine">{t('trad_med', 'Traditional Medicine')}</option>
                      <option value="Folklores & Myths">{t('folklore', 'Folklores & Myths')}</option>
                      <option value="Traditional Culture">{t('trad_cult', 'Traditional Culture')}</option>
                      <option value="Regional History">{t('monuments', 'Regional History')}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1 opacity-80">
                      {t('field_continent', 'Continent')}
                    </label>
                    <select
                      value={submitContinent}
                      onChange={(e) => {
                        setSubmitContinent(e.target.value)
                        setSubmitRegion(e.target.value === 'asia' ? 'South Asia' : 'Global Region')
                      }}
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 ${themeStyles.subCard}`}
                    >
                      <option value="asia">{t('continent_asia', 'Asia')}</option>
                      <option value="africa">{t('continent_africa', 'Africa')}</option>
                      <option value="europe">{t('continent_europe', 'Europe')}</option>
                      <option value="americas">{t('continent_americas', 'Americas')}</option>
                      <option value="oceania">{t('continent_oceania', 'Oceania & Australia')}</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1 opacity-80">
                      {t('field_region', 'Region / Habitat')}
                    </label>
                    <input
                      type="text"
                      value={submitRegion}
                      onChange={(e) => setSubmitRegion(e.target.value)}
                      placeholder="e.g., Western Ghats or Andes Highlands"
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 ${themeStyles.subCard}`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1 opacity-80">
                      {t('field_country', 'Country / Community')}
                    </label>
                    <input
                      type="text"
                      value={submitCountry}
                      onChange={(e) => setSubmitCountry(e.target.value)}
                      placeholder="e.g., India, Peru, Japan, Elders of Tribe"
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 ${themeStyles.subCard}`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1 opacity-80">
                    {t('field_summary', 'Lore Description / Oral Story')} *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={submitText}
                    onChange={(e) => setSubmitText(e.target.value)}
                    placeholder="Describe the oral story, historical narrative, or botanical cure..."
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 ${themeStyles.subCard}`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1 opacity-80">
                    {t('field_protocol', 'Remedy Preparation / Cultural Protocol (Optional)')}
                  </label>
                  <textarea
                    rows={3}
                    value={submitProtocol}
                    onChange={(e) => setSubmitProtocol(e.target.value)}
                    placeholder="Step-by-step traditional method or ceremonial protocol..."
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 ${themeStyles.subCard}`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1 opacity-80">
                    {t('field_custodians', 'Custodians / Elders / Tribe (Optional)')}
                  </label>
                  <input
                    type="text"
                    value={submitCustodians}
                    onChange={(e) => setSubmitCustodians(e.target.value)}
                    placeholder="e.g., Village Healers or Hereditary Keepers"
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 ${themeStyles.subCard}`}
                  />
                </div>

                <button
                  type="submit"
                  className={`w-full py-4 rounded-2xl font-serif text-base font-bold shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2 ${themeStyles.accentBtn}`}
                >
                  <Send className="w-4 h-4" />
                  <span>{t('btn_submit_wisdom', 'Submit to Living Archive')}</span>
                </button>
              </form>
            )}
          </div>
        )}
      </main>

      {/* Simple View Footer */}
      <footer className={`border-t px-6 py-6 mt-8 transition-colors ${
        eyeCareTheme === 'soft-parchment' ? 'border-[#e2dcd2] bg-[#f4efe4]' : 'border-[#2d3748] bg-[#151a23]'
      }`}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs opacity-75">
          <div className="flex items-center gap-2">
            <span>{t('simple_title', 'SmritiKosha Simple View')}</span>
            <span>•</span>
            <span>{t('screen_reader_compliant', 'Eye-Care & Screen Reader Compliant')}</span>
          </div>

          <div className="flex items-center gap-4">
            <button type="button" onClick={toggleUiMode} className="hover:underline cursor-pointer">
              {t('switch_to_complex', 'Switch to Standard Complex View')}
            </button>
            <span>•</span>
            <button type="button" onClick={onOpenAccessibility} className="hover:underline cursor-pointer">
              {t('accessibility_settings', 'Accessibility Settings')}
            </button>
            {onOpenModeration && (
              <>
                <span>•</span>
                <button type="button" onClick={onOpenModeration} className="hover:underline cursor-pointer">
                  {t('host_moderation', 'Host Moderation')}
                </button>
              </>
            )}
          </div>
        </div>
      </footer>
    </div>
  )
}

export default SimpleView
