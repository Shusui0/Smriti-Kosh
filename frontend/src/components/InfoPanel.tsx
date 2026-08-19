import React, { useEffect, useCallback } from 'react'
import { HeritageEntry } from '@/data'
import { X, Volume2, MapPin, Sparkles, BookOpen, Shield, Tag, Calendar, Users, Square } from 'lucide-react'
import { useAccessibility } from '@/context/AccessibilityContext'

interface InfoPanelProps {
  entry: HeritageEntry | null
  onClose: () => void
  onSelectRelated?: (entry: HeritageEntry) => void
}

export const InfoPanel: React.FC<InfoPanelProps> = ({ entry, onClose, onSelectRelated }) => {
  const { speakText, stopSpeech, isSpeaking, bilingualScript } = useAccessibility()

  // Always stop speech when InfoPanel closes or unmounts or entry changes
  const handleClose = useCallback(() => {
    stopSpeech()
    onClose()
  }, [stopSpeech, onClose])

  useEffect(() => {
    return () => {
      stopSpeech()
    }
  }, [stopSpeech, entry])

  if (!entry) return null

  const handleReadAloud = () => {
    if (isSpeaking) {
      stopSpeech()
    } else {
      const readout = `${entry.title}. ${entry.summary} ${entry.detailedText}`
      speakText(readout)
    }
  }

  const handleSelectRelated = (relatedEntry: HeritageEntry) => {
    stopSpeech()
    if (onSelectRelated) onSelectRelated(relatedEntry)
  }

  return (
    <div className="p-6 rounded-3xl bg-card border border-border shadow-2xl backdrop-blur-xl space-y-5 max-h-[580px] overflow-y-auto custom-scrollbar">
      {/* Header Banner */}
      <div className="flex items-start justify-between gap-3 pb-3 border-b border-border">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-primary/10 text-primary border border-primary/20">
              {entry.category}
            </span>
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <MapPin className="w-3 h-3 text-primary" /> {entry.region}, {entry.country}
            </span>
          </div>
          <h3 className="font-serif text-2xl font-bold text-foreground mt-1.5 leading-snug">
            {entry.title}
          </h3>
          {bilingualScript && entry.originalName && (
            <div className="text-sm font-serif text-primary mt-0.5">
              {entry.originalName} {entry.phonetic ? `[${entry.phonetic}]` : ''}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReadAloud}
            className={`p-2 rounded-full border transition-all cursor-pointer ${
              isSpeaking
                ? 'bg-primary text-primary-foreground border-primary animate-pulse'
                : 'bg-muted/60 text-foreground border-border hover:bg-primary hover:text-primary-foreground'
            }`}
            title={isSpeaking ? 'Stop voice' : 'Read entry aloud'}
          >
            {isSpeaking ? <Square className="w-3.5 h-3.5 fill-current" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={handleClose}
            className="p-2 rounded-full bg-muted/60 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-colors cursor-pointer"
            title="Close panel"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Image if available */}
      {entry.imageUrl && (
        <div className="h-44 w-full rounded-2xl overflow-hidden bg-muted border border-border">
          <img src={entry.imageUrl} alt={entry.title} className="w-full h-full object-cover" />
        </div>
      )}

      {/* Summary */}
      <div className="space-y-1.5">
        <h4 className="text-xs uppercase font-bold tracking-wider text-muted-foreground flex items-center gap-1">
          <BookOpen className="w-3.5 h-3.5 text-primary" /> Oral Lore & Summary
        </h4>
        <p className="text-sm text-foreground leading-relaxed font-light">{entry.summary}</p>
      </div>

      {/* Detailed Text */}
      <div className="space-y-1.5">
        <h4 className="text-xs uppercase font-bold tracking-wider text-muted-foreground">Historical Context</h4>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{entry.detailedText}</p>
      </div>

      {/* Remedy / Preparation Protocol */}
      {entry.remedyOrProtocol && (
        <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20 space-y-1.5">
          <h4 className="text-xs font-semibold text-foreground flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-primary" /> Preparation Protocol & Practice
          </h4>
          <p className="text-xs sm:text-sm text-foreground whitespace-pre-line leading-relaxed">
            {entry.remedyOrProtocol}
          </p>
        </div>
      )}

      {/* Citations & Custodians */}
      <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-muted-foreground border-t border-border">
        <div>
          <span className="font-semibold text-foreground">Custodians:</span>
          <p className="mt-0.5">{entry.custodians || 'Traditional Knowledge Keepers'}</p>
        </div>
        <div>
          <span className="font-semibold text-foreground">Citations:</span>
          <p className="mt-0.5">{entry.citations || 'Oral Lineage Archive'}</p>
        </div>
      </div>
    </div>
  )
}

export default InfoPanel
