import React, { useEffect, useState } from 'react'
import { ChevronDown, Sparkles, Mic, PlusCircle, BookOpen, Compass, Globe } from 'lucide-react'
import { fetchStats, StatsOverview } from '@/lib/api'

interface HeroSectionProps {
  onExplore?: () => void
  onOpenVoiceAssistant?: () => void
  onOpenContribute?: () => void
}

interface StatItemProps {
  icon: string
  targetNumber: number
  label: string
  delay: number
}

const AnimatedStat: React.FC<StatItemProps> = ({ icon, targetNumber, label, delay }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTimestamp: number | null = null
    let rafId: number
    const duration = 2000

    const timer = setTimeout(() => {
      const step = (timestamp: number) => {
        if (document.hidden) {
          rafId = requestAnimationFrame(step)
          return
        }

        if (!startTimestamp) startTimestamp = timestamp
        const progress = Math.min((timestamp - startTimestamp) / duration, 1)
        const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
        setCount(Math.floor(easeOut * targetNumber))

        if (progress < 1) {
          rafId = requestAnimationFrame(step)
        } else {
          setCount(targetNumber)
        }
      }
      rafId = requestAnimationFrame(step)
    }, delay)

    return () => {
      clearTimeout(timer)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [targetNumber, delay])

  return (
    <div className="flex flex-col items-center text-center p-3 rounded-2xl bg-card/40 border border-border/60 backdrop-blur-md">
      <span className="text-xl sm:text-2xl mb-1 select-none" role="img" aria-hidden="true">
        {icon}
      </span>
      <span className="font-serif text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
        {count.toLocaleString()}
      </span>
      <span className="text-[11px] sm:text-xs text-muted-foreground uppercase tracking-wider mt-0.5">
        {label}
      </span>
    </div>
  )
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExplore,
  onOpenVoiceAssistant,
  onOpenContribute
}) => {
  const [stats, setStats] = useState<StatsOverview>({
    total_heritage_items: 157,
    total_graph_nodes: 9,
    total_contributions: 13,
    total_regions: 8,
    total_categories: 5
  })

  useEffect(() => {
    fetchStats().then(s => {
      if (s) setStats(s)
    })
  }, [])

  return (
    <section className="relative z-10 text-center px-6 pt-24 sm:pt-32 pb-20 md:pb-28 flex flex-col items-center justify-center min-h-[calc(100vh-80px)] w-full">
      <div className="flex-1 flex flex-col items-center justify-center max-w-5xl mx-auto my-auto space-y-6">
        {/* Cultural Pill Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-widest animate-fade-rise">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Universal Traditional Knowledge & Folklore Archive</span>
        </div>

        {/* Hero Heading with optical kerning */}
        <h1
          className="font-serif text-5xl sm:text-7xl md:text-8xl leading-[1.05] sm:leading-[0.98] tracking-[-0.03em] font-normal text-white max-w-5xl mx-auto animate-fade-rise"
          style={{ fontFeatureSettings: '"kern" 1, "liga" 1' }}
        >
          Every <em className="not-italic text-amber-300 font-serif">forgotten story</em>
          <br className="hidden sm:inline" />
          {" "}deserves <em className="not-italic text-primary font-serif">another voice.</em>
        </h1>

        {/* Subheading */}
        <p className="text-muted-foreground text-base sm:text-xl max-w-3xl mx-auto leading-relaxed tracking-wide font-light animate-fade-rise-delay">
          Connecting oral folklore, indigenous medical treatises, and dynastic epics into a living multi-parent knowledge graph. Accessible to all generations.
        </p>

        {/* Hero CTA Button Group */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4 animate-fade-rise-delay-2">
          {/* Main CTA calling onExplore */}
          <button
            type="button"
            onClick={onExplore}
            className="liquid-glass rounded-full px-8 py-4 text-sm sm:text-base font-semibold text-foreground hover:scale-105 active:scale-98 transition-all cursor-pointer flex items-center gap-2 shadow-2xl bg-primary/20 border border-primary/40"
          >
            <Globe className="w-4 h-4 text-primary" />
            <span>Explore 3D Memory Map</span>
          </button>

          <button
            type="button"
            onClick={onOpenVoiceAssistant}
            className="liquid-glass rounded-full px-7 py-4 text-sm sm:text-base font-semibold text-foreground hover:scale-105 active:scale-98 transition-all cursor-pointer flex items-center gap-2"
          >
            <Mic className="w-4 h-4 text-amber-400" />
            <span>Smriti Vani (Voice AI)</span>
          </button>

          <button
            type="button"
            onClick={onOpenContribute}
            className="rounded-full px-7 py-4 text-sm sm:text-base font-semibold bg-muted/60 hover:bg-muted text-foreground border border-border hover:scale-105 active:scale-98 transition-all cursor-pointer flex items-center gap-2"
          >
            <PlusCircle className="w-4 h-4 text-emerald-400" />
            <span>Preserve Wisdom</span>
          </button>
        </div>
      </div>

      {/* Centered Statistics Row */}
      <div className="w-full max-w-4xl mx-auto mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
        <AnimatedStat
          icon="📜"
          targetNumber={stats.total_heritage_items || 157}
          label="Traditional Entries"
          delay={200}
        />
        <AnimatedStat
          icon="🌿"
          targetNumber={stats.total_categories || 5}
          label="Knowledge Domains"
          delay={400}
        />
        <AnimatedStat
          icon="🌍"
          targetNumber={stats.total_regions || 8}
          label="Global Ecosystems"
          delay={600}
        />
        <AnimatedStat
          icon="🎙"
          targetNumber={stats.total_contributions || 13}
          label="Custodial Records"
          delay={800}
        />
      </div>

      {/* Scroll Down Indicator */}
      <button
        onClick={onExplore}
        type="button"
        className="mt-12 flex flex-col items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors cursor-pointer group"
      >
        <span className="text-[11px] uppercase tracking-widest font-mono group-hover:text-primary">
          Discover Geography & 3D Globe
        </span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </button>
    </section>
  )
}
