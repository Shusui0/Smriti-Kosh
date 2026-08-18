import React, { useEffect, useCallback } from 'react'
import {
  X,
  Volume2,
  MapPin,
  Calendar,
  Users,
  BookOpen,
  Shield,
  Sparkles,
  Tag,
  Square,
  Clock
} from 'lucide-react'
import { HeritageItem } from '@/lib/api'
import { useAccessibility } from '@/context/AccessibilityContext'

interface EntryDetailModalProps {
  item: HeritageItem | null
  onClose: () => void
  onSelectRelated?: (item: HeritageItem) => void
  allItems?: HeritageItem[]
}

export const EntryDetailModal: React.FC<EntryDetailModalProps> = ({
  item,
  onClose,
  onSelectRelated,
  allItems = []
}) => {
  const { speakText, stopSpeech, isSpeaking, bilingualScript } = useAccessibility()

  // Always stop narration on modal close or unmount
  const handleClose = useCallback(() => {
    stopSpeech()
    onClose()
  }, [stopSpeech, onClose])

  // Stop narration when unmounting the modal
  useEffect(() => {
    return () => {
      stopSpeech()
    }
  }, [stopSpeech])

  if (!item) return null

  const handleReadAloud = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (isSpeaking) {
      stopSpeech()
    } else {
      const readout = `${item.title}. ${item.summary} ${item.detailed_explanation || ''}`
      speakText(readout)
    }
  }

  const handleRelatedClick = (rel: HeritageItem) => {
    stopSpeech()
    if (onSelectRelated) onSelectRelated(rel)
  }

  // Find related items by same category or region
  const related = allItems
    .filter((i) => i.id !== item.id && (i.category === item.category || i.region === item.region))
    .slice(0, 3)

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="entry-modal-title"
      onClick={handleClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-rise"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl bg-card border border-border rounded-2xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
      >
        {/* Top Header Banner */}
        <div className="relative h-48 sm:h-64 w-full overflow-hidden bg-muted flex-shrink-0">
          {item.image_url ? (
            <img
              src={item.image_url}
              alt={item.accessible_alt_text || item.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                ;(e.target as HTMLElement).style.display = 'none'
              }}
            />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/60 to-transparent" />

          {/* Close & Action Buttons */}
          <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
            <button
              onClick={handleReadAloud}
              className={`p-2.5 rounded-full backdrop-blur-md border transition-all cursor-pointer ${
                isSpeaking
                  ? 'bg-primary text-primary-foreground border-primary animate-pulse'
                  : 'bg-black/60 text-white border-white/20 hover:bg-black/80'
              }`}
              title={isSpeaking ? 'Stop speech' : 'Read story aloud'}
              aria-label="Narrate entry"
            >
              {isSpeaking ? <Square className="w-4 h-4 fill-current" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <button
              onClick={handleClose}
              className="p-2.5 rounded-full bg-black/60 text-white border border-white/20 hover:bg-black/80 transition-all cursor-pointer"
              aria-label="Close details"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Badges in Image Banner */}
          <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-primary text-primary-foreground shadow-sm">
              {item.category}
            </span>
            <span className="px-3 py-1 text-xs font-medium rounded-full bg-black/60 text-white border border-white/20 backdrop-blur-sm flex items-center gap-1">
              <MapPin className="w-3 h-3 text-primary" /> {item.sub_region || item.region}
            </span>
            {item.preservation_status?.toLowerCase().includes('to-be') ? (
              <span className="px-3 py-1 text-xs font-bold rounded-full bg-amber-500 text-black shadow-md flex items-center gap-1">
                <Clock className="w-3 h-3" /> To-be Verified
              </span>
            ) : (
              <span className="px-3 py-1 text-xs font-medium rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-500/30">
                {item.preservation_status || 'Verified Living Heritage'}
              </span>
            )}
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto custom-scrollbar flex-1 space-y-6">
          {/* To-be verified Community Banner */}
          {item.preservation_status?.toLowerCase().includes('to-be') && (
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300 flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <span>
                <strong>Community Submission (To-be Verified):</strong> This record was contributed by a community knowledge bearer and is currently undergoing epigraphic & elder validation.
              </span>
            </div>
          )}

          {/* Title & Vernacular Name */}
          <div>
            <h1
              id="entry-modal-title"
              className="text-2xl sm:text-4xl font-serif font-bold text-foreground leading-tight"
            >
              {item.title}
            </h1>
            {bilingualScript && item.original_name && (
              <div className="flex items-center gap-2 mt-2">
                <span className="text-lg sm:text-xl font-serif text-primary font-medium">
                  {item.original_name}
                </span>
                {item.phonetic_pronunciation && (
                  <span className="text-xs text-muted-foreground italic font-mono bg-muted px-2 py-0.5 rounded">
                    [{item.phonetic_pronunciation}]
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Metadata Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-muted/40 border border-border text-xs sm:text-sm">
            <div>
              <span className="text-muted-foreground flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> Origin Era
              </span>
              <p className="font-medium text-foreground mt-0.5">{item.date_of_origin || 'Ancient Era'}</p>
            </div>
            <div>
              <span className="text-muted-foreground flex items-center gap-1">
                <Users className="w-3.5 h-3.5" /> Custodians
              </span>
              <p className="font-medium text-foreground mt-0.5 truncate">
                {item.cultural_community || 'Traditional Keepers'}
              </p>
            </div>
            <div>
              <span className="text-muted-foreground flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> District / State
              </span>
              <p className="font-medium text-foreground mt-0.5 truncate">
                {item.district_and_state || item.region}
              </p>
            </div>
            <div>
              <span className="text-muted-foreground flex items-center gap-1">
                <Shield className="w-3.5 h-3.5" /> Archive Status
              </span>
              <p className={`mt-0.5 ${item.preservation_status?.toLowerCase().includes('to-be') ? 'font-bold text-amber-400' : 'font-medium text-emerald-400'}`}>
                {item.preservation_status || 'Verified Living Heritage'}
              </p>
            </div>
          </div>

          {/* Summary */}
          <div>
            <h3 className="text-xs uppercase font-bold tracking-wider text-muted-foreground mb-1.5 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-primary" /> Core Oral Lore & Summary
            </h3>
            <p className="text-base sm:text-lg leading-relaxed text-foreground font-light">
              {item.summary}
            </p>
          </div>

          {/* Detailed Explanation */}
          {item.detailed_explanation && (
            <div>
              <h3 className="text-xs uppercase font-bold tracking-wider text-muted-foreground mb-1.5">
                Historical Context & Traditional Treatise
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-muted-foreground whitespace-pre-line">
                {item.detailed_explanation}
              </p>
            </div>
          )}

          {/* Step-by-Step Instructions / Remedy / Practice */}
          {item.instructions_or_remedy && (
            <div className="p-5 rounded-xl bg-primary/10 border border-primary/20 space-y-2">
              <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" /> Traditional Preparation & Ceremonial Protocol
              </h3>
              <p className="text-sm sm:text-base text-foreground leading-relaxed whitespace-pre-line">
                {item.instructions_or_remedy}
              </p>
            </div>
          )}

          {/* Cultural Significance */}
          {item.cultural_significance && (
            <div>
              <h3 className="text-xs uppercase font-bold tracking-wider text-muted-foreground mb-1.5">
                Cultural & Philosophical Significance
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {item.cultural_significance}
              </p>
            </div>
          )}

          {/* Source Citations */}
          {item.source_citations && (
            <div className="p-3 rounded-lg bg-muted/20 border border-border text-xs text-muted-foreground">
              <span className="font-semibold text-foreground">Epigraphic & Lineage Citations: </span>
              {item.source_citations}
            </div>
          )}

          {/* Tags */}
          {item.tags && (
            <div className="flex flex-wrap items-center gap-1.5 pt-2">
              <Tag className="w-3.5 h-3.5 text-muted-foreground mr-1" />
              {item.tags.split(',').map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-0.5 rounded-md bg-muted text-xs text-muted-foreground font-mono"
                >
                  #{tag.trim()}
                </span>
              ))}
            </div>
          )}

          {/* Related Entries */}
          {related.length > 0 && (
            <div className="pt-6 border-t border-border">
              <h3 className="text-sm font-semibold text-foreground mb-3">
                Related Knowledge & Traditions in {item.region}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {related.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => handleRelatedClick(rel)}
                    className="p-3 rounded-xl border border-border bg-muted/30 hover:bg-muted text-left transition-all group cursor-pointer"
                  >
                    <div className="text-xs font-semibold text-primary">{rel.category}</div>
                    <div className="text-sm font-medium text-foreground mt-0.5 group-hover:text-primary transition-colors line-clamp-1">
                      {rel.title}
                    </div>
                    <div className="text-xs text-muted-foreground line-clamp-2 mt-1">
                      {rel.summary}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-muted/30 border-t border-border flex justify-between items-center text-xs text-muted-foreground">
          <span>Record #{item.id} • Smriti Kosh Living Repository</span>
          <button
            type="button"
            onClick={handleClose}
            className="px-5 py-2 rounded-full bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity cursor-pointer shadow-sm"
          >
            Close Viewer
          </button>
        </div>
      </div>
    </div>
  )
}

export default EntryDetailModal
