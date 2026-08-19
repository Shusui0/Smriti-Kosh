import React, { useEffect, useState, useMemo } from 'react'
import { CountryHeritageData, HeritageEntry } from '@/data'
import { MapPin, Volume2, Sparkles, ChevronRight, BookOpen, Heart, Shield, Landmark, Filter } from 'lucide-react'
import { useAccessibility } from '@/context/AccessibilityContext'

interface CountryPanelProps {
  country: CountryHeritageData
  onSelectEntry: (entry: HeritageEntry) => void
  onOpenGraphView?: () => void
}

export const CountryPanel: React.FC<CountryPanelProps> = ({
  country,
  onSelectEntry,
  onOpenGraphView
}) => {
  const { speakText, stopSpeech, isSpeaking } = useAccessibility()
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  // Always stop narration on unmount or when country changes
  useEffect(() => {
    return () => {
      stopSpeech()
    }
  }, [stopSpeech, country])

  // Reset category filter when country changes
  useEffect(() => {
    setSelectedCategory('all')
  }, [country.id])

  const handleNarrate = () => {
    if (isSpeaking) {
      stopSpeech()
    } else {
      speakText(`${country.name}. ${country.overview}`)
    }
  }

  const handleSelect = (entry: HeritageEntry) => {
    stopSpeech()
    onSelectEntry(entry)
  }

  // Filter entries based on selected category
  const filteredEntries = useMemo(() => {
    if (selectedCategory === 'all') return country.featuredEntries
    return country.featuredEntries.filter((entry) => {
      if (selectedCategory === 'medicine') return entry.category === 'Traditional Medicine'
      if (selectedCategory === 'folklore') return entry.category === 'Folklores & Myths'
      if (selectedCategory === 'culture') return entry.category === 'Traditional Culture'
      if (selectedCategory === 'monuments') return entry.category === 'Regional History'
      return true
    })
  }, [country.featuredEntries, selectedCategory])

  // Count items per category dynamically
  const counts = useMemo(() => {
    const med = country.featuredEntries.filter((e) => e.category === 'Traditional Medicine').length
    const folk = country.featuredEntries.filter((e) => e.category === 'Folklores & Myths').length
    const cult = country.featuredEntries.filter((e) => e.category === 'Traditional Culture').length
    const mon = country.featuredEntries.filter((e) => e.category === 'Regional History').length
    return {
      all: country.featuredEntries.length,
      medicine: med,
      folklore: folk,
      culture: cult,
      monuments: mon
    }
  }, [country.featuredEntries])

  return (
    <div className="p-6 rounded-3xl bg-card border border-border shadow-2xl backdrop-blur-xl space-y-5">
      {/* Country Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">{country.flag}</span>
            <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
              {country.region} • {country.capital}
            </span>
          </div>
          <h2 className="font-serif text-3xl font-bold text-foreground mt-1">
            {country.name}
          </h2>
        </div>

        <button
          type="button"
          onClick={handleNarrate}
          className={`p-2.5 rounded-full border transition-all cursor-pointer ${
            isSpeaking
              ? 'bg-primary text-primary-foreground border-primary animate-pulse'
              : 'bg-muted/60 text-foreground border-border hover:bg-primary hover:text-primary-foreground'
          }`}
          title={isSpeaking ? 'Stop narration' : 'Listen to country overview'}
          aria-label="Narrate country overview"
        >
          <Volume2 className="w-4 h-4" />
        </button>
      </div>

      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
        {country.overview}
      </p>

      {/* Languages and Interactive Statistics Grid */}
      <div className="grid grid-cols-4 gap-2 pt-2 border-t border-border/80 text-center">
        <button
          type="button"
          onClick={() => setSelectedCategory(selectedCategory === 'medicine' ? 'all' : 'medicine')}
          className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
            selectedCategory === 'medicine'
              ? 'bg-emerald-500/20 border-emerald-500 ring-2 ring-emerald-500/30'
              : 'bg-muted/40 border-border/60 hover:bg-muted/70'
          }`}
        >
          <div className="font-serif text-base font-bold text-foreground">{counts.medicine}</div>
          <div className="text-[10px] text-emerald-400 uppercase font-semibold mt-0.5">Medicine</div>
        </button>

        <button
          type="button"
          onClick={() => setSelectedCategory(selectedCategory === 'folklore' ? 'all' : 'folklore')}
          className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
            selectedCategory === 'folklore'
              ? 'bg-amber-500/20 border-amber-500 ring-2 ring-amber-500/30'
              : 'bg-muted/40 border-border/60 hover:bg-muted/70'
          }`}
        >
          <div className="font-serif text-base font-bold text-foreground">{counts.folklore}</div>
          <div className="text-[10px] text-amber-400 uppercase font-semibold mt-0.5">Folklore</div>
        </button>

        <button
          type="button"
          onClick={() => setSelectedCategory(selectedCategory === 'culture' ? 'all' : 'culture')}
          className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
            selectedCategory === 'culture'
              ? 'bg-rose-500/20 border-rose-500 ring-2 ring-rose-500/30'
              : 'bg-muted/40 border-border/60 hover:bg-muted/70'
          }`}
        >
          <div className="font-serif text-base font-bold text-foreground">{counts.culture}</div>
          <div className="text-[10px] text-rose-400 uppercase font-semibold mt-0.5">Culture</div>
        </button>

        <button
          type="button"
          onClick={() => setSelectedCategory(selectedCategory === 'monuments' ? 'all' : 'monuments')}
          className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
            selectedCategory === 'monuments'
              ? 'bg-blue-500/20 border-blue-500 ring-2 ring-blue-500/30'
              : 'bg-muted/40 border-border/60 hover:bg-muted/70'
          }`}
        >
          <div className="font-serif text-base font-bold text-foreground">{counts.monuments}</div>
          <div className="text-[10px] text-blue-400 uppercase font-semibold mt-0.5">Monuments</div>
        </button>
      </div>

      {/* Category Pills Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto custom-scrollbar pb-1">
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
            selectedCategory === 'all'
              ? 'bg-primary text-primary-foreground shadow-sm'
              : 'bg-muted/50 text-muted-foreground hover:text-foreground'
          }`}
        >
          All ({counts.all})
        </button>
        <button
          type="button"
          onClick={() => setSelectedCategory('medicine')}
          className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
            selectedCategory === 'medicine'
              ? 'bg-emerald-500 text-white shadow-sm'
              : 'bg-muted/50 text-muted-foreground hover:text-foreground'
          }`}
        >
          🌿 Medicine ({counts.medicine})
        </button>
        <button
          type="button"
          onClick={() => setSelectedCategory('folklore')}
          className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
            selectedCategory === 'folklore'
              ? 'bg-amber-500 text-white shadow-sm'
              : 'bg-muted/50 text-muted-foreground hover:text-foreground'
          }`}
        >
          📜 Folklore ({counts.folklore})
        </button>
        <button
          type="button"
          onClick={() => setSelectedCategory('culture')}
          className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
            selectedCategory === 'culture'
              ? 'bg-rose-500 text-white shadow-sm'
              : 'bg-muted/50 text-muted-foreground hover:text-foreground'
          }`}
        >
          ✨ Culture ({counts.culture})
        </button>
        <button
          type="button"
          onClick={() => setSelectedCategory('monuments')}
          className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
            selectedCategory === 'monuments'
              ? 'bg-blue-500 text-white shadow-sm'
              : 'bg-muted/50 text-muted-foreground hover:text-foreground'
          }`}
        >
          🏛️ Monuments ({counts.monuments})
        </button>
      </div>

      {/* Featured Heritage Records List */}
      <div className="space-y-3 pt-1">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Preserved Living Traditions ({filteredEntries.length})
          </span>
          {onOpenGraphView && (
            <button
              type="button"
              onClick={onOpenGraphView}
              className="text-xs text-primary font-semibold hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Sparkles className="w-3 h-3" /> View DAG Matrix
            </button>
          )}
        </div>

        <div className="space-y-2.5 max-h-[340px] overflow-y-auto custom-scrollbar pr-1">
          {filteredEntries.length === 0 ? (
            <div className="p-6 text-center text-xs text-muted-foreground bg-muted/20 rounded-2xl border border-dashed border-border">
              No entries in this category yet. You can submit one using the Submit Wisdom page!
            </div>
          ) : (
            filteredEntries.map((entry) => (
              <div
                key={entry.id}
                onClick={() => handleSelect(entry)}
                className="p-3.5 rounded-2xl bg-muted/30 border border-border hover:border-primary/50 hover:bg-muted/60 transition-all cursor-pointer group shadow-sm flex items-start justify-between gap-3"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-1.5 text-[10px] font-semibold text-primary mb-0.5 flex-wrap">
                    <span>{entry.category}</span>
                    <span className="text-muted-foreground">• {entry.region}</span>
                    {entry.preservationStatus?.toLowerCase().includes('to-be') ? (
                      <span className="px-1.5 py-0.2 rounded-full bg-amber-500 text-black font-bold text-[9px]">
                        ⏳ To-be Verified
                      </span>
                    ) : (
                      <span className="px-1.5 py-0.2 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-500/30 text-[9px]">
                        Verified
                      </span>
                    )}
                  </div>
                  <div className="font-serif text-sm font-bold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                    {entry.title}
                  </div>
                  {entry.originalName && (
                    <div className="text-[11px] text-muted-foreground italic truncate mt-0.5">
                      {entry.originalName}
                    </div>
                  )}
                  <p className="text-xs text-muted-foreground line-clamp-2 mt-1 leading-relaxed">
                    {entry.summary}
                  </p>
                </div>

                <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-1 group-hover:text-primary transition-all flex-shrink-0 self-center" />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default CountryPanel
