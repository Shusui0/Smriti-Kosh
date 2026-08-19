import React from 'react'
import {
  Mic,
  Headphones,
  Sparkles,
  ArrowRight
} from 'lucide-react'
import { useAccessibility } from '@/context/AccessibilityContext'

interface HeroSectionProps {
  onJoinAsSpeaker: () => void
  onJoinAsListener: () => void
  onOpenVoiceAssistant?: () => void
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onJoinAsSpeaker,
  onJoinAsListener
}) => {
  const { t } = useAccessibility()

  return (
    <section className="relative z-10 text-center px-6 pt-24 sm:pt-36 pb-20 md:pb-28 flex flex-col items-center justify-center min-h-[calc(100vh-80px)] w-full">
      <div className="flex-1 flex flex-col items-center justify-center max-w-5xl mx-auto my-auto space-y-8">
        {/* Cultural Pill Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-widest animate-fade-rise">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{t('hero_pill', 'Universal Traditional Knowledge & Folklore Archive')}</span>
        </div>

        {/* Hero Main Heading with exact user copy */}
        <h1
          className="font-serif text-5xl sm:text-7xl md:text-8xl leading-[1.05] sm:leading-[0.98] tracking-[-0.03em] font-normal text-white max-w-5xl mx-auto animate-fade-rise"
          style={{ fontFeatureSettings: '"kern" 1, "liga" 1' }}
        >
          {t('hero_title_part1', 'Every')}{' '}
          <em className="not-italic text-amber-300 font-serif">
            {t('hero_title_part2', 'forgotten story')}
          </em>
          <br className="hidden sm:inline" />{' '}
          {t('hero_title_part3', 'deserves')}{' '}
          <em className="not-italic text-primary font-serif">
            {t('hero_title_part4', 'another voice.')}
          </em>
        </h1>

        {/* Subheading with exact user copy */}
        <p className="text-muted-foreground text-base sm:text-xl max-w-3xl mx-auto leading-relaxed tracking-wide font-light animate-fade-rise-delay">
          {t(
            'hero_subhead',
            'Connecting oral folklore, indigenous medical treatises, and dynastic epics into a living multi-parent knowledge graph. Accessible to all generations.'
          )}
        </p>

        {/* THE 2 PRIMARY ACTION BUTTONS: "Join as Speaker" & "Join as Listener" */}
        <div className="flex flex-wrap items-center justify-center gap-5 pt-4 animate-fade-rise-delay-2">
          {/* 1. JOIN AS SPEAKER */}
          <button
            type="button"
            onClick={onJoinAsSpeaker}
            className="group relative px-8 sm:px-10 py-4 sm:py-5 rounded-full bg-gradient-to-r from-amber-600 via-primary to-amber-500 text-primary-foreground text-sm sm:text-base font-bold shadow-2xl hover:scale-105 active:scale-98 transition-all cursor-pointer flex items-center gap-3 overflow-hidden ring-2 ring-primary/40"
          >
            <div className="p-1.5 rounded-full bg-black/20 text-white">
              <Mic className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </div>
            <div className="text-left flex flex-col">
              <span className="leading-tight">{t('hero_join_speaker', 'Join as Speaker')}</span>
              <span className="text-[11px] font-normal text-white/80 font-mono">
                {t('hero_join_speaker_sub', 'Dictate Lore & Record Traditions')}
              </span>
            </div>
            <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* 2. JOIN AS LISTENER */}
          <button
            type="button"
            onClick={onJoinAsListener}
            className="group px-8 sm:px-10 py-4 sm:py-5 rounded-full bg-card/80 hover:bg-card text-foreground border border-border/80 hover:border-primary text-sm sm:text-base font-bold shadow-2xl backdrop-blur-xl hover:scale-105 active:scale-98 transition-all cursor-pointer flex items-center gap-3 ring-1 ring-white/10"
          >
            <div className="p-1.5 rounded-full bg-primary/10 text-primary">
              <Headphones className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </div>
            <div className="text-left flex flex-col">
              <span className="leading-tight">{t('hero_join_listener', 'Join as Listener')}</span>
              <span className="text-[11px] font-normal text-muted-foreground font-mono">
                {t('hero_join_listener_sub', 'Explore Folklore & Medicine Archive')}
              </span>
            </div>
            <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform text-primary" />
          </button>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
