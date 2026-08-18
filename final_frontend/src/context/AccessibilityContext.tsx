import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react'

export type ThemeMode = 'dark' | 'terracotta' | 'high-contrast' | 'parchment'
export type FontSize = 'normal' | 'large' | 'xlarge'
export type SupportedLanguage = 'en' | 'hi' | 'kn' | 'ta' | 'es' | 'ja'

export interface LanguageOption {
  code: SupportedLanguage
  label: string
  nativeName: string
  speechLocale: string
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', label: 'English', nativeName: 'English', speechLocale: 'en-IN' },
  { code: 'hi', label: 'Hindi', nativeName: 'हिन्दी', speechLocale: 'hi-IN' },
  { code: 'kn', label: 'Kannada', nativeName: 'ಕನ್ನಡ', speechLocale: 'kn-IN' },
  { code: 'ta', label: 'Tamil', nativeName: 'தமிழ்', speechLocale: 'ta-IN' },
  { code: 'es', label: 'Spanish', nativeName: 'Español', speechLocale: 'es-ES' },
  { code: 'ja', label: 'Japanese', nativeName: '日本語', speechLocale: 'ja-JP' }
]

const TRANSLATIONS: Record<SupportedLanguage, Record<string, string>> = {
  en: {
    nav_home: 'Home',
    nav_stories: 'Stories',
    nav_map: 'Heritage Map',
    nav_submit: 'Submit Wisdom',
    nav_about: 'About',
    nav_explore: 'Explore Memories',
    nav_voice: 'Smriti Vani',
    all_lore: 'All Knowledge',
    verified: 'Verified Ancient',
    to_be_verified: 'To-be Verified',
    trad_med: 'Traditional Medicine',
    trad_cult: 'Traditional Culture',
    folklore: 'Folklores & Myths',
    monuments: 'Regional History',
    cuisine: 'Traditional Cuisine',
    search_placeholder: 'Search by folklore title, herbal ingredient, deity, village...',
    records_preserved: 'records preserved',
    read_record: 'Read Record →',
    explore: 'Explore',
    filter_category: 'Category:',
    filter_region: 'Region:',
    featured_gems: 'Featured Gems',
    reset_filters: 'Reset Filters',
    apply_done: 'Apply & Done',
    language_select: 'Interface & Spoken Language'
  },
  hi: {
    nav_home: 'मुख्य पृष्ठ',
    nav_stories: 'कहानियां',
    nav_map: 'विरासत मानचित्र',
    nav_submit: 'ज्ञान साझा करें',
    nav_about: 'हमारे बारे में',
    nav_explore: 'स्मृतियां देखें',
    nav_voice: 'स्मृति वाणी',
    all_lore: 'संपूर्ण ज्ञान',
    verified: 'प्रमाणित प्राचीन',
    to_be_verified: 'सत्यापन शेष',
    trad_med: 'पारंपरिक चिकित्सा',
    trad_cult: 'पारंपरिक संस्कृति',
    folklore: 'लोककथाएं एवं मिथक',
    monuments: 'क्षेत्रीय इतिहास',
    cuisine: 'पारंपरिक भोजन',
    search_placeholder: 'लोककथा, जड़ी-बूटी, देवता, गाँव के नाम से खोजें...',
    records_preserved: 'अभिलेख सुरक्षित',
    read_record: 'विवरण पढ़ें →',
    explore: 'देखें',
    filter_category: 'श्रेणी:',
    filter_region: 'क्षेत्र:',
    featured_gems: 'विशेष संकलन',
    reset_filters: 'फ़िल्टर हटाएं',
    apply_done: 'लागू करें',
    language_select: 'भाषा चुनें'
  },
  kn: {
    nav_home: 'ಮುಖಪುಟ',
    nav_stories: 'ಕಥೆಗಳು',
    nav_map: 'ಪರಂಪರೆ ನಕ್ಷೆ',
    nav_submit: 'ಜ್ಞಾನ ಸಲ್ಲಿಸಿ',
    nav_about: 'ವಿವರ',
    nav_explore: 'ನೆನಪುಗಳನ್ನು ಅನ್ವೇಷಿಸಿ',
    nav_voice: 'ಸ್ಮೃತಿ ವಾಣಿ',
    all_lore: 'ಎಲ್ಲಾ ಜ್ಞಾನ',
    verified: 'ಪ್ರಾಚೀನ ಪರಿಶೀಲಿತ',
    to_be_verified: 'ಪರಿಶೀಲನೆ ಬಾಕಿ',
    trad_med: 'ಸಾಂಪ್ರದಾಯಿಕ ವೈದ್ಯಕೀಯ',
    trad_cult: 'ಸಾಂಪ್ರದಾಯಿಕ ಸಂಸ್ಕೃತಿ',
    folklore: 'ಜಾನಪದ ಕಥೆಗಳು',
    monuments: 'ಪ್ರಾದೇಶಿಕ ಇತಿಹಾಸ',
    cuisine: 'ಪಾರಂಪರಿಕ ಆಹಾರ',
    search_placeholder: 'ಜಾನಪದ ಕಥೆ, ಗಿಡಮೂಲಿಕೆ, ದೇವರು, ಊರಿನಿಂದ ಹುಡುಕಿ...',
    records_preserved: 'ದಾಖಲೆಗಳು ಸಂರಕ್ಷಿತ',
    read_record: 'ದಾಖಲೆ ಓದಿ →',
    explore: 'ಅನ್ವೇಷಿಸಿ',
    filter_category: 'ವರ್ಗ:',
    filter_region: 'ಪ್ರದೇಶ:',
    featured_gems: 'ವಿಶೇಷ ರತ್ನಗಳು',
    reset_filters: 'ಫಿಲ್ಟರ್ ಮರುಹೊಂದಿಸಿ',
    apply_done: 'ಅನ್ವಯಿಸಿ',
    language_select: 'ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ'
  },
  ta: {
    nav_home: 'முகப்பு',
    nav_stories: 'கதைகள்',
    nav_map: 'பாரம்பரிய வரைபடம்',
    nav_submit: 'ஞானம் சமர்ப்பிக்கவும்',
    nav_about: 'பற்றி',
    nav_explore: 'நினைவுகளை ஆராயுங்கள்',
    nav_voice: 'ஸ்மிருதி வாணி',
    all_lore: 'அனைத்து அறிவு',
    verified: 'சரிபார்க்கப்பட்ட பண்டைய',
    to_be_verified: 'சரிபார்க்கப்பட உள்ளது',
    trad_med: 'பாரம்பரிய மருத்துவம்',
    trad_cult: 'பாரம்பரிய கலாச்சாரம்',
    folklore: 'நாட்டுப்புறக் கதைகள்',
    monuments: 'பிராந்திய வரலாறு',
    cuisine: 'பாரம்பரிய உணவு',
    search_placeholder: 'நாட்டுப்புறக் கதை, மூலிகை, கடவுள் மூலம் தேட...',
    records_preserved: 'பதிவுகள் பாதுகாக்கப்பட்டுள்ளன',
    read_record: 'பதிவைப் படியுங்கள் →',
    explore: 'ஆராய்க',
    filter_category: 'வகை:',
    filter_region: 'பிராந்தியம்:',
    featured_gems: 'சிறப்பு முத்துக்கள்',
    reset_filters: 'மீட்டமைக்கவும்',
    apply_done: 'பயன்படுத்துக',
    language_select: 'மொழியைத் தேர்ந்தெடுக்கவும்'
  },
  es: {
    nav_home: 'Inicio',
    nav_stories: 'Historias',
    nav_map: 'Mapa de Patrimonio',
    nav_submit: 'Enviar Sabiduría',
    nav_about: 'Acerca de',
    nav_explore: 'Explorar Memorias',
    nav_voice: 'Smriti Vani',
    all_lore: 'Todo el Conocimiento',
    verified: 'Antiguo Verificado',
    to_be_verified: 'Por Verificar',
    trad_med: 'Medicina Tradicional',
    trad_cult: 'Cultura Tradicional',
    folklore: 'Folclore y Mitos',
    monuments: 'Historia Regional',
    cuisine: 'Cocina Tradicional',
    search_placeholder: 'Buscar por título, hierba medicinal, deidad, pueblo...',
    records_preserved: 'registros preservados',
    read_record: 'Leer Registro →',
    explore: 'Explorar',
    filter_category: 'Categoría:',
    filter_region: 'Región:',
    featured_gems: 'Joyas Destacadas',
    reset_filters: 'Restablecer Filtros',
    apply_done: 'Aplicar y Listo',
    language_select: 'Idioma de Interfaz'
  },
  ja: {
    nav_home: 'ホーム',
    nav_stories: '物語',
    nav_map: '遺産マップ',
    nav_submit: '知恵を投稿',
    nav_about: '概要',
    nav_explore: '記憶を探索',
    nav_voice: 'スムリティ・ヴァニ',
    all_lore: 'すべての知識',
    verified: '検証済み古代',
    to_be_verified: '未検証',
    trad_med: '伝統医学',
    trad_cult: '伝統文化',
    folklore: '民話・神話',
    monuments: '地域史・遺跡',
    cuisine: '伝統料理',
    search_placeholder: '民話の題名、薬草、神話、地域で検索...',
    records_preserved: '件の伝承を保存',
    read_record: '記録を読む →',
    explore: '詳細を見る',
    filter_category: 'カテゴリー:',
    filter_region: '地域:',
    featured_gems: '注目の伝承',
    reset_filters: 'リセット',
    apply_done: '適用して閉じる',
    language_select: '表示言語'
  }
}

interface AccessibilityContextType {
  themeMode: ThemeMode
  setThemeMode: (mode: ThemeMode) => void
  fontSize: FontSize
  setFontSize: (size: FontSize) => void
  language: SupportedLanguage
  setLanguage: (lang: SupportedLanguage) => void
  t: (key: string, fallback?: string) => string
  dyslexiaFont: boolean
  setDyslexiaFont: (enabled: boolean) => void
  reducedMotion: boolean
  setReducedMotion: (enabled: boolean) => void
  textToSpeechEnabled: boolean
  setTextToSpeechEnabled: (enabled: boolean) => void
  bilingualScript: boolean
  setBilingualScript: (enabled: boolean) => void
  isAccessibilityModalOpen: boolean
  setIsAccessibilityModalOpen: (open: boolean) => void
  speakText: (text: string) => void
  stopSpeech: () => void
  isSpeaking: boolean
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined)

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeMode, setThemeModeState] = useState<ThemeMode>(() => {
    return (localStorage.getItem('smriti_theme') as ThemeMode) || 'dark'
  })
  const [fontSize, setFontSizeState] = useState<FontSize>(() => {
    return (localStorage.getItem('smriti_font_size') as FontSize) || 'normal'
  })
  const [language, setLanguageState] = useState<SupportedLanguage>(() => {
    return (localStorage.getItem('smriti_language') as SupportedLanguage) || 'en'
  })
  const [dyslexiaFont, setDyslexiaFontState] = useState<boolean>(() => {
    return localStorage.getItem('smriti_dyslexia_font') === 'true'
  })
  const [reducedMotion, setReducedMotionState] = useState<boolean>(() => {
    return (
      localStorage.getItem('smriti_reduced_motion') === 'true' ||
      (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    )
  })
  const [textToSpeechEnabled, setTextToSpeechEnabledState] = useState<boolean>(() => {
    return localStorage.getItem('smriti_tts') === 'true'
  })
  const [bilingualScript, setBilingualScriptState] = useState<boolean>(() => {
    return localStorage.getItem('smriti_bilingual') !== 'false'
  })
  const [isAccessibilityModalOpen, setIsAccessibilityModalOpen] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)

  const activeUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null)

  const setThemeMode = (mode: ThemeMode) => {
    setThemeModeState(mode)
    localStorage.setItem('smriti_theme', mode)
  }

  const setFontSize = (size: FontSize) => {
    setFontSizeState(size)
    localStorage.setItem('smriti_font_size', size)
  }

  const setLanguage = (lang: SupportedLanguage) => {
    setLanguageState(lang)
    localStorage.setItem('smriti_language', lang)
  }

  const t = useCallback((key: string, fallback?: string): string => {
    const langDict = TRANSLATIONS[language] || TRANSLATIONS.en
    return langDict[key] || TRANSLATIONS.en[key] || fallback || key
  }, [language])

  const setDyslexiaFont = (enabled: boolean) => {
    setDyslexiaFontState(enabled)
    localStorage.setItem('smriti_dyslexia_font', String(enabled))
  }

  const setReducedMotion = (enabled: boolean) => {
    setReducedMotionState(enabled)
    localStorage.setItem('smriti_reduced_motion', String(enabled))
  }

  const setTextToSpeechEnabled = (enabled: boolean) => {
    setTextToSpeechEnabledState(enabled)
    localStorage.setItem('smriti_tts', String(enabled))
  }

  const setBilingualScript = (enabled: boolean) => {
    setBilingualScriptState(enabled)
    localStorage.setItem('smriti_bilingual', String(enabled))
  }

  // Synchronize CSS classes on root document element
  useEffect(() => {
    if (typeof document === 'undefined') return
    const root = document.documentElement
    root.classList.remove('theme-dark', 'theme-terracotta', 'theme-high-contrast', 'theme-parchment')
    root.classList.add(`theme-${themeMode}`)

    root.classList.remove('text-size-normal', 'text-size-large', 'text-size-xlarge')
    root.classList.add(`text-size-${fontSize}`)

    if (dyslexiaFont) {
      root.classList.add('font-accessible')
    } else {
      root.classList.remove('font-accessible')
    }

    if (reducedMotion) {
      root.classList.add('reduce-motion')
    } else {
      root.classList.remove('reduce-motion')
    }
  }, [themeMode, fontSize, dyslexiaFont, reducedMotion])

  const stopSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel()
      } catch (e) {
        // Ignore
      }
      activeUtteranceRef.current = null
      setIsSpeaking(false)
    }
  }, [])

  const speakText = useCallback((text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
    if (!text || !text.trim()) return

    try {
      window.speechSynthesis.cancel()
    } catch (e) {
      // Ignore
    }

    const cleanText = text.replace(/\[.*?\]/g, '').trim()
    const utterance = new SpeechSynthesisUtterance(cleanText)
    utterance.rate = 0.95
    utterance.pitch = 1.0

    // Assign locale based on active language
    const currentLangOption = SUPPORTED_LANGUAGES.find(l => l.code === language)
    const targetLocale = currentLangOption?.speechLocale || 'en-IN'

    const assignVoice = () => {
      const voices = window.speechSynthesis.getVoices()
      if (voices && voices.length > 0) {
        const preferred =
          voices.find((v) => v.lang === targetLocale) ||
          voices.find((v) => v.lang.startsWith(language)) ||
          voices.find((v) => v.lang === 'en-IN' || v.name.includes('Natural')) ||
          voices.find((v) => v.lang.startsWith('en'))
        if (preferred) utterance.voice = preferred
      }
    }

    assignVoice()
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = assignVoice
    }

    utterance.onstart = () => {
      setIsSpeaking(true)
    }
    utterance.onend = () => {
      setIsSpeaking(false)
      activeUtteranceRef.current = null
    }
    utterance.onerror = (e) => {
      console.warn('[SpeechSynthesis notice]', e)
      setIsSpeaking(false)
      activeUtteranceRef.current = null
    }

    activeUtteranceRef.current = utterance

    setTimeout(() => {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume()
      }
      window.speechSynthesis.speak(utterance)
    }, 40)
  }, [language])

  return (
    <AccessibilityContext.Provider
      value={{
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
        isAccessibilityModalOpen,
        setIsAccessibilityModalOpen,
        speakText,
        stopSpeech,
        isSpeaking
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  )
}

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext)
  if (!context) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider')
  }
  return context
}
