import React, { useState } from 'react'
import { Menu, X, Eye, Mic, PlusCircle, ShieldCheck, Sparkles, Globe, Compass } from 'lucide-react'
import { useAccessibility, SUPPORTED_LANGUAGES, SupportedLanguage } from '@/context/AccessibilityContext'

interface NavigationProps {
  onNavigateToMap?: () => void
  onNavigateToHome?: () => void
  onNavigateToSubmit?: () => void
  onOpenVoiceAssistant?: () => void
  onOpenContribute?: () => void
  onOpenAdmin?: () => void
}

export const Navigation: React.FC<NavigationProps> = ({
  onNavigateToMap,
  onNavigateToHome,
  onNavigateToSubmit,
  onOpenVoiceAssistant,
  onOpenContribute,
  onOpenAdmin
}) => {
  const { setIsAccessibilityModalOpen, language, setLanguage, t } = useAccessibility()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = [
    { label: t('nav_home', 'Home'), action: 'home' },
    { label: t('nav_stories', 'Stories'), targetId: '#stories' },
    { label: t('nav_map', 'Heritage Map'), action: 'map' },
    { label: t('nav_submit', 'Submit Wisdom'), action: 'submit' },
    { label: t('nav_about', 'About'), targetId: '#about' }
  ]

  const handleLinkClick = (link: { label: string; action?: string; targetId?: string }) => {
    setMobileMenuOpen(false)
    if (link.action === 'map' && onNavigateToMap) {
      onNavigateToMap()
    } else if (link.action === 'submit' && onNavigateToSubmit) {
      onNavigateToSubmit()
    } else if (link.action === 'home' && onNavigateToHome) {
      onNavigateToHome()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else if (link.targetId) {
      const elem = document.querySelector(link.targetId)
      if (elem) {
        elem.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-background/80 border-b border-border transition-colors duration-300">
      <nav className="max-w-7xl mx-auto flex justify-between items-center px-6 sm:px-8 py-3.5">
        {/* "Smriti Kosha" Serif Logo */}
        <button
          type="button"
          onClick={onNavigateToHome}
          className="flex items-center gap-2.5 select-none group text-left cursor-pointer"
        >
          <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <span className="font-serif text-2xl tracking-tight text-foreground font-bold">
              Smriti Kosha
            </span>
            <span className="hidden sm:inline-block ml-2 text-[10px] uppercase font-mono tracking-widest text-primary/80 bg-primary/10 px-2 py-0.5 rounded">
              Living Archive
            </span>
          </div>
        </button>

        {/* Staggered Fade-in Nav Links */}
        <div className="hidden lg:flex items-center gap-7 text-sm font-normal">
          {navLinks.map((link, idx) => (
            <button
              key={link.label}
              type="button"
              onClick={() => handleLinkClick(link)}
              className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer animate-fade-rise"
              style={{ animationDelay: `${0.1 + idx * 0.08}s` }}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Action Controls & Glassmorphic "liquid-glass" Pill CTA */}
        <div className="hidden md:flex items-center gap-3">
          {/* Live Language Selector */}
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-card border border-border shadow-inner">
            <Globe className="w-3.5 h-3.5 text-primary ml-1" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as SupportedLanguage)}
              aria-label="Language translation selector"
              className="bg-transparent text-xs font-semibold text-foreground focus:outline-none cursor-pointer pr-1"
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code} className="bg-card text-foreground">
                  {lang.nativeName} ({lang.code.toUpperCase()})
                </option>
              ))}
            </select>
          </div>

          {/* Glassmorphic Liquid-Glass Pill Button "Explore Memories" */}
          <button
            type="button"
            onClick={onNavigateToMap}
            className="liquid-glass flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-foreground hover:text-primary hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-lg"
          >
            <Compass className="w-3.5 h-3.5 text-primary" />
            <span>{t('nav_explore', 'Explore Memories')}</span>
          </button>

          {/* Voice AI Assistant */}
          <button
            type="button"
            onClick={onOpenVoiceAssistant}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-muted/60 hover:bg-muted text-foreground border border-border text-xs font-medium transition-all hover:scale-105 cursor-pointer"
            title="Smriti Vani - Spoken Lore Keeper"
          >
            <Mic className="w-3.5 h-3.5 text-primary" />
            <span>{t('nav_voice', 'Smriti Vani')}</span>
          </button>

          {/* Dedicated Submit Wisdom Screen Button */}
          <button
            type="button"
            onClick={onNavigateToSubmit || onOpenContribute}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary/20 hover:bg-primary/30 text-foreground border border-primary/40 text-xs font-semibold transition-all hover:scale-105 cursor-pointer shadow-sm"
            title="Submit & Preserve Knowledge"
          >
            <PlusCircle className="w-3.5 h-3.5 text-primary" />
            <span>{t('nav_submit', 'Submit Lore')}</span>
          </button>

          {/* Admin Moderation */}
          <button
            type="button"
            onClick={onOpenAdmin}
            className="p-2 rounded-full bg-muted/40 hover:bg-muted text-muted-foreground hover:text-foreground border border-border transition-colors cursor-pointer"
            title="Curatorial Panel"
            aria-label="Moderation Panel"
          >
            <ShieldCheck className="w-4 h-4" />
          </button>

          {/* Dedicated Accessibility Suite Button */}
          <button
            type="button"
            onClick={() => setIsAccessibilityModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-primary text-primary-foreground text-xs font-semibold shadow-lg hover:opacity-90 transition-all hover:scale-105 cursor-pointer"
            title="Accessibility and Display Suite"
            aria-label="Open accessibility settings"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Accessibility</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          {/* Mobile Language Selector */}
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as SupportedLanguage)}
            className="px-2 py-1 text-xs rounded-lg bg-card border border-border text-foreground font-semibold"
          >
            {SUPPORTED_LANGUAGES.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.nativeName}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setIsAccessibilityModalOpen(true)}
            className="p-2 rounded-lg bg-primary text-primary-foreground text-xs font-medium"
            aria-label="Accessibility"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-muted-foreground hover:text-foreground p-2 rounded-lg transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden w-full px-6 py-6 bg-card border-b border-border flex flex-col gap-3 z-50 animate-fade-rise">
          {navLinks.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => handleLinkClick(link)}
              className="text-left text-sm font-medium text-muted-foreground hover:text-foreground py-1 cursor-pointer"
            >
              {link.label}
            </button>
          ))}

          <div className="pt-3 border-t border-border flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false)
                if (onNavigateToMap) onNavigateToMap()
              }}
              className="liquid-glass flex items-center justify-center gap-2 py-3 rounded-xl text-primary font-semibold text-xs"
            >
              <Compass className="w-4 h-4" /> {t('nav_explore', 'Explore Memories (3D Earth)')}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false)
                if (onNavigateToSubmit) onNavigateToSubmit()
                else if (onOpenContribute) onOpenContribute()
              }}
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-primary/20 text-foreground border border-primary/30 text-xs font-medium"
            >
              <PlusCircle className="w-4 h-4 text-primary" /> {t('nav_submit', 'Submit Lore & Remedies')}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false)
                if (onOpenVoiceAssistant) onOpenVoiceAssistant()
              }}
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-muted text-foreground text-xs font-medium"
            >
              <Mic className="w-4 h-4 text-primary" /> {t('nav_voice', 'Spoken Lore Keeper (Smriti Vani)')}
            </button>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navigation
