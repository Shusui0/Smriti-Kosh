"""
Smriti Kosh — Backend Multi-Language Translation Service
Translates traditional wisdom, folklores, medicinal remedies, and community submissions
across all 6 supported languages: English (en), Hindi (hi), Kannada (kn), Tamil (ta), Spanish (es), Japanese (ja).
"""
import logging
from typing import Dict, Any, Optional
from deep_translator import GoogleTranslator

logger = logging.getLogger(__name__)

SUPPORTED_LANGUAGES = ["en", "hi", "kn", "ta", "es", "ja"]

# In-memory translation cache to optimize speed
_TRANSLATION_CACHE: Dict[str, str] = {}

CATEGORY_TRANSLATIONS = {
    "en": {
        "Traditional Medicine": "Traditional Medicine",
        "Folklores & Myths": "Folklores & Myths",
        "Traditional Culture": "Traditional Culture",
        "Regional History": "Regional History"
    },
    "hi": {
        "Traditional Medicine": "पारंपरिक चिकित्सा",
        "Folklores & Myths": "लोककथाएं एवं मिथक",
        "Traditional Culture": "पारंपरिक संस्कृति एवं अनुष्ठान",
        "Regional History": "क्षेत्रीय इतिहास एवं स्मारक"
    },
    "kn": {
        "Traditional Medicine": "ಸಾಂಪ್ರದಾಯಿಕ ವೈದ್ಯಕೀಯ",
        "Folklores & Myths": "ಜಾನಪದ ಕಥೆಗಳು ಮತ್ತು ಪುರಾಣಗಳು",
        "Traditional Culture": "ಸಾಂಪ್ರದಾಯಿಕ ಸಂಸ್ಕೃತಿ ಮತ್ತು ಆಚರಣೆಗಳು",
        "Regional History": "ಪ್ರಾದೇಶಿಕ ಇತಿಹಾಸ ಮತ್ತು ಸ್ಮಾರಕಗಳು"
    },
    "ta": {
        "Traditional Medicine": "பாரம்பரிய மருத்துவம்",
        "Folklores & Myths": "நாட்டுப்புறக் கதைகள் மற்றும் புராணங்கள்",
        "Traditional Culture": "பாரம்பரிய கலாச்சாரம் மற்றும் சடங்குகள்",
        "Regional History": "பிராந்திய வரலாறு மற்றும் நினைவுச்சின்னங்கள்"
    },
    "es": {
        "Traditional Medicine": "Medicina Tradicional",
        "Folklores & Myths": "Folclore y Mitos",
        "Traditional Culture": "Cultura Tradicional y Ritos",
        "Regional History": "Historia Regional y Monumentos"
    },
    "ja": {
        "Traditional Medicine": "伝統医学・薬草学",
        "Folklores & Myths": "民話・神話伝承",
        "Traditional Culture": "伝統文化・祭礼",
        "Regional History": "地域史・歴史的建造物"
    }
}

def translate_single_text(text: str, target_lang: str, source_lang: str = "auto") -> str:
    """Translate a single string using deep-translator with fallback to translate package and in-memory caching."""
    if not text or not str(text).strip():
        return ""
    
    text_str = str(text).strip()
    if target_lang not in SUPPORTED_LANGUAGES:
        return text_str
    
    cache_key = f"{source_lang}_{target_lang}_{hash(text_str)}"
    if cache_key in _TRANSLATION_CACHE:
        return _TRANSLATION_CACHE[cache_key]

    # Primary engine: deep-translator GoogleTranslator
    try:
        translated = GoogleTranslator(source=source_lang, target=target_lang).translate(text_str)
        if translated and translated.strip():
            _TRANSLATION_CACHE[cache_key] = translated
            return translated
    except Exception as e:
        logger.warning(f"deep-translator failed for '{text_str[:30]}' to {target_lang}: {e}")

    # Secondary engine: python 'translate' package
    try:
        from translate import Translator
        from_lang = None if source_lang == "auto" else source_lang
        translator = Translator(to_lang=target_lang, from_lang=from_lang)
        translated = translator.translate(text_str)
        if translated and translated.strip() and not str(translated).startswith("MYMEMORY WARNING"):
            _TRANSLATION_CACHE[cache_key] = translated
            return translated
    except Exception as e:
        logger.warning(f"translate library fallback failed for '{text_str[:30]}' to {target_lang}: {e}")
    
    return text_str

def translate_story_package(story_data: Dict[str, Any]) -> Dict[str, Dict[str, Any]]:
    """
    Translates an entire submitted story or heritage record into all 6 languages.
    Returns a dictionary mapping language code to translated story fields.
    """
    title = story_data.get("title", "")
    summary = story_data.get("summary", "") or story_data.get("content", "")
    detailed_text = story_data.get("detailed_text", "") or story_data.get("content", "")
    protocol = story_data.get("remedy_protocol", "") or story_data.get("protocol", "")
    significance = story_data.get("cultural_significance", "")
    custodians = story_data.get("custodians", "")
    category = story_data.get("category", "Traditional Medicine")
    region = story_data.get("region", "")
    country = story_data.get("country", "")

    result_translations: Dict[str, Dict[str, Any]] = {}

    for lang in SUPPORTED_LANGUAGES:
        # Category localized
        cat_map = CATEGORY_TRANSLATIONS.get(lang, CATEGORY_TRANSLATIONS["en"])
        localized_cat = cat_map.get(category, category)

        # Freeform text fields translated
        trans_title = translate_single_text(title, lang) if title else ""
        trans_summary = translate_single_text(summary, lang) if summary else ""
        trans_detail = translate_single_text(detailed_text, lang) if detailed_text else trans_summary
        trans_protocol = translate_single_text(protocol, lang) if protocol else ""
        trans_significance = translate_single_text(significance, lang) if significance else ""
        trans_custodians = translate_single_text(custodians, lang) if custodians else ""
        trans_region = translate_single_text(region, lang) if region else ""
        trans_country = translate_single_text(country, lang) if country else ""

        result_translations[lang] = {
            "title": trans_title,
            "summary": trans_summary,
            "detailedText": trans_detail,
            "remedyOrProtocol": trans_protocol,
            "culturalSignificance": trans_significance,
            "custodians": trans_custodians,
            "category": localized_cat,
            "region": trans_region,
            "country": trans_country
        }

    return result_translations
