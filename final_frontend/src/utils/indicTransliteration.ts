/**
 * Indic Phonetic Transliteration Engine for Kannada (kn) & Tamil (ta)
 * Converts Dravidian/Indic Unicode scripts into smooth phonetic Latin / Devanagari
 * so that any TTS voice engine (including en-IN, hi-IN, or native) can pronounce
 * Kannada and Tamil traditional knowledge seamlessly without silence or skips.
 */

const KANNADA_CHAR_MAP: Record<string, string> = {
  // Vowels
  'ಅ': 'a', 'ಆ': 'aa', 'ಇ': 'i', 'ಈ': 'ee', 'ಉ': 'u', 'ಊ': 'oo', 'ಋ': 'ru',
  'ಎ': 'e', 'ಏ': 'ae', 'ಐ': 'ai', 'ಒ': 'o', 'ಓ': 'oh', 'ಔ': 'au', 'ಅಂ': 'am', 'ಅಃ': 'aha',
  // Consonants
  'ಕ': 'ka', 'ಖ': 'kha', 'ಗ': 'ga', 'ಘ': 'gha', 'ಙ': 'nga',
  'ಚ': 'cha', 'ಛ': 'chha', 'ಜ': 'ja', 'ಝ': 'jha', 'ಞ': 'nya',
  'ಟ': 'ta', 'ಠ': 'tha', 'ಡ': 'da', 'ಢ': 'dha', 'ಣ': 'na',
  'ತ': 'tha', 'ಥ': 'thha', 'ದ': 'da', 'ಧ': 'dha', 'ನ': 'na',
  'ಪ': 'pa', 'ಫ': 'pha', 'ಬ': 'ba', 'ಭ': 'bha', 'ಮ': 'ma',
  'ಯ': 'ya', 'ರ': 'ra', 'ಱ': 'ra', 'ಲ': 'la', 'ವ': 'va',
  'ಶ': 'sha', 'ಷ': 'sha', 'ಸ': 'sa', 'ಹ': 'ha', 'ಳ': 'la',
  // Vowel Signs (Matras)
  'ಾ': 'aa', 'ಿ': 'i', 'ೀ': 'ee', 'ು': 'u', 'ೂ': 'oo', 'ೃ': 'ru',
  'ೆ': 'e', 'ೇ': 'ae', 'ೈ': 'ai', 'ೊ': 'o', 'ೋ': 'oh', 'ೌ': 'au',
  'ಂ': 'm', 'ಃ': 'h', '್': ''
}

const TAMIL_CHAR_MAP: Record<string, string> = {
  // Vowels
  'அ': 'a', 'ஆ': 'aa', 'இ': 'i', 'ஈ': 'ee', 'உ': 'u', 'ஊ': 'oo',
  'எ': 'e', 'ஏ': 'ae', 'ஐ': 'ai', 'ஒ': 'o', 'ஓ': 'oh', 'ஔ': 'au', 'ஃ': 'ak',
  // Consonants
  'க': 'ka', 'ங': 'nga', 'ச': 'cha', 'ஞ': 'nya', 'ட': 'ta', 'ண': 'na',
  'த': 'tha', 'ந': 'na', 'ப': 'pa', 'ம': 'ma', 'ய': 'ya', 'ர': 'ra',
  'ல': 'la', 'வ': 'va', 'ழ': 'zha', 'ள': 'la', 'ற': 'ra', 'ன': 'na',
  'ஜ': 'ja', 'ஷ': 'sha', 'ஸ': 'sa', 'ஹ': 'ha', 'க்ஷ': 'ksha',
  // Vowel Signs (Matras)
  'ா': 'aa', 'ி': 'i', 'ீ': 'ee', 'ு': 'u', 'ூ': 'oo',
  'ெ': 'e', 'ே': 'ae', 'ை': 'ai', 'ொ': 'o', 'ோ': 'oh', 'ௌ': 'au',
  'ம்': 'm', '்': ''
}

export function transliterateKannada(text: string): string {
  if (!text) return ''
  let result = ''
  for (let i = 0; i < text.length; i++) {
    const char = text[i]
    if (KANNADA_CHAR_MAP[char] !== undefined) {
      result += KANNADA_CHAR_MAP[char]
    } else {
      result += char
    }
  }
  // Smooth out double-vowel attachments
  return result
    .replace(/a([aeiou])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()
}

export function transliterateTamil(text: string): string {
  if (!text) return ''
  let result = ''
  for (let i = 0; i < text.length; i++) {
    const char = text[i]
    if (TAMIL_CHAR_MAP[char] !== undefined) {
      result += TAMIL_CHAR_MAP[char]
    } else {
      result += char
    }
  }
  return result
    .replace(/a([aeiou])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * Prepares text for speech synthesis according to language and available engine capabilities.
 */
export function prepareTextForSpeech(
  text: string,
  lang: string,
  hasNativeVoice: boolean
): { textToSpeak: string; voiceLangHint: string } {
  const clean = text.replace(/\[.*?\]/g, '').replace(/https?:\/\/\S+/g, '').trim()

  if (hasNativeVoice) {
    return { textToSpeak: clean, voiceLangHint: lang === 'kn' ? 'kn-IN' : 'ta-IN' }
  }

  // If no native voice in browser, bridge with Indic phonetic transliteration
  if (lang === 'kn') {
    const phon = transliterateKannada(clean)
    return {
      textToSpeak: phon.length > 5 ? phon : clean,
      voiceLangHint: 'en-IN'
    }
  }

  if (lang === 'ta') {
    const phon = transliterateTamil(clean)
    return {
      textToSpeak: phon.length > 5 ? phon : clean,
      voiceLangHint: 'en-IN'
    }
  }

  return { textToSpeak: clean, voiceLangHint: lang === 'hi' ? 'hi-IN' : lang === 'es' ? 'es-ES' : lang === 'ja' ? 'ja-JP' : 'en-IN' }
}
