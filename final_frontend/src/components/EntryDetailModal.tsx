import React, { useState, useEffect, useCallback, useMemo } from 'react'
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
import { translateHeritageEntry, subscribeToTranslations } from '@/utils/storyTranslations'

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
  const { speakText, stopSpeech, isSpeaking, bilingualScript, language, t } = useAccessibility()
  const [, setTransTick] = useState(0)

  // Subscribe to live background auto-translation completions
  useEffect(() => {
    return subscribeToTranslations(() => {
      setTransTick((prev) => prev + 1)
    })
  }, [])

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

  const displayItem = useMemo(() => {
    if (!item) return null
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
        remedyOrProtocol: item.instructions_or_remedy,
        culturalSignificance: item.cultural_significance,
        custodians: item.cultural_community,
        tags: tagList
      },
      language
    )

    return {
      ...item,
      title: trans.title,
      summary: trans.summary,
      detailed_explanation: trans.detailedText,
      instructions_or_remedy: trans.remedyOrProtocol || item.instructions_or_remedy,
      cultural_significance: trans.culturalSignificance || item.cultural_significance,
      cultural_community: trans.custodians || item.cultural_community,
      category: trans.category
    }
  }, [item, language])

  if (!displayItem) return null

  const handleReadAloud = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (isSpeaking) {
      stopSpeech()
    } else {
      const readout = `${displayItem.title}. ${displayItem.summary} ${displayItem.detailed_explanation || ''}`
      speakText(readout)
    }
  }

  const handleRelatedClick = (rel: HeritageItem) => {
    stopSpeech()
    if (onSelectRelated) onSelectRelated(rel)
  }

  // Find related items by same category or region
  const related = allItems
    .filter(
      (i) =>
        i.id !== displayItem.id &&
        (i.category === displayItem.category || i.region === displayItem.region)
    )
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
          {displayItem.image_url ? (
            <img
              src={displayItem.image_url}
              alt={displayItem.accessible_alt_text || displayItem.title}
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
              {isSpeaking ? (
                <Square className="w-4 h-4 fill-current" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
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
              {displayItem.category}
            </span>
            <span className="px-3 py-1 text-xs font-medium rounded-full bg-black/60 text-white border border-white/20 backdrop-blur-sm flex items-center gap-1">
              <MapPin className="w-3 h-3 text-primary" />{' '}
              {displayItem.sub_region || displayItem.region}
            </span>
            <span className="px-3 py-1 text-xs font-bold rounded-full bg-amber-500/90 text-black border border-amber-300 shadow-md flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Corroborated {displayItem.submission_count || 1}×
            </span>
            {displayItem.preservation_status?.toLowerCase().includes('to-be') ? (
              <span className="px-3 py-1 text-xs font-bold rounded-full bg-amber-500 text-black shadow-md flex items-center gap-1">
                <Clock className="w-3 h-3" /> To-be Verified
              </span>
            ) : (
              <span className="px-3 py-1 text-xs font-medium rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-500/30">
                {displayItem.preservation_status || 'Verified Living Heritage'}
              </span>
            )}
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto custom-scrollbar flex-1 space-y-6">
          {/* To-be verified Community Banner */}
          {displayItem.preservation_status?.toLowerCase().includes('to-be') && (
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300 flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <span>
                <strong>Community Submission (To-be Verified):</strong> This record was
                contributed by a community knowledge bearer and is currently undergoing epigraphic &
                elder validation.
              </span>
            </div>
          )}

          {/* Title & Vernacular Name */}
          <div>
            <h1
              id="entry-modal-title"
              className="text-2xl sm:text-4xl font-serif font-bold text-foreground leading-tight"
            >
              {displayItem.title}
            </h1>
            {bilingualScript && displayItem.original_name && (
              <div className="text-sm sm:text-base font-serif text-primary/90 mt-1">
                {displayItem.original_name}{' '}
                {displayItem.phonetic_pronunciation
                  ? `• [ ${displayItem.phonetic_pronunciation} ]`
                  : ''}
              </div>
            )}
          </div>

          {/* Metadata Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-muted/40 border border-border text-xs">
            <div>
              <div className="text-muted-foreground uppercase text-[10px] font-semibold flex items-center gap-1">
                <Calendar className="w-3 h-3 text-primary" /> Origin
              </div>
              <div className="font-medium text-foreground mt-0.5">
                {displayItem.date_of_origin || 'Ancestral Record'}
              </div>
            </div>
            <div>
              <div className="text-muted-foreground uppercase text-[10px] font-semibold flex items-center gap-1">
                <Users className="w-3 h-3 text-primary" /> Custodians
              </div>
              <div className="font-medium text-foreground mt-0.5 truncate">
                {displayItem.cultural_community || 'Lineage Keepers'}
              </div>
            </div>
            <div>
              <div className="text-muted-foreground uppercase text-[10px] font-semibold flex items-center gap-1">
                <Shield className="w-3 h-3 text-primary" /> Status
              </div>
              <div className="font-medium text-foreground mt-0.5">
                {displayItem.preservation_status || 'Living Archive'}
              </div>
            </div>
            <div>
              <div className="text-muted-foreground uppercase text-[10px] font-semibold flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-primary" /> Corroborated
              </div>
              <div className="font-medium text-foreground mt-0.5">
                {displayItem.submission_count || 1} submissions
              </div>
            </div>
          </div>

          {/* Summary */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
              Archival Summary
            </h2>
            <p className="text-sm sm:text-base text-foreground/90 leading-relaxed bg-muted/20 p-4 rounded-xl border border-border/60">
              {displayItem.summary}
            </p>
          </div>

          {/* Detailed Narrative */}
          {displayItem.detailed_explanation && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
                Detailed Exposition & Lineage
              </h2>
              <div className="text-sm sm:text-base text-foreground/80 leading-relaxed whitespace-pre-line bg-muted/10 p-4 rounded-xl border border-border/40 font-light">
                {displayItem.detailed_explanation}
              </div>
            </div>
          )}

          {/* Practical Application / Preparation Protocol */}
          {displayItem.instructions_or_remedy && (
            <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
              <h2 className="text-xs font-bold uppercase tracking-wider text-primary mb-2 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" />
                {t('preparation_protocol', 'Preparation Protocol & Application')}
              </h2>
              <p className="text-sm text-foreground/90 leading-relaxed whitespace-pre-line">
                {displayItem.instructions_or_remedy}
              </p>
            </div>
          )}

          {/* Cultural Significance */}
          {displayItem.cultural_significance && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
                {t('cultural_significance', 'Cultural Significance')}
              </h2>
              <p className="text-sm text-foreground/80 leading-relaxed">
                {displayItem.cultural_significance}
              </p>
            </div>
          )}

          {/* Living Custodians */}
          {displayItem.cultural_community && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
                {t('custodians', 'Living Custodians')}
              </h2>
              <p className="text-sm text-foreground/80 leading-relaxed">
                {displayItem.cultural_community}
              </p>
            </div>
          )}

          {/* Scholarly Citations */}
          {displayItem.source_citations && (
            <div className="pt-2 border-t border-border">
              <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                {t('scholarly_citations', 'Scholarly Citations')}
              </h2>
              <p className="text-xs text-muted-foreground italic">
                {displayItem.source_citations}
              </p>
            </div>
          )}

          {/* Tags */}
          {displayItem.tags && (
            <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-border">
              <Tag className="w-3.5 h-3.5 text-muted-foreground mr-1" />
              {(Array.isArray(displayItem.tags)
                ? displayItem.tags
                : typeof displayItem.tags === 'string'
                ? (displayItem.tags as string).split(',')
                : []
              ).map((tag: string, i: number) => (
                <span
                  key={i}
                  className="px-2.5 py-1 text-xs rounded-full bg-muted text-muted-foreground font-mono"
                >
                  #{tag.trim()}
                </span>
              ))}
            </div>
          )}

          {/* Related Heritage Items */}
          {related.length > 0 && (
            <div className="pt-4 border-t border-border">
              <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
                Related Regional Lore
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {related.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => handleRelatedClick(rel)}
                    className="p-3 rounded-xl bg-muted/40 hover:bg-muted border border-border text-left transition-all hover:scale-102 cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="text-[10px] text-primary font-semibold uppercase">
                        {rel.category}
                      </div>
                      <div className="text-xs font-serif font-bold text-foreground mt-0.5 line-clamp-1">
                        {rel.title}
                      </div>
                      <div className="text-[11px] text-muted-foreground mt-1 line-clamp-2">
                        {rel.summary}
                      </div>
                    </div>
                    <div className="text-[10px] text-muted-foreground font-mono mt-2">
                      {rel.sub_region || rel.region}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default EntryDetailModal
