/**
 * Smriti Kosha — Universal Cultural Heritage Dataset
 * Drives Country Beacons, Side Panels, Heritage Graphs, and Spatial Coordinates.
 */

export interface HeritageEntry {
  id: string
  title: string
  originalName?: string
  phonetic?: string
  category: 'Traditional Medicine' | 'Folklores & Myths' | 'Traditional Culture' | 'Regional History'
  country: string
  region: string
  lat: number
  lng: number
  summary: string
  detailedText: string
  remedyOrProtocol?: string
  culturalSignificance?: string
  custodians?: string
  preservationStatus?: string
  citations?: string
  imageUrl?: string
  tags: string[]
  relatedEntryIds?: string[]
}

export interface CountryHeritageData {
  id: string
  name: string
  code: string
  flag: string
  lat: number
  lng: number
  region: string
  overview: string
  capital: string
  primaryLanguages: string[]
  stats: {
    medicines: number
    folklore: number
    traditions: number
    monuments: number
  }
  featuredEntries: HeritageEntry[]
}

export const COUNTRIES_DATA: Record<string, CountryHeritageData> = {
  India: {
    id: 'India',
    name: 'India',
    code: 'IN',
    flag: '🇮🇳',
    lat: 20.5937,
    lng: 78.9629,
    region: 'South Asia',
    capital: 'New Delhi',
    primaryLanguages: ['Sanskrit', 'Kannada', 'Tamil', 'Hindi', 'Malayalam'],
    overview: 'Subcontinent of ancient living knowledge, cradle of Ayurveda, Siddha palm-leaf medicine, Yakshagana dance-theatre, and Vedic oral chanting.',
    stats: { medicines: 3, folklore: 1, traditions: 1, monuments: 1 },
    featuredEntries: [
      {
        id: 'in-tulsi-kashayam',
        title: 'Tulsi & Sunthi Respiratory Kashayam',
        originalName: 'तुलसी कषाय (Tulasi Kashaya)',
        phonetic: 'Tool-see Kuh-shah-yah',
        category: 'Traditional Medicine',
        country: 'India',
        region: 'Karnataka & Western Ghats',
        lat: 15.3173,
        lng: 75.7139,
        summary: 'Ancient hot herbal decoction using Ocimum sanctum, crushed dry ginger, and black pepper to soothe respiratory congestion and balance Kapha dosha.',
        detailedText: 'Practiced continuously across the Western Ghats and Deccan households for over 3,500 years. Prepared during seasonal transition periods (Ritu Sandhi) when weather fluctuations lower respiratory immunity.',
        remedyOrProtocol: '1. Take 12 fresh Tulsi leaves and wash gently.\n2. Crush 1/2 inch fresh ginger with 4 whole black peppercorns in a stone mortar.\n3. Simmer in 250ml pure water until reduced to half volume.\n4. Strain and stir in half teaspoon of raw unheated forest honey when lukewarm.',
        culturalSignificance: 'Grown in courtyard Tulsi Vrindavans as an embodiment of selfless healing and environmental purification.',
        custodians: 'Ayurvedic Vaidyas & Traditional Household Matriarchs',
        preservationStatus: 'Living Ancient Knowledge System',
        citations: 'Charaka Samhita (Sutra Sthana 27), Ashtanga Hridaya',
        imageUrl: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80',
        tags: ['ayurveda', 'tulsi', 'respiratory', 'western ghats', 'herbal tea'],
        relatedEntryIds: ['in-yakshagana', 'in-siddha-thailam']
      },
      {
        id: 'in-siddha-thailam',
        title: 'Siddha Nilavembu Fever Formulation',
        originalName: 'சித்த மருத்துவம் (Siddha Maruthuvam)',
        phonetic: 'Sid-dhuh Muh-roo-thoo-vum',
        category: 'Traditional Medicine',
        country: 'India',
        region: 'Tamil Nadu',
        lat: 10.7828,
        lng: 79.1318,
        summary: 'Nine-herb botanical formula founded by Agathiyar Siddhars to modulate leukocyte activity and clear deep febrile heat.',
        detailedText: 'Inscribed on palm-leaf manuscripts (Olaichuvadi) in Thanjavur and Tirunelveli. Combines Andrographis paniculata, Adathodai, and vetiver root.',
        remedyOrProtocol: 'Boil 10g Nilavembu Kudineer powder in 240ml water until reduced to 60ml. Consume 30ml twice daily before meals.',
        culturalSignificance: 'Central to Tamil Siddha lineage philosophy of Kayakalpa (cellular rejuvenation).',
        custodians: 'Traditional Siddha Physicians of Tamil Nadu',
        preservationStatus: 'Protected Heritage Formulary',
        citations: 'Theran Yamagam, Agathiyar Gunavagadam',
        imageUrl: 'https://images.unsplash.com/photo-1512290900672-1f023023fb27?auto=format&fit=crop&w=800&q=80',
        tags: ['siddha', 'tamil nadu', 'immunity', 'palm leaf', 'nilavembu'],
        relatedEntryIds: ['in-tulsi-kashayam']
      },
      {
        id: 'in-kalaripayattu',
        title: 'Kalaripayattu Marma Therapy & Vadivu',
        originalName: 'കളരിപ്പയറ്റ് (Kalaripayattu)',
        phonetic: 'Kuh-lah-ree-py-utt',
        category: 'Traditional Medicine',
        country: 'India',
        region: 'Kerala',
        lat: 10.8505,
        lng: 76.2711,
        summary: 'Sacred martial medicine utilizing 108 vital junction points (Marmas) and medicated Kuzhampu oils for musculoskeletal healing.',
        detailedText: 'Practiced in sunken clay arenas (Kalaris). Warriors undergo rigorous training in animal postures (Vadivu) combined with osteopathic adjustments.',
        remedyOrProtocol: 'Early morning conditioning followed by Uzhichil full-body oil massage using feet on overhead ropes.',
        culturalSignificance: 'Synthesis of Dhanurveda, Agastya Siddha medicine, and spiritual self-defense.',
        custodians: 'Kalari Gurukkals & Asans of Malabar',
        preservationStatus: 'Living Martial Heritage',
        citations: 'Dhanurveda Samhita, Vadakkan Pattukal',
        imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
        tags: ['kerala', 'marma', 'martial arts', 'ayurveda'],
        relatedEntryIds: ['in-tulsi-kashayam', 'in-yakshagana']
      },
      {
        id: 'in-samudra-manthan',
        title: 'Samudra Manthan & The Amrita of Immortality',
        originalName: 'समुद्र मन्थन (Samudra Manthana)',
        phonetic: 'Suh-moo-druh Mun-thun',
        category: 'Folklores & Myths',
        country: 'India',
        region: 'Pan-Indian Epics',
        lat: 23.1765,
        lng: 75.7885,
        summary: 'Cosmic myth where Devas and Asuras churn the ocean of milk using Mount Mandara and the serpent Vasuki to yield divine healing gems and the elixir of immortality.',
        detailedText: 'The primordial epic describes how Dhanvantari, the patron deity of Ayurvedic medicine, emerged from the waters carrying the sacred Amrita pot and leech.',
        remedyOrProtocol: 'Recited during Vedic celebrations and Ayurvedic physician graduation oaths.',
        culturalSignificance: 'Philosophical allegories for inner psychological purification and the pursuit of health.',
        custodians: 'Vedic Pundits & Epigraphists',
        preservationStatus: 'Living Classical Lore',
        citations: 'Vishnu Purana, Mahabharata (Adi Parva)',
        imageUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
        tags: ['mythology', 'amrita', 'ayurveda', 'dhanvantari', 'epics'],
        relatedEntryIds: ['in-tulsi-kashayam']
      },
      {
        id: 'in-yakshagana',
        title: 'Yakshagana Sacred Folk Theatre',
        originalName: 'ಯಕ್ಷಗಾನ (Yakṣagāna)',
        phonetic: 'Yak-shuh-gah-nuh',
        category: 'Traditional Culture',
        country: 'India',
        region: 'Coastal Karnataka',
        lat: 13.3409,
        lng: 74.7421,
        summary: 'Majestic open-air dance-drama combining towering gilded headgear (Mundale), extempore verse dialogues, and thunderous Chande percussion.',
        detailedText: 'Developed along the Arabian coastline during the Bhakti renaissance. Troupes perform all-night mythological epics preserving Old Kannada linguistic idioms and heroic narratives.',
        remedyOrProtocol: 'Performed in village temple squares during post-harvest winter nights (November to May). Requires rigorous training in Tala rhythms and mudras.',
        culturalSignificance: 'Strengthens agrarian village cohesion and acts as living moral education for rural communities.',
        custodians: 'Yakshagana Melas (Kateel, Mandarthi, Saligrama)',
        preservationStatus: 'Living Intangible Art',
        citations: 'Dr. Kota Shivarama Karanth, "Yakshagana: A Living Theatre"',
        imageUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
        tags: ['theatre', 'dance', 'karnataka', 'folklore', 'epics'],
        relatedEntryIds: ['in-tulsi-kashayam', 'in-kalaripayattu']
      },
      {
        id: 'in-ellora-kailasa',
        title: 'Kailasa Monolithic Rock Temple of Ellora',
        originalName: 'कैलास मन्दिर (Kailash Ellora)',
        phonetic: 'Ky-lah-shuh El-lor-uh',
        category: 'Regional History',
        country: 'India',
        region: 'Maharashtra',
        lat: 20.0258,
        lng: 75.1780,
        summary: 'Astounding 8th-century monolithic rock-cut Shiva sanctuary carved top-down from a single volcanic basalt cliff under Rashtrakuta King Krishna I.',
        detailedText: 'Engineers excavated over 200,000 tonnes of solid rock with zero scaffolding, aligning sanctums precisely to solar cardinal directions.',
        culturalSignificance: 'Supreme zenith of Indian rock architecture and sculptural geometry.',
        custodians: 'Archaeological Survey of India & Maharashtra Keepers',
        preservationStatus: 'UNESCO World Heritage Site',
        citations: 'Rashtrakuta Copper Plate Edicts of Baroda',
        imageUrl: 'https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=800&q=80',
        tags: ['ellora', 'monuments', 'architecture', 'rashtrakuta', 'rock temple'],
        relatedEntryIds: ['in-samudra-manthan']
      }
    ]
  },
  Japan: {
    id: 'Japan',
    name: 'Japan',
    code: 'JP',
    flag: '🇯🇵',
    lat: 36.2048,
    lng: 138.2529,
    region: 'East Asia',
    capital: 'Tokyo',
    primaryLanguages: ['Japanese'],
    overview: 'Archipelago of refined aesthetic traditions, Wabi-Sabi philosophy, Kampo herbal pharmacopoeia, and Shinto nature veneration.',
    stats: { medicines: 1, folklore: 1, traditions: 1, monuments: 1 },
    featuredEntries: [
      {
        id: 'jp-kakkonto',
        title: 'Kampo Kakkonto Herbal Decoction',
        originalName: '葛根湯 (Kakkontō)',
        phonetic: 'Kahk-kon-toh',
        category: 'Traditional Medicine',
        country: 'Japan',
        region: 'Nara & Kyoto',
        lat: 34.6851,
        lng: 135.8048,
        summary: 'Seven-herb classical formulation based on kudzu root (Pueraria lobata) used for early stages of chills, stiff neck, and immune vitality.',
        detailedText: 'Adapted from the Shanghan Lun into classical Japanese Kampo during the Edo period. Prescribed to induce gentle diaphoresis without depleting vital Qi.',
        remedyOrProtocol: 'Simmer 10g kudzu root, ma huang, ginger, jujube, and cinnamon bark in spring water. Drink warm under blankets.',
        culturalSignificance: 'Standard household medicine cabinet staple across Japanese families for centuries.',
        custodians: 'Japanese Society for Oriental Medicine',
        preservationStatus: 'Official Pharmacopoeia of Japan',
        citations: 'Shanghan Lun, Kampo Formulary Manuals',
        imageUrl: 'https://images.unsplash.com/photo-1512290900672-1f023023fb27?auto=format&fit=crop&w=800&q=80',
        tags: ['kampo', 'kakkonto', 'japan', 'kudzu', 'herbalism'],
        relatedEntryIds: ['jp-kintsugi']
      },
      {
        id: 'jp-kaguya',
        title: 'The Tale of Princess Kaguya & Moon Lore',
        originalName: '竹取物語 (Taketori Monogatari)',
        phonetic: 'Tah-keh-toh-ree Moh-noh-gah-tah-ree',
        category: 'Folklores & Myths',
        country: 'Japan',
        region: 'Kansai & Nara',
        lat: 34.6851,
        lng: 135.8048,
        summary: 'Oldest extant Japanese prose narrative recounting a luminous celestial maiden discovered inside a shining bamboo stalk.',
        detailedText: 'Penned in the 10th-century Heian era. Blends Daoist immortality myths, moon festival folklore, and philosophical reflections on earthly sorrow.',
        culturalSignificance: 'Pioneered early Japanese monogatari literature and Moon Viewing (Tsukimi) celebrations.',
        custodians: 'Heian Literary Lineages & Folklore Scholars',
        preservationStatus: 'National Literary Treasure',
        citations: 'Taketori Monogatari (c. 900 CE)',
        imageUrl: 'https://images.unsplash.com/photo-1528164344705-475426879c0d?auto=format&fit=crop&w=800&q=80',
        tags: ['folklore', 'kaguya', 'heian', 'moon lore', 'bamboo'],
        relatedEntryIds: ['jp-kintsugi']
      },
      {
        id: 'jp-kintsugi',
        title: 'Kintsugi: The Golden Repair Philosophy',
        originalName: '金継ぎ (Kintsugi)',
        phonetic: 'Keen-tsoo-gee',
        category: 'Traditional Culture',
        country: 'Japan',
        region: 'Kyoto & Ishikawa',
        lat: 35.0116,
        lng: 135.7681,
        summary: 'The 15th-century craft of mending broken ceramics with natural Urushi lacquer dusted with 24k powdered gold.',
        detailedText: 'Rooted in the Zen concepts of Wabi-Sabi (beauty in imperfection) and Mottainai (regret over waste). Developed during the Muromachi period under Shogun Ashikaga Yoshimasa.',
        remedyOrProtocol: 'Clean broken ceramic edges, join with tree-sap Urushi resin, cure in humid wooden chambers, and paint seam lines with fine gold powder.',
        culturalSignificance: 'Philosophical metaphor for human resilience and honoring personal history and scars.',
        custodians: 'Urushi Lacquer Masters of Kyoto & Wajima',
        preservationStatus: 'Living Master Artisan Craft',
        citations: 'Sen no Rikyu Tea Ceremony Manuals',
        imageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80',
        tags: ['kintsugi', 'japan', 'ceramics', 'zen', 'wabi-sabi'],
        relatedEntryIds: ['jp-kaguya']
      },
      {
        id: 'jp-itsukushima',
        title: 'Itsukushima Floating Torii & Shinto Sacred Groves',
        originalName: '厳島神社 (Itsukushima Jinja)',
        phonetic: 'Eet-soo-koo-shee-mah',
        category: 'Regional History',
        country: 'Japan',
        region: 'Hiroshima Bay (Miyajima)',
        lat: 34.2960,
        lng: 132.3198,
        summary: 'Sacred vermilion Torii gate standing in tidal waters, constructed in 1168 by Taira no Kiyomori as an entrance to the divine island.',
        detailedText: 'Built over sea water because the entire island of Miyajima was considered too holy to be stepped on by mortal feet without purification.',
        culturalSignificance: 'Pinnacle of Shinto architectural harmony with ocean tides and primeval sacred forest groves.',
        custodians: 'Shinto Priesthood of Miyajima',
        preservationStatus: 'UNESCO World Heritage Site',
        citations: 'Heike Nokyo Sacred Scrolls',
        imageUrl: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80',
        tags: ['shinto', 'torii', 'monuments', 'miyajima', 'japan'],
        relatedEntryIds: ['jp-kintsugi']
      }
    ]
  },
  China: {
    id: 'China',
    name: 'China',
    code: 'CN',
    flag: '🇨🇳',
    lat: 35.8617,
    lng: 104.1954,
    region: 'East Asia',
    capital: 'Beijing',
    primaryLanguages: ['Mandarin', 'Cantonese', 'Wu'],
    overview: 'Five millennia of continuous recorded history, Daoist herbal pharmacopoeia, Silk Road exchange, and classical acupuncture meridians.',
    stats: { medicines: 1, folklore: 2, traditions: 0, monuments: 1 },
    featuredEntries: [
      {
        id: 'cn-ginseng-decoction',
        title: 'Ren Shen & Astragalus Qi Decoction',
        originalName: '人参黄芪汤 (Rén Shēn Huáng Qí Tāng)',
        phonetic: 'Ren Shun Hwang Chee Tahng',
        category: 'Traditional Medicine',
        country: 'China',
        region: 'Changbai Mountains & Zhejiang',
        lat: 41.9897,
        lng: 128.0691,
        summary: 'Classical Daoist restorative formula combining wild mountain ginseng and astragalus root to fortify Yuan Qi (primordial life force).',
        detailedText: 'Recorded in the Taiping Huimin Heji Jufang (Song Dynasty Pharmacopoeia). Prepared during harsh seasonal transitions to tonify blood and lung capacity.',
        remedyOrProtocol: 'Simmer 10g sliced Panax ginseng and 15g Astragalus membranaceus in a clay herb pot with 600ml mountain spring water for 45 minutes.',
        culturalSignificance: 'Embodiment of Yin-Yang balance and Daoist longevity arts (Yang Sheng).',
        custodians: 'Traditional Chinese Medicine Herbal Guilds',
        preservationStatus: 'National Intangible Cultural Heritage',
        citations: 'Shennong Bencao Jing, Bencao Gangmu (Compendium of Materia Medica)',
        imageUrl: 'https://images.unsplash.com/photo-1512290900672-1f023023fb27?auto=format&fit=crop&w=800&q=80',
        tags: ['tcm', 'ginseng', 'qi', 'herbalism', 'changbai', 'daoism'],
        relatedEntryIds: ['cn-dragon-lore']
      },
      {
        id: 'cn-dragon-lore',
        title: 'The Legend of the Azure Dragon & Rain Custodians',
        originalName: '青龙神话 (Qīng Lóng Shénhuà)',
        phonetic: 'Ching Long Shun Hwah',
        category: 'Folklores & Myths',
        country: 'China',
        region: 'Yangtze River Basin',
        lat: 31.2304,
        lng: 121.4737,
        summary: 'Sacred elemental benevolent dragon guardian of the East and Spring season, governing rainfall, river waters, and agrarian fertility.',
        detailedText: 'Unlike Western dragon myths, the Chinese Long is a divine celestial water sovereign embodying wisdom, rainstorms, and emperor integrity.',
        remedyOrProtocol: 'Dragon Boat water rituals and ceremonial tea offerings held at summer solstice along major waterways.',
        culturalSignificance: 'Foundational ancestral totem symbolizing perseverance and renewal.',
        custodians: 'Yangtze Watermen & Dragon Boat Guilds',
        preservationStatus: 'Living National Legend',
        citations: 'Shanhaijing (Classic of Mountains and Seas)',
        imageUrl: 'https://images.unsplash.com/photo-1528164344705-475426879c0d?auto=format&fit=crop&w=800&q=80',
        tags: ['dragon', 'yangtze', 'rain', 'folklore', 'shanhaijing'],
        relatedEntryIds: ['cn-ginseng-decoction']
      },
      {
        id: 'cn-white-snake',
        title: 'The Legend of the White Snake (Bai Suzhen)',
        originalName: '白蛇传 (Bái Shé Zhuàn)',
        phonetic: 'Bye Shoo-jen By-Shuh-Jwahn',
        category: 'Folklores & Myths',
        country: 'China',
        region: 'Hangzhou & West Lake',
        lat: 30.2741,
        lng: 120.1551,
        summary: 'Epic romantic lore celebrating the immortal white snake maiden who ran a benevolent apothecary dispensing life-saving remedies to commoners.',
        detailedText: 'Set around Hangzhou Broken Bridge, Bai Suzhen defies cosmic taboos to heal the sick using secret Daoist herbal preparations.',
        culturalSignificance: 'Celebrated during Duanwu Dragon Boat Festival through the hanging of calamus and wormwood herbs.',
        custodians: 'West Lake Folklore Keepers & Kunqu Opera Troupes',
        preservationStatus: 'National Oral Heritage Treasure',
        citations: 'Feng Menglong, Jingshi Tongyan',
        imageUrl: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?auto=format&fit=crop&w=800&q=80',
        tags: ['white snake', 'hangzhou', 'apothecary', 'herbs', 'folklore'],
        relatedEntryIds: ['cn-dragon-lore']
      },
      {
        id: 'cn-mogao-caves',
        title: 'Mogao Caves & Dunhuang Silk Road Murals',
        originalName: '莫高窟 (Mògāo Kū)',
        phonetic: 'Moh-gow Koo',
        category: 'Regional History',
        country: 'China',
        region: 'Gansu (Dunhuang)',
        lat: 40.0389,
        lng: 94.8028,
        summary: 'Network of 492 rock-cut cave temples preserving a millennium of Silk Road Buddhist frescoes, botanical manuscripts, and celestial apsaras.',
        detailedText: 'First carved in 366 CE by monk Le Zun. Served as a multi-cultural repository bridging Chinese, Indian, Persian, and Sogdian healing arts.',
        culturalSignificance: 'Unequaled archive of ancient Asian botanical art and cross-cultural trade lore.',
        custodians: 'Dunhuang Research Academy',
        preservationStatus: 'UNESCO World Heritage Site',
        citations: 'Dunhuang Library Cave Manuscripts (Cave 17)',
        imageUrl: 'https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=800&q=80',
        tags: ['dunhuang', 'mogao', 'silk road', 'monuments', 'frescoes'],
        relatedEntryIds: ['cn-ginseng-decoction']
      }
    ]
  },
  Brazil: {
    id: 'Brazil',
    name: 'Brazil',
    code: 'BR',
    flag: '🇧🇷',
    lat: -14.2350,
    lng: -51.9253,
    region: 'Latin America',
    capital: 'Brasília',
    primaryLanguages: ['Portuguese', 'Tupi-Guarani', 'Yanomami'],
    overview: 'Vast Amazonian biodiversity and Afro-Brazilian syncresis, rich in indigenous ethnobotany, Capoeira Angola, and Marabaixo drumming.',
    stats: { medicines: 1, folklore: 1, traditions: 1, monuments: 1 },
    featuredEntries: [
      {
        id: 'br-guarana',
        title: 'Guaraná: The Sacred Eye of the Forest',
        originalName: 'Waraná (Sateré-Mawé)',
        phonetic: 'Gwah-rah-nah',
        category: 'Traditional Medicine',
        country: 'Brazil',
        region: 'Amazon Basin, Amazonas',
        lat: -3.1190,
        lng: -60.0217,
        summary: 'Indigenous medicinal tonic prepared from Paullinia cupana seeds, revered for sustained cognitive focus and physical vitality.',
        detailedText: 'According to Sateré-Mawé genesis lore, the first Guaraná plant sprouted from the planted left eye of a divine child blessed by Tupã.',
        remedyOrProtocol: 'Dry seeds slowly over aromatic wood smoke, grate on the rough tongue of the Pirarucu fish into pure spring water.',
        culturalSignificance: 'Central to tribal sovereignty, ritual hospitality, and ecological stewardship of the central Amazon.',
        custodians: 'Sateré-Mawé Indigenous Nation',
        preservationStatus: 'Living Ethnobotanical Heritage',
        citations: 'Conselho do Povo Sateré-Mawé Traditional Knowledge Registers',
        imageUrl: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=800&q=80',
        tags: ['amazon', 'guarana', 'indigenous', 'botany', 'energy'],
        relatedEntryIds: ['br-capoeira']
      },
      {
        id: 'br-curupira',
        title: 'Curupira: The Backward-Footed Forest Guardian',
        originalName: 'Curupira da Floresta',
        phonetic: 'Koo-roo-pee-rah',
        category: 'Folklores & Myths',
        country: 'Brazil',
        region: 'Amazon Rainforest',
        lat: -2.5000,
        lng: -65.0000,
        summary: 'Tupi-Guarani forest spirit with fiery red hair and backward-pointing feet who confuses poachers and protects trees and animals from exploitation.',
        detailedText: 'First documented by Jesuit missionaries in 1560. He knocks on tree trunks with stone axes before storms to verify their resilience.',
        culturalSignificance: 'Oldest documented Brazilian environmental protection folklore.',
        custodians: 'Amazonian Caboclo & Tupi Storytellers',
        preservationStatus: 'Living Amazonian Oral Lore',
        citations: 'Padre José de Anchieta Letters (1560)',
        imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
        tags: ['curupira', 'amazon', 'tupi', 'folklore', 'forest guardian'],
        relatedEntryIds: ['br-guarana']
      },
      {
        id: 'br-capoeira',
        title: 'Capoeira Angola: Martial Dance of Liberation',
        originalName: 'Capoeira Angola',
        phonetic: 'Kah-poh-eh-rah Ahn-goh-lah',
        category: 'Traditional Culture',
        country: 'Brazil',
        region: 'Salvador da Bahia',
        lat: -12.9777,
        lng: -38.5016,
        summary: 'Afro-Brazilian martial art disguised as rhythmic dance, accompanied by Berimbau string instruments and call-and-response ladainhas.',
        detailedText: 'Created by enslaved Africans in 16th-century sugar plantations and Quilombo resistance settlements across Bahia.',
        culturalSignificance: 'Recognized by UNESCO as Intangible Cultural Heritage of Humanity symbolizing liberation and cultural defiance.',
        custodians: 'Mestres de Capoeira of Salvador da Bahia',
        preservationStatus: 'UNESCO Intangible Cultural Heritage',
        citations: 'Mestre Pastinha Foundation Archives',
        imageUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80',
        tags: ['capoeira', 'bahia', 'afro-brazilian', 'berimbau', 'dance'],
        relatedEntryIds: ['br-guarana']
      },
      {
        id: 'br-serra-capivara',
        title: 'Serra da Capivara Prehistoric Rock Sanctuaries',
        originalName: 'Parque Nacional Serra da Capivara',
        phonetic: 'Seh-rah dah Kah-pee-vah-rah',
        category: 'Regional History',
        country: 'Brazil',
        region: 'Piauí',
        lat: -8.8333,
        lng: -42.5500,
        summary: 'Vast sandstone cliffs with over 30,000 prehistoric rock art figures depicting hunting rituals, botanical gathering, and ancient community dances.',
        detailedText: 'Discovered and preserved under archaeologist Niède Guidon. Represents some of the oldest human artistic settlements in the Americas.',
        culturalSignificance: 'Fundamental testament to early indigenous culture and botanical gathering.',
        custodians: 'FUMDHAM & Brazilian Heritage Institute (IPHAN)',
        preservationStatus: 'UNESCO World Heritage Site',
        citations: 'Niède Guidon Archaeological Surveys',
        imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
        tags: ['rock art', 'prehistoric', 'brazil', 'monuments', 'piaui'],
        relatedEntryIds: ['br-curupira']
      }
    ]
  },
  Mexico: {
    id: 'Mexico',
    name: 'Mexico',
    code: 'MX',
    flag: '🇲🇽',
    lat: 23.6345,
    lng: -102.5528,
    region: 'North America',
    capital: 'Mexico City',
    primaryLanguages: ['Spanish', 'Nahuatl', 'Maya', 'Zapotec'],
    overview: 'Mesoamerican botanical sciences, Mayan astronomical cycles, Temazcal sweat lodge medicine, and Día de los Muertos ancestral rites.',
    stats: { medicines: 1, folklore: 1, traditions: 1, monuments: 1 },
    featuredEntries: [
      {
        id: 'mx-temazcal',
        title: 'Temazcal: Sacred Earth Womb Sweat Lodge',
        originalName: 'Temāzcalli (Nahuatl)',
        phonetic: 'Teh-mas-kahl',
        category: 'Traditional Medicine',
        country: 'Mexico',
        region: 'Oaxaca & Yucatan',
        lat: 17.0732,
        lng: -96.7266,
        summary: 'Ancient Mesoamerican dome steam lodge using volcanic stones (Abuelas), copal incense, and herbal hydrosols for physical and spiritual rebirth.',
        detailedText: 'Documented in the Florentine Codex. Used before combat, after childbirth, and during equinox transitions to detoxify lymphatic systems.',
        remedyOrProtocol: 'Heat volcanic rocks outside dome, transfer inside central pit, pour rosemary and rue herbal waters to create therapeutic steam.',
        culturalSignificance: 'Represents entering the womb of Mother Earth (Tonantzin) to emerge purified.',
        custodians: 'Temazcaleras & Indigenous Curanderas of Oaxaca',
        preservationStatus: 'Living Sacred Knowledge',
        citations: 'Codex Mendoza, Florentine Codex Book XI',
        imageUrl: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=800&q=80',
        tags: ['mexico', 'temazcal', 'oaxaca', 'curandera', 'healing'],
        relatedEntryIds: ['mx-dia-muertos']
      },
      {
        id: 'mx-quetzalcoatl',
        title: 'The Legend of Quetzalcoatl & The Gift of Sacred Cacao',
        originalName: 'Quetzalcōātl (Feathered Serpent)',
        phonetic: 'Ket-sahl-koh-ahtl',
        category: 'Folklores & Myths',
        country: 'Mexico',
        region: 'Valley of Mexico & Chiapas',
        lat: 19.6925,
        lng: -98.8438,
        summary: 'How the benevolent Feathered Serpent stole the sacred Cacao tree from the garden of the gods to give humankind sustenance, wisdom, and joy.',
        detailedText: 'In Aztec and Toltec myth, Quetzalcoatl cultivated the cocoa bean, teaching priests to roast the beans and froth them with chili, allspice, and vanilla into Xocolatl.',
        culturalSignificance: 'Cacao was revered as liquid sunlight and currency across Mesoamerica.',
        custodians: 'Nahua & Maya Tradition Bearers',
        preservationStatus: 'Living Mesoamerican Lore',
        citations: 'Popol Vuh, Anales de Cuauhtitlan',
        imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
        tags: ['quetzalcoatl', 'cacao', 'aztec', 'maya', 'mythology'],
        relatedEntryIds: ['mx-temazcal']
      },
      {
        id: 'mx-dia-muertos',
        title: 'Día de los Muertos & Ancestral Cempasúchil Altars',
        originalName: 'Día de los Muertos (Ofrendas)',
        phonetic: 'Dee-ah deh lohs Mwer-tohs',
        category: 'Traditional Culture',
        country: 'Mexico',
        region: 'Michoacán & Oaxaca',
        lat: 19.5694,
        lng: -101.6083,
        summary: 'Vibrant ritual reunion connecting living families with their deceased ancestors across golden marigold paths, copal smoke, and sugar calaveras.',
        detailedText: 'Rooted in pre-Hispanic Aztec celebrations dedicated to the goddess Mictecacihuatl, synchronizing with Catholic All Souls Day on November 1st and 2nd.',
        culturalSignificance: 'UNESCO Intangible Cultural Heritage celebrating death as a vibrant continuation of life and memory.',
        custodians: 'Purhépecha & Indigenous Mexican Communities',
        preservationStatus: 'UNESCO Masterpiece of Oral and Intangible Heritage',
        citations: 'Bernardino de Sahagún Historical Treatises',
        imageUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80',
        tags: ['dia de muertos', 'ofrenda', 'cempasuchil', 'mexico', 'ritual'],
        relatedEntryIds: ['mx-temazcal']
      },
      {
        id: 'mx-teotihuacan',
        title: 'Teotihuacan Pyramids & The Avenue of the Dead',
        originalName: 'Teōtīhuacān (City of the Gods)',
        phonetic: 'Tay-oh-tee-wah-kahn',
        category: 'Regional History',
        country: 'Mexico',
        region: 'State of Mexico',
        lat: 19.6925,
        lng: -98.8438,
        summary: 'Monumental pre-Columbian holy city aligned with the Pleiades and solar equinoxes, featuring the colossal Pyramids of the Sun and Moon.',
        detailedText: 'Thrived between 100 BCE and 650 CE. Aztec pilgrimages later named it the birthplace of the Fifth Sun cosmic era.',
        culturalSignificance: 'Mesoamerican sacred geography and architectural zenith.',
        custodians: 'INAH (Instituto Nacional de Antropología e Historia)',
        preservationStatus: 'UNESCO World Heritage Site',
        citations: 'INAH Teotihuacan Excavation Archives',
        imageUrl: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=800&q=80',
        tags: ['teotihuacan', 'pyramids', 'monuments', 'nahuatl', 'mexico'],
        relatedEntryIds: ['mx-quetzalcoatl']
      }
    ]
  },
  Peru: {
    id: 'Peru',
    name: 'Peru',
    code: 'PE',
    flag: '🇵🇪',
    lat: -13.5319,
    lng: -71.9675,
    region: 'Latin America & Andes',
    capital: 'Lima',
    primaryLanguages: ['Quechua', 'Aymara', 'Spanish'],
    overview: 'Cradle of Andean civilization, Incan botanical agricultural terraces, high-altitude ethnopharmacology, and sacred Pachamama cosmology.',
    stats: { medicines: 2, folklore: 1, traditions: 0, monuments: 1 },
    featuredEntries: [
      {
        id: 'pe-maca',
        title: 'Maca & High-Altitude Andean Adaptogens',
        originalName: 'Maca Andina (Lepidium meyenii)',
        phonetic: 'Mah-kah Ahn-dee-nah',
        category: 'Traditional Medicine',
        country: 'Peru',
        region: 'Junín Plateau, Andes',
        lat: -11.1582,
        lng: -75.9928,
        summary: 'Sacred subterranean hypocotyl cultivated at 4,000m altitude, prized by Incan warriors for endocrine resilience, stamina, and cellular oxygenation.',
        detailedText: 'Grown in frost-prone high puna soils for over 2,000 years. Quechua communities roast the dried roots or brew them into a warming morning porridge (Mazamorra).',
        remedyOrProtocol: 'Boil 20g sun-dried maca powder in quinoa water with cinnamon and cloves for 15 minutes. Drink warm before dawn.',
        culturalSignificance: 'Sacred gift of Pachamama to sustain human vitality amidst thin Andean atmosphere.',
        custodians: 'Quechua & Pumpush Highland Farmers of Junín',
        preservationStatus: 'Protected Ancestral Crop',
        citations: 'Father Bernabé Cobo, "Historia del Nuevo Mundo" (1653)',
        imageUrl: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=800&q=80',
        tags: ['andes', 'peru', 'maca', 'adaptogen', 'incan', 'quechua'],
        relatedEntryIds: ['pe-condor-lore']
      },
      {
        id: 'pe-muna-coca',
        title: 'Muña & Sacred Mountain Coca Infusion',
        originalName: 'Infusión de Muña Andina',
        phonetic: 'Moon-yah Ahn-dee-nah',
        category: 'Traditional Medicine',
        country: 'Peru',
        region: 'Cusco & Sacred Valley',
        lat: -13.5319,
        lng: -71.9675,
        summary: 'Highland aromatic mint tea brewed with sacred coca leaves to soothe soroche altitude sickness, warm digestion, and clarify respiratory channels.',
        detailedText: 'Harvested wild along stone andenerías above 3,500m. Quechua travelers always chew coca and sip muña before traversing steep glacial passes.',
        remedyOrProtocol: 'Steep whole muña sprigs and 4 whole coca leaves in boiling water for 6 minutes. Sip slowly.',
        culturalSignificance: 'Offered during Pago a la Tierra ceremonies to honor mountain Apus.',
        custodians: 'Quechua Herbalists of Urubamba Valley',
        preservationStatus: 'Living High-Altitude Formulary',
        citations: 'Inca Garcilaso de la Vega, Comentarios Reales',
        imageUrl: 'https://images.unsplash.com/photo-1509299349698-dd22323b5963?auto=format&fit=crop&w=800&q=80',
        tags: ['muna', 'coca', 'peru', 'andes', 'altitude sickness'],
        relatedEntryIds: ['pe-maca']
      },
      {
        id: 'pe-condor-lore',
        title: 'The Myth of the Celestial Condor (Kuntur)',
        originalName: 'Apu Kuntur',
        phonetic: 'Ah-poo Koon-toor',
        category: 'Folklores & Myths',
        country: 'Peru',
        region: 'Sacred Valley & Colca Canyon',
        lat: -15.6094,
        lng: -71.9022,
        summary: 'Sacred Andean messenger connecting the earthly plane (Kay Pacha) to the celestial upper realm (Hanan Pacha), carrying prayers to Inti the Sun.',
        detailedText: 'Central figure of the Incan cosmological trilogy alongside the Puma and Serpent. In Quechua oral epics, the Condor never dies of age; at the end of its life, it folds its wings and dives into the sacred peak to be reborn.',
        remedyOrProtocol: 'Ceremonial offerings of Coca leaves (Kintu) placed at high mountain passes (Apashetas) facing the rising sun.',
        culturalSignificance: 'Symbol of spiritual transcendence, communal memory, and ecological stewardship.',
        custodians: 'Andean Altomisayoc Priests & Quechua Elders',
        preservationStatus: 'Living Ancestral Cosmology',
        citations: 'Inca Garcilaso de la Vega, "Comentarios Reales de los Incas"',
        imageUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80',
        tags: ['condor', 'incan', 'quechua', 'cosmology', 'colca', 'folklore'],
        relatedEntryIds: ['pe-maca']
      },
      {
        id: 'pe-machu-picchu',
        title: 'Machu Picchu & Intihuatana Solar Sunstone',
        originalName: 'Machu Pikchu (Old Peak)',
        phonetic: 'Mah-choo Peek-choo',
        category: 'Regional History',
        country: 'Peru',
        region: 'Cusco / Urubamba Province',
        lat: -13.1631,
        lng: -72.5450,
        summary: '15th-century Incan royal estate perched between cloud forest peaks, built with seismic mortarless ashlar masonry and solar equinox observatories.',
        detailedText: 'Commissioned by Emperor Pachacuti. The Intihuatana carved granite pillar served to "tie the sun" during winter solstices.',
        culturalSignificance: 'Masterpiece of Andean civil engineering and sacred landscape cosmology.',
        custodians: 'Directorio del Santuario Histórico de Machu Picchu',
        preservationStatus: 'UNESCO World Heritage Site',
        citations: 'Hiram Bingham National Geographic Reports (1913)',
        imageUrl: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=800&q=80',
        tags: ['machu picchu', 'incan', 'monuments', 'astronomy', 'peru'],
        relatedEntryIds: ['pe-condor-lore']
      }
    ]
  },
  Australia: {
    id: 'Australia',
    name: 'Australia',
    code: 'AU',
    flag: '🇦🇺',
    lat: -25.2744,
    lng: 133.7751,
    region: 'Oceania & Australia',
    capital: 'Canberra',
    primaryLanguages: ['English', 'Kunwinjku', 'Yolngu Matha'],
    overview: 'Oldest continuous living cultures on Earth, 60,000-year Dreamtime songlines, rock art galleries, and bush medicine ethnobotany.',
    stats: { medicines: 1, folklore: 1, traditions: 0, monuments: 1 },
    featuredEntries: [
      {
        id: 'au-tea-tree',
        title: 'Tea Tree & Eucalyptus Traditional Bush Medicine',
        originalName: 'Melaleuca alternifolia / Gum Leaf Smudges',
        phonetic: 'Mel-ah-loo-kuh',
        category: 'Traditional Medicine',
        country: 'Australia',
        region: 'Bundjalung Country, New South Wales',
        lat: -28.8167,
        lng: 153.2833,
        summary: 'Crushed aromatic tea tree leaves used by the Bundjalung people as antiseptic poultices, steam inhalations, and sacred healing lake infusions.',
        detailedText: 'Tea tree leaves falling into pristine coastal lagoons created natural medicinal lagoons where women bathed after childbirth.',
        remedyOrProtocol: 'Crush fresh leaves between smooth river stones, breathe in aromatic vapors, or apply macerated leaf paste over skin cuts.',
        culturalSignificance: 'Holistic healing intertwined with country, totemic animals, and water sovereignty.',
        custodians: 'Bundjalung Elders & Traditional Custodians',
        preservationStatus: 'Living Aboriginal Bush Medicine',
        citations: 'Bundjalung Oral Botanical Pharmacopoeia',
        imageUrl: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&w=800&q=80',
        tags: ['tea tree', 'bush medicine', 'aboriginal', 'bundjalung', 'healing'],
        relatedEntryIds: ['au-rainbow-serpent']
      },
      {
        id: 'au-rainbow-serpent',
        title: 'The Tale of the Rainbow Serpent & Water Springs',
        originalName: 'Ngalyod / Rainbow Serpent',
        phonetic: 'Ngal-yod Rain-boh Sur-pent',
        category: 'Folklores & Myths',
        country: 'Australia',
        region: 'Arnhem Land, Northern Territory',
        lat: -12.8000,
        lng: 134.5000,
        summary: 'Foundational Aboriginal Dreamtime creator who carved river gorges, filled waterholes, and established the sacred law of seasonal water custodianship.',
        detailedText: 'In the Dreamtime (Jukurrpa) oral tradition passed through songlines for over 60,000 years, Ngalyod is both creator and protector of sacred waterholes.',
        remedyOrProtocol: 'Sing respect songs before approaching secluded waterholes, never muddying pristine source pools.',
        culturalSignificance: 'Central to Indigenous water governance, ethical kinship with nature, and rock art ceremonial grounds.',
        custodians: 'Bininj/Mungguy Indigenous Custodians',
        preservationStatus: 'Vulnerable Oral Tradition',
        citations: 'Arnhem Land Songlines and Epigraphic Rock Art Archives',
        imageUrl: 'https://images.unsplash.com/photo-1529963183134-61a90db47eaf?auto=format&fit=crop&w=800&q=80',
        tags: ['dreamtime', 'australia', 'rainbow serpent', 'songlines', 'water'],
        relatedEntryIds: ['au-tea-tree']
      },
      {
        id: 'au-uluru-rock',
        title: 'Uluru Sacred Anangu Songlines & Rock Galleries',
        originalName: 'Uluṟu (Pitjantjatjara)',
        phonetic: 'Oo-loo-roo',
        category: 'Regional History',
        country: 'Australia',
        region: 'Red Centre, Northern Territory',
        lat: -25.3444,
        lng: 131.0369,
        summary: 'Massive sacred sandstone inselberg holding 30,000 years of Anangu Tjukurpa creation law, ancient caves, and sacred waterholes (Mutitjulu).',
        detailedText: 'Anangu traditional owners read the physical contours of Uluru as living memories of Mala (hare-wallaby) and Kuniya (python) creation battles.',
        culturalSignificance: 'Spiritual heart of central Australian Aboriginal cosmology and land rights.',
        custodians: 'Anangu Traditional Owners',
        preservationStatus: 'UNESCO Dual Cultural & Natural Heritage Site',
        citations: 'Anangu Tjukurpa Oral Archive and Management Board',
        imageUrl: 'https://images.unsplash.com/photo-1529963183134-61a90db47eaf?auto=format&fit=crop&w=800&q=80',
        tags: ['uluru', 'anangu', 'tjukurpa', 'monuments', 'australia'],
        relatedEntryIds: ['au-rainbow-serpent']
      }
    ]
  },
  Ghana: {
    id: 'Ghana',
    name: 'Ghana',
    code: 'GH',
    flag: '🇬🇭',
    lat: 7.9465,
    lng: -1.0232,
    region: 'West Africa',
    capital: 'Accra',
    primaryLanguages: ['Twi', 'Akan', 'Ga', 'English'],
    overview: 'Ashanti gold kingdom lore, Anansesem trickster tales, Kente handloom weaving, and Adinkra philosophical symbology.',
    stats: { medicines: 1, folklore: 1, traditions: 1, monuments: 0 },
    featuredEntries: [
      {
        id: 'gh-neem-tonic',
        title: 'Neem & Mahogany Bark Fever Tonic',
        originalName: 'Onyame Dua & Dogonyaro',
        phonetic: 'Doh-gon-yah-roh',
        category: 'Traditional Medicine',
        country: 'Ghana',
        region: 'Ashanti & Volta Regions',
        lat: 6.6885,
        lng: -1.6244,
        summary: 'Traditional decoction of wild neem leaves and African mahogany bark prepared to break stubborn tropical fevers and cleanse biliary channels.',
        detailedText: 'Used across West African rural communities for centuries. Grandmothers boil freshly stripped bark with bitter melon leaves into a potent restorative wash.',
        remedyOrProtocol: 'Boil stripped bark in clay pots over wood embers for 30 minutes. Inhale steam under thick cloth and drink half cup twice daily.',
        culturalSignificance: 'Foundational community medicine passed down matriarchally.',
        custodians: 'Akan Herbalists (Dunsini)',
        preservationStatus: 'Living Ethnomedical Formulation',
        citations: 'Centre for Plant Medicine Research (Mampong)',
        imageUrl: 'https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=800&q=80',
        tags: ['neem', 'ghana', 'fever', 'west africa', 'herbalism'],
        relatedEntryIds: ['gh-anansi']
      },
      {
        id: 'gh-anansi',
        title: 'Anansi the Spider & The Sky God\'s Stories',
        originalName: 'Kwaku Anansi',
        phonetic: 'Ah-nahn-see the Kway-koo',
        category: 'Folklores & Myths',
        country: 'Ghana',
        region: 'Ashanti Region',
        lat: 6.6885,
        lng: -1.6244,
        summary: 'How the quick-witted spider trickster bought all world tales from the Sky God Nyame by capturing hornets, leopards, and pythons through wit.',
        detailedText: 'In Ashanti folklore, stories originally belonged to Nyame locked in a golden box. Anansi used intelligence over brute force to disperse stories to humankind.',
        remedyOrProtocol: 'Told around village fires (Anansesem) to teach children resilience, wit, and patience.',
        culturalSignificance: 'Surviving the transatlantic diaspora into Jamaican and Caribbean storytelling as a symbol of intellectual resistance.',
        custodians: 'Ashanti / Akan Storytellers (Okyerema)',
        preservationStatus: 'Living Active Oral Lore',
        citations: 'R.S. Rattray, "Akan-Ashanti Folk-Tales" (1930)',
        imageUrl: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=800&q=80',
        tags: ['anansi', 'ashanti', 'west africa', 'ghana', 'trickster'],
        relatedEntryIds: ['gh-kente']
      },
      {
        id: 'gh-kente',
        title: 'Kente Royal Handloom Weaving & Adinkra Lore',
        originalName: 'Nwentoma / Adinkra',
        phonetic: 'Kyen-teh Ah-deen-krah',
        category: 'Traditional Culture',
        country: 'Ghana',
        region: 'Bonwire, Ashanti Region',
        lat: 6.7833,
        lng: -1.4833,
        summary: 'Sacred silk-and-cotton geometric handloom weaving where every stripe and pattern encodes proverbs, royal lineages, and philosophical values.',
        detailedText: 'According to Bonwire village oral tradition, two hunters learned the intricate patterns from an Ananse spider weaving its golden orb web at dawn.',
        culturalSignificance: 'National emblem of Ghanaian sovereignty, dignity, and pan-African unity.',
        custodians: 'Bonwire Master Weavers Guild',
        preservationStatus: 'National Living Intangible Heritage',
        citations: 'Manhyia Palace Royal Archives',
        imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
        tags: ['kente', 'weaving', 'adinkra', 'ghana', 'ashanti'],
        relatedEntryIds: ['gh-anansi']
      }
    ]
  },
  Egypt: {
    id: 'Egypt',
    name: 'Egypt',
    code: 'EG',
    flag: '🇪🇬',
    lat: 26.8206,
    lng: 30.8025,
    region: 'North Africa & Nile',
    capital: 'Cairo',
    primaryLanguages: ['Arabic', 'Coptic'],
    overview: 'Cradle of Nile civilization, ancient Ebers Papyrus herbal pharmacopoeia, Osiris resurrection mythology, and monumental sacred geometry.',
    stats: { medicines: 1, folklore: 1, traditions: 0, monuments: 1 },
    featuredEntries: [
      {
        id: 'eg-black-seed',
        title: 'Habbat al-Barakah: Blessed Black Seed (Nigella Sativa)',
        originalName: 'حبة البركة (Nigella Sativa)',
        phonetic: 'Hab-bah ahl Bah-rah-kah',
        category: 'Traditional Medicine',
        country: 'Egypt',
        region: 'Nile Delta & Upper Egypt',
        lat: 25.6872,
        lng: 32.6396,
        summary: 'Ancient curative black cumin seeds recovered in Tutankhamun’s tomb, venerated across the Nile Valley as a panacea for immune vitality.',
        detailedText: 'Documented in the Ebers Papyrus (c. 1550 BCE). Used by Egyptian embalmers, physicians, and household matriarchs for bronchial soothing and skin purification.',
        remedyOrProtocol: 'Gently crush 1 teaspoon of freshly harvested black seeds and mix with pure wildflower honey; consume daily on an empty stomach.',
        culturalSignificance: 'Regarded across the Mediterranean and Middle East as a divine healing blessing.',
        custodians: 'Traditional Egyptian Herbalists (Attareen)',
        preservationStatus: 'Living Ancient Formulary',
        citations: 'Ebers Papyrus, Ibn al-Qayyim Herbal Texts',
        imageUrl: 'https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=800&q=80',
        tags: ['egypt', 'black seed', 'ebers papyrus', 'nile', 'immunity'],
        relatedEntryIds: ['eg-osiris']
      },
      {
        id: 'eg-osiris',
        title: 'The Myth of Osiris & The Rebirth of the Nile',
        originalName: 'Ausar & Aset Myth',
        phonetic: 'Oh-sy-ris & Ey-sis',
        category: 'Folklores & Myths',
        country: 'Egypt',
        region: 'Abydos & Luxor',
        lat: 26.1844,
        lng: 31.9189,
        summary: 'Primordial Egyptian epic recounting the death, dismemberment, and magical resurrection of Osiris through Isis, mirroring the annual greening of the Nile flood.',
        detailedText: 'Inscribed on the Pyramid Texts at Saqqara (c. 2400 BCE). Represents eternal renewal, agrarian fertility, and the triumph of life over destruction.',
        culturalSignificance: 'Foundation of ancient Egyptian funerary science and agrarian calendar.',
        custodians: 'Coptic & Egyptian Egyptologists',
        preservationStatus: 'Monumental Epigraphic Heritage',
        citations: 'Pyramid Texts, Plutarch "De Iside et Osiride"',
        imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
        tags: ['osiris', 'isis', 'nile', 'egypt', 'mythology'],
        relatedEntryIds: ['eg-black-seed']
      },
      {
        id: 'eg-karnak',
        title: 'Karnak Great Hypostyle Hall & Solar Axis',
        originalName: 'Ipet-sut (The Most Select of Places)',
        phonetic: 'Kar-nak',
        category: 'Regional History',
        country: 'Egypt',
        region: 'Luxor (Thebes)',
        lat: 25.7188,
        lng: 32.6573,
        summary: 'Colossal sacred sanctuary featuring 134 sandstone papyrus columns aligned precisely to the winter solstice sunrise over the sacred lake.',
        detailedText: 'Built over 1,500 years by thirty successive pharaohs. The stone forest recreates the primeval swamp (Nun) at the moment of cosmic creation.',
        culturalSignificance: 'Zenith of Pharaonic monumental sacred geometry.',
        custodians: 'Egyptian Ministry of Tourism and Antiquities',
        preservationStatus: 'UNESCO World Heritage Site',
        citations: 'Theban Temple Epigraphic Survey Archives',
        imageUrl: 'https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=800&q=80',
        tags: ['karnak', 'luxor', 'monuments', 'pharaohs', 'egypt'],
        relatedEntryIds: ['eg-osiris']
      }
    ]
  },
  USA: {
    id: 'USA',
    name: 'Native America / USA',
    code: 'US',
    flag: '🇺🇸',
    lat: 36.9990,
    lng: -109.0452,
    region: 'North America',
    capital: 'Washington / Window Rock',
    primaryLanguages: ['Diné Bizaad (Navajo)', 'Hopi', 'English'],
    overview: 'Indigenous Nations of Turtle Island, Diné sacred Four Corners mountains, pollen blessing rites, and Southwest botanical healing.',
    stats: { medicines: 1, folklore: 0, traditions: 1, monuments: 1 },
    featuredEntries: [
      {
        id: 'us-juniper-salve',
        title: 'Navajo Juniper Ash & Piñon Healing Salve',
        originalName: 'Gad (Juniper) & Cha\'oł (Piñon)',
        phonetic: 'Gahd and Cha-olh',
        category: 'Traditional Medicine',
        country: 'USA',
        region: 'Diné Bikéyah (Navajo Nation)',
        lat: 35.6800,
        lng: -109.0600,
        summary: 'Sacred mineral-rich culinary supplement and soothing tree resin balm used for skin restoration, bone strength, and spiritual harmony.',
        detailedText: 'Navajo grandmothers burn juniper boughs into silky silver ash, stirred into blue cornmeal to release calcium. Sun-warmed piñon pitch is blended with tallow for wound balms.',
        remedyOrProtocol: 'Add 1 tsp fine sifted juniper ash per cup of blue corn batter. For salve: blend melted piñon sap with pure plant oil over low embers.',
        culturalSignificance: 'Wafted in cradleboards to bless newborns and maintain Hózhó (harmony and beauty).',
        custodians: 'Diné Medicine Keepers (Hataałii)',
        preservationStatus: 'Living Indigenous Knowledge',
        citations: 'Navajo Historic Preservation Department Oral Registers',
        imageUrl: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&w=800&q=80',
        tags: ['navajo', 'dine', 'juniper', 'pinon', 'native american', 'salve'],
        relatedEntryIds: ['us-pollen-path']
      },
      {
        id: 'us-pollen-path',
        title: 'Hózhó: Navajo Corn Pollen Blessing & Sacred Sandpainting',
        originalName: 'Hózhǫ́ / Tádídíín',
        phonetic: 'Hoe-zhoh Tah-dee-deen',
        category: 'Traditional Culture',
        country: 'USA',
        region: 'Four Corners, Navajo Nation',
        lat: 35.6800,
        lng: -109.0600,
        summary: 'Sacred philosophy of walking in beauty, harmony, and cosmic balance through yellow corn pollen prayers facing the dawn.',
        detailedText: 'Passed down through the Blessingway (Hózhǫ́ǫ́jí) ceremonial songs for millennia. Re-establishes mental equilibrium, physical health, and sacred kinship with the landscape.',
        culturalSignificance: 'Core moral and therapeutic foundation of Navajo medicine and ecological life.',
        custodians: 'Diné Medicine Keepers (Hataałii)',
        preservationStatus: 'Living Intact Indigenous Tradition',
        citations: 'Navajo Nation Historic Preservation Department Oral Archives',
        imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
        tags: ['navajo', 'dine', 'hozho', 'pollen path', 'native american', 'sacred'],
        relatedEntryIds: ['us-juniper-salve']
      },
      {
        id: 'us-chaco-canyon',
        title: 'Chaco Canyon Ancestral Puebloan Great Houses',
        originalName: 'Chaco Great Houses & Kivas',
        phonetic: 'Chah-koh',
        category: 'Regional History',
        country: 'USA',
        region: 'San Juan Basin, New Mexico',
        lat: 36.0600,
        lng: -107.9700,
        summary: 'Monumental 9th-century multistory masonry complexes built by Ancestral Puebloans, precisely aligned with 18.6-year lunar standstill cycles and solar solstices.',
        detailedText: 'Pueblo Bonito contains over 600 rooms and ceremonial circular Kivas connected by 400 miles of prehistoric trade roads.',
        culturalSignificance: 'Sacred ancestral homeland for Hopi, Zuni, and Rio Grande Pueblo nations.',
        custodians: 'All Pueblo Council of Governors & National Park Service',
        preservationStatus: 'UNESCO World Heritage Site',
        citations: 'Chaco Culture Archaeological Research Papers',
        imageUrl: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=800&q=80',
        tags: ['chaco canyon', 'pueblo', 'astronomy', 'monuments', 'native america'],
        relatedEntryIds: ['us-pollen-path']
      }
    ]
  },
  France: {
    id: 'France',
    name: 'France',
    code: 'FR',
    flag: '🇫🇷',
    lat: 46.2276,
    lng: 2.2137,
    region: 'Europe',
    capital: 'Paris',
    primaryLanguages: ['French', 'Occitan', 'Breton'],
    overview: 'European terroir culture, medieval monastic apothecary gardens, Celtic Breton folklore, and UNESCO-recognized culinary heritage.',
    stats: { medicines: 1, folklore: 1, traditions: 0, monuments: 1 },
    featuredEntries: [
      {
        id: 'fr-tisane',
        title: 'Monastic Herbal Tisane & Lavender Infusion',
        originalName: 'Tisane de Tilleul et Lavande',
        phonetic: 'Tee-zahn duh Tee-yuhl',
        category: 'Traditional Medicine',
        country: 'France',
        region: 'Provence & Haute-Savoie',
        lat: 43.9493,
        lng: 4.8055,
        summary: 'Classic French linden blossom and wild Provencal lavender infusion for restorative nervous system relaxation.',
        detailedText: 'Documented in Cistercian and Benedictine abbey manuscripts from the 12th century as soothing evening tisanes.',
        remedyOrProtocol: 'Steep 1 tablespoon dried Tilleul flowers and 1/2 teaspoon lavender in 90°C water for 8 minutes. Inhale steam gently.',
        culturalSignificance: 'Ubiquitous household digestive and calmative tradition across rural France.',
        custodians: 'Provencal Herbalists & Monastic Gardens',
        preservationStatus: 'Living Regional Tradition',
        citations: 'Hildegard von Bingen & Medieval Herbal Texts',
        imageUrl: 'https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=800&q=80',
        tags: ['france', 'lavender', 'tisane', 'provence', 'herbal'],
        relatedEntryIds: ['fr-breton-ys']
      },
      {
        id: 'fr-breton-ys',
        title: 'The Breton Legend of the Sunken City of Ys',
        originalName: 'Kêr Is (City of Ys)',
        phonetic: 'Kare Ees',
        category: 'Folklores & Myths',
        country: 'France',
        region: 'Brittany (Finistère)',
        lat: 48.1000,
        lng: -4.3000,
        summary: 'Celtic myth of the magnificent ocean kingdom protected by a sea dike, drowned beneath Douarnenez Bay when princess Dahut stole the silver key.',
        detailedText: 'In Breton oral folklore, on calm days fishermen can still hear the church bells of Ys ringing beneath the waves.',
        culturalSignificance: 'Pinnacle of Celtic Breton maritime folklore and bardic songs (Barzaz Breiz).',
        custodians: 'Breton Bards & Folklore Keepers (Dastum)',
        preservationStatus: 'Living Celtic Oral Lore',
        citations: 'Théodore Hersart de La Villemarqué, Barzaz Breiz (1839)',
        imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
        tags: ['brittany', 'ys', 'celtic', 'folklore', 'ocean lore'],
        relatedEntryIds: ['fr-tisane']
      },
      {
        id: 'fr-carnac',
        title: 'Carnac Megalithic Standing Stones & Tumuli',
        originalName: 'Alignements de Carnac',
        phonetic: 'Kar-nak',
        category: 'Regional History',
        country: 'France',
        region: 'Morbihan, Brittany',
        lat: 47.5833,
        lng: -3.0833,
        summary: 'Dense concentration of over 3,000 prehistoric Neolithic menhirs erected in geometric parallel alignments around 4500 BCE.',
        detailedText: 'Older than Stonehenge, these ancient granite alignments served as ceremonial procession pathways and astronomical calendars.',
        culturalSignificance: 'Prehistoric Celtic and Neolithic megalithic landscape.',
        custodians: 'Centre des Monuments Nationaux',
        preservationStatus: 'Protected Historic Monument',
        citations: 'Brittany Megalithic Heritage Surveys',
        imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
        tags: ['carnac', 'megaliths', 'monuments', 'brittany', 'france'],
        relatedEntryIds: ['fr-breton-ys']
      }
    ]
  },
  Italy: {
    id: 'Italy',
    name: 'Italy',
    code: 'IT',
    flag: '🇮🇹',
    lat: 41.8719,
    lng: 12.5674,
    region: 'Europe',
    capital: 'Rome',
    primaryLanguages: ['Italian', 'Neapolitan', 'Sicilian'],
    overview: 'Mediterranean medicinal flora, ancient Roman engineering edicts, Etruscan folklore, and Renaissance botanical gardens.',
    stats: { medicines: 1, folklore: 0, traditions: 1, monuments: 1 },
    featuredEntries: [
      {
        id: 'it-amaro',
        title: 'Artisanal Herbal Amaro & Wild Botanicals',
        originalName: 'Amaro Erboristico Tradizionale',
        phonetic: 'Ah-mah-roh Air-boh-ree-stee-koh',
        category: 'Traditional Medicine',
        country: 'Italy',
        region: 'Calabria & Sicily',
        lat: 38.1157,
        lng: 13.3615,
        summary: 'Complex bitter digestif macerated with gentian root, wild artichoke, bitter orange, and alpine herbs.',
        detailedText: 'Originated in Salerno Medical School (Scuola Medica Salernitana) in the 11th century as pharmaceutical elixirs.',
        remedyOrProtocol: 'Macerate gentian, angelica root, and citrus peels in grain spirit for 40 days. Consume 20ml post heavy feasts.',
        culturalSignificance: 'Cornerstone of Italian conviviality and culinary digestion.',
        custodians: 'Italian Guild of Master Herbalists',
        preservationStatus: 'Living Artisanal Tradition',
        citations: 'Regimen Sanitatis Salernitanum',
        imageUrl: 'https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&w=800&q=80',
        tags: ['italy', 'amaro', 'herbal', 'digestive', 'salerno'],
        relatedEntryIds: ['it-tarantella']
      },
      {
        id: 'it-tarantella',
        title: 'The Pizzica Tarantata & Spider Music Healing Ritual',
        originalName: 'Pizzica Tarantata (Salento)',
        phonetic: 'Peet-tsee-kah Tah-rahn-tah-tah',
        category: 'Traditional Culture',
        country: 'Italy',
        region: 'Puglia (Salento Peninsula)',
        lat: 40.3548,
        lng: 18.1746,
        summary: 'Frenzied tambourine dance ritual used for centuries to cure the toxic, melancholy bite of the wolf spider through cathartic rhythm.',
        detailedText: 'Documented by medical anthropologist Ernesto de Martino. Healers and musicians play frantic accelerating 6/8 rhythms until the bitten dancer collapses in sweat, purging psychological affliction.',
        culturalSignificance: 'Unique synthesis of Dionysian trance dance, Christian syncretism, and ethnomusicology.',
        custodians: 'Salento Folk Ensembles & Tamburello Masters',
        preservationStatus: 'Living Intangible Heritage of Salento',
        citations: 'Ernesto de Martino, "La Terra del Rimorso" (1961)',
        imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
        tags: ['tarantella', 'pizzica', 'puglia', 'healing dance', 'music'],
        relatedEntryIds: ['it-amaro']
      },
      {
        id: 'it-pompeii',
        title: 'Pompeii Thermal Baths & Roman Herbal Frescoes',
        originalName: 'Terme Suburbane e Villa dei Misteri',
        phonetic: 'Pohm-pay-ee',
        category: 'Regional History',
        country: 'Italy',
        region: 'Campania',
        lat: 40.7508,
        lng: 14.4869,
        summary: 'Remarkably preserved ancient Roman city buried under Vesuvius ash in 79 CE, preserving therapeutic caldarium steam baths and medicinal herb gardens.',
        detailedText: 'Archaeologists recovered carbonized seeds of coriander, sage, and pomegranate used by Roman doctors (medici).',
        culturalSignificance: 'Ultimate window into Greco-Roman hydrotherapy and daily wellness arts.',
        custodians: 'Parco Archeologico di Pompei',
        preservationStatus: 'UNESCO World Heritage Site',
        citations: 'Pliny the Younger Letters, Pompeii Excavation Reports',
        imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
        tags: ['pompeii', 'roman', 'monuments', 'italy', 'vesuvius'],
        relatedEntryIds: ['it-amaro']
      }
    ]
  }
}

export const ALL_HERITAGE_ENTRIES: HeritageEntry[] = Object.values(COUNTRIES_DATA).flatMap(c => c.featuredEntries)

/**
 * Hydrate user submissions stored in browser localStorage into COUNTRIES_DATA
 */
export function loadPersistedUserContributions(): void {
  if (typeof window === 'undefined') return
  try {
    const raw = localStorage.getItem('smriti_user_entries')
    if (!raw) return
    const customEntries: HeritageEntry[] = JSON.parse(raw)
    customEntries.forEach(entry => {
      // Mark as To-be Verified
      entry.preservationStatus = 'To-be Verified'
      
      const targetCountry = Object.values(COUNTRIES_DATA).find(
        c => c.name.toLowerCase() === entry.country.toLowerCase() ||
             c.region.toLowerCase().includes(entry.region.toLowerCase())
      ) || COUNTRIES_DATA['India']

      if (targetCountry && !targetCountry.featuredEntries.some(e => e.id === entry.id)) {
        targetCountry.featuredEntries.unshift(entry)
        if (entry.category === 'Traditional Medicine') targetCountry.stats.medicines++
        else if (entry.category === 'Folklores & Myths') targetCountry.stats.folklore++
        else if (entry.category === 'Traditional Culture') targetCountry.stats.traditions++
        else targetCountry.stats.monuments++
      }
    })
  } catch (err) {
    console.warn('[Data] Notice hydrating user submissions', err)
  }
}

/**
 * Register a newly submitted lore / remedy into the in-memory dataset and persist to localStorage
 */
export function registerNewContribution(entry: HeritageEntry): void {
  // Always mark community submissions as To-be Verified
  entry.preservationStatus = 'To-be Verified'

  const targetCountry = Object.values(COUNTRIES_DATA).find(
    c => c.name.toLowerCase() === entry.country.toLowerCase() ||
         c.region.toLowerCase().includes(entry.region.toLowerCase())
  ) || COUNTRIES_DATA['India']

  if (targetCountry) {
    targetCountry.featuredEntries.unshift(entry)
    if (entry.category === 'Traditional Medicine') targetCountry.stats.medicines++
    else if (entry.category === 'Folklores & Myths') targetCountry.stats.folklore++
    else if (entry.category === 'Traditional Culture') targetCountry.stats.traditions++
    else targetCountry.stats.monuments++
  }

  // Persist to localStorage
  if (typeof window !== 'undefined') {
    try {
      const raw = localStorage.getItem('smriti_user_entries')
      const existing: HeritageEntry[] = raw ? JSON.parse(raw) : []
      existing.unshift(entry)
      localStorage.setItem('smriti_user_entries', JSON.stringify(existing))
    } catch (e) {
      console.warn('[Data] Failed to persist to localStorage', e)
    }
  }
}

// Initial hydration
loadPersistedUserContributions()
