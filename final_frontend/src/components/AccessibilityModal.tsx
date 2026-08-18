import React from 'react'
import { X, Sun, Eye, Volume2, Type, Sliders, Globe } from 'lucide-react'
import { useAccessibility, ThemeMode, FontSize, SUPPORTED_LANGUAGES, SupportedLanguage } from '@/context/AccessibilityContext'

export const AccessibilityModal: React.FC = () => {
  const {
    isAccessibilityModalOpen,
    setIsAccessibilityModalOpen,
    themeMode,
    setThemeMode,
    fontSize,
    setFontSize,
    language,
    setLanguage,
    t,
    dyslexiaFont,
    setDyslexiaFont,
    reducedMotion,
    setReducedMotion,
    textToSpeechEnabled,
    setTextToSpeechEnabled,
    bilingualScript,
    setBilingualScript,
    speakText,
    stopSpeech,
    isSpeaking
  } = useAccessibility()

  if (!isAccessibilityModalOpen) return null

  const handleTestSpeech = () => {
    if (isSpeaking) {
      stopSpeech()
    } else {
      if (language === 'hi') {
        speakText("स्मृति कोष में आपका स्वागत है। प्राचीन पारंपरिक ज्ञान एवं लोककथाओं का सुरक्षित संग्रह।")
      } else if (language === 'kn') {
        speakText("ಸ್ಮೃತಿ ಕೋಶಕ್ಕೆ ಸುಸ್ವಾಗತ. ಪಾರಂಪರಿಕ ಆಯುರ್ವೇದ ವೈದ್ಯಕೀಯ ಮತ್ತು ಜಾನಪದ ಕಥೆಗಳ ಸಂರಕ್ಷಣಾ ವೇದಿಕೆ.")
      } else if (language === 'ta') {
        speakText("ஸ்மிருதி கோஷத்திற்கு நல்வரவு. பாரம்பரிய மருத்துவ முறைகள் மற்றும் நாட்டுப்புறக் கதைகளின் பெட்டகம்.")
      } else if (language === 'es') {
        speakText("Bienvenido a Smriti Kosha. Archivo universal de sabiduría ancestral y folclore.")
      } else if (language === 'ja') {
        speakText("スムリティ・コーシャへようこそ。古代の伝統医療と民話を保存するグローバルアーカイブ。")
      } else {
        speakText("Accessibility suite enabled. Smriti Kosh preserves traditional knowledge with full inclusive access.")
      }
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="accessibility-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-rise"
    >
      <div className="relative w-full max-w-2xl bg-card border border-border rounded-2xl shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto custom-scrollbar">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-primary/10 text-primary border border-primary/20">
              <Eye className="w-6 h-6" />
            </div>
            <div>
              <h2 id="accessibility-title" className="text-xl sm:text-2xl font-serif font-bold text-foreground">
                Universal Accessibility & Language Suite
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                Select your preferred language, contrast, typography, motion, and voice speech.
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsAccessibilityModalOpen(false)}
            className="p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-colors"
            aria-label="Close accessibility modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Settings */}
        <div className="mt-6 space-y-6">
          {/* Active Language Selection */}
          <div>
            <label className="text-sm font-semibold text-foreground flex items-center gap-2 mb-3">
              <Globe className="w-4 h-4 text-primary" /> {t('language_select', 'Interface & Spoken Language')}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {SUPPORTED_LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    language === lang.code
                      ? 'bg-primary/20 border-primary text-foreground ring-2 ring-primary/40 font-bold shadow-sm'
                      : 'bg-muted/40 border-border text-muted-foreground hover:bg-muted/70 hover:text-foreground'
                  }`}
                >
                  <div className="text-sm font-semibold text-foreground">{lang.nativeName}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{lang.label} ({lang.code.toUpperCase()})</div>
                </button>
              ))}
            </div>
          </div>

          {/* Theme & Contrast */}
          <div>
            <label className="text-sm font-semibold text-foreground flex items-center gap-2 mb-3">
              <Sun className="w-4 h-4 text-primary" /> Visual Theme & Contrast Mode
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { id: 'dark' as ThemeMode, label: 'Obsidian Dark', desc: 'Default Glass', border: 'border-border' },
                { id: 'terracotta' as ThemeMode, label: 'Terracotta', desc: 'Warm Cultural', border: 'border-amber-700/50' },
                { id: 'high-contrast' as ThemeMode, label: 'High Contrast', desc: 'AAA Gold/Black', border: 'border-yellow-400' },
                { id: 'parchment' as ThemeMode, label: 'Parchment', desc: 'Warm Paper', border: 'border-amber-200' },
              ].map(theme => (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => setThemeMode(theme.id)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    themeMode === theme.id
                      ? 'bg-primary/15 border-primary text-foreground ring-2 ring-primary/40 font-medium'
                      : 'bg-muted/40 text-muted-foreground hover:bg-muted/70 hover:text-foreground ' + theme.border
                  }`}
                >
                  <div className="text-sm font-medium">{theme.label}</div>
                  <div className="text-xs opacity-75 mt-0.5">{theme.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Font Size Scaling */}
          <div>
            <label className="text-sm font-semibold text-foreground flex items-center gap-2 mb-3">
              <Type className="w-4 h-4 text-primary" /> Text & Reading Size
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'normal' as FontSize, label: 'Standard (100%)' },
                { id: 'large' as FontSize, label: 'Large (115%)' },
                { id: 'xlarge' as FontSize, label: 'Extra Large (130%)' },
              ].map(size => (
                <button
                  key={size.id}
                  type="button"
                  onClick={() => setFontSize(size.id)}
                  className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                    fontSize === size.id
                      ? 'bg-primary/15 border-primary text-foreground ring-2 ring-primary/40 font-medium'
                      : 'bg-muted/40 border-border text-muted-foreground hover:bg-muted/70 hover:text-foreground'
                  }`}
                >
                  <span className="text-sm">{size.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Toggle Switches */}
          <div className="space-y-4 pt-2 border-t border-border">
            {/* Dyslexia Typography */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-muted/30 border border-border">
              <div>
                <div className="text-sm font-medium text-foreground">Dyslexia-Friendly Typography</div>
                <div className="text-xs text-muted-foreground">Increases letter-spacing and optimizes line height for enhanced legibility</div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={dyslexiaFont}
                onClick={() => setDyslexiaFont(!dyslexiaFont)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                  dyslexiaFont ? 'bg-primary' : 'bg-muted'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    dyslexiaFont ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Reduced Motion */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-muted/30 border border-border">
              <div>
                <div className="text-sm font-medium text-foreground">Reduced Motion</div>
                <div className="text-xs text-muted-foreground">Pauses background video parallax and disables heavy 3D rotations</div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={reducedMotion}
                onClick={() => setReducedMotion(!reducedMotion)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                  reducedMotion ? 'bg-primary' : 'bg-muted'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    reducedMotion ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Text to Speech Readout */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-muted/30 border border-border">
              <div>
                <div className="text-sm font-medium text-foreground flex items-center gap-2">
                  <Volume2 className="w-4 h-4 text-primary" />
                  Screen Reader & Audio Narrator
                </div>
                <div className="text-xs text-muted-foreground">Enables voice readout of stories and remedies in your chosen language</div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleTestSpeech}
                  className="px-2.5 py-1 text-xs rounded-lg border border-border bg-muted hover:bg-muted/80 text-foreground transition-colors cursor-pointer"
                >
                  {isSpeaking ? 'Stop Audio' : 'Test Voice'}
                </button>
                <button
                  type="button"
                  role="switch"
                  aria-checked={textToSpeechEnabled}
                  onClick={() => setTextToSpeechEnabled(!textToSpeechEnabled)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                    textToSpeechEnabled ? 'bg-primary' : 'bg-muted'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      textToSpeechEnabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Bilingual Vernacular Script */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-muted/30 border border-border">
              <div>
                <div className="text-sm font-medium text-foreground">Vernacular & Native Script Display</div>
                <div className="text-xs text-muted-foreground">Prominently displays Devanagari, Kannada, Tamil, Malayalam & indigenous names</div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={bilingualScript}
                onClick={() => setBilingualScript(!bilingualScript)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                  bilingualScript ? 'bg-primary' : 'bg-muted'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    bilingualScript ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Keyboard Navigation Shortcuts */}
          <div className="p-4 rounded-xl bg-muted/20 border border-border">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5 mb-2">
              <Sliders className="w-3.5 h-3.5" /> Keyboard Shortcuts Guide
            </h3>
            <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
              <div><kbd className="px-1.5 py-0.5 rounded bg-muted border border-border font-mono text-foreground">Alt + A</kbd> : Toggle Accessibility</div>
              <div><kbd className="px-1.5 py-0.5 rounded bg-muted border border-border font-mono text-foreground">Alt + V</kbd> : Voice Lore Keeper</div>
              <div><kbd className="px-1.5 py-0.5 rounded bg-muted border border-border font-mono text-foreground">Alt + S</kbd> : Submit Wisdom</div>
              <div><kbd className="px-1.5 py-0.5 rounded bg-muted border border-border font-mono text-foreground">Esc</kbd> : Close any modal</div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-end pt-4 border-t border-border">
          <button
            type="button"
            onClick={() => setIsAccessibilityModalOpen(false)}
            className="px-6 py-2.5 rounded-full bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity cursor-pointer shadow-md"
          >
            {t('apply_done', 'Apply & Done')}
          </button>
        </div>
      </div>
    </div>
  )
}

export default AccessibilityModal
