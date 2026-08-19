/**
 * Smriti Kosha — Dynamic Multi-Language Auto-Translation Engine
 * 
 * Provides automated translation for all traditional wisdom records,
 * folklore entries, and community submissions into all 6 supported languages:
 * English ('en'), Hindi ('hi'), Kannada ('kn'), Tamil ('ta'), Spanish ('es'), Japanese ('ja').
 * 
 * Connected directly to the Python backend translation service with high-speed client-side fallbacks.
 */

import { HeritageEntry, PillarCategory } from '@/data'
import { SupportedLanguage } from '@/context/AccessibilityContext'
import {
  CATEGORY_TRANSLATIONS,
  REGION_TRANSLATIONS,
  DATE_TRANSLATIONS,
  TranslatedStoryFields
} from './storyTranslations'
import { translateSingleText as apiTranslateText, translateStoryPackage as apiTranslateStory } from '@/lib/api'

export { CATEGORY_TRANSLATIONS, REGION_TRANSLATIONS, DATE_TRANSLATIONS }

// In-memory cache for dynamic story translations
const translationMemoryCache: Record<string, string> = {}

// Storage cache key prefix
const CACHE_PREFIX = 'smriti_trans_v4_'

/**
 * Fast string hash for persistent cache key generation
 */
export function hashString(str: string): string {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = (hash << 5) - hash + char
    hash |= 0
  }
  return String(Math.abs(hash))
}

/**
 * Checks if a string contains non-Latin scripts (Devanagari, Kannada, Tamil, CJK, etc.)
 */
export function hasNonLatinCharacters(str: string): boolean {
  return /[\u0900-\u097F\u0C80-\u0CFF\u0B80-\u0BFF\u4E00-\u9FFF\u3040-\u30FF\u0600-\u06FF]/.test(str)
}

/**
 * Translates arbitrary text into the target language using backend translation service
 * with resilient Google Translate GTX / MyMemory fallbacks.
 * Results are cached in memory and localStorage for zero-latency instant re-use.
 */
export async function translateText(
  text: string,
  targetLang: SupportedLanguage,
  sourceLang: string = 'auto'
): Promise<string> {
  if (!text || !text.trim()) return text

  // If asking for English and text is purely ASCII/Latin without non-Latin characters, return directly
  if (targetLang === 'en' && sourceLang === 'en' && !hasNonLatinCharacters(text)) {
    return text
  }

  const cleanText = text.trim()
  const cacheKey = `${CACHE_PREFIX}${targetLang}_${hashString(cleanText)}`

  // 1. Check in-memory cache
  if (translationMemoryCache[cacheKey]) {
    return translationMemoryCache[cacheKey]
  }

  // 2. Check localStorage cache
  try {
    const localCached = localStorage.getItem(cacheKey)
    if (localCached) {
      translationMemoryCache[cacheKey] = localCached
      return localCached
    }
  } catch (e) {
    // Ignore localStorage errors in private browsing
  }

  // 3. Primary Engine: Call Backend Python Translation Service
  try {
    const backendResult = await apiTranslateText(cleanText, targetLang, sourceLang)
    if (backendResult && backendResult.trim() && backendResult !== cleanText) {
      translationMemoryCache[cacheKey] = backendResult
      try {
        localStorage.setItem(cacheKey, backendResult)
      } catch (_) {}
      return backendResult
    }
  } catch (err) {
    // Fallback to client-side translators
  }

  // 4. Secondary Fallback: Google Translate GTX Endpoint
  try {
    const gUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sourceLang}&tl=${targetLang}&dt=t&q=${encodeURIComponent(
      cleanText
    )}`
    const res = await fetch(gUrl, { method: 'GET' })
    if (res.ok) {
      const data = await res.json()
      if (Array.isArray(data) && Array.isArray(data[0])) {
        const translated = data[0].map((chunk: any) => chunk[0]).join('')
        if (translated && translated.trim()) {
          translationMemoryCache[cacheKey] = translated
          try {
            localStorage.setItem(cacheKey, translated)
          } catch (_) {}
          return translated
        }
      }
    }
  } catch (err) {
    // Fallback to MyMemory
  }

  // 5. Tertiary Fallback: MyMemory Translation API
  try {
    const myMemoryUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
      cleanText
    )}&langpair=${sourceLang}|${targetLang}`
    const res = await fetch(myMemoryUrl, { method: 'GET' })
    if (res.ok) {
      const data = await res.json()
      const translated = data?.responseData?.translatedText
      if (translated && translated.trim() && !translated.includes('MYMEMORY WARNING')) {
        translationMemoryCache[cacheKey] = translated
        try {
          localStorage.setItem(cacheKey, translated)
        } catch (_) {}
        return translated
      }
    }
  } catch (err) {
    // Return original on network error
  }

  return text
}

/**
 * Pre-translates a community-submitted story into all supported languages
 * so it is immediately available when any user switches language.
 */
export async function pretranslateSubmittedStory(
  entry: Partial<HeritageEntry>
): Promise<Record<SupportedLanguage, Partial<TranslatedStoryFields>>> {
  // Try backend whole-story package translation first
  try {
    const pkg = await apiTranslateStory({
      title: entry.title,
      summary: entry.summary,
      detailed_text: entry.detailedText,
      remedy_protocol: entry.remedyOrProtocol,
      cultural_significance: entry.culturalSignificance,
      custodians: entry.custodians,
      category: entry.category,
      region: entry.region,
      country: entry.country
    })
    if (pkg) {
      return pkg as Record<SupportedLanguage, Partial<TranslatedStoryFields>>
    }
  } catch (e) {
    // Fallback to individual fields
  }

  const targetLanguages: SupportedLanguage[] = ['en', 'hi', 'kn', 'ta', 'es', 'ja']
  const translations: Record<SupportedLanguage, Partial<TranslatedStoryFields>> = {
    en: {},
    hi: {},
    kn: {},
    ta: {},
    es: {},
    ja: {}
  }

  for (const lang of targetLanguages) {
    const [title, summary, detailedText, remedy, significance, custodians] = await Promise.all([
      entry.title ? translateText(entry.title, lang) : Promise.resolve(entry.title || ''),
      entry.summary ? translateText(entry.summary, lang) : Promise.resolve(entry.summary || ''),
      entry.detailedText
        ? translateText(entry.detailedText, lang)
        : Promise.resolve(entry.detailedText || ''),
      entry.remedyOrProtocol
        ? translateText(entry.remedyOrProtocol, lang)
        : Promise.resolve(entry.remedyOrProtocol || ''),
      entry.culturalSignificance
        ? translateText(entry.culturalSignificance, lang)
        : Promise.resolve(entry.culturalSignificance || ''),
      entry.custodians
        ? translateText(entry.custodians, lang)
        : Promise.resolve(entry.custodians || '')
    ])

    const localizedCategory = entry.category
      ? (CATEGORY_TRANSLATIONS[lang]?.[entry.category] as PillarCategory) || entry.category
      : undefined
    const localizedRegion = entry.region ? REGION_TRANSLATIONS[lang]?.[entry.region] || entry.region : undefined
    const localizedCountry = entry.country ? REGION_TRANSLATIONS[lang]?.[entry.country] || entry.country : undefined

    translations[lang] = {
      title,
      summary,
      detailedText,
      remedyOrProtocol: remedy,
      culturalSignificance: significance,
      custodians,
      category: localizedCategory,
      region: localizedRegion,
      country: localizedCountry
    }
  }

  return translations
}

/**
 * Event emitter for dynamic translation completion updates
 */
type TranslationListener = () => void
const translationListeners: Set<TranslationListener> = new Set()

export function subscribeToTranslations(listener: TranslationListener): () => void {
  translationListeners.add(listener)
  return () => {
    translationListeners.delete(listener)
  }
}

export function notifyTranslationListeners() {
  translationListeners.forEach((fn) => {
    try {
      fn()
    } catch (_) {}
  })
}

// Track pending translations to avoid duplicate concurrent fetches
const pendingAsyncTranslations = new Set<string>()

/**
 * Synchronously translates a HeritageEntry with metadata localization,
 * memory/localStorage cache resolution, and background async on-the-fly auto-translation
 * for both pre-loaded records and newly submitted user stories in any language.
 */
export function translateHeritageEntry(entry: HeritageEntry, lang: SupportedLanguage): HeritageEntry {
  // Preserve original canonical metadata for filters and category checks
  const origCat = (entry as any).originalCategory || entry.category
  const origReg = (entry as any).originalRegion || entry.region
  const origCountry = (entry as any).originalCountry || entry.country
  const origContinent = (entry as any).originalContinent || entry.continent

  const translatedCategory = (CATEGORY_TRANSLATIONS[lang] as any)?.[origCat] || origCat
  const translatedRegion = (REGION_TRANSLATIONS[lang] as any)?.[origReg] || origReg
  const translatedCountry = (REGION_TRANSLATIONS[lang] as any)?.[origCountry] || origCountry

  // 1. Check if entry already has attached translations for this language
  const attachedTranslations = (entry as any).translations
  if (attachedTranslations && attachedTranslations[lang]) {
    const loc = attachedTranslations[lang]
    return {
      ...entry,
      title: loc.title || entry.title,
      originalName: loc.originalName || entry.originalName,
      summary: loc.summary || entry.summary,
      detailedText: loc.detailedText || entry.detailedText,
      remedyOrProtocol: loc.remedyOrProtocol || entry.remedyOrProtocol,
      culturalSignificance: loc.culturalSignificance || entry.culturalSignificance,
      custodians: loc.custodians || entry.custodians,
      category: (loc.category || translatedCategory) as PillarCategory,
      country: loc.country || translatedCountry,
      region: loc.region || translatedRegion,
      originalCategory: origCat,
      originalRegion: origReg,
      originalCountry: origCountry,
      originalContinent: origContinent
    } as any
  }

  // 2. If asking for English and text is purely Latin English, return entry with localized metadata
  const isEnglishTarget = lang === 'en'
  const isOriginalPureEnglish = !hasNonLatinCharacters(entry.title || '') && !hasNonLatinCharacters(entry.summary || '')

  if (isEnglishTarget && isOriginalPureEnglish) {
    return {
      ...entry,
      category: translatedCategory as PillarCategory,
      country: translatedCountry,
      region: translatedRegion,
      originalCategory: origCat,
      originalRegion: origReg,
      originalCountry: origCountry,
      originalContinent: origContinent
    } as any
  }

  // 3. Check dynamic translation memory / local cache for all fields
  const titleCacheKey = `${CACHE_PREFIX}${lang}_${hashString(entry.title || '')}`
  const summaryCacheKey = `${CACHE_PREFIX}${lang}_${hashString(entry.summary || '')}`
  const detKey = `${CACHE_PREFIX}${lang}_${hashString(entry.detailedText || '')}`
  const remKey = `${CACHE_PREFIX}${lang}_${hashString(entry.remedyOrProtocol || '')}`
  const sigKey = `${CACHE_PREFIX}${lang}_${hashString(entry.culturalSignificance || '')}`
  const custKey = `${CACHE_PREFIX}${lang}_${hashString(entry.custodians || '')}`

  const cachedTitle = translationMemoryCache[titleCacheKey] || localStorage.getItem(titleCacheKey)
  const cachedSummary = translationMemoryCache[summaryCacheKey] || localStorage.getItem(summaryCacheKey)
  const cachedDet = translationMemoryCache[detKey] || localStorage.getItem(detKey)
  const cachedRem = translationMemoryCache[remKey] || localStorage.getItem(remKey)
  const cachedSig = translationMemoryCache[sigKey] || localStorage.getItem(sigKey)
  const cachedCust = translationMemoryCache[custKey] || localStorage.getItem(custKey)

  // If not cached, trigger on-the-fly async background auto-translation
  const asyncId = `${entry.id}_${lang}`
  if ((!cachedTitle || !cachedSummary) && !pendingAsyncTranslations.has(asyncId)) {
    pendingAsyncTranslations.add(asyncId)
    Promise.all([
      entry.title ? translateText(entry.title, lang) : Promise.resolve(''),
      entry.summary ? translateText(entry.summary, lang) : Promise.resolve(''),
      entry.remedyOrProtocol ? translateText(entry.remedyOrProtocol, lang) : Promise.resolve(undefined),
      entry.detailedText && entry.detailedText !== entry.summary ? translateText(entry.detailedText, lang) : Promise.resolve(undefined),
      entry.culturalSignificance ? translateText(entry.culturalSignificance, lang) : Promise.resolve(undefined),
      entry.custodians ? translateText(entry.custodians, lang) : Promise.resolve(undefined)
    ])
      .then(([tTitle, tSum, tRem, tDet, tSig, tCust]) => {
        pendingAsyncTranslations.delete(asyncId)
        if (tTitle) {
          translationMemoryCache[titleCacheKey] = tTitle
          try { localStorage.setItem(titleCacheKey, tTitle) } catch (_) {}
        }
        if (tSum) {
          translationMemoryCache[summaryCacheKey] = tSum
          try { localStorage.setItem(summaryCacheKey, tSum) } catch (_) {}
        }
        if (tRem) {
          translationMemoryCache[remKey] = tRem
          try { localStorage.setItem(remKey, tRem) } catch (_) {}
        }
        if (tDet) {
          translationMemoryCache[detKey] = tDet
          try { localStorage.setItem(detKey, tDet) } catch (_) {}
        }
        if (tSig) {
          translationMemoryCache[sigKey] = tSig
          try { localStorage.setItem(sigKey, tSig) } catch (_) {}
        }
        if (tCust) {
          translationMemoryCache[custKey] = tCust
          try { localStorage.setItem(custKey, tCust) } catch (_) {}
        }
        notifyTranslationListeners()
      })
      .catch(() => {
        pendingAsyncTranslations.delete(asyncId)
      })
  }

  return {
    ...entry,
    title: cachedTitle || entry.title,
    summary: cachedSummary || entry.summary,
    detailedText: cachedDet || entry.detailedText || entry.summary,
    remedyOrProtocol: cachedRem || entry.remedyOrProtocol,
    culturalSignificance: cachedSig || entry.culturalSignificance,
    custodians: cachedCust || entry.custodians,
    category: translatedCategory as PillarCategory,
    country: translatedCountry,
    region: translatedRegion,
    originalCategory: origCat,
    originalRegion: origReg,
    originalCountry: origCountry,
    originalContinent: origContinent
  } as any
}
