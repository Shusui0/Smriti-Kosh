import { PillarCategory } from '@/data'
import { SupportedLanguage } from '@/context/AccessibilityContext'

export interface TranslatedStoryFields {
  title: string
  originalName?: string
  summary: string
  detailedText: string
  remedyOrProtocol?: string
  culturalSignificance?: string
  custodians?: string
  category?: PillarCategory
  country?: string
  region?: string
  dateOfOrigin?: string
  tags?: string[]
}

// Category translations mapping
export const CATEGORY_TRANSLATIONS: Record<SupportedLanguage, Record<PillarCategory, string>> = {
  en: {
    'Traditional Medicine': 'Traditional Medicine',
    'Folklores & Myths': 'Folklores & Myths',
    'Traditional Culture': 'Traditional Culture',
    'Regional History': 'Regional History'
  },
  hi: {
    'Traditional Medicine': 'पारंपरिक चिकित्सा',
    'Folklores & Myths': 'लोककथाएं एवं मिथक',
    'Traditional Culture': 'पारंपरिक संस्कृति एवं अनुष्ठान',
    'Regional History': 'क्षेत्रीय इतिहास एवं स्मारक'
  },
  kn: {
    'Traditional Medicine': 'ಸಾಂಪ್ರದಾಯಿಕ ವೈದ್ಯಕೀಯ',
    'Folklores & Myths': 'ಜಾನಪದ ಕಥೆಗಳು ಮತ್ತು ಪುರಾಣಗಳು',
    'Traditional Culture': 'ಸಾಂಪ್ರದಾಯಿಕ ಸಂಸ್ಕೃತಿ ಮತ್ತು ಆಚರಣೆಗಳು',
    'Regional History': 'ಪ್ರಾದೇಶಿಕ ಇತಿಹಾಸ ಮತ್ತು ಸ್ಮಾರಕಗಳು'
  },
  ta: {
    'Traditional Medicine': 'பாரம்பரிய மருத்துவம்',
    'Folklores & Myths': 'நாட்டுப்புறக் கதைகள் மற்றும் புராணங்கள்',
    'Traditional Culture': 'பாரம்பரிய கலாச்சாரம் மற்றும் சடங்குகள்',
    'Regional History': 'பிராந்திய வரலாறு மற்றும் நினைவுச்சின்னங்கள்'
  },
  es: {
    'Traditional Medicine': 'Medicina Tradicional',
    'Folklores & Myths': 'Folclore y Mitos',
    'Traditional Culture': 'Cultura Tradicional y Ritos',
    'Regional History': 'Historia Regional y Monumentos'
  },
  ja: {
    'Traditional Medicine': '伝統医学・薬草学',
    'Folklores & Myths': '民話・神話伝承',
    'Traditional Culture': '伝統文化・祭礼',
    'Regional History': '地域史・歴史的建造物'
  }
}

// Region & Location Translations
export const REGION_TRANSLATIONS: Record<SupportedLanguage, Record<string, string>> = {
  en: {
    'South Asia': 'South Asia',
    'Western Ghats, India': 'Western Ghats, India',
    'Coastal Karnataka & Malenadu, India': 'Coastal Karnataka & Malenadu, India',
    'Oceania & Australia': 'Oceania & Australia',
    'Arnhem Land, Australia': 'Arnhem Land, Australia',
    'West Africa': 'West Africa',
    'Ashanti Region, Ghana': 'Ashanti Region, Ghana',
    'East Asia': 'East Asia',
    'Nara & Kyoto, Japan': 'Nara & Kyoto, Japan',
    'Kyoto & Ishikawa, Japan': 'Kyoto & Ishikawa, Japan',
    'Latin America & Andes': 'Latin America & Andes',
    'Sacred Valley & Cusco, Peru': 'Sacred Valley & Cusco, Peru',
    'Middle East & North Africa': 'Middle East & North Africa',
    'Nile Delta & Luxor, Egypt': 'Nile Delta & Luxor, Egypt',
    'Native America': 'Native America',
    'Great Lakes & Plains (Ojibwe Nation)': 'Great Lakes & Plains (Ojibwe Nation)',
    'Europe & Nordic': 'Europe & Nordic',
    'Scandinavia & Celtic Isles': 'Scandinavia & Celtic Isles'
  },
  hi: {
    'South Asia': 'दक्षिण एशिया',
    'Western Ghats, India': 'पश्चिमी घाट, भारत',
    'Coastal Karnataka & Malenadu, India': 'तटीय कर्नाटक एवं मलेनाडु, भारत',
    'Oceania & Australia': 'ओशिनिया एवं ऑस्ट्रेलिया',
    'Arnhem Land, Australia': 'अर्नहेम लैंड, ऑस्ट्रेलिया',
    'West Africa': 'पश्चिम अफ़्रीका',
    'Ashanti Region, Ghana': 'अशांति क्षेत्र, घाना',
    'East Asia': 'पूर्वी एशिया',
    'Nara & Kyoto, Japan': 'नारा एवं क्योटो, जापान',
    'Kyoto & Ishikawa, Japan': 'क्योटो एवं इशिकावा, जापान',
    'Latin America & Andes': 'लैटिन अमेरिका एवं एंडीज़',
    'Sacred Valley & Cusco, Peru': 'पवित्र घाटी एवं कुस्को, पेरू',
    'Middle East & North Africa': 'मध्य पूर्व एवं उत्तरी अफ़्रीका',
    'Nile Delta & Luxor, Egypt': 'नील डेल्टा एवं लक्सर, मिस्र',
    'Native America': 'मूल अमेरिकी क्षेत्र',
    'Great Lakes & Plains (Ojibwe Nation)': 'ग्रेट लेक्स एवं मैदान (ओजिब्वे राष्ट्र)',
    'Europe & Nordic': 'यूरोप एवं नॉर्डिक',
    'Scandinavia & Celtic Isles': 'स्कैंडिनेविया एवं सेल्टिक द्वीप'
  },
  kn: {
    'South Asia': 'ದಕ್ಷಿಣ ಏಷ್ಯಾ',
    'Western Ghats, India': 'ಪಶ್ಚಿಮ ಘಟ್ಟಗಳು, ಭಾರತ',
    'Coastal Karnataka & Malenadu, India': 'ಕರಾವಳಿ ಕರ್ನಾಟಕ ಮತ್ತು ಮಲೆನಾಡು, ಭಾರತ',
    'Oceania & Australia': 'ಓಷಿಯಾನಿಯಾ ಮತ್ತು ಆಸ್ಟ್ರೇಲಿಯಾ',
    'Arnhem Land, Australia': 'ಆರ್ನ್‌ಹ್ಯಾಮ್ ಲ್ಯಾಂಡ್, ಆಸ್ಟ್ರೇಲಿಯಾ',
    'West Africa': 'ಪಶ್ಚಿಮ ಆಫ್ರಿಕಾ',
    'Ashanti Region, Ghana': 'ಅಶಾಂತಿ ಪ್ರದೇಶ, ಘಾನಾ',
    'East Asia': 'ಪೂರ್ವ ಏಷ್ಯಾ',
    'Nara & Kyoto, Japan': 'ನಾರಾ ಮತ್ತು ಕ್ಯೋಟೋ, ಜಪಾನ್',
    'Kyoto & Ishikawa, Japan': 'ಕ್ಯೋಟೋ ಮತ್ತು ಇಶಿಕಾವಾ, ಜಪಾನ್',
    'Latin America & Andes': 'ಲ್ಯಾಟಿನ್ ಅಮೆರಿಕ ಮತ್ತು ಆಂಡಿಸ್',
    'Sacred Valley & Cusco, Peru': 'ಪವಿತ್ರ ಕಣಿವೆ ಮತ್ತು ಕುಸ್ಕೊ, ಪೆರು',
    'Middle East & North Africa': 'ಮಧ್ಯಪ್ರಾಚ್ಯ ಮತ್ತು ಉತ್ತರ ಆಫ್ರಿಕಾ',
    'Nile Delta & Luxor, Egypt': 'ನೈಲ್ ನದಿ ಮುಖಜಭೂಮಿ ಮತ್ತು ಲಕ್ಸಾರ್, ಈಜಿಪ್ಟ್',
    'Native America': 'ಸ್ಥಳೀಯ ಅಮೆರಿಕನ್ ಪ್ರದೇಶ',
    'Great Lakes & Plains (Ojibwe Nation)': 'ಗ್ರೇಟ್ ಲೇಕ್ಸ್ (ಒಜಿಬ್ವೆ ರಾಷ್ಟ್ರ)',
    'Europe & Nordic': 'ಯುರೋಪ್ ಮತ್ತು ನಾರ್ಡಿಕ್',
    'Scandinavia & Celtic Isles': 'ಸ್ಕ್ಯಾಂಡಿನೇವಿಯಾ ಮತ್ತು ಕೆಲ್ಟಿಕ್ ದ್ವೀಪಗಳು'
  },
  ta: {
    'South Asia': 'தெற்காசியா',
    'Western Ghats, India': 'மேற்கு தொடர்ச்சி மலை, இந்தியா',
    'Coastal Karnataka & Malenadu, India': 'கடற்கரை கர்நாடகா மற்றும் மலைநாடு, இந்தியா',
    'Oceania & Australia': 'ஓசியானியா மற்றும் ஆஸ்திரேலியா',
    'Arnhem Land, Australia': 'ஆர்ன்ஹெம் லேண்ட், ஆஸ்திரேலியா',
    'West Africa': 'மேற்கு ஆப்பிரிக்கா',
    'Ashanti Region, Ghana': 'அஷாந்தி பகுதி, கானா',
    'East Asia': 'கிழக்காசியா',
    'Nara & Kyoto, Japan': 'நாரா & கியோட்டோ, ஜப்பான்',
    'Kyoto & Ishikawa, Japan': 'கியோட்டோ & இஷிகாவா, ஜப்பான்',
    'Latin America & Andes': 'லத்தீன் அமெரிக்கா & ஆண்டிஸ்',
    'Sacred Valley & Cusco, Peru': 'புனித பள்ளத்தாக்கு & குஸ்கோ, பெரு',
    'Middle East & North Africa': 'மத்திய கிழக்கு & வட ஆப்பிரிக்கா',
    'Nile Delta & Luxor, Egypt': 'நைல் டெல்டா & லக்சர், எகிப்து',
    'Native America': 'பூர்வீக அமெரிக்கா',
    'Great Lakes & Plains (Ojibwe Nation)': 'கிரேட் லேக்ஸ் (ஒஜிப்வே தேசம்)',
    'Europe & Nordic': 'ஐரோப்பா & நோர்டிக்',
    'Scandinavia & Celtic Isles': 'ஸ்காண்டிநேவியா & செல்டிக் தீவுகள்'
  },
  es: {
    'South Asia': 'Sur de Asia',
    'Western Ghats, India': 'Ghats occidentales, India',
    'Coastal Karnataka & Malenadu, India': 'Costa de Karnataka y Malenadu, India',
    'Oceania & Australia': 'Oceanía y Australia',
    'Arnhem Land, Australia': 'Tierra de Arnhem, Australia',
    'West Africa': 'África Occidental',
    'Ashanti Region, Ghana': 'Región Ashanti, Ghana',
    'East Asia': 'Asia Oriental',
    'Nara & Kyoto, Japan': 'Nara y Kioto, Japón',
    'Kyoto & Ishikawa, Japan': 'Kioto e Ishikawa, Japón',
    'Latin America & Andes': 'América Latina y los Andes',
    'Sacred Valley & Cusco, Peru': 'Valle Sagrado y Cusco, Perú',
    'Middle East & North Africa': 'Medio Oriente y Norte de África',
    'Nile Delta & Luxor, Egypt': 'Delta del Nilo y Luxor, Egipto',
    'Native America': 'Norteamérica Indígena',
    'Great Lakes & Plains (Ojibwe Nation)': 'Grandes Lagos (Nación Ojibwe)',
    'Europe & Nordic': 'Europa y Nórdico',
    'Scandinavia & Celtic Isles': 'Escandinavia e Islas Célticas'
  },
  ja: {
    'South Asia': '南アジア',
    'Western Ghats, India': '西ガーツ山脈、インド',
    'Coastal Karnataka & Malenadu, India': 'カルナータカ沿岸部およびマレナード、インド',
    'Oceania & Australia': 'オセアニア・オーストラリア',
    'Arnhem Land, Australia': 'アーネムランド、豪州',
    'West Africa': '西アフリカ',
    'Ashanti Region, Ghana': 'アシャンティ州、ガーナ',
    'East Asia': '東アジア',
    'Nara & Kyoto, Japan': '奈良・京都、日本',
    'Kyoto & Ishikawa, Japan': '京都・石川、日本',
    'Latin America & Andes': '中南米・アンデス',
    'Sacred Valley & Cusco, Peru': '聖なる谷・クスコ、ペルー',
    'Middle East & North Africa': '中東・北アフリカ',
    'Nile Delta & Luxor, Egypt': 'ナイルデルタ・ルクソール、エジプト',
    'Native America': '北米先住民地域',
    'Great Lakes & Plains (Ojibwe Nation)': '五大湖地域（オジブワ族）',
    'Europe & Nordic': 'ヨーロッパ・北欧',
    'Scandinavia & Celtic Isles': 'スカンジナビア・ケルト諸島'
  }
}

// Date of Origin Localizations
export const DATE_TRANSLATIONS: Record<SupportedLanguage, Record<string, string>> = {
  en: {
    'c. 1500 BCE (Vedic Era)': 'c. 1500 BCE (Vedic Era)',
    'c. 40,000 BCE (Pleistocene)': 'c. 40,000 BCE (Pleistocene)',
    'c. 1200 CE (Akan Kingdoms)': 'c. 1200 CE (Akan Kingdoms)',
    'c. 1100 CE (Hoysala/Vijayanagara Eras)': 'c. 1100 CE (Hoysala/Vijayanagara Eras)',
    'c. 200 CE (Shanghan Lun Lineage)': 'c. 200 CE (Shanghan Lun Lineage)',
    'c. 1480 CE (Muromachi Period)': 'c. 1480 CE (Muromachi Period)',
    'c. 1200 CE (Inca Tawantinsuyu)': 'c. 1200 CE (Inca Tawantinsuyu)',
    'c. 1550 BCE (Pharaonic Era)': 'c. 1550 BCE (Pharaonic Era)',
    'Ancestral Oral Lore (Pre-Contact)': 'Ancestral Oral Lore (Pre-Contact)'
  },
  hi: {
    'c. 1500 BCE (Vedic Era)': 'लगभग 1500 ई.पू. (वैदिक काल)',
    'c. 40,000 BCE (Pleistocene)': 'लगभग 40,000 ई.पू. (हिमयुग/ड्रीमटाइम)',
    'c. 1200 CE (Akan Kingdoms)': 'लगभग 1200 ई. (अकान साम्राज्य)',
    'c. 1100 CE (Hoysala/Vijayanagara Eras)': 'लगभग 1100 ई. (होयसल/विजयनगर काल)',
    'c. 200 CE (Shanghan Lun Lineage)': 'लगभग 200 ई. (शांगहान लुन परंपरा)',
    'c. 1480 CE (Muromachi Period)': 'लगभग 1480 ई. (मुरोमाची काल)',
    'c. 1200 CE (Inca Tawantinsuyu)': 'लगभग 1200 ई. (इंका साम्राज्य)',
    'c. 1550 BCE (Pharaonic Era)': 'लगभग 1550 ई.पू. (फिरौन काल)',
    'Ancestral Oral Lore (Pre-Contact)': 'पुरातन मौखिक गाथा'
  },
  kn: {
    'c. 1500 BCE (Vedic Era)': 'ಸುಮಾರು ಕ್ರಿ.ಪೂ. 1500 (ವೈದಿಕ ಯುಗ)',
    'c. 40,000 BCE (Pleistocene)': 'ಸುಮಾರು ಕ್ರಿ.ಪೂ. 40,000 (ಡ್ರೀಮ್‌ಟೈಮ್)',
    'c. 1200 CE (Akan Kingdoms)': 'ಸುಮಾರು ಕ್ರಿ.ಶ. 1200 (ಅಕಾನ್ ಸಾಮ್ರಾಜ್ಯ)',
    'c. 1100 CE (Hoysala/Vijayanagara Eras)': 'ಸುಮಾರು ಕ್ರಿ.ಶ. 1100 (ಹೊಯ್ಸಳ/ವಿಜಯನಗರ ಕಾಲ)',
    'c. 200 CE (Shanghan Lun Lineage)': 'ಸುಮಾರು ಕ್ರಿ.ಶ. 200 (ಶಾಂಗ್‌ಹಾನ್ ಲುನ್ ಪದ್ಧತಿ)',
    'c. 1480 CE (Muromachi Period)': 'ಸುಮಾರು ಕ್ರಿ.ಶ. 1480 (ಮುರೋಮಾಚಿ ಕಾಲ)',
    'c. 1200 CE (Inca Tawantinsuyu)': 'ಸುಮಾರು ಕ್ರಿ.ಶ. 1200 (ಇಂಕಾ ಸಾಮ್ರಾಜ್ಯ)',
    'c. 1550 BCE (Pharaonic Era)': 'ಸುಮಾರು ಕ್ರಿ.ಪೂ. 1550 (ಫೇರೋ ಯುಗ)',
    'Ancestral Oral Lore (Pre-Contact)': 'ಪ್ರಾಚೀನ ಮೌಖಿಕ ಪರಂಪರೆ'
  },
  ta: {
    'c. 1500 BCE (Vedic Era)': 'கி.மு. 1500 (வேத காலம்)',
    'c. 40,000 BCE (Pleistocene)': 'கி.மு. 40,000 (பழங்காலம்)',
    'c. 1200 CE (Akan Kingdoms)': 'கி.பி. 1200 (அகான் பேரரசு)',
    'c. 1100 CE (Hoysala/Vijayanagara Eras)': 'கி.பி. 1100 (ஹொய்சாள காலம்)',
    'c. 200 CE (Shanghan Lun Lineage)': 'கி.பி. 200 (சாங்கான் லுன் முறை)',
    'c. 1480 CE (Muromachi Period)': 'கி.பி. 1480 (முரோமாச்சி காலம்)',
    'c. 1200 CE (Inca Tawantinsuyu)': 'கி.பி. 1200 (இன்கா பேரரசு)',
    'c. 1550 BCE (Pharaonic Era)': 'கி.மு. 1550 (பாரோ காலம்)',
    'Ancestral Oral Lore (Pre-Contact)': 'பூர்வீக வாய்மொழி மரபு'
  },
  es: {
    'c. 1500 BCE (Vedic Era)': 'c. 1500 a.C. (Era Védica)',
    'c. 40,000 BCE (Pleistocene)': 'c. 40,000 a.C. (Pleistoceno)',
    'c. 1200 CE (Akan Kingdoms)': 'c. 1200 d.C. (Reinos Akan)',
    'c. 1100 CE (Hoysala/Vijayanagara Eras)': 'c. 1100 d.C. (Era Hoysala)',
    'c. 200 CE (Shanghan Lun Lineage)': 'c. 200 d.C. (Linaje Shanghan Lun)',
    'c. 1480 CE (Muromachi Period)': 'c. 1480 d.C. (Período Muromachi)',
    'c. 1200 CE (Inca Tawantinsuyu)': 'c. 1200 d.C. (Inca Tawantinsuyu)',
    'c. 1550 BCE (Pharaonic Era)': 'c. 1550 a.C. (Era Faraónica)',
    'Ancestral Oral Lore (Pre-Contact)': 'Tradición Oral Ancestral'
  },
  ja: {
    'c. 1500 BCE (Vedic Era)': '紀元前1500年頃（ヴェーダ時代）',
    'c. 40,000 BCE (Pleistocene)': '紀元前4万年頃（洪積世）',
    'c. 1200 CE (Akan Kingdoms)': '西暦1200年頃（アカン王国）',
    'c. 1100 CE (Hoysala/Vijayanagara Eras)': '西暦1100年頃（ホイサラ期）',
    'c. 200 CE (Shanghan Lun Lineage)': '西暦200年頃（傷寒論の系譜）',
    'c. 1480 CE (Muromachi Period)': '西暦1480年頃（室町時代）',
    'c. 1200 CE (Inca Tawantinsuyu)': '西暦1200年頃（インカ帝国）',
    'c. 1550 BCE (Pharaonic Era)': '紀元前1550年頃（古代エジプト王朝期）',
    'Ancestral Oral Lore (Pre-Contact)': '先祖伝来の口承伝承'
  }
}

export {
  translateHeritageEntry,
  translateText,
  pretranslateSubmittedStory,
  subscribeToTranslations
} from './dynamicTranslation'
