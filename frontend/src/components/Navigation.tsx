import React, { useState } from 'react'
import {
  Menu,
  X,
  Eye,
  Mic,
  ShieldCheck,
  Sparkles,
  Globe,
  Layers
} from 'lucide-react'
import { useAccessibility, SUPPORTED_LANGUAGES, SupportedLanguage } from '@/context/AccessibilityContext'

interface NavigationProps {
  onNavigateToHome?: () => void
  onNavigateToStories?: () => void
  onNavigateToSubmit?: () => void
  onOpenVoiceAssistant?: () => void
  onOpenAdmin?: () => void
}

export const Navigation: React.FC<NavigationProps> = ({
  onNavigateToHome,
  onNavigateToStories,
  onNavigateToSubmit,
  onOpenVoiceAssistant,
  onOpenAdmin
}) => {
  const { setIsAccessibilityModalOpen, language, setLanguage, t, uiMode, toggleUiMode } = useAccessibility()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLinkClick = (action?: string, targetId?: string) => {
    setMobileMenuOpen(false)
    if (action === 'stories' && onNavigateToStories) {
      onNavigateToStories()
    } else if (action === 'submit' && onNavigateToSubmit) {
      onNavigateToSubmit()
    } else if (action === 'home' && onNavigateToHome) {
      onNavigateToHome()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else if (targetId) {
      const elem = document.querySelector(targetId)
      if (elem) {
        elem.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-background/90 border-b border-border transition-colors duration-300">
      <nav className="max-w-7xl mx-auto px-6 sm:px-8 py-3 grid grid-cols-2 md:grid-cols-3 items-center">
        {/* Left Side: Navigation Links (Clean Home & About) */}
        <div className="hidden md:flex items-center gap-6 text-sm">
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer font-medium"
          >
            {t('nav_home', 'Home')}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(undefined, '#about')}
            className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer font-medium"
          >
            {t('nav_about', 'About')}
          </button>
        </div>

        {/* Mobile Hamburger (left on mobile) */}
        <div className="flex md:hidden items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-muted-foreground hover:text-foreground p-2 rounded-lg transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Center: "SmritiKosha" Title */}
        <div className="flex items-center justify-center">
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="flex items-center justify-center gap-2 select-none group cursor-pointer transition-all hover:scale-105"
            title="SmritiKosha - Return to Home"
          >
            <Sparkles className="w-4 h-4 text-primary group-hover:rotate-12 transition-transform" />
            <span className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
              SmritiKosha
            </span>
          </button>
        </div>

        {/* Right Side: Action Controls */}
        <div className="hidden md:flex items-center justify-end gap-3">
          {/* Simple one UI Toggle Button */}
          <button
            type="button"
            onClick={toggleUiMode}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/40 text-xs font-semibold shadow-sm transition-all hover:scale-105 cursor-pointer"
            title={t('nav_simple_toggle', 'Switch to Simple UI Mode')}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{uiMode === 'simple' ? t('switch_to_complex', 'Standard UI') : t('nav_simple_toggle', 'Simple one')}</span>
          </button>

          {/* Language Selector */}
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

          {/* Voice AI Assistant Button */}
          <button
            type="button"
            onClick={onOpenVoiceAssistant}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/60 hover:bg-muted text-foreground border border-border text-xs font-medium transition-all hover:scale-105 cursor-pointer"
            title="Smriti Vani - Spoken Lore Keeper"
          >
            <Mic className="w-3.5 h-3.5 text-primary" />
            <span>Smriti Vani</span>
          </button>

          {/* Host Moderation Gate (Passcode Protected) */}
          <button
            type="button"
            onClick={onOpenAdmin}
            className="p-2 rounded-full bg-muted/40 hover:bg-muted text-muted-foreground hover:text-amber-400 border border-border transition-colors cursor-pointer"
            title={t('host_moderation', 'Host Moderation Panel')}
            aria-label="Host Curatorial Portal"
          >
            <ShieldCheck className="w-4 h-4" />
          </button>

          {/* Accessibility Suite Button */}
          <button
            type="button"
            onClick={() => setIsAccessibilityModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-semibold shadow hover:opacity-90 transition-all hover:scale-105 cursor-pointer"
            title={t('accessibility_settings', 'Accessibility and Display Suite')}
            aria-label="Open accessibility settings"
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">{t('accessibility_settings', 'Accessibility')}</span>
          </button>
        </div>

        {/* Mobile Right Controls */}
        <div className="flex md:hidden items-center justify-end gap-2">
          <button
            type="button"
            onClick={toggleUiMode}
            className="px-2 py-1 text-[11px] rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold"
          >
            {uiMode === 'simple' ? 'Std' : 'Simple'}
          </button>

          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as SupportedLanguage)}
            className="px-2 py-1 text-xs rounded-lg bg-card border border-border text-foreground font-semibold"
          >
            {SUPPORTED_LANGUAGES.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.code.toUpperCase()}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setIsAccessibilityModalOpen(true)}
            className="p-2 rounded-lg bg-primary text-primary-foreground text-xs"
            aria-label="Accessibility"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden w-full px-6 py-6 bg-card border-b border-border flex flex-col gap-3 z-50 animate-fade-rise">
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="text-left py-2 font-medium text-foreground border-b border-border/50 flex items-center justify-between"
          >
            <span>{t('nav_home', 'Home')}</span>
            <span className="text-xs text-muted-foreground">→</span>
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('stories')}
            className="text-left py-2 font-medium text-foreground border-b border-border/50 flex items-center justify-between"
          >
            <span>{t('nav_stories', 'Stories & Lore')}</span>
            <span className="text-xs text-muted-foreground">→</span>
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('submit')}
            className="text-left py-2 font-medium text-foreground border-b border-border/50 flex items-center justify-between"
          >
            <span>{t('nav_submit', 'Submit Wisdom')}</span>
            <span className="text-xs text-muted-foreground">→</span>
          </button>

          <button
            type="button"
            onClick={toggleUiMode}
            className="text-left py-2 font-medium text-amber-300 border-b border-border/50 flex items-center justify-between"
          >
            <span>{uiMode === 'simple' ? t('switch_to_complex', 'Standard UI') : t('nav_simple_toggle', 'Simple one')}</span>
            <span className="text-xs text-muted-foreground">⚡</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false)
              if (onOpenVoiceAssistant) onOpenVoiceAssistant()
            }}
            className="text-left py-2 font-medium text-foreground border-b border-border/50 flex items-center justify-between"
          >
            <span className="flex items-center gap-2">
              <Mic className="w-4 h-4 text-primary" />
              Smriti Vani
            </span>
            <span className="text-xs text-muted-foreground">🎤</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false)
              if (onOpenAdmin) onOpenAdmin()
            }}
            className="text-left py-2 font-medium text-foreground flex items-center justify-between"
          >
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              {t('host_moderation', 'Host Curatorial Panel')}
            </span>
            <span className="text-xs text-muted-foreground">🔒</span>
          </button>
        </div>
      )}
    </header>
  )
}

export default Navigation
