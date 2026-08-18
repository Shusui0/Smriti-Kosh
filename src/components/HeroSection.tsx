import React, { useEffect, useState } from "react"
import { ChevronDown } from "lucide-react"

interface StatItemProps {
  icon: string
  targetNumber: number
  label: string
  delay: number
  animationDelayStyle: string
}

const AnimatedStat: React.FC<StatItemProps> = ({
  icon,
  targetNumber,
  label,
  delay,
  animationDelayStyle,
}) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTimestamp: number | null = null
    let rafId: number
    const duration = 2400

    const timer = setTimeout(() => {
      const step = (timestamp: number) => {
        // Pause animations when tab is hidden
        if (document.hidden) {
          rafId = requestAnimationFrame(step)
          return
        }

        if (!startTimestamp) startTimestamp = timestamp
        const progress = Math.min((timestamp - startTimestamp) / duration, 1)
        // Premium Ease Out Exponential Easing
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
    <div
      className="flex flex-col items-center text-center opacity-0 animate-fade-rise"
      style={{ animationDelay: animationDelayStyle, animationFillMode: "forwards" }}
    >
      <span className="text-xl sm:text-2xl mb-2 select-none" role="img" aria-hidden="true">
        {icon}
      </span>
      <span 
        className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-white select-all"
        style={{ fontFeatureSettings: '"tnum" 1, "kern" 1' }}
      >
        {count.toLocaleString()}
      </span>
      <span className="text-xs sm:text-sm text-muted-foreground tracking-wider uppercase mt-1">
        {label}
      </span>
    </div>
  )
}

const statsData = [
  { icon: "🎙", targetNumber: 2451, label: "Stories", delay: 600, animationDelayStyle: "0.65s" },
  { icon: "🌍", targetNumber: 132, label: "Villages", delay: 750, animationDelayStyle: "0.8s" },
  { icon: "📜", targetNumber: 9840, label: "Memories", delay: 900, animationDelayStyle: "0.95s" },
  { icon: "🌿", targetNumber: 742, label: "Traditions", delay: 1050, animationDelayStyle: "1.1s" },
]

interface HeroSectionProps {
  onExplore?: () => void
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExplore }) => {
  const handleScrollDown = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    })
  }

  return (
    <section className="relative z-10 text-center px-6 pt-28 sm:pt-36 pb-36 md:pb-40 flex flex-col items-center justify-center min-h-[calc(100vh-88px)] w-full">
      <div className="flex-1 flex flex-col items-center justify-center max-w-5xl mx-auto my-auto">
        {/* Hero Heading with optical kerning and line height adjustments */}
        <h1 
          className="font-serif text-5xl sm:text-7xl md:text-8xl leading-[1.05] sm:leading-[0.98] md:leading-[0.95] tracking-[-0.03em] font-normal text-white max-w-5xl mx-auto animate-fade-rise"
          style={{ fontFeatureSettings: '"kern" 1, "liga" 1' }}
        >
          Every{" "}
          <em className="not-italic text-muted-foreground">forgotten story</em>
          <br className="hidden sm:inline" />
          {" "}deserves{" "}
          <em className="not-italic text-muted-foreground">another voice.</em>
        </h1>

        {/* Subheading with improved readability */}
        <p className="text-muted-foreground/90 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mt-8 tracking-wide font-light animate-fade-rise-delay">
          Every conversation with an elder becomes part of an evolving cultural
          knowledge graph. Explore traditions, ask questions, and preserve heritage
          before it disappears.
        </p>

        {/* Hero CTA Button with smooth hover and specular reflection */}
        <div className="animate-fade-rise-delay-2">
          <button
            type="button"
            onClick={onExplore}
            className="liquid-glass rounded-full px-14 py-5 text-base font-medium text-foreground mt-12 hover:scale-[1.03] active:scale-[0.98] transition-all duration-500 cursor-pointer inline-flex items-center justify-center"
          >
            Explore Memories
          </button>
        </div>
      </div>

      {/* Centered Statistics Row */}
      <div className="w-full max-w-5xl mx-auto mt-16 sm:mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12">
        {statsData.map((stat) => (
          <AnimatedStat
            key={stat.label}
            icon={stat.icon}
            targetNumber={stat.targetNumber}
            label={stat.label}
            delay={stat.delay}
            animationDelayStyle={stat.animationDelayStyle}
          />
        ))}
      </div>

      {/* Bottom Center Scroll Indicator with smooth scroll */}
      <button
        onClick={handleScrollDown}
        type="button"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 select-none pointer-events-auto cursor-pointer focus:outline-none group"
      >
        <span className="text-[10px] sm:text-xs font-normal tracking-[0.2em] uppercase text-muted-foreground group-hover:text-foreground transition-colors duration-300">
          Discover the Archive
        </span>
        <div className="animate-gentle-bounce text-muted-foreground group-hover:text-foreground transition-colors duration-300">
          <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.5]" />
        </div>
      </button>

      {/* Bottom Right Quote with fade and slight floating animation */}
      <div className="fixed sm:absolute bottom-6 right-6 sm:bottom-8 sm:right-8 z-20 pointer-events-none text-right animate-slow-fade">
        <div className="animate-float-quote">
          <p className="font-serif italic text-xs sm:text-sm tracking-wide text-muted-foreground opacity-70 max-w-xs">
            &ldquo;The oldest library is a grandmother&rsquo;s memory.&rdquo;
          </p>
        </div>
      </div>
    </section>
  )
}
