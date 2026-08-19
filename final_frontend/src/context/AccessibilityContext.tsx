import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react'
import { prepareTextForSpeech } from '@/utils/indicTransliteration'
import { translateText } from '@/utils/dynamicTranslation'

export type ThemeMode = 'dark' | 'terracotta' | 'high-contrast' | 'parchment'
export type FontSize = 'normal' | 'large' | 'xlarge' | 'huge'
export type SupportedLanguage = 'en' | 'hi' | 'kn' | 'ta' | 'es' | 'ja'
export type UiMode = 'complex' | 'simple'
export type EyeCareTheme = 'warm-slate' | 'sepia' | 'soft-parchment' | 'high-contrast'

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
    // Navigation
    nav_home: 'Home',
    nav_stories: 'Stories & Lore',
    nav_map: 'Heritage Map',
    nav_submit: 'Submit Wisdom',
    nav_about: 'About',
    nav_explore: 'Explore Memories',
    nav_voice: 'Smriti Vani',
    nav_simple_toggle: 'Simple one',
    nav_standard_toggle: 'Standard UI',

    // Hero Section
    hero_pill: 'Universal Traditional Knowledge & Folklore Archive',
    hero_title_part1: 'Every',
    hero_title_part2: 'forgotten story',
    hero_title_part3: 'deserves',
    hero_title_part4: 'another voice.',
    hero_subhead: 'Connecting oral folklore, indigenous medical treatises, and dynastic epics into a living multi-parent knowledge graph. Accessible to all generations.',
    hero_join_speaker: 'Join as Speaker',
    hero_join_speaker_sub: 'Dictate Lore & Record Traditions',
    hero_join_listener: 'Join as Listener',
    hero_join_listener_sub: 'Explore Folklore & Medicine Archive',

    // Simple View & Tabs
    tab_stories: '📜 Stories & Lore',
    tab_map: '🗺️ Interactive World Map',
    tab_submit: '🎙️ Record Wisdom',
    eye_care_title: 'Eye-Comfort Palette',
    theme_slate: '🌙 Warm Slate',
    theme_sepia: '📜 Soothing Sepia',
    theme_parchment: '☀️ Soft Parchment',
    simple_title: 'SmritiKosha Simple View',
    simple_tagline: 'Simple, eye-friendly traditional wisdom preservation for everyone.',
    search_stories: 'Search lore, herbal remedies, deities, or regions...',
    search_placeholder: 'Search by folklore title, herbal ingredient, deity, village...',
    all_categories: 'All Categories',
    all_continents: 'All Continents',
    all_regions: 'All Regions',
    listen_lore: 'Listen to Lore',
    stop_audio: 'Stop Audio',
    play_audio: 'Play Lore Audio',
    preparation_protocol: 'Preparation Protocol & Application',
    cultural_significance: 'Cultural Significance',
    custodians: 'Living Custodians',
    scholarly_citations: 'Scholarly Citations',
    records_preserved: 'records preserved',
    read_record: 'Read Record →',
    explore: 'Explore',
    filter_category: 'Category:',
    filter_region: 'Habitat Region:',
    featured_gems: 'Curated Gems',
    reset_filters: 'Reset All Filters',
    apply_done: 'Apply & Done',

    // Map Section
    interactive_world_map: 'Interactive 2D World Heritage Map',
    select_continent_map: 'Select a continent or region to view indigenous folklore and ancient medicine:',
    click_to_explore_region: 'Click territory pins to explore regional traditions',
    view_region_stories: 'View Regional Stories',
    map_legend: 'Map Legend',
    continent_asia: 'Asia',
    continent_africa: 'Africa',
    continent_europe: 'Europe',
    continent_americas: 'Americas',
    continent_oceania: 'Oceania & Australia',

    // Categories
    trad_med: 'Traditional Medicine',
    trad_cult: 'Traditional Culture',
    folklore: 'Folklores & Myths',
    monuments: 'Regional History',
    cuisine: 'Traditional Cuisine',
    verified: 'Verified Ancient',
    to_be_verified: 'To-be Verified',

    // Audio & Settings
    audio_language_label: 'Narration & Audio Voice Language',
    audio_language_auto: 'Sync with App Language',
    audio_speed_label: 'Audio Narration Speed',
    language_select: 'Interface & Spoken Language',
    ui_mode_title: 'UI Complexity Mode',
    ui_mode_simple: 'Simple one',
    ui_mode_complex: 'Standard (Complex)',
    ui_mode_simple_desc: 'Lightweight, eye-friendly mode with large text, flat interactive map, clean cards, and direct audio controls.',
    ui_mode_complex_desc: 'Full-featured mode with 3D Photorealistic WebGL Earth globe, relational knowledge graph, and deep spatial layers.',
    switch_to_simple: 'Switch to Simple one',
    switch_to_complex: 'Switch to Standard UI',

    // Submission Form
    submit_wisdom_title: 'Record & Submit Traditional Lore',
    submit_wisdom_desc: 'Contribute oral folklore, botanical remedies, or regional traditions to the living global archive.',
    field_title: 'Title of Lore or Remedy',
    field_category: 'Category',
    field_continent: 'Continent',
    field_region: 'Region / Habitat',
    field_country: 'Country / Community',
    field_summary: 'Lore Description / Oral Story',
    field_protocol: 'Remedy Preparation / Cultural Protocol (Optional)',
    field_custodians: 'Custodians / Elders / Tribe (Optional)',
    btn_submit_wisdom: 'Submit to Living Archive',
    submitting: 'Preserving Wisdom...',
    submitted_successfully: 'Wisdom successfully recorded and pending verification!',
    show_less: 'Show Less ↑',
    read_full_lore: 'Read Full Lore ↓',
    full_exposition: 'Full Traditional Exposition:',
    no_matching_lore: 'No traditional lore matching filters',
    try_other_keywords: 'Try searching other keywords or resetting active category & region filters.',
    screen_reader_compliant: 'Eye-Care & Screen Reader Compliant',
    accessibility_settings: 'Accessibility Settings',
    host_moderation: 'Host Moderation',
    living_lore_from: 'Living Lore from',
    records_available: 'records available',
    explore_record: 'Explore Record',
    wisdom_success_title: 'Wisdom Successfully Recorded!',
    wisdom_success_desc: 'Your contribution has been preserved and placed in the curatorial queue.'
  },
  hi: {
    // Navigation
    nav_home: 'मुख्य पृष्ठ',
    nav_stories: 'कहानियां एवं परंपराएं',
    nav_map: 'विरासत मानचित्र',
    nav_submit: 'ज्ञान साझा करें',
    nav_about: 'हमारे बारे में',
    nav_explore: 'स्मृतियों की खोज',
    nav_voice: 'स्मृति वाणी',
    nav_simple_toggle: 'सरल मोड',
    nav_standard_toggle: 'मानक UI',

    // Hero Section
    hero_pill: 'सार्वभौमिक पारंपरिक ज्ञान एवं लोककथा संग्रह',
    hero_title_part1: 'हर भूली हुई',
    hero_title_part2: 'कहानी को चाहिए',
    hero_title_part3: 'एक नई',
    hero_title_part4: 'आवाज और पहचान।',
    hero_subhead: 'मौखिक लोककथाओं, प्राचीन आयुर्वेदिक ग्रंथों और ऐतिहासिक गाथाओं को एक जीवंत ज्ञान नेटवर्क से जोड़ना। सभी पीढ़ियों के लिए सुलभ।',
    hero_join_speaker: 'वक्ता बनें',
    hero_join_speaker_sub: 'परंपराएं एवं कहानियां बोलकर रिकॉर्ड करें',
    hero_join_listener: 'श्रोता बनें',
    hero_join_listener_sub: 'लोककथाएं एवं वनौषधि संग्रह सुनें',

    // Simple View & Tabs
    tab_stories: '📜 कहानियां एवं परंपराएं',
    tab_map: '🗺️ 2D विश्व मानचित्र',
    tab_submit: '🎙️ ज्ञान साझा करें',
    eye_care_title: 'नेत्र-अनुकूल रंग योजना',
    theme_slate: '🌙 गहरा स्लेट',
    theme_sepia: '📜 सुखदायक सीपिया',
    theme_parchment: '☀️ हल्का चर्मपत्र',
    simple_title: 'स्मृतिकोष सरल दृश्य',
    simple_tagline: 'सभी के लिए सरल, नेत्र-अनुकूल पारंपरिक ज्ञान का संरक्षण।',
    search_stories: 'कथाएं, जड़ी-बूटियां, देवी-देवता या क्षेत्र खोजें...',
    search_placeholder: 'लोककथा शीर्षक, औषधीय घटक या गांव के नाम से खोजें...',
    all_categories: 'सभी श्रेणियां',
    all_continents: 'सभी महाद्वीप',
    all_regions: 'सभी क्षेत्र',
    listen_lore: 'कथा सुनें',
    stop_audio: 'ऑडियो रोकें',
    play_audio: 'कथा सुनाएं',
    preparation_protocol: 'औषधि निर्माण विधि एवं पारम्परिक उपयोग',
    cultural_significance: 'सांस्कृतिक महत्व',
    custodians: 'जीवंत ज्ञान संरक्षक एवं वैद्य',
    scholarly_citations: 'शोध उद्धरण',
    records_preserved: 'अभिलेख सुरक्षित',
    read_record: 'विस्तार से पढ़ें →',
    explore: 'अन्वेषण करें',
    filter_category: 'श्रेणी:',
    filter_region: 'क्षेत्र:',
    featured_gems: 'प्रमुख लोककथाएं',
    reset_filters: 'फ़िल्टर हटाएं',
    apply_done: 'लागू करें',

    // Map Section
    interactive_world_map: '2D पारंपरिक विश्व विरासत मानचित्र',
    select_continent_map: 'प्राकृतिक लोककथाओं और प्राचीन चिकित्सा को देखने के लिए महाद्वीप चुनें:',
    click_to_explore_region: 'क्षेत्रीय परंपराओं को देखने के लिए मानचित्र पिन पर क्लिक करें',
    view_region_stories: 'क्षेत्रीय कथाएं देखें',
    map_legend: 'मानचित्र संकेत',
    continent_asia: 'एशिया',
    continent_africa: 'अफ्रीका',
    continent_europe: 'यूरोप',
    continent_americas: 'अमेरिका',
    continent_oceania: 'ओशिनिया और ऑस्ट्रेलिया',

    // Categories
    trad_med: 'पारंपरिक चिकित्सा',
    trad_cult: 'पारंपरिक संस्कृति',
    folklore: 'लोककथाएं एवं मिथक',
    monuments: 'क्षेत्रीय इतिहास',
    cuisine: 'पारंपरिक व्यंजन',
    verified: 'प्रमाणित प्राचीन ज्ञान',
    to_be_verified: 'सत्यापन प्रतीक्षित',

    // Audio & Settings
    audio_language_label: 'वाचन एवं ऑडियो भाषा',
    audio_language_auto: 'ऐप भाषा के साथ स्वचालित समन्वय',
    audio_speed_label: 'वाचन गति',
    language_select: 'भाषा चुनें',
    ui_mode_title: 'UI इंटरफ़ेस मोड',
    ui_mode_simple: 'सरल मोड (Simple one)',
    ui_mode_complex: 'मानक पूर्ण मोड',
    ui_mode_simple_desc: 'बड़े अक्षरों, 2D मानचित्र और सीधे ऑडियो नियंत्रण वाला सरल, नेत्र-हितैषी मोड।',
    ui_mode_complex_desc: '3D पृथ्वी ग्लोब और नॉलेज ग्राफ वाला संपूर्ण इंटरफेस।',
    switch_to_simple: 'सरल मोड पर जाएं',
    switch_to_complex: 'मानक UI पर जाएं',

    // Submission Form
    submit_wisdom_title: 'पारंपरिक ज्ञान एवं लोककथा दर्ज करें',
    submit_wisdom_desc: 'मौखिक लोककथाओं या औषधीय नुस्खों को वैश्विक संग्रह में जोड़ें।',
    field_title: 'कथा या नुस्खे का शीर्षक',
    field_category: 'श्रेणी',
    field_continent: 'महाद्वीप',
    field_region: 'क्षेत्र / आवास',
    field_country: 'देश / समुदाय',
    field_summary: 'कथा का विवरण / मौखिक इतिहास',
    field_protocol: 'निर्माण विधि / सांस्कृतिक विधि (वैकल्पिक)',
    field_custodians: 'संरक्षक / बुजुर्ग / जनजाति (वैकल्पिक)',
    btn_submit_wisdom: 'जीवंत संग्रह में सुरक्षित करें',
    submitting: 'ज्ञान सहेजा जा रहा है...',
    submitted_successfully: 'ज्ञान सफलतापूर्वक दर्ज कर लिया गया है!',
    show_less: 'कम दिखाएं ↑',
    read_full_lore: 'पूरी कथा पढ़ें ↓',
    full_exposition: 'संपूर्ण पारंपरिक विवरण:',
    no_matching_lore: 'फ़िल्टर से मेल खाती कोई पारंपरिक कथा नहीं मिली',
    try_other_keywords: 'कृपया अन्य कीवर्ड खोजें या श्रेणी और क्षेत्र फ़िल्टर रीसेट करें।',
    screen_reader_compliant: 'नेत्र-हितैषी एवं स्क्रीन रीडर अनुकूलित',
    accessibility_settings: 'पहुंच एवं दृश्य सेटिंग्स',
    host_moderation: 'मॉडरेशन पैनल',
    living_lore_from: 'का जीवंत ज्ञान:',
    records_available: 'अभिलेख उपलब्ध',
    explore_record: 'अभिलेख देखें',
    wisdom_success_title: 'ज्ञान सफलतापूर्वक दर्ज हुआ!',
    wisdom_success_desc: 'आपका योगदान सुरक्षित कर लिया गया है और समीक्षा कतार में रखा गया है।'
  },
  kn: {
    // Navigation
    nav_home: 'ಮುಖ್ಯ ಪುಟ',
    nav_stories: 'ಕಥೆಗಳು ಮತ್ತು ಪರಂಪರೆ',
    nav_map: 'ಪಾರಂಪರಿಕ ನಕ್ಷೆ',
    nav_submit: 'ಜ್ಞಾನ ದಾಖಲಿಸಿ',
    nav_about: 'ನಮ್ಮ ಬಗ್ಗೆ',
    nav_explore: 'ನೆನಪುಗಳ ಅನ್ವೇಷಣೆ',
    nav_voice: 'ಸ್ಮೃತಿ ವಾಣಿ',
    nav_simple_toggle: 'ಸರಳ ಮೋಡ್',
    nav_standard_toggle: 'ಪ್ರಮಾಣಿತ UI',

    // Hero Section
    hero_pill: 'ಸಾರ್ವತ್ರಿಕ ಸಾಂಪ್ರದಾಯಿಕ ಜ್ಞಾನ ಮತ್ತು ಜಾನಪದ ದಾಖಲೆ',
    hero_title_part1: 'ಮರೆತುಹೋದ ಪ್ರತಿಯೊಂದು',
    hero_title_part2: 'ಕಥೆಗೂ ಬೇಕಿದೆ',
    hero_title_part3: 'ಮತ್ತೊಂದು ಹೊಸ',
    hero_title_part4: 'ದನಿ ಮತ್ತು ಜೀವ.',
    hero_subhead: 'ಮೌಖಿಕ ಜಾನಪದ, ಪ್ರಾಚೀನ ಆಯುರ್ವೇದ ಮತ್ತು ಐತಿಹಾಸಿಕ ಕಥನಗಳನ್ನು ಜೀವಂತ ಜ್ಞಾನ ಜಾಲದೊಂದಿಗೆ ಜೋಡಿಸುವುದು. ಎಲ್ಲ ತಲೆಮಾರಿಗೂ ಸುಲಭ ಲಭ್ಯ.',
    hero_join_speaker: 'ಮಾತನಾಡುವವರಾಗಿ ಸೇರಿ',
    hero_join_speaker_sub: 'ಪರಂಪರೆಗಳನ್ನು ಧ್ವನಿ ಮೂಲಕ ದಾಖಲಿಸಿ',
    hero_join_listener: 'ಕೇಳುಗರಾಗಿ ಸೇರಿ',
    hero_join_listener_sub: 'ಜಾನಪದ ಮತ್ತು ಗಿಡಮೂಲಿಕೆ ಸಂಗ್ರಹ ಆಲಿಸಿ',

    // Simple View & Tabs
    tab_stories: '📜 ಕಥೆಗಳು ಮತ್ತು ಪರಂಪರೆ',
    tab_map: '🗺️ 2D ವಿಶ್ವ ನಕ್ಷೆ',
    tab_submit: '🎙️ ಜ್ಞಾನ ದಾಖಲಿಸಿ',
    eye_care_title: 'ಕಣ್ಣಿಗೆ ಹಿತವಾದ ಬಣ್ಣಗಳು',
    theme_slate: '🌙 ಶಾಂತ ಸ್ಲೇಟ್',
    theme_sepia: '📜 ಸಾಂಪ್ರದಾಯಿಕ ಸೆಪಿಯಾ',
    theme_parchment: '☀️ ಮೃದು ಕಾಗದ',
    simple_title: 'ಸ್ಮೃತಿಕೋಷ ಸರಳ ನೋಟ',
    simple_tagline: 'ಎಲ್ಲರಿಗೂ ಸುಲಭವಾದ, ಕಣ್ಣಿಗೆ ಹಿತಕರ ಸಾಂಪ್ರದಾಯಿಕ ಜ್ಞಾನ ಸಂರಕ್ಷಣೆ.',
    search_stories: 'ಕಥೆಗಳು, ಗಿಡಮೂಲಿಕೆ, ದೇವರು ಅಥವಾ ಪ್ರದೇಶ ಹುಡುಕಿ...',
    search_placeholder: 'ಜಾನಪದ ಶೀರ್ಷಿಕೆ, ಗಿಡಮೂಲಿಕೆ ಅಥವಾ ಊರಿನ ಹೆಸರಿನಿಂದ ಹುಡುಕಿ...',
    all_categories: 'ಎಲ್ಲಾ ವರ್ಗಗಳು',
    all_continents: 'ಎಲ್ಲಾ ಖಂಡಗಳು',
    all_regions: 'ಎಲ್ಲಾ ಪ್ರದೇಶಗಳು',
    listen_lore: 'ಕಥೆ ಆಲಿಸಿ',
    stop_audio: 'ಧ್ವನಿ ನಿಲ್ಲಿಸಿ',
    play_audio: 'ಧ್ವನಿ ಪ್ಲೇ ಮಾಡಿ',
    preparation_protocol: 'ಔಷಧ ತಯಾರಿ ವಿಧಾನ ಮತ್ತು ಸಾಂಪ್ರದಾಯಿಕ ಬಳಕೆ',
    cultural_significance: 'ಸಾಂಸ್ಕೃತಿಕ ಮಹತ್ವ',
    custodians: 'ಪರಂಪರೆ ರಕ್ಷಕರು ಮತ್ತು ಹಿರಿಯರು',
    scholarly_citations: 'ದಾಖಲಾತಿ ಆಧಾರಗಳು',
    records_preserved: 'ದಾಖಲೆಗಳು ಸಂರಕ್ಷಿತವಾಗಿವೆ',
    read_record: 'ವಿವರವಾಗಿ ಓದಿ →',
    explore: 'ಅನ್ವೇಷಿಸಿ',
    filter_category: 'ವರ್ಗ:',
    filter_region: 'ಪ್ರದೇಶ:',
    featured_gems: 'ಪ್ರಮುಖ ಕಥೆಗಳು',
    reset_filters: 'ಫಿಲ್ಟರ್ ತೆರವುಗೊಳಿಸಿ',
    apply_done: 'ಅನ್ವಯಿಸಿ',

    // Map Section
    interactive_world_map: '2D ಸಂವಾದಾತ್ಮಕ ವಿಶ್ವ ಪಾರಂಪರಿಕ ನಕ್ಷೆ',
    select_continent_map: 'ಪಾರಂಪರಿಕ ಕಥೆಗಳು ಮತ್ತು ಪ್ರಾಚೀನ ವೈದ್ಯಕೀಯ ನೋಡಲು ಖಂಡ ಆಯ್ಕೆಮಾಡಿ:',
    click_to_explore_region: 'ಪ್ರಾದೇಶಿಕ ಪರಂಪರೆಗಳನ್ನು ಅನ್ವೇಷಿಸಲು ನಕ್ಷೆಯ ಪಿನ್ ಕ್ಲಿಕ್ ಮಾಡಿ',
    view_region_stories: 'ಪ್ರಾದೇಶಿಕ ಕಥೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ',
    map_legend: 'ನಕ್ಷೆ ವಿವರಣೆ',
    continent_asia: 'ಏಷ್ಯಾ',
    continent_africa: 'ಆಫ್ರಿಕಾ',
    continent_europe: 'ಯುರೋಪ್',
    continent_americas: 'ಅಮೆರಿಕ',
    continent_oceania: 'ಓಷಿಯಾನಿಯಾ ಮತ್ತು ಆಸ್ಟ್ರೇಲಿಯಾ',

    // Categories
    trad_med: 'ಸಾಂಪ್ರದಾಯಿಕ ವೈದ್ಯಕೀಯ',
    trad_cult: 'ಸಾಂಪ್ರದಾಯಿಕ ಸಂಸ್ಕೃತಿ',
    folklore: 'ಜಾನಪದ ಕಥೆಗಳು',
    monuments: 'ಪ್ರಾದೇಶಿಕ ಇತಿಹಾಸ',
    cuisine: 'ಸಾಂಪ್ರದಾಯಿಕ ಪಾಕಪದ್ಧತಿ',
    verified: 'ದೃಢೀಕೃತ ಪ್ರಾಚೀನ ಜ್ಞಾನ',
    to_be_verified: 'ಪರಿಶೀಲನೆಯಲ್ಲಿದೆ',

    // Audio & Settings
    audio_language_label: 'ನಿರೂಪಣೆ ಮತ್ತು ಧ್ವನಿ ಭಾಷೆ',
    audio_language_auto: 'ಅಪ್ಲಿಕೇಶನ್ ಭಾಷೆಯೊಂದಿಗೆ ಸ್ವಯಂ ಸಿಂಕ್',
    audio_speed_label: 'ಧ್ವನಿ ವೇಗ',
    language_select: 'ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ',
    ui_mode_title: 'UI ಮೋಡ್',
    ui_mode_simple: 'ಸರಳ ಮೋಡ್ (Simple one)',
    ui_mode_complex: 'ಪ್ರಮಾಣಿತ ಸಂಪೂರ್ಣ ಮೋಡ್',
    ui_mode_simple_desc: 'ದೊಡ್ಡ ಅಕ್ಷರಗಳು, 2D ನಕ್ಷೆ ಮತ್ತು ನೇರ ಧ್ವನಿ ಬಟನ್‌ಗಳೊಂದಿಗೆ ಕಣ್ಣಿಗೆ ಹಿತವಾದ ಸರಳ ಮೋಡ್.',
    ui_mode_complex_desc: '3D ಗ್ಲೋಬ್ ಮತ್ತು ಜ್ಞಾನ ನಕ್ಷೆಯೊಂದಿಗೆ ಸಂಪೂರ್ಣ ಇಂಟರ್ಫೇಸ್.',
    switch_to_simple: 'ಸರಳ ಮೋಡ್‌ಗೆ ಬದಲಿಸಿ',
    switch_to_complex: 'ಪ್ರಮಾಣಿತ UI ಗೆ ಬದಲಿಸಿ',

    // Submission Form
    submit_wisdom_title: 'ಸಾಂಪ್ರದಾಯಿಕ ಜ್ಞಾನ ಮತ್ತು ಕಥೆ ದಾಖಲಿಸಿ',
    submit_wisdom_desc: 'ಮೌಖಿಕ ಕಥೆಗಳು ಅಥವಾ ಗಿಡಮೂಲಿಕೆ ಚಿಕಿತ್ಸಾ ಪದ್ಧತಿಗಳನ್ನು ಜಾಗತಿಕ ದಾಖಲೆಗೆ ಸೇರಿಸಿ.',
    field_title: 'ಕಥೆ ಅಥವಾ ಚಿಕಿತ್ಸೆಯ ಶೀರ್ಷಿಕೆ',
    field_category: 'ವರ್ಗ',
    field_continent: 'ಖಂಡ',
    field_region: 'ಪ್ರದೇಶ / ನೆಲೆ',
    field_country: 'ದೇಶ / ಸಮುದಾಯ',
    field_summary: 'ಕಥೆಯ ವಿವರಣೆ / ಮೌಖಿಕ ಇತಿಹಾಸ',
    field_protocol: 'ತಯಾರಿ ವಿಧಾನ / ಸಾಂಸ್ಕೃತಿಕ ಪದ್ಧತಿ (ಐಚ್ಛಿಕ)',
    field_custodians: 'ರಕ್ಷಕರು / ಹಿರಿಯರು / ಸಮುದಾಯ (ಐಚ್ಛಿಕ)',
    btn_submit_wisdom: 'ಜೀವಂತ ದಾಖಲೆಗೆ ಸೇರಿಸಿ',
    submitting: 'ಜ್ಞಾನ ದಾಖಲಾಗುತ್ತಿದೆ...',
    submitted_successfully: 'ಜ್ಞಾನ ಯಶಸ್ವಿಯಾಗಿ ದಾಖಲಾಗಿದೆ!',
    show_less: 'ಕಡಿಮೆ ತೋರಿಸಿ ↑',
    read_full_lore: 'ಪೂರ್ಣ ಕಥೆ ಓದಿ ↓',
    full_exposition: 'ಸಂಪೂರ್ಣ ಸಾಂಪ್ರದಾಯಿಕ ವಿವರಣೆ:',
    no_matching_lore: 'ಯಾವುದೇ ಸಾಂಪ್ರದಾಯಿಕ ಕಥೆಗಳು ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ',
    try_other_keywords: 'ದಯವಿಟ್ಟು ಬೇರೆ ಕೀವರ್ಡ್ ಹುಡುಕಿ ಅಥವಾ ಫಿಲ್ಟರ್ ತೆರವುಗೊಳಿಸಿ.',
    screen_reader_compliant: 'ಕಣ್ಣಿಗೆ ಹಿತಕರ ಮತ್ತು ಸ್ಕ್ರೀನ್ ರೀಡರ್ ಹೊಂದಿಕೊಳ್ಳುತ್ತದೆ',
    accessibility_settings: 'ಪ್ರವೇಶಿಸುವಿಕೆ ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
    host_moderation: 'ಮಾಡರೇಶನ್ ಪ್ಯಾನೆಲ್',
    living_lore_from: 'ನ ಜೀವಂತ ಜ್ಞಾನ:',
    records_available: 'ದಾಖಲೆಗಳು ಲಭ್ಯವಿದೆ',
    explore_record: 'ದಾಖಲೆ ವೀಕ್ಷಿಸಿ',
    wisdom_success_title: 'ಜ್ಞಾನ ಯಶಸ್ವಿಯಾಗಿ ದಾಖಲಾಗಿದೆ!',
    wisdom_success_desc: 'ನಿಮ್ಮ ಕೊಡುಗೆ ಸಂರಕ್ಷಿಸಲಾಗಿದೆ ಮತ್ತು ಪರಿಶೀಲನೆಗೆ ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.'
  },
  ta: {
    // Navigation
    nav_home: 'முகப்பு',
    nav_stories: 'கதைகள் மற்றும் மரபு',
    nav_map: 'பாரம்பரிய வரைபடம்',
    nav_submit: 'அறிவை பதிவு செய்க',
    nav_about: 'எங்களைப் பற்றி',
    nav_explore: 'நினைவுகளை ஆராயுங்கள்',
    nav_voice: 'ஸ்மிருதி வாணி',
    nav_simple_toggle: 'எளிய முறை',
    nav_standard_toggle: 'நிலையான UI',

    // Hero Section
    hero_pill: 'உலகளாவிய பாரம்பரிய அறிவு மற்றும் நாட்டுப்புறக் காப்பகம்',
    hero_title_part1: 'மறக்கப்பட்ட ஒவ்வொரு',
    hero_title_part2: 'நாட்டுப்புறக் கதைக்கும்',
    hero_title_part3: 'தேவைப்படுகிறது ஒரு',
    hero_title_part4: 'புதிய குரல் மற்றும் வாழ்வு.',
    hero_subhead: 'வாய்மொழி நாட்டுப்புறக் கதைகள், பாரம்பரிய சித்த-ஆயுர்வேத மருத்துவ ஏடுகள் மற்றும் வரலாற்று நிகழ்வுகளை இணைக்கும் வாழும் அறிவுத் தளம்.',
    hero_join_speaker: 'பேச்சாளராக இணையுங்கள்',
    hero_join_speaker_sub: 'பாரம்பரிய அறிவை குரல் வழியாக பதிவு செய்க',
    hero_join_listener: 'கேட்பாளராக இணையுங்கள்',
    hero_join_listener_sub: 'நாட்டுப்புறக் கதைகள் மற்றும் மூலிகை ஏடுகளைக் கேளுங்கள்',

    // Simple View & Tabs
    tab_stories: '📜 கதைகள் மற்றும் மரபு',
    tab_map: '🗺️ 2D உலக வரைபடம்',
    tab_submit: '🎙️ அறிவை பதிவு செய்க',
    eye_care_title: 'கண்களுக்கு இதமான வண்ணங்கள்',
    theme_slate: '🌙 அமைதியான ஸ்லேட்',
    theme_sepia: '📜 பாரம்பரிய செபியா',
    theme_parchment: '☀️ மென்மையான காகிதம்',
    simple_title: 'ஸ்மிருதிகோஷா எளிய பார்வை',
    simple_tagline: 'அனைவருக்கும் எளிதான, கண்களுக்கு இதமான பாரம்பரிய அறிவு பாதுகாப்பு.',
    search_stories: 'கதைகள், மூலிகைகள், தெய்வங்கள் அல்லது பகுதிகளைத் தேடுங்கள்...',
    search_placeholder: 'நாட்டுப்புற தலைப்பு, மூலிகை அல்லது ஊர் பெயரால் தேடவும்...',
    all_categories: 'அனைத்து பிரிவுகள்',
    all_continents: 'அனைத்து கண்டங்கள்',
    all_regions: 'அனைத்து பகுதிகள்',
    listen_lore: 'கதையைக் கேளுங்கள்',
    stop_audio: 'ஒலியை நிறுத்து',
    play_audio: 'ஒலியை இயக்கு',
    preparation_protocol: 'மருந்து செய்முறை மற்றும் பாரம்பரிய பயன்பாடு',
    cultural_significance: 'கலாச்சார முக்கியத்துவம்',
    custodians: 'பாரம்பரிய பாதுகாவலர்கள் மற்றும் மூத்தோர்கள்',
    scholarly_citations: 'ஆய்வு குறிப்புகள்',
    records_preserved: 'பதிவுகள் பாதுகாக்கப்பட்டுள்ளன',
    read_record: 'முழுமையாகப் படியுங்கள் →',
    explore: 'ஆராயுங்கள்',
    filter_category: 'பிரிவு:',
    filter_region: 'பகுதி:',
    featured_gems: 'சிறப்புக் கதைகள்',
    reset_filters: 'வடிகட்டிகளை மீட்டமைக்க',
    apply_done: 'பயன்படுத்து',

    // Map Section
    interactive_world_map: '2D பாரம்பரிய உலக வரைபடம்',
    select_continent_map: 'பாரம்பரிய நாட்டுப்புறக் கதைகள் மற்றும் மருத்துவ முறைகளை அறிய கண்டத்தைத் தேர்ந்தெடுக்கவும்:',
    click_to_explore_region: 'பிராந்திய மரபுகளை ஆராய வரைபடக் குறியீட்டை கிளிக் செய்யவும்',
    view_region_stories: 'பிராந்திய கதைகளைப் பார்க்கவும்',
    map_legend: 'வரைபட விளக்கம்',
    continent_asia: 'ஆசியா',
    continent_africa: 'ஆப்பிரிக்கா',
    continent_europe: 'ஐரோப்பா',
    continent_americas: 'அமெரிக்கா',
    continent_oceania: 'ஓசியானியா மற்றும் ஆஸ்திரேலியா',

    // Categories
    trad_med: 'பாரம்பரிய மருத்துவம்',
    trad_cult: 'பாரம்பரிய கலாச்சாரம்',
    folklore: 'நாட்டுப்புறக் கதைகள்',
    monuments: 'பிராந்திய வரலாறு',
    cuisine: 'பாரம்பரிய உணவு',
    verified: 'சரிபார்க்கப்பட்ட பண்டைய அறிவு',
    to_be_verified: 'சரிபார்ப்பு நிலுவையில்',

    // Audio & Settings
    audio_language_label: 'ஆடியோ குரல் மொழி',
    audio_language_auto: 'செயலி மொழியுடன் தானாக ஒத்திசைக்க',
    audio_speed_label: 'குரல் வேகம்',
    language_select: 'மொழியைத் தேர்ந்தெடுக்கவும்',
    ui_mode_title: 'பயனர் இடைமுக வகை',
    ui_mode_simple: 'எளிய முறை (Simple one)',
    ui_mode_complex: 'முழுமையான நிலையான முறை',
    ui_mode_simple_desc: 'பெரிய எழுத்துக்கள், 2D வரைபடம் மற்றும் நேரடி ஆடியோ பொத்தான்களுடன் கண்களுக்கு இதமான எளிய முறை.',
    ui_mode_complex_desc: '3D பூமி உருண்டை மற்றும் அறிவு வரைபடத்துடன் கூடிய முழுமையான இடைமுகம்.',
    switch_to_simple: 'எளிய முறைக்கு மாறுக',
    switch_to_complex: 'நிலையான முறைக்கு மாறுக',

    // Submission Form
    submit_wisdom_title: 'பாரம்பரிய அறிவை பதிவு செய்க',
    submit_wisdom_desc: 'வாய்மொழி கதைகள் அல்லது மூலிகை மருத்துவ முறைகளை உலகக் காப்பகத்தில் சேர்க்கவும்.',
    field_title: 'கதை அல்லது மருத்துவத்தின் தலைப்பு',
    field_category: 'பிரிவு',
    field_continent: 'கண்டம்',
    field_region: 'பகுதி',
    field_country: 'நாடு / சமூகம்',
    field_summary: 'கதை விளக்கம் / வாய்மொழி வரலாறு',
    field_protocol: 'மருந்து செய்முறை (விருப்பத்திற்குரியது)',
    field_custodians: 'பாதுகாவலர்கள் / மூத்தோர்கள் (விருப்பத்திற்குரியது)',
    btn_submit_wisdom: 'காப்பகத்தில் சேர்க்கவும்',
    submitting: 'அறிவு சேமிக்கப்படுகிறது...',
    submitted_successfully: 'அறிவு வெற்றிகரமாக பதிவு செய்யப்பட்டது!',
    show_less: 'குறைவாகக் காட்டு ↑',
    read_full_lore: 'முழுக் கதையைப் படியுங்கள் ↓',
    full_exposition: 'முழுமையான பாரம்பரிய விளக்கம்:',
    no_matching_lore: 'பொருந்தும் பாரம்பரிய கதைகள் எதுவும் கிடைக்கவில்லை',
    try_other_keywords: 'வேறு வார்த்தைகளைத் தேடவும் அல்லது வடிகட்டிகளை மீட்டமைக்கவும்.',
    screen_reader_compliant: 'கண்களுக்கு இதமானது மற்றும் திரை வாசிப்பான் பொருந்தக்கூடியது',
    accessibility_settings: 'அணுகல்தன்மை அமைப்புகள்',
    host_moderation: 'நிர்வாகக் குழு',
    living_lore_from: 'இன் வாழும் மரபு:',
    records_available: 'பதிவுகள் உள்ளன',
    explore_record: 'பதிவை ஆராய்க',
    wisdom_success_title: 'அறிவு வெற்றிகரமாக பதிவு செய்யப்பட்டது!',
    wisdom_success_desc: 'உங்கள் பங்களிப்பு சேமிக்கப்பட்டு சரிபார்ப்பு வரிசையில் வைக்கப்பட்டுள்ளது.'
  },
  es: {
    // Navigation
    nav_home: 'Inicio',
    nav_stories: 'Relatos y Tradiciones',
    nav_map: 'Mapa de Patrimonio',
    nav_submit: 'Grabar Sabiduria',
    nav_about: 'Acerca de',
    nav_explore: 'Explorar Memorias',
    nav_voice: 'Smriti Vani',
    nav_simple_toggle: 'Modo Simple',
    nav_standard_toggle: 'UI Estandar',

    // Hero Section
    hero_pill: 'Archivo Universal de Conocimiento Tradicional y Folclore',
    hero_title_part1: 'Cada',
    hero_title_part2: 'historia olvidada',
    hero_title_part3: 'merece',
    hero_title_part4: 'otra voz.',
    hero_subhead: 'Conectando el folclore oral, tratados medicos indigenas y epopeyas dinasticas en un grafo de conocimiento vivo. Accesible para todas las generaciones.',
    hero_join_speaker: 'Unirse como Narrador',
    hero_join_speaker_sub: 'Dictar Tradiciones y Grabar Relatos',
    hero_join_listener: 'Unirse como Oyente',
    hero_join_listener_sub: 'Explorar el Archivo de Medicina y Folclore',

    // Simple View & Tabs
    tab_stories: '📜 Relatos y Tradiciones',
    tab_map: '🗺️ Mapa Mundial 2D',
    tab_submit: '🎙️ Grabar Sabiduria',
    eye_care_title: 'Paleta para el Cuidado Visual',
    theme_slate: '🌙 Pizarra Calida',
    theme_sepia: '📜 Sepia Relajante',
    theme_parchment: '☀️ Pergamino Suave',
    simple_title: 'SmritiKosha Vista Simple',
    simple_tagline: 'Preservacion de sabiduria tradicional simple y comoda para la vista.',
    search_stories: 'Buscar relatos, remedios herbales, deidades o regiones...',
    search_placeholder: 'Buscar por titulo, ingrediente herbal, deidad, pueblo...',
    all_categories: 'Todas las Categorias',
    all_continents: 'Todos los Continentes',
    all_regions: 'Todas las Regiones',
    listen_lore: 'Escuchar Relato',
    stop_audio: 'Detener Audio',
    play_audio: 'Reproducir Audio',
    preparation_protocol: 'Protocolo de Preparacion y Uso',
    cultural_significance: 'Significado Cultural',
    custodians: 'Custodios Vivos',
    scholarly_citations: 'Citas Academicas',
    records_preserved: 'registros preservados',
    read_record: 'Leer Registro →',
    explore: 'Explorar',
    filter_category: 'Categoria:',
    filter_region: 'Region:',
    featured_gems: 'Joyas Destacadas',
    reset_filters: 'Restablecer Filtros',
    apply_done: 'Aplicar',

    // Map Section
    interactive_world_map: 'Mapa Mundial de Patrimonio 2D',
    select_continent_map: 'Seleccione un continente o region para explorar el folclore y medicina ancestral:',
    click_to_explore_region: 'Haga clic en los marcadores territoriales para explorar tradiciones',
    view_region_stories: 'Ver Historias Regionales',
    map_legend: 'Leyenda del Mapa',
    continent_asia: 'Asia',
    continent_africa: 'Africa',
    continent_europe: 'Europa',
    continent_americas: 'Americas',
    continent_oceania: 'Oceania y Australia',

    // Categories
    trad_med: 'Medicina Tradicional',
    trad_cult: 'Cultura Tradicional',
    folklore: 'Folclore y Mitos',
    monuments: 'Historia Regional',
    cuisine: 'Cocina Tradicional',
    verified: 'Verificado Ancestral',
    to_be_verified: 'Por Verificar',

    // Audio & Settings
    audio_language_label: 'Idioma de Voz de Narracion',
    audio_language_auto: 'Sincronizar con el idioma de la aplicacion',
    audio_speed_label: 'Velocidad de Narracion',
    language_select: 'Seleccionar Idioma',
    ui_mode_title: 'Modo de Complejidad de UI',
    ui_mode_simple: 'Modo Simple (Simple one)',
    ui_mode_complex: 'Modo Completo Estandar',
    ui_mode_simple_desc: 'Modo descansado para la vista, con texto grande, mapa 2D interactivo y controles directos de audio.',
    ui_mode_complex_desc: 'Experiencia completa con globo terraqueo 3D WebGL y grafo de conocimiento.',
    switch_to_simple: 'Cambiar a Modo Simple',
    switch_to_complex: 'Cambiar a Modo Estandar',

    // Submission Form
    submit_wisdom_title: 'Registrar y Compartir Sabiduria Ancestral',
    submit_wisdom_desc: 'Contribuya con historias orales, remedios botanicos o tradiciones al archivo global.',
    field_title: 'Titulo de la Historia o Remedio',
    field_category: 'Categoria',
    field_continent: 'Continente',
    field_region: 'Region / Habitat',
    field_country: 'Pais / Comunidad',
    field_summary: 'Descripcion del Relato / Historia Oral',
    field_protocol: 'Preparacion del Remedio / Protocolo (Opcional)',
    field_custodians: 'Custodios / Ancianos / Comunidad (Opcional)',
    btn_submit_wisdom: 'Enviar al Archivo Vivo',
    submitting: 'Guardando Sabiduria...',
    submitted_successfully: 'Sabiduria registrada con exito!',
    show_less: 'Mostrar Menos ↑',
    read_full_lore: 'Leer Tradicion Completa ↓',
    full_exposition: 'Exposicion Tradicional Completa:',
    no_matching_lore: 'No hay tradiciones que coincidan con los filtros',
    try_other_keywords: 'Intente buscar otras palabras clave o restablecer los filtros de categoria y region.',
    screen_reader_compliant: 'Optimo para la Vista y Compatible con Lectores de Pantalla',
    accessibility_settings: 'Ajustes de Accesibilidad',
    host_moderation: 'Moderacion del Anfitrion',
    living_lore_from: 'Tradiciones Vivas de',
    records_available: 'registros disponibles',
    explore_record: 'Explorar Registro',
    wisdom_success_title: 'Sabiduria Registrada con Exito!',
    wisdom_success_desc: 'Su contribucion ha sido preservada y agregada a la cola de curacion.'
  },
  ja: {
    // Navigation
    nav_home: 'ホーム',
    nav_stories: '民話と伝承',
    nav_map: '遺産マップ',
    nav_submit: '知恵を記録する',
    nav_about: '概要',
    nav_explore: '記憶を探索',
    nav_voice: 'スムリティ・ヴァニ',
    nav_simple_toggle: '🌱 シンプルモード',
    nav_standard_toggle: '標準UI',

    // Hero Section
    hero_pill: '世界伝統知識・口承伝承アーカイブ',
    hero_title_part1: '忘れ去られた',
    hero_title_part2: 'すべての物語に、',
    hero_title_part3: 'もう一つの',
    hero_title_part4: '声を与える。',
    hero_subhead: '口承民話、先住民の薬草書、歴史的叙事詩を生き生きとした知識グラフに統合。すべての世代に開かれた記憶。',
    hero_join_speaker: '語り部として参加',
    hero_join_speaker_sub: '伝承を口述し記録する',
    hero_join_listener: '聞き手として参加',
    hero_join_listener_sub: '民話・薬草アーカイブを探索',

    // Simple View & Tabs
    tab_stories: '📜 民話と伝承',
    tab_map: '🗺️ 2D世界地図',
    tab_submit: '🎙️ 知恵を記録',
    eye_care_title: '目に優しいカラーパレット',
    theme_slate: '🌙 静穏スレート（ダーク）',
    theme_sepia: '📜 癒やしのセピア',
    theme_parchment: '☀️ 柔らかな羊皮紙',
    simple_title: 'SmritiKosha シンプルビュー',
    simple_tagline: 'だれにでも分かりやすく、目に優しい伝統的知恵の保存。',
    search_stories: '民話、薬草、神話、地域を検索...',
    search_placeholder: '民話の題名、薬草、神々、村の名前で検索...',
    all_categories: 'すべてのカテゴリー',
    all_continents: 'すべての地域',
    all_regions: 'すべての地域',
    listen_lore: '伝承を聞く',
    stop_audio: '音声停止',
    play_audio: '伝承を再生',
    preparation_protocol: '調合法および伝統的使用法',
    cultural_significance: '文化的意義',
    custodians: '伝承保持者・長老',
    scholarly_citations: '学術的出典',
    records_preserved: '件の記録を保存中',
    read_record: '詳細を読む →',
    explore: '探索する',
    filter_category: 'カテゴリー:',
    filter_region: '地域:',
    featured_gems: '厳選された伝承',
    reset_filters: 'フィルター解除',
    apply_done: '適用する',

    // Map Section
    interactive_world_map: '2Dインタラクティブ世界遺産地図',
    select_continent_map: '先住民の民話や古代医学を探索する大陸や地域を選択してください:',
    click_to_explore_region: '地域の伝統を見るには地図上のピンをクリックしてください',
    view_region_stories: '地域の物語を見る',
    map_legend: '地図の凡例',
    continent_asia: 'アジア',
    continent_africa: 'アフリカ',
    continent_europe: 'ヨーロッパ',
    continent_americas: 'アメリカ大陸',
    continent_oceania: 'オセアニア・豪州',

    // Categories
    trad_med: '伝統医学・薬草学',
    trad_cult: '伝統文化・祭礼',
    folklore: '民話・神話伝承',
    monuments: '地域史・歴史的建造物',
    cuisine: '伝統料理',
    verified: '検証済み古代伝承',
    to_be_verified: '検証待ち',

    // Audio & Settings
    audio_language_label: '朗読・音声言語',
    audio_language_auto: 'アプリの表示言語に自動同期',
    audio_speed_label: '朗読速度',
    language_select: '言語の選択',
    ui_mode_title: 'UIモード切り替え',
    ui_mode_simple: 'シンプルモード (Simple one)',
    ui_mode_complex: '標準フル機能モード',
    ui_mode_simple_desc: '大きな文字、目に優しいコントラスト、2D地図、直接再生ボタンを備えた軽量モード。',
    ui_mode_complex_desc: '3D地球儀と知識グラフを備えたフル機能インターフェース。',
    switch_to_simple: 'シンプルモードへ',
    switch_to_complex: '標準UIへ',

    // Submission Form
    submit_wisdom_title: '伝統的な知恵と民話を記録する',
    submit_wisdom_desc: '口承民話、薬草レシピ、地域文化の知恵を世界アーカイブに登録しましょう。',
    field_title: '伝承・処方の題名',
    field_category: 'カテゴリー',
    field_continent: '大陸・地域',
    field_region: '詳細地域',
    field_country: '国 / コミュニティ',
    field_summary: '物語の概要 / 口承記録',
    field_protocol: '調合手順 / 儀礼作法（任意）',
    field_custodians: '伝承者 / 長老 / 部族（任意）',
    btn_submit_wisdom: 'アーカイブに登録する',
    submitting: '保存中...',
    submitted_successfully: '知恵が正常に記録されました！',
    show_less: '閉じる ↑',
    read_full_lore: '全文を読む ↓',
    full_exposition: '伝統的詳細解説:',
    no_matching_lore: '該当する伝統記録は見つかりませんでした',
    try_other_keywords: '他のキーワードで検索するか、カテゴリーや地域フィルターを解除してください。',
    screen_reader_compliant: '目に優しい表示・スクリーンリーダー対応',
    accessibility_settings: 'アクセシビリティ設定',
    host_moderation: '管理者パネル',
    living_lore_from: '地域の生きた伝承:',
    records_available: '件の記録',
    explore_record: '記録を探索',
    wisdom_success_title: '知恵が正常に記録されました！',
    wisdom_success_desc: 'ご投稿いただいた内容は保存され、管理者による確認キューに登録されました。'
  }
}

interface AccessibilityContextType {
  themeMode: ThemeMode
  setThemeMode: (mode: ThemeMode) => void
  eyeCareTheme: EyeCareTheme
  setEyeCareTheme: (theme: EyeCareTheme) => void
  fontSize: FontSize
  setFontSize: (size: FontSize) => void
  language: SupportedLanguage
  setLanguage: (lang: SupportedLanguage) => void
  audioLanguage: SupportedLanguage | 'auto'
  setAudioLanguage: (lang: SupportedLanguage | 'auto') => void
  speechRate: number
  setSpeechRate: (rate: number) => void
  t: (key: string, fallback?: string) => string
  dyslexiaFont: boolean
  setDyslexiaFont: (enabled: boolean) => void
  reducedMotion: boolean
  setReducedMotion: (enabled: boolean) => void
  textToSpeechEnabled: boolean
  setTextToSpeechEnabled: (enabled: boolean) => void
  bilingualScript: boolean
  setBilingualScript: (enabled: boolean) => void
  uiMode: UiMode
  setUiMode: (mode: UiMode) => void
  toggleUiMode: () => void
  isAccessibilityModalOpen: boolean
  setIsAccessibilityModalOpen: (open: boolean) => void
  speakText: (text: string, overrideLang?: SupportedLanguage) => void
  stopSpeech: () => void
  isSpeaking: boolean
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined)

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeMode, setThemeModeState] = useState<ThemeMode>(() => {
    return (localStorage.getItem('smriti_theme') as ThemeMode) || 'dark'
  })

  const [eyeCareTheme, setEyeCareThemeState] = useState<EyeCareTheme>(() => {
    return (localStorage.getItem('smriti_eye_care_theme') as EyeCareTheme) || 'warm-slate'
  })

  const [fontSize, setFontSizeState] = useState<FontSize>(() => {
    return (localStorage.getItem('smriti_font_size') as FontSize) || 'normal'
  })

  const [language, setLanguageState] = useState<SupportedLanguage>(() => {
    return (localStorage.getItem('smriti_language') as SupportedLanguage) || 'en'
  })

  const [audioLanguage, setAudioLanguageState] = useState<SupportedLanguage | 'auto'>(() => {
    return (localStorage.getItem('smriti_audio_language') as SupportedLanguage | 'auto') || 'auto'
  })

  const [speechRate, setSpeechRateState] = useState<number>(() => {
    const saved = localStorage.getItem('smriti_speech_rate')
    return saved ? parseFloat(saved) : 0.95
  })

  const [dyslexiaFont, setDyslexiaFontState] = useState<boolean>(() => {
    return localStorage.getItem('smriti_dyslexia_font') === 'true'
  })

  const [reducedMotion, setReducedMotionState] = useState<boolean>(() => {
    return localStorage.getItem('smriti_reduced_motion') === 'true'
  })

  const [textToSpeechEnabled, setTextToSpeechEnabledState] = useState<boolean>(() => {
    return localStorage.getItem('smriti_tts') !== 'false'
  })

  const [bilingualScript, setBilingualScriptState] = useState<boolean>(() => {
    return localStorage.getItem('smriti_bilingual') !== 'false'
  })

  const [uiMode, setUiModeState] = useState<UiMode>(() => {
    return (localStorage.getItem('smriti_ui_mode') as UiMode) || 'complex'
  })

  const [isAccessibilityModalOpen, setIsAccessibilityModalOpen] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)

  const activeUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null)

  const setThemeMode = (mode: ThemeMode) => {
    setThemeModeState(mode)
    localStorage.setItem('smriti_theme', mode)
    if (mode === 'dark') {
      setEyeCareThemeState('warm-slate')
      localStorage.setItem('smriti_eye_care_theme', 'warm-slate')
    } else if (mode === 'terracotta') {
      setEyeCareThemeState('sepia')
      localStorage.setItem('smriti_eye_care_theme', 'sepia')
    } else if (mode === 'parchment') {
      setEyeCareThemeState('soft-parchment')
      localStorage.setItem('smriti_eye_care_theme', 'soft-parchment')
    } else if (mode === 'high-contrast') {
      setEyeCareThemeState('high-contrast')
      localStorage.setItem('smriti_eye_care_theme', 'high-contrast')
    }
  }

  const setEyeCareTheme = (theme: EyeCareTheme) => {
    setEyeCareThemeState(theme)
    localStorage.setItem('smriti_eye_care_theme', theme)
    if (theme === 'warm-slate') {
      setThemeModeState('dark')
      localStorage.setItem('smriti_theme', 'dark')
    } else if (theme === 'sepia') {
      setThemeModeState('terracotta')
      localStorage.setItem('smriti_theme', 'terracotta')
    } else if (theme === 'soft-parchment') {
      setThemeModeState('parchment')
      localStorage.setItem('smriti_theme', 'parchment')
    } else if (theme === 'high-contrast') {
      setThemeModeState('high-contrast')
      localStorage.setItem('smriti_theme', 'high-contrast')
    }
  }

  const setFontSize = (size: FontSize) => {
    setFontSizeState(size)
    localStorage.setItem('smriti_font_size', size)
  }

  const setLanguage = (lang: SupportedLanguage) => {
    setLanguageState(lang)
    localStorage.setItem('smriti_language', lang)
  }

  const setAudioLanguage = (lang: SupportedLanguage | 'auto') => {
    setAudioLanguageState(lang)
    localStorage.setItem('smriti_audio_language', lang)
  }

  const setSpeechRate = (rate: number) => {
    setSpeechRateState(rate)
    localStorage.setItem('smriti_speech_rate', String(rate))
  }

  const setUiMode = (mode: UiMode) => {
    setUiModeState(mode)
    localStorage.setItem('smriti_ui_mode', mode)
  }

  const toggleUiMode = () => {
    const nextMode: UiMode = uiMode === 'simple' ? 'complex' : 'simple'
    setUiMode(nextMode)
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
    root.setAttribute('data-theme', themeMode)

    root.classList.remove(
      'text-size-normal',
      'text-size-large',
      'text-size-xlarge',
      'text-size-extra-large',
      'text-size-huge',
      'text-size-xxlarge'
    )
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

  const speakText = useCallback(
    async (text: string, overrideLang?: SupportedLanguage) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
      if (!text || !text.trim()) return

      try {
        window.speechSynthesis.cancel()
      } catch (e) {
        // Ignore
      }

      // Determine target spoken language
      const effectiveLang: SupportedLanguage =
        overrideLang || (audioLanguage === 'auto' ? language : audioLanguage)

      // Auto-translate the text into target spoken language before speaking
      let textToNarrate = text
      try {
        const autoTranslated = await translateText(text, effectiveLang)
        if (autoTranslated && autoTranslated.trim()) {
          textToNarrate = autoTranslated
        }
      } catch (_) {
        // Fallback to original text
      }

      const currentLangOption = SUPPORTED_LANGUAGES.find((l) => l.code === effectiveLang)
      const targetLocale = currentLangOption?.speechLocale || 'en-IN'

      const allVoices = window.speechSynthesis.getVoices()
      const hasNativeVoice = allVoices.some(
        (v) =>
          v.lang === targetLocale ||
          v.lang.startsWith(effectiveLang) ||
          v.lang.replace('_', '-').toLowerCase().startsWith(effectiveLang) ||
          v.name
            .toLowerCase()
            .includes(effectiveLang === 'kn' ? 'kannada' : effectiveLang === 'ta' ? 'tamil' : '')
      )

      const { textToSpeak, voiceLangHint } = prepareTextForSpeech(
        textToNarrate,
        effectiveLang,
        hasNativeVoice
      )
      const utterance = new SpeechSynthesisUtterance(textToSpeak)
      utterance.rate = speechRate
      utterance.pitch = 1.0

      const assignVoice = () => {
        const voices = window.speechSynthesis.getVoices()
        if (voices && voices.length > 0) {
          const preferred =
            voices.find((v) => v.lang === targetLocale) ||
            voices.find(
              (v) => v.lang.replace('_', '-').toLowerCase() === targetLocale.toLowerCase()
            ) ||
            voices.find((v) => v.lang.startsWith(effectiveLang)) ||
            voices.find((v) =>
              v.name
                .toLowerCase()
                .includes(
                  effectiveLang === 'kn' ? 'kannada' : effectiveLang === 'ta' ? 'tamil' : ''
                )
            ) ||
            voices.find((v) => v.lang === voiceLangHint) ||
            voices.find((v) => v.lang.startsWith('hi')) ||
            voices.find((v) => v.lang === 'en-IN' || v.name.includes('India')) ||
            voices.find((v) => v.lang.startsWith('en'))

          if (preferred) {
            utterance.voice = preferred
            utterance.lang = preferred.lang || targetLocale
          } else {
            utterance.lang = targetLocale
          }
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
    },
    [language, audioLanguage, speechRate]
  )

  return (
    <AccessibilityContext.Provider
      value={{
        themeMode,
        setThemeMode,
        eyeCareTheme,
        setEyeCareTheme,
        fontSize,
        setFontSize,
        language,
        setLanguage,
        audioLanguage,
        setAudioLanguage,
        speechRate,
        setSpeechRate,
        t,
        dyslexiaFont,
        setDyslexiaFont,
        reducedMotion,
        setReducedMotion,
        textToSpeechEnabled,
        setTextToSpeechEnabled,
        bilingualScript,
        setBilingualScript,
        uiMode,
        setUiMode,
        toggleUiMode,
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

export default AccessibilityContext
