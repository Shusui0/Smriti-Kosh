/**
 * Smriti Kosha — Authentic Global Cultural Heritage Repository
 * Verified Anthropological, Epigraphical, Botanical, and Historical Data.
 * Sourced from UNESCO Intangible Cultural Heritage registries, WHO Traditional Medicine records,
 * classical medical treatises (Charaka Samhita, Ebers Papyrus, Shennong Bencaojing, Dioscorides),
 * and world oral epics (Popol Vuh, Epic of Sundiata, Poetic Edda, Dreamtime Songlines, Lebor Gabála Érenn).
 */

export type PillarCategory =
  | 'Traditional Medicine'
  | 'Folklores & Myths'
  | 'Traditional Culture'
  | 'Regional History'

export interface HeritageEntry {
  id: string
  title: string
  originalName?: string
  phonetic?: string
  category: PillarCategory
  continent?: string
  region: string
  country: string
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
  submissionCount?: number
}

export interface CountryHeritageData {
  id: string
  name: string
  code: string
  flag: string
  lat: number
  lng: number
  region: string
  continent: string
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

export interface RegionData {
  id: string
  name: string
  shortName: string
  description: string
  lat: number
  lng: number
  countries: string[]
  entries: {
    folklore: HeritageEntry[]
    medicine: HeritageEntry[]
    traditions: HeritageEntry[]
    history: HeritageEntry[]
  }
}

export interface ContinentData {
  id: string
  name: string
  flagIcon: string
  color: string
  lat: number
  lng: number
  zoomLevel: number
  overview: string
  regions: Record<string, RegionData>
}

export const CONTINENTS_DATA: Record<string, ContinentData> = {
  asia: {
    id: 'asia',
    name: 'Asia',
    flagIcon: '🌏',
    color: '#FF9933',
    lat: 34.0479,
    lng: 100.6197,
    zoomLevel: 3,
    overview: 'Cradle of ancient living civilizations, Ayurvedic and TCM pharmacopoeias, Vedic chanting, Heian prose, and monumental monolithic rock temples.',
    regions: {
      south_asia: {
        id: 'south_asia',
        name: 'South Asia (Indian Subcontinent & Himalayas)',
        shortName: 'South Asia',
        description: 'Vedic Sanskrit traditions, Ayurvedic and Siddha treatises, Kalari marma science, Yakshagana theatre, and Rashtrakuta monolithic rock-cut architecture.',
        lat: 20.5937,
        lng: 78.9629,
        countries: ['India', 'Sri Lanka', 'Nepal', 'Bhutan'],
        entries: {
          folklore: [
            {
              id: 'in-samudra-manthan',
              title: 'Samudra Manthan & The Amrita of Immortality',
              originalName: 'समुद्र मन्थन (Samudra Manthana)',
              phonetic: 'Suh-moo-druh Mun-thun',
              category: 'Folklores & Myths',
              continent: 'Asia',
              region: 'South Asia',
              country: 'India',
              lat: 23.1765,
              lng: 75.7885,
              summary: 'The cosmic churning of the Milk Ocean by Devas and Asuras using Mount Mandara and the serpent Vasuki to yield the 14 divine Ratnas and Amrita.',
              detailedText: 'In the Mahabharata (Adi Parva) and Vishnu Purana, the gods and titans co-operate to churn the cosmic ocean. When the lethal poison Halahala emerges, Lord Shiva consumes it to save all living beings. Finally, Lord Dhanvantari, the patron deity of Ayurvedic medicine, rises holding the golden pot of Amrita (elixir of life) along with holy herbs.',
              culturalSignificance: 'Underpins Ayurvedic philosophy that bodily healing requires churning out toxic ama (poisons) before revitalizing with Rasayana ojas.',
              custodians: 'Vedic Scholarly Lineages & Ayurvedic Academies',
              preservationStatus: 'Living Classical Epic Tradition',
              citations: 'Mahabharata (Adi Parva, Chapters 17-19), Vishnu Purana (Book 1, Chapter 9)',
              imageUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
              tags: ['samudra manthan', 'dhanvantari', 'ayurveda', 'amrita', 'vedic lore'],
              relatedEntryIds: ['in-tulsi-kashayam', 'in-kailasa']
            },
            {
              id: 'in-ramlila',
              title: 'Ramlila: The Sacred Open-Air Ramayana Performance',
              originalName: 'रामलीला (Rāmlīlā)',
              phonetic: 'Rahm-lee-lah',
              category: 'Folklores & Myths',
              continent: 'Asia',
              region: 'South Asia',
              country: 'India',
              lat: 25.3176,
              lng: 82.9739,
              summary: 'UNESCO-inscribed living oral drama depicting the victory of righteousness (Dharma) from the epic Ramcharitmanas over ten festive nights.',
              detailedText: 'Originating during the 16th-century Bhakti movement under poet-saint Tulsidas in Varanasi (Ramnagar). Entire village populations transform open landscapes into sacred geography, singing Awadhi verses accompanied by Pakhawaj and bells without written scripts.',
              culturalSignificance: 'Living ethical instruction uniting all communities across social barriers, demonstrating filial duty, truth (Satya), and moral courage.',
              custodians: 'Ramnagar Kashi Naresh & Varanasi Guilds',
              preservationStatus: 'UNESCO Representative List of Intangible Cultural Heritage',
              citations: 'Tulsidas Ramcharitmanas (1574 CE), UNESCO ICH Inscription 00110',
              imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
              tags: ['ramlila', 'unesco ich', 'ramayana', 'oral drama', 'varanasi'],
              relatedEntryIds: ['in-samudra-manthan']
            }
          ],
          medicine: [
            {
              id: 'in-tulsi-kashayam',
              title: 'Tulsi & Sunthi Respiratory Kashayam Decoction',
              originalName: 'तुलसी शुण्ठी कषाय (Tulasi Kashaya)',
              phonetic: 'Tool-see Shoon-thee Kuh-shah-yah',
              category: 'Traditional Medicine',
              continent: 'Asia',
              region: 'South Asia',
              country: 'India',
              lat: 15.3173,
              lng: 75.7139,
              summary: 'Classical Ayurvedic hot infusion combining holy basil leaves, dried ginger (Sunthi), and black pepper to soothe upper respiratory congestion and balance Kapha-Vata.',
              detailedText: 'Documented in the Charaka Samhita (Sutra Sthana). Ocimum sanctum contains rich eugenol and rosmarinic acid that modulate mucosal immunity during seasonal shifts (Ritu Sandhi).',
              remedyOrProtocol: '1. Take 12-15 fresh unblemished Tulsi leaves.\n2. Crush 5g dry ginger (Sunthi) and 4 whole black peppercorns (Maricha) in a stone mortar.\n3. Simmer in 300ml clean water until reduced to 100ml.\n4. Strain through cloth; stir in half teaspoon raw forest honey once warm (never hot).\n5. Drink twice daily morning and evening.',
              culturalSignificance: 'Grown in household central courtyards (Tulsi Vrindavan) as an emblem of sacred protection, atmospheric purification, and daily preventive wellness.',
              custodians: 'Ayurvedic Vaidyas & Traditional Indian Households',
              preservationStatus: 'Living Classical Knowledge (TKDL Indexed)',
              citations: 'Charaka Samhita Sutra Sthana 27, Ashtanga Hridaya Chikitsa Sthana',
              imageUrl: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80',
              tags: ['ayurveda', 'tulsi', 'respiratory', 'charaka samhita', 'herbal tea'],
              relatedEntryIds: ['in-siddha-nilavembu', 'in-marma']
            },
            {
              id: 'in-siddha-nilavembu',
              title: 'Siddha Nilavembu Kudineer Antipyretic Decoction',
              originalName: 'நிலவேம்பு குடிநீர் (Nilavembu Kudineer)',
              phonetic: 'Nee-luh-vem-boo Koo-dee-neer',
              category: 'Traditional Medicine',
              continent: 'Asia',
              region: 'South Asia',
              country: 'India',
              lat: 10.7828,
              lng: 79.1318,
              summary: 'Nine-herb botanical formulation inscribed on ancient Tamil palm-leaf manuscripts by Sage Agathiyar to clear deep febrile heat and support leukocyte activity.',
              detailedText: 'Formulated with Andrographis paniculata (King of Bitters), vetiver, dry ginger, sandalwood, and nut grass. Practiced across Tamil Siddha medicine for over two millennia.',
              remedyOrProtocol: 'Boil 10g Nilavembu Chooranam powder in 240ml spring water until reduced to 60ml. Strain and drink 30ml on an empty stomach twice daily during seasonal viral fevers.',
              culturalSignificance: 'Foundational compound in the Siddha philosophy of Kayakalpa (cellular preservation and systemic homeostasis).',
              custodians: 'Tamil Siddha Vaidyas & National Institute of Siddha',
              preservationStatus: 'Official Indian Siddha Pharmacopoeia',
              citations: 'Agathiyar Gunavagadam, Theran Yamagam Palm-Leaf Treatises',
              imageUrl: 'https://images.unsplash.com/photo-1512290900672-1f023023fb27?auto=format&fit=crop&w=800&q=80',
              tags: ['siddha', 'nilavembu', 'andrographis', 'tamil nadu', 'immunity'],
              relatedEntryIds: ['in-tulsi-kashayam']
            },
            {
              id: 'in-marma',
              title: 'Kalaripayattu Marma Therapy & Uzhichil Oil Massage',
              originalName: 'മർമ്മ ചികിത്സ (Marma Chikitsa)',
              phonetic: 'Mur-muh Chee-keet-suh',
              category: 'Traditional Medicine',
              continent: 'Asia',
              region: 'South Asia',
              country: 'India',
              lat: 10.8505,
              lng: 76.2711,
              summary: 'Ancient neuromuscular osteopathy focusing on 108 vital junction points (Marmas) where muscle, veins, ligaments, and Prana intersect.',
              detailedText: 'Preserved by Kalari Gurukkals in Kerala sunken earthen arenas. Blends Dhanurveda martial training with Agastya Marma treatises, utilizing medicated Dhanwantharam Kuzhampu oils.',
              remedyOrProtocol: 'Synchronized full-body massage using the therapist feet supported by overhead hanging ropes (Chavitti Uzhichil), followed by warm medicinal leaf kizhi fomentation.',
              culturalSignificance: 'Regarded as an inseparable integration of warrior endurance, compassionate healing, and deep physical anatomical precision.',
              custodians: 'Kalari Gurukkals of Malabar & Travancore',
              preservationStatus: 'Living Martial Medical Heritage',
              citations: 'Sushruta Samhita (Sharira Sthana Chapter 6), Marma Sasthra Grandham',
              imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
              tags: ['kerala', 'marma', 'kalari', 'prana', 'ayurvedic massage'],
              relatedEntryIds: ['in-tulsi-kashayam']
            }
          ],
          traditions: [
            {
              id: 'in-yakshagana',
              title: 'Yakshagana Sacred Coastal Dance-Theatre',
              originalName: 'ಯಕ್ಷಗಾನ (Yakṣagāna)',
              phonetic: 'Yak-shuh-gah-nuh',
              category: 'Traditional Culture',
              continent: 'Asia',
              region: 'South Asia',
              country: 'India',
              lat: 13.3409,
              lng: 74.7421,
              summary: 'Majestic open-air dance drama featuring towering gilded headgear (Mundale), mineral facial makeup, extempore dialogues, and thunderous Chande percussion.',
              detailedText: 'Developed along the Karnataka Malenadu and coastal belt during the 11th-16th centuries. Night-long performances enact episodes from the Mahabharata and Bhagavata Purana, preserving Old Kannada classical idiom and metered Prasanga songs.',
              culturalSignificance: 'Maintains agrarian social bonds through village Harake Seve (votive offerings), transmitting classical ethics and musical grammar across generations.',
              custodians: 'Traditional Yakshagana Melas (Kateel, Saligrama, Mandarthi)',
              preservationStatus: 'Living Intangible Performing Art',
              citations: 'Dr. Kota Shivarama Karanth, "Yakshagana: A Living Theatre"',
              imageUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
              tags: ['yakshagana', 'karnataka', 'folk theatre', 'chande', 'dance drama'],
              relatedEntryIds: ['in-samudra-manthan']
            },
            {
              id: 'in-vedic-chanting',
              title: 'The Tradition of Vedic Chanting',
              originalName: 'वेद पाठ (Veda Pāṭha)',
              phonetic: 'Vay-duh Pah-thuh',
              category: 'Traditional Culture',
              continent: 'Asia',
              region: 'South Asia',
              country: 'India',
              lat: 25.3176,
              lng: 82.9739,
              summary: 'UNESCO-recognized master oral transmission system using 11 rigorous mathematical permutation techniques (Vikriti Patha) to preserve thousands of verses without a single error for 3,500+ years.',
              detailedText: 'Passed uninterrupted from Guru to Shishya since 1500 BCE. The Vedic recitation utilizes tonal accents (Udatta, Anudatta, Svarita) and complex mnemonic permutations (Jata, Mala, Shikha, Ghana) that make text corruption mathematically impossible.',
              culturalSignificance: 'Oldest continuous unbroken oral heritage in human history, laying the phonological foundation of linguistics and Sanskrit meter.',
              custodians: 'Vedic Shakhas across South & North India',
              preservationStatus: 'UNESCO Masterpiece of Oral and Intangible Heritage',
              citations: 'Rigveda Samhita, UNESCO Inscription 00062 (2008)',
              imageUrl: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80',
              tags: ['vedic chanting', 'unesco ich', 'oral tradition', 'sanskrit', 'rigveda'],
              relatedEntryIds: ['in-samudra-manthan']
            }
          ],
          history: [
            {
              id: 'in-kailasa',
              title: 'Kailasa Monolithic Rock Temple of Ellora (Cave 16)',
              originalName: 'कैलास मन्दिर (Kailāsa Ellora)',
              phonetic: 'Ky-lah-suh El-lor-uh',
              category: 'Regional History',
              continent: 'Asia',
              region: 'South Asia',
              country: 'India',
              lat: 20.0258,
              lng: 75.1780,
              summary: 'Largest monolithic rock excavation in the world, carved top-down from a single vertical basalt cliff under Rashtrakuta King Krishna I in the 8th century CE.',
              detailedText: 'Master architects excavated over 200,000 tonnes of solid volcanic rock over decades without scaffolding. The complex features a 32-meter towering multi-storey Vimana, lifesize elephant sculptures, and intricate friezes of the Ramayana and Mahabharata.',
              culturalSignificance: 'The ultimate zenith of Indian rock-cut engineering, designed as an earthly architectural replica of Mount Kailash.',
              custodians: 'Archaeological Survey of India',
              preservationStatus: 'UNESCO World Heritage Site (1983)',
              citations: 'Rashtrakuta Copper Plate Charters of Baroda (812 CE), ASI Archaeological Records',
              imageUrl: 'https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=800&q=80',
              tags: ['ellora', 'kailasa temple', 'rashtrakuta', 'monolithic', 'unesco world heritage'],
              relatedEntryIds: ['in-samudra-manthan']
            }
          ]
        }
      },
      east_asia: {
        id: 'east_asia',
        name: 'East Asia (China, Japan, Korea)',
        shortName: 'East Asia',
        description: 'Classical TCM Shennong treatises, Kampo kudzu formulations, Kintsugi Wabi-Sabi philosophy, Heian prose, and West Lake folklore.',
        lat: 36.2048,
        lng: 138.2529,
        countries: ['China', 'Japan', 'South Korea'],
        entries: {
          folklore: [
            {
              id: 'cn-white-snake',
              title: 'Legend of the White Snake & West Lake Apothecary',
              originalName: '白蛇传 (Bái Shé Zhuàn)',
              phonetic: 'Bye Shuh Jwahn',
              category: 'Folklores & Myths',
              continent: 'Asia',
              region: 'East Asia',
              country: 'China',
              lat: 30.2741,
              lng: 120.1551,
              summary: 'One of China’s Four Great Folktales: the thousand-year-old white snake spirit Bai Suzhen who took human form to open the Baohe Tang herbal dispensary and heal epidemics.',
              detailedText: 'Recorded during the Ming and Song dynasties. Bai Suzhen marries scholar Xu Xian and operates an herbal apothecary in Hangzhou, curing severe illnesses with magical lingzhi and herbal decoctions, demonstrating compassion and enduring love against dogmatic orthodoxy.',
              culturalSignificance: 'Celebrates medicinal altruism, female autonomy, and traditional Dragon Boat Festival herbal traditions (Realgar wine).',
              custodians: 'Hangzhou Intangible Cultural Heritage Keepers',
              preservationStatus: 'National Intangible Cultural Heritage of China',
              citations: 'Feng Menglong, "Stories to Caution the World" (Jingshi Tongyan, 1624 CE)',
              imageUrl: 'https://images.unsplash.com/photo-1528164344705-475426879c0d?auto=format&fit=crop&w=800&q=80',
              tags: ['white snake', 'hangzhou', 'folklore', 'chinese mythology', 'tcm'],
              relatedEntryIds: ['cn-huangqi']
            },
            {
              id: 'jp-kaguya',
              title: 'The Tale of the Bamboo Cutter (Princess Kaguya)',
              originalName: '竹取物語 (Taketori Monogatari)',
              phonetic: 'Tah-keh-toh-ree Moh-noh-gah-tah-ree',
              category: 'Folklores & Myths',
              continent: 'Asia',
              region: 'East Asia',
              country: 'Japan',
              lat: 34.6851,
              lng: 135.8048,
              summary: 'The earliest extant Japanese prose monogatari narrative (10th century Heian era), recounting a radiant celestial maiden discovered in a glowing bamboo stalk.',
              detailedText: 'An old bamboo cutter discovers a three-inch luminous infant inside a stalk. Princess Kaguya grows into enchanting beauty, sets impossible quests for noble suitors, and eventually returns to the Moon Realm, leaving behind an Elixir of Immortality burned atop Mount Fuji.',
              culturalSignificance: 'Foundational pillar of Japanese classical literature, Tsukimi moon viewing festivals, and Buddhist contemplation of transience.',
              custodians: 'Heian Literature Scholars & Kyoto Cultural Bureau',
              preservationStatus: 'National Literary Treasure of Japan',
              citations: 'Taketori Monogatari (c. 900 CE), Heian Historical Corpus',
              imageUrl: 'https://images.unsplash.com/photo-1528164344705-475426879c0d?auto=format&fit=crop&w=800&q=80',
              tags: ['kaguya', 'bamboo cutter', 'heian', 'japan folklore', 'moon lore'],
              relatedEntryIds: ['jp-kintsugi']
            }
          ],
          medicine: [
            {
              id: 'cn-huangqi',
              title: 'Huang Qi (Astragalus) & Ginseng Vital Wei Qi Soup',
              originalName: '黄芪人参汤 (Huang Qi Ren Shen Tang)',
              phonetic: 'Hwong Chee Ren Shen Tahng',
              category: 'Traditional Medicine',
              continent: 'Asia',
              region: 'East Asia',
              country: 'China',
              lat: 30.5728,
              lng: 104.0668,
              summary: 'Classical Traditional Chinese Medicine (TCM) restorative formula using Astragalus membranaceus and Panax ginseng to tonify Spleen-Lung Qi and strengthen exterior defensive immunity.',
              detailedText: 'Recorded in the Divine Farmer’s Materia Medica (Shennong Bencaojing) and Li Dongyuan’s Pi Wei Lun (Treatise on the Spleen and Stomach, 1249 CE). Modern pharmacological analysis validates astragalosides for macrophage activation and telomerase maintenance.',
              remedyOrProtocol: 'Simmer 20g sliced sun-dried Astragalus root with 6g Panax ginseng and 4 red jujube dates in 600ml pure water in a clay pot for 90 minutes. Drink warm broth in the morning during autumn and winter.',
              culturalSignificance: 'Essential household longevity and winter fortification soup across Chinese and East Asian culture.',
              custodians: 'China Academy of Chinese Medical Sciences',
              preservationStatus: 'State Intangible Cultural Heritage Formulary',
              citations: 'Shennong Bencaojing, Pi Wei Lun (1249 CE)',
              imageUrl: 'https://images.unsplash.com/photo-1512290900672-1f023023fb27?auto=format&fit=crop&w=800&q=80',
              tags: ['tcm', 'astragalus', 'huang qi', 'ginseng', 'wei qi', 'immunity'],
              relatedEntryIds: ['jp-kakkonto']
            },
            {
              id: 'jp-kakkonto',
              title: 'Kampo Kakkonto Kudzu Root Diaphoretic Formulation',
              originalName: '葛根湯 (Kakkontō)',
              phonetic: 'Kahk-kon-toh',
              category: 'Traditional Medicine',
              continent: 'Asia',
              region: 'East Asia',
              country: 'Japan',
              lat: 34.6851,
              lng: 135.8048,
              summary: 'Standard Japanese Kampo formulation based on kudzu root (Pueraria lobata) used for early stages of chills, stiff neck, and immune vitality.',
              detailedText: 'Adapted from Zhang Zhongjing’s Shanghan Lun (c. 200 CE) into Japanese Kampo medicine during the Edo period. Prescribed to induce gentle diaphoresis without depleting vital fluids, relieving muscle tightness in the trapezius and neck.',
              remedyOrProtocol: 'Simmer 10g kudzu root, 4g ginger, 3g cinnamon bark, 3g licorice root, and 4g jujube in 400ml water until halved. Drink steaming hot, wrapped in warm blankets.',
              culturalSignificance: 'Regarded as the quintessential primary household natural medicine across Japanese families for centuries.',
              custodians: 'Japan Society for Oriental Medicine',
              preservationStatus: 'Official Japanese Pharmacopoeia (JP XVII)',
              citations: 'Shanghan Lun, Japanese Kampo Formulary Manuals',
              imageUrl: 'https://images.unsplash.com/photo-1512290900672-1f023023fb27?auto=format&fit=crop&w=800&q=80',
              tags: ['kampo', 'kakkonto', 'japan', 'kudzu', 'herbalism'],
              relatedEntryIds: ['cn-huangqi']
            }
          ],
          traditions: [
            {
              id: 'jp-kintsugi',
              title: 'Kintsugi: The Golden Repair Philosophy',
              originalName: '金継ぎ (Kintsugi)',
              phonetic: 'Keen-tsoo-gee',
              category: 'Traditional Culture',
              continent: 'Asia',
              region: 'East Asia',
              country: 'Japan',
              lat: 35.0116,
              lng: 135.7681,
              summary: 'Muromachi-era art of repairing broken ceramics with natural tree Urushi lacquer dusted with 24k gold powder, celebrating fractures as precious history rather than flaws.',
              detailedText: 'Originated in 15th-century Kyoto tea ceremony circles under Shogun Ashikaga Yoshimasa. Deeply intertwined with Zen Buddhist Wabi-Sabi (embracing imperfection) and Mottainai (regret over waste).',
              remedyOrProtocol: 'Shards are bound using Ki-urushi (raw tree sap) mixed with wheat flour (Mugi-urushi), cured in a humid wooden box (Muro) for months, smoothed with charcoal, and finished with pure gold powder (Makie).',
              culturalSignificance: 'A global philosophical metaphor for resilience, psychological trauma recovery, and honoring life fractures.',
              custodians: 'Kyoto Urushi Craft Guild & Tea Masters',
              preservationStatus: 'Protected Traditional Craft Heritage of Japan',
              citations: 'Sen no Rikyu Tea Treatises, Kyoto Traditional Arts Archive',
              imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
              tags: ['kintsugi', 'wabi-sabi', 'urushi', 'zen', 'gold repair'],
              relatedEntryIds: ['jp-kaguya']
            }
          ],
          history: [
            {
              id: 'cn-mogao',
              title: 'Mogao Caves: Silk Road Cave of the Thousand Buddhas',
              originalName: '莫高窟 (Mògāo Kū)',
              phonetic: 'Moh-gow Koo',
              category: 'Regional History',
              continent: 'Asia',
              region: 'East Asia',
              country: 'China',
              lat: 40.0381,
              lng: 94.8025,
              summary: 'UNESCO sanctuary of 492 rock-cut temple grottoes at Dunhuang, housing 45,000 square meters of Silk Road murals and the 868 CE Diamond Sutra.',
              detailedText: 'Founded in 366 CE by Buddhist monk Le Zun. Served for a millennium as the intellectual crossroads where Indian Buddhist iconography, Persian textile motifs, and Chinese Han calligraphy merged along the caravan trade routes.',
              culturalSignificance: 'The premier repository of ancient Silk Road Buddhist art, musicology, and multi-lingual epigraphy.',
              custodians: 'Dunhuang Academy & National Cultural Heritage Administration',
              preservationStatus: 'UNESCO World Heritage Site (1987)',
              citations: 'Dunhuang Manuscripts Archive (Bibliothèque Nationale & British Library)',
              imageUrl: 'https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=800&q=80',
              tags: ['dunhuang', 'mogao caves', 'silk road', 'diamond sutra', 'buddhist art'],
              relatedEntryIds: ['cn-white-snake']
            }
          ]
        }
      },
      southeast_asia: {
        id: 'southeast_asia',
        name: 'Southeast Asia (Indonesia, Cambodia, Philippines)',
        shortName: 'Southeast Asia',
        description: 'Jamu botanical healing, Borobudur stupas, Angkor Wat stone relief epics, Darangen oral chants, and Subak ecological water temples.',
        lat: -7.5407,
        lng: 110.4457,
        countries: ['Indonesia', 'Cambodia', 'Philippines', 'Thailand'],
        entries: {
          folklore: [
            {
              id: 'ph-darangen',
              title: 'Darangen: Chanted Epic of the Maranao People',
              originalName: 'Darangen Epic',
              phonetic: 'Dah-rahn-gen',
              category: 'Folklores & Myths',
              continent: 'Asia',
              region: 'Southeast Asia',
              country: 'Philippines',
              lat: 7.9986,
              lng: 124.2928,
              summary: 'Ancient 72,000-line oral heroic epic celebrating the warrior ancestors, cosmological sea voyaging, and moral codes of Lake Lanao.',
              detailedText: 'Pre-Islamic Maranao epic preserved through oral chanting across 17 distinct cycles. Sung during weddings and harvest festivals, it encapsulates indigenous customary law (Adat), navigational lore, and heroic struggles.',
              culturalSignificance: 'Supreme oral literary masterpiece of the Philippines, transmitting indigenous ethical memory.',
              custodians: 'Maranao Elders of Lake Lanao (Mindanao)',
              preservationStatus: 'UNESCO Representative List of Intangible Cultural Heritage (2008)',
              citations: 'UNESCO Inscription 00159, Sister Delia Coronel Darangen Corpus (1986)',
              imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
              tags: ['darangen', 'maranao', 'unesco ich', 'oral epic', 'philippines'],
              relatedEntryIds: ['id-jamu']
            }
          ],
          medicine: [
            {
              id: 'id-jamu',
              title: 'Jamu Kunyit Asam: Javanese Turmeric-Tamarind Botanical Medicine',
              originalName: 'Jamu Kunyit Asam',
              phonetic: 'Jah-moo Koon-yeet Ah-sahm',
              category: 'Traditional Medicine',
              continent: 'Asia',
              region: 'Southeast Asia',
              country: 'Indonesia',
              lat: -7.7956,
              lng: 110.3695,
              summary: 'UNESCO-inscribed traditional Indonesian herbal wellness system using fresh Curcuma longa rhizomes, tamarind pulp, and palm sugar for vitality and cellular detoxification.',
              detailedText: 'Documented in 8th-century stone reliefs at Borobudur and Royal Mataram Kraton manuscripts (Serat Centhini). Jamu Gendong women carry herbal elixirs door-to-door, balancing internal body temperature and digestive agni.',
              remedyOrProtocol: 'Grate 200g fresh wild turmeric root. Simmer with 50g ripe tamarind pulp and palm sugar in 1 liter spring water for 25 minutes. Strain and drink chilled or warm daily.',
              culturalSignificance: 'National living heritage unifying Javanese, Sundanese, and Balinese botanical traditions.',
              custodians: 'Jamu Crafters Community & Indonesian Ministry of Health',
              preservationStatus: 'UNESCO Intangible Cultural Heritage (2023)',
              citations: 'Serat Centhini (1814 CE), UNESCO Inscription 01972',
              imageUrl: 'https://images.unsplash.com/photo-1512290900672-1f023023fb27?auto=format&fit=crop&w=800&q=80',
              tags: ['jamu', 'unesco ich', 'turmeric', 'indonesia', 'traditional medicine'],
              relatedEntryIds: ['id-borobudur']
            }
          ],
          traditions: [
            {
              id: 'id-subak',
              title: 'Subak: Balinese Tri Hita Karana Water Temple Governance',
              originalName: 'Subak Bali',
              phonetic: 'Soo-bahk Bah-lee',
              category: 'Traditional Culture',
              continent: 'Asia',
              region: 'Southeast Asia',
              country: 'Indonesia',
              lat: -8.3405,
              lng: 115.0920,
              summary: '9th-century cooperative water management system connecting terraced rice paddies through sacred water temples based on the Tri Hita Karana philosophy.',
              detailedText: 'Tri Hita Karana unites harmony with God (Parhyangan), harmony with fellow humans (Pawongan), and harmony with nature (Palemahan). Priest-hydrologists calculate water allocation, pest control, and planting cycles democratically without centralized government coercion.',
              culturalSignificance: 'World-renowned model for sustainable agro-ecological democracy and sacred environmental stewardship.',
              custodians: 'Pekaseh (Subak Heads) & Balinese Water Temple Councils',
              preservationStatus: 'UNESCO World Heritage Cultural Landscape (2012)',
              citations: 'Raja Purana Palm-Leaf Manuscripts, J. Stephen Lansing "Priests and Programmers"',
              imageUrl: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=800&q=80',
              tags: ['subak', 'bali', 'tri hita karana', 'water temple', 'unesco world heritage'],
              relatedEntryIds: ['id-jamu']
            }
          ],
          history: [
            {
              id: 'id-borobudur',
              title: 'Borobudur: Sailendra Dynasty 8th-Century Stone Mandala',
              originalName: 'Candi Borobudur',
              phonetic: 'Chahn-dee Boh-roh-boo-door',
              category: 'Regional History',
              continent: 'Asia',
              region: 'Southeast Asia',
              country: 'Indonesia',
              lat: -7.6079,
              lng: 110.2038,
              summary: 'The largest Buddhist monument on Earth, built from 2 million volcanic andesite blocks as a three-dimensional step pyramid mandala.',
              detailedText: 'Erected around 750-842 CE under the Sailendra Dynasty. Its 2,672 relief panels depict the Kamadhatu, Rupadhatu, and Arupadhatu cosmological realms, illustrating maritime trade, Jamu medicine, and universal Buddhist compassion.',
              culturalSignificance: 'Architectural masterpiece synthesizing indigenous Austronesian step pyramid architecture with Buddhist cosmology.',
              custodians: 'Borobudur Heritage Conservation Agency',
              preservationStatus: 'UNESCO World Heritage Site (1991)',
              citations: 'Sailendra Inscriptions of Central Java, UNESCO Advisory Evaluation',
              imageUrl: 'https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=800&q=80',
              tags: ['borobudur', 'indonesia', 'sailendra', 'buddhist mandala', 'monument'],
              relatedEntryIds: ['id-jamu']
            }
          ]
        }
      },
      central_west_asia: {
        id: 'central_west_asia',
        name: 'Central & West Asia (Persia, Central Steppes, Levant)',
        shortName: 'Central & West Asia',
        description: 'Epic of Manas nomadic chanting, Ibn Sina Canon of Medicine, Nowruz spring equinox, and Samarkand Silk Road monuments.',
        lat: 39.6542,
        lng: 66.9597,
        countries: ['Uzbekistan', 'Kyrgyzstan', 'Iran', 'Tajikistan'],
        entries: {
          folklore: [
            {
              id: 'kg-manas',
              title: 'The Epic of Manas: Nomadic Steppe Heroic Trilogy',
              originalName: 'Манас дастаны (Manas Dastany)',
              phonetic: 'Mah-nahs Dah-stahn',
              category: 'Folklores & Myths',
              continent: 'Asia',
              region: 'Central & West Asia',
              country: 'Kyrgyzstan',
              lat: 42.8746,
              lng: 74.5698,
              summary: 'UNESCO-inscribed oral epic with over 500,000 poetic lines recited from memory by master Manaschis without written notes.',
              detailedText: 'Preserved over a millennium across the Tian Shan mountains. The epic chronicles hero Manas uniting 40 nomadic tribes against invaders, embodying nomadic codes of honor, ecological harmony with horses, and steppe hospitality.',
              culturalSignificance: 'Core anchor of Kyrgyz national identity and oral literature heritage.',
              custodians: 'National Association of Manas Reciters',
              preservationStatus: 'UNESCO Intangible Cultural Heritage (2013)',
              citations: 'UNESCO Inscription 00876, Sayakbay Karalaev Manas Corpus',
              imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
              tags: ['manas', 'kyrgyzstan', 'unesco ich', 'oral epic', 'steppe lore'],
              relatedEntryIds: ['ir-ibn-sina']
            }
          ],
          medicine: [
            {
              id: 'ir-ibn-sina',
              title: 'Avicenna (Ibn Sina) Canon of Medicine: Herbal Formulations',
              originalName: 'القانون في الطب (Al-Qānūn fī al-Ṭibb)',
              phonetic: 'Al-Qah-noon fee ut-Teeb',
              category: 'Traditional Medicine',
              continent: 'Asia',
              region: 'Central & West Asia',
              country: 'Iran',
              lat: 34.7989,
              lng: 48.5150,
              summary: 'The foundational 1025 CE five-volume medical encyclopedia synthesizing Greco-Arabic and Persian pharmacology with empirical testing.',
              detailedText: 'Written by physician-philosopher Ibn Sina (Avicenna) in Hamadan and Isfahan. Book II catalogs 800 simple botanical remedies, introducing clinical trials, pulse diagnostics, quarantine concepts, and synergy in polyherbal compounds (Jawarish and Oxymel).',
              remedyOrProtocol: 'Oxymel (Sekanjabin): Blend 2 parts raw honey with 1 part aged wine vinegar and fresh crushed mint leaves. Simmer and dilute with cool spring water for hepatic cleansing.',
              culturalSignificance: 'Standard medical textbook across European and Islamic universities for over 500 years.',
              custodians: 'Academy of Traditional Persian Medicine',
              preservationStatus: 'Global Medical Classic (UNESCO Memory of the World)',
              citations: 'Ibn Sina Al-Qanun fi al-Tibb (1025 CE)',
              imageUrl: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80',
              tags: ['ibn sina', 'avicenna', 'canon of medicine', 'unani', 'persia'],
              relatedEntryIds: ['kg-manas']
            }
          ],
          traditions: [
            {
              id: 'ir-nowruz',
              title: 'Nowruz: Ancestral Spring Equinox & Haft-Sin Table',
              originalName: 'نوروز (Nowrūz)',
              phonetic: 'Noh-rooz',
              category: 'Traditional Culture',
              continent: 'Asia',
              region: 'Central & West Asia',
              country: 'Iran',
              lat: 35.6892,
              lng: 51.3890,
              summary: '3,000-year-old Zoroastrian and Silk Road New Year celebration marking the astronomical vernal equinox and nature rebirth.',
              detailedText: 'Families assemble the Haft-Sin table displaying 7 symbolic items starting with the Persian letter Sin: Sabzeh (sprouted wheat for rebirth), Samanu (sweet pudding for power), Senjed (sweet fruit for love), Sir (garlic for medicine), Sib (apple for beauty), Somagh (sumac berries for sunrise), and Serkeh (vinegar for patience).',
              culturalSignificance: 'Celebrates ecological renewal, forgiveness, and cross-cultural brotherhood across 12 countries.',
              custodians: 'Multi-National Nowruz Safeguarding Committee',
              preservationStatus: 'UNESCO Representative List of Intangible Cultural Heritage (2016)',
              citations: 'Avesta, Ferdowsi Shahnameh (Book of Kings), UNESCO Inscription 01161',
              imageUrl: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=800&q=80',
              tags: ['nowruz', 'haft sin', 'unesco ich', 'spring equinox', 'persian culture'],
              relatedEntryIds: ['ir-ibn-sina']
            }
          ],
          history: [
            {
              id: 'uz-samarkand',
              title: 'Samarkand: Crossroads of Silk Road Cultures & Registan Square',
              originalName: 'Samarqand Registan',
              phonetic: 'Sah-mar-qand Reh-gee-stahn',
              category: 'Regional History',
              continent: 'Asia',
              region: 'Central & West Asia',
              country: 'Uzbekistan',
              lat: 39.6542,
              lng: 66.9597,
              summary: '2,700-year-old oasis metropolis and capital of the Timurid Empire, renowned for azure-tiled madrasahs and Ulugh Beg astronomical observatory.',
              detailedText: 'Crossroads of Chinese, Indian, Persian, and Mediterranean trade. The Registan Square features three monumental madrasahs (Ulugh Beg, Sher-Dor, Tilya-Kori) decorated with majolica tiles and geometric mosaics.',
              culturalSignificance: 'Pinnacle of Islamic architecture, astronomy, and Silk Road trade transmission.',
              custodians: 'Ministry of Culture of Uzbekistan',
              preservationStatus: 'UNESCO World Heritage Site (2001)',
              citations: 'UNESCO World Heritage Records, Baburnama Chronicles',
              imageUrl: 'https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=800&q=80',
              tags: ['samarkand', 'registan', 'silk road', 'timurid', 'unesco world heritage'],
              relatedEntryIds: ['ir-ibn-sina']
            }
          ]
        }
      }
    }
  },
  africa: {
    id: 'africa',
    name: 'Africa',
    flagIcon: '🌍',
    color: '#E76F51',
    lat: 1.6508,
    lng: 16.3338,
    zoomLevel: 3,
    overview: 'Cradle of humanity, home to the Epic of Sundiata, Pharaonic Ebers Papyrus herbalism, Yoruba Ifa divination, Maasai pastoral rites, and Great Zimbabwe stone architecture.',
    regions: {
      west_africa: {
        id: 'west_africa',
        name: 'West Africa (Mali, Ghana, Nigeria, Senegal)',
        shortName: 'West Africa',
        description: 'Sundiata Keita epic griot tradition, Anansi trickster lore, Nkuto shea butter medicine, Yoruba Ifa divination, and Djenné earthen architecture.',
        lat: 12.6392,
        lng: -8.0029,
        countries: ['Ghana', 'Mali', 'Nigeria', 'Senegal'],
        entries: {
          folklore: [
            {
              id: 'ml-sundiata',
              title: 'The Epic of Sundiata Keita & Manding Griot Jeliya',
              originalName: 'Sunjata Fasa / Jeliya',
              phonetic: 'Soon-jah-tah Fah-sah',
              category: 'Folklores & Myths',
              continent: 'Africa',
              region: 'West Africa',
              country: 'Mali',
              lat: 12.6392,
              lng: -8.0029,
              summary: '13th-century oral epic recounting the founder of the Mali Empire, transmitted by hereditary Jeli (Griot) bards playing the 21-string Kora harp.',
              detailedText: 'Born unable to walk, Sundiata overcomes exile through iron will, allies with diverse West African tribes, defeats sorcerer-king Soumaoro Kanté at the Battle of Kirina (1235 CE), and proclaims the Kurukan Fuga—one of the earliest declarations of human rights and environmental harmony.',
              culturalSignificance: 'Supreme oral historical repository of the Manding people, preserving diplomatic mediation, genealogy, and constitutional law.',
              custodians: 'Hereditary Jeli Guilds of Mali and Guinea',
              preservationStatus: 'UNESCO Representative List of Intangible Cultural Heritage (2008)',
              citations: 'Djibril Tamsir Niane, "Sundiata: An Epic of Old Mali" (1960), UNESCO Inscription 00294',
              imageUrl: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=800&q=80',
              tags: ['sundiata', 'mali empire', 'griot', 'kora', 'unesco ich'],
              relatedEntryIds: ['gh-anansi', 'ml-djenne']
            },
            {
              id: 'gh-anansi',
              title: 'Anansi the Spider & The Golden Box of Sky Tales',
              originalName: 'Kwaku Anansi / Anansesem',
              phonetic: 'Ah-nahn-see the Kway-koo',
              category: 'Folklores & Myths',
              continent: 'Africa',
              region: 'West Africa',
              country: 'Ghana',
              lat: 6.6885,
              lng: -1.6244,
              summary: 'Akan folklore of the quick-witted trickster spider who bought all world stories from Sky God Nyame by outsmarting hornets, leopards, and pythons.',
              detailedText: 'In Ashanti storytelling fires (Anansesem), Nyame demanded an impossible price for humanity to possess stories. Anansi used psychology rather than force: trapping the hornets in a calabash using rain tricks, tying the leopard, and measuring the python along a bamboo pole. Nyame yielded the golden box of tales.',
              culturalSignificance: 'Transmitted through the transatlantic diaspora into Jamaican Anansi stories, serving as a beacon of intellectual resistance, wit, and cultural survival.',
              custodians: 'Ashanti Storytellers (Okyerema) & Akan Elders',
              preservationStatus: 'Living Oral Lore Heritage',
              citations: 'R.S. Rattray, "Akan-Ashanti Folk-Tales" (Oxford Clarendon Press, 1930)',
              imageUrl: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=800&q=80',
              tags: ['anansi', 'ashanti', 'ghana', 'folklore', 'trickster', 'anansesem'],
              relatedEntryIds: ['ml-sundiata', 'gh-shea-butter']
            }
          ],
          medicine: [
            {
              id: 'gh-shea-butter',
              title: 'Nkuto: Raw Shea Butter Traditional Savanna Medicine',
              originalName: 'Nkuto (Karité / Vitellaria paradoxa)',
              phonetic: 'En-koo-toh',
              category: 'Traditional Medicine',
              continent: 'Africa',
              region: 'West Africa',
              country: 'Ghana',
              lat: 9.4074,
              lng: -0.8533,
              summary: 'Cold-kneaded bioactive unrefined butter from wild savanna shea trees used for wound sealing, pediatric bone massage, and skin barrier repair.',
              detailedText: 'Harvested exclusively by women cooperatives across the northern savanna belt for centuries. The kernels are sun-dried, stone-crushed, roasted, and hand-kneaded with pure rainwater, producing rich triterpenes, cinnamic acid, and vitamins A and E.',
              remedyOrProtocol: 'Warm raw ivory shea butter between palms. Massage into aching joints, neonatal limbs to promote bone strength, or apply to burns and eczema.',
              culturalSignificance: 'The economic backbone and sacred ceremonial ointment used during births, weddings, and elder rites.',
              custodians: 'Northern Ghana Women Shea Cooperatives Guild',
              preservationStatus: 'Living Ethnobotanical Knowledge System',
              citations: 'West African Ethnobotanical Compendium, WHO Traditional African Medicine Monographs',
              imageUrl: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80',
              tags: ['shea butter', 'nkuto', 'ghana', 'dermatology', 'indigenous medicine'],
              relatedEntryIds: ['ng-ifa']
            }
          ],
          traditions: [
            {
              id: 'ng-ifa',
              title: 'Ifá Divination System & Orisha Philosophical Corpus',
              originalName: 'Ifá / Ọ̀rúnmìlà',
              phonetic: 'Ee-fah and Oh-roon-mee-lah',
              category: 'Traditional Culture',
              continent: 'Africa',
              region: 'West Africa',
              country: 'Nigeria',
              lat: 7.3775,
              lng: 3.9470,
              summary: 'UNESCO-inscribed 256-Odu binary oral philosophical system used by Yoruba Babalawo priests to resolve moral, psychological, and ecological dilemmas.',
              detailedText: 'Transmitted orally through 16 major and 240 minor Odu verses. The Babalawo casts 16 sacred palm nuts (Ikin) on a carved wooden divination tray (Opon Ifa) dusted with Iyerosun wood powder, interpreting verses containing history, botanical medicine, and cosmic balance.',
              culturalSignificance: 'Intellectual cornerstone of Yoruba society and ancestral root of Afro-Atlantic traditions (Lucumí, Candomblé).',
              custodians: 'Babalawo & Iyanifa Priestly Guilds of Yorubaland',
              preservationStatus: 'UNESCO Masterpiece of Intangible Heritage (2008)',
              citations: 'Wande Abimbola, "Sixteen Great Poems of Ifa" (UNESCO 1975), Inscription 00146',
              imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
              tags: ['ifa', 'yoruba', 'unesco ich', 'philosophy', 'divination'],
              relatedEntryIds: ['ml-sundiata']
            }
          ],
          history: [
            {
              id: 'ml-djenne',
              title: 'Great Mosque of Djenné: Master Monument of Earthen Architecture',
              originalName: 'Grande Mosquée de Djenné',
              phonetic: 'Jhen-nay',
              category: 'Regional History',
              continent: 'Africa',
              region: 'West Africa',
              country: 'Mali',
              lat: 13.9056,
              lng: -4.5558,
              summary: 'The largest sun-dried mud brick (adobe) architectural structure in the world, replastered annually by the entire community during the Crépissage festival.',
              detailedText: 'Located on the floodplains of the Bani River, dating back to the 13th century. Master masons (Barey) use palm wood beams (toron) protruding from the walls as permanent scaffolding for annual replastering with river mud and shea butter.',
              culturalSignificance: 'Triumph of indigenous Sudano-Sahelian earthen engineering and communal civic cohesion.',
              custodians: 'Barey Ton (Guild of Traditional Djenné Masons)',
              preservationStatus: 'UNESCO World Heritage Site (1988)',
              citations: 'UNESCO World Heritage Committee Records, Tarikh al-Sudan',
              imageUrl: 'https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=800&q=80',
              tags: ['djenne', 'mali', 'earthen architecture', 'adobe', 'unesco world heritage'],
              relatedEntryIds: ['ml-sundiata']
            }
          ]
        }
      },
      north_africa: {
        id: 'north_africa',
        name: 'North Africa & Nile Valley (Egypt, Morocco, Tunisia)',
        shortName: 'North Africa',
        description: 'Pharaonic Ebers Papyrus remedies, Isis-Osiris creation mythos, Gnawa spiritual healing, and Karnak Temple monuments.',
        lat: 26.8206,
        lng: 30.8025,
        countries: ['Egypt', 'Morocco', 'Tunisia'],
        entries: {
          folklore: [
            {
              id: 'eg-isis-osiris',
              title: 'The Resurrection Myth of Isis and Osiris',
              originalName: 'Asar & Aset Creation Epic',
              phonetic: 'Ee-sis and Oh-sy-ris',
              category: 'Folklores & Myths',
              continent: 'Africa',
              region: 'North Africa',
              country: 'Egypt',
              lat: 26.1833,
              lng: 31.9167,
              summary: 'Foundational ancient Egyptian myth of Goddess Isis reassembling the 14 scattered pieces of Osiris and breathing life back into him with her falcon wings.',
              detailedText: 'Inscribed in the Pyramid Texts of Saqqara (c. 2400 BCE). When the jealous Set murders Osiris and scatters him across the Nile, Isis travels the entire river, embalms him with sacred herbs (founding mummification), and conceives Horus to restore cosmic truth (Ma’at).',
              culturalSignificance: 'Foundation of ancient Egyptian funerary rites, Nile agricultural inundation cycles, and cyclical cosmological regeneration.',
              custodians: 'Egyptian Antiquities Scholars & Temple Epigraphers',
              preservationStatus: 'Classical Ancient Epigraphic Lore',
              citations: 'Pyramid Texts (Utterance 477), Plutarch "De Iside et Osiride"',
              imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
              tags: ['isis', 'osiris', 'egypt', 'pyramid texts', 'nile', 'rebirth'],
              relatedEntryIds: ['eg-ebers']
            }
          ],
          medicine: [
            {
              id: 'eg-ebers',
              title: 'Ebers Papyrus Pharaonic Herbalism: Black Seed & Myrrh',
              originalName: 'حبة البركة والمُرّ (Habbat al-Barakah & Myrrh)',
              phonetic: 'Hub-baht ul Bah-rah-kah and Murr',
              category: 'Traditional Medicine',
              continent: 'Africa',
              region: 'North Africa',
              country: 'Egypt',
              lat: 25.6872,
              lng: 32.6396,
              summary: '110-page medical scroll from 1550 BCE cataloging 700 remedies including Nigella sativa (Black Seed), garlic, honey, and myrrh resin for wound healing and respiratory health.',
              detailedText: 'Discovered in Luxor, the Ebers Papyrus documents botanical medicine, cardiovascular channels (Metu), and natural antiseptics. Cold-pressed black cumin seed oil was found inside Tutankhamun’s tomb and used continuously across Arabic and Coptic medicine as a universal panacea.',
              remedyOrProtocol: 'Crush 1 teaspoon whole Nigella sativa seeds with raw clover honey; take every morning with warm milk for bronchial immunity and digestive harmony.',
              culturalSignificance: 'One of the oldest preserved medical pharmacopoeias in world history.',
              custodians: 'Traditional Egyptian Herbalists (Attareen) & Egyptian Museum',
              preservationStatus: 'Ancient Protected Pharmacopoeia',
              citations: 'Papyrus Ebers (Leipzig University Archive), Ibn Sina Canon of Medicine',
              imageUrl: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80',
              tags: ['ebers papyrus', 'black seed', 'myrrh', 'ancient egypt', 'pharmacology'],
              relatedEntryIds: ['eg-karnak']
            }
          ],
          traditions: [
            {
              id: 'ma-gnawa',
              title: 'Gnawa Music & Lila Trance Healing Ceremonies',
              originalName: 'كناوة (Gnawa)',
              phonetic: 'Gnah-wah',
              category: 'Traditional Culture',
              continent: 'Africa',
              region: 'North Africa',
              country: 'Morocco',
              lat: 31.5085,
              lng: -9.7595,
              summary: 'UNESCO-inscribed spiritual healing tradition combining Guembri lute rhythms, Qraqeb iron castanets, and all-night Lila rituals to heal spiritual illness.',
              detailedText: 'Preserved by descendants of enslaved sub-Saharan Africans integrated into Moroccan Sufi orders. Master Maâlems lead polyrhythmic chants invoking spirit entities (Mluka), restoring balance to community members through trance and aromatic benzoin incense.',
              culturalSignificance: 'Living musical testament to African survival, spiritual syncretism, and psychotherapeutic release.',
              custodians: 'Maâlems Guild of Essaouira and Marrakech',
              preservationStatus: 'UNESCO Representative List of Intangible Cultural Heritage (2019)',
              citations: 'UNESCO Inscription 01170, Essaouira Gnawa Festival Archives',
              imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
              tags: ['gnawa', 'morocco', 'unesco ich', 'guembri', 'trance music'],
              relatedEntryIds: ['eg-isis-osiris']
            }
          ],
          history: [
            {
              id: 'eg-karnak',
              title: 'Karnak Great Hypostyle Hall & Solar Axis',
              originalName: 'Ipet-sut (Karnak)',
              phonetic: 'Kar-nak',
              category: 'Regional History',
              continent: 'Africa',
              region: 'North Africa',
              country: 'Egypt',
              lat: 25.7188,
              lng: 32.6573,
              summary: 'The largest religious complex ever built by human hands, featuring 134 sandstone columns standing 21 meters tall aligned precisely to the winter solstice sunrise.',
              detailedText: 'Developed over 2,000 years across 30 Pharaohs (Middle Kingdom to Ptolemaic era). The Hypostyle Hall mimics a primordial papyrus marsh rising from the waters of creation (Nun), celebrating Amun-Ra as the cosmic sun.',
              culturalSignificance: 'The supreme architectural epicenter of ancient Egyptian dynastic legitimacy and astronomical alignment.',
              custodians: 'Supreme Council of Antiquities of Egypt',
              preservationStatus: 'UNESCO World Heritage Site (1979)',
              citations: 'Karnak Epigraphic Survey (University of Chicago), UNESCO Inscription 87',
              imageUrl: 'https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=800&q=80',
              tags: ['karnak', 'egypt', 'hypostyle hall', 'amun-ra', 'unesco world heritage'],
              relatedEntryIds: ['eg-ebers']
            }
          ]
        }
      },
      east_africa: {
        id: 'east_africa',
        name: 'East Africa & Horn (Ethiopia, Kenya, Tanzania)',
        shortName: 'East Africa',
        description: 'Lalibela rock churches, Maasai Eunoto warrior rites, Albizia indigenous medicine, and ancient Swahili coastal chronicles.',
        lat: 9.145,
        lng: 40.4897,
        countries: ['Ethiopia', 'Kenya', 'Tanzania'],
        entries: {
          folklore: [
            {
              id: 'ke-kikuyu',
              title: 'Kikuyu Origin Myth of Mount Kenya (Kĩrĩnyaga)',
              originalName: 'Kĩrĩnyaga / Mũgumo Sacred Tree',
              phonetic: 'Kee-ree-nyah-gah',
              category: 'Folklores & Myths',
              continent: 'Africa',
              region: 'East Africa',
              country: 'Kenya',
              lat: -0.1521,
              lng: 37.3084,
              summary: 'Creation epic of Creator God Ngai providing the fertile valleys around Mount Kenya to first ancestors Gĩkũyũ and Mũmbi beneath the sacred fig tree.',
              detailedText: 'Passed through oral storytelling generations. The Kikuyu pray facing the snow-capped peak of Mount Kenya (Kĩrĩnyaga, Mountain of Brightness), revering the giant wild fig trees (Mũgumo) as natural temples where ancestral spirits dwell.',
              culturalSignificance: 'Governs traditional Kikuyu land ethics, communal farming harmony, and reverence for high mountain watersheds.',
              custodians: 'Kikuyu Council of Elders (Kiama Kia Ma)',
              preservationStatus: 'Living Indigenous Oral Lore',
              citations: 'Jomo Kenyatta, "Facing Mount Kenya" (1938)',
              imageUrl: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=800&q=80',
              tags: ['mount kenya', 'kikuyu', 'creation myth', 'sacred tree', 'kenya'],
              relatedEntryIds: ['et-lalibela']
            }
          ],
          medicine: [
            {
              id: 'ke-maasai-med',
              title: 'Maasai Osupuko: Acacia & Albizia Indigenous Botanical Tonics',
              originalName: 'Ol-kiloriti & Ol-oikar',
              phonetic: 'Ol-kee-loh-ree-tee',
              category: 'Traditional Medicine',
              continent: 'Africa',
              region: 'East Africa',
              country: 'Kenya',
              lat: -1.2921,
              lng: 36.8219,
              summary: 'Traditional pastoralist medicinal bark decoctions used by Maasai Moran warriors and elders for digestive fortitude, malaria defense, and endurance.',
              detailedText: 'Maasai healers boil the inner bark of Acacia nilotica (Ol-kiloriti) and Albizia anthelmintica (Ol-oikar) in fatty bone broths (Motok). Rich in antimicrobial tannins and saponins, it keeps pastoralist communities healthy across arid savanna migrations.',
              remedyOrProtocol: 'Simmer 30g crushed dried Acacia nilotica inner bark in 1 liter rich bone broth or water for 1 hour. Drink 1 cup warm during long foot journeys or seasonal chills.',
              culturalSignificance: 'Inseparable from Maasai survival in semi-arid rangelands and harmonious cattle ecology.',
              custodians: 'Maasai Traditional Healers & Council of Elders',
              preservationStatus: 'Living Pastoralist Ethnobotany',
              citations: 'Timothy Johns et al., "Maasai Ethnobotany and Traditional Food Systems"',
              imageUrl: 'https://images.unsplash.com/photo-1512290900672-1f023023fb27?auto=format&fit=crop&w=800&q=80',
              tags: ['maasai', 'acacia', 'savanna medicine', 'ethnobotany', 'kenya'],
              relatedEntryIds: ['ke-eunoto']
            }
          ],
          traditions: [
            {
              id: 'ke-eunoto',
              title: 'Eunoto: Maasai Warrior Transition Rite of Passage',
              originalName: 'Eunoto Ceremony',
              phonetic: 'Ay-oo-noh-toh',
              category: 'Traditional Culture',
              continent: 'Africa',
              region: 'East Africa',
              country: 'Kenya',
              lat: -1.85,
              lng: 36.78,
              summary: 'UNESCO-inscribed ceremonial rite of passage where young Moran warriors transition into mature elders through ancestral blessings, ochre rituals, and hair shaving by mothers.',
              detailedText: 'Celebrated over several days in a temporary village (Manyatta). Mothers ceremonially shave their sons’ red ochre braided warrior hair, marking their ascension into adulthood, marriage rights, and community governance.',
              culturalSignificance: 'Ensures continuity of Maasai leadership, non-violent civic responsibility, and cultural values.',
              custodians: 'Maasai Community Elders (Loita & Narok)',
              preservationStatus: 'UNESCO List of Intangible Cultural Heritage in Need of Urgent Safeguarding (2018)',
              citations: 'UNESCO Inscription 01390',
              imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
              tags: ['eunoto', 'maasai', 'unesco ich', 'warrior rite', 'rites of passage'],
              relatedEntryIds: ['ke-maasai-med']
            }
          ],
          history: [
            {
              id: 'et-lalibela',
              title: 'Lalibela Rock-Hewn Monolithic Churches',
              originalName: 'ቤተ ጊዮርጊስ (Bete Giyorgis)',
              phonetic: 'Bay-tuh Gee-yor-gees',
              category: 'Regional History',
              continent: 'Africa',
              region: 'East Africa',
              country: 'Ethiopia',
              lat: 12.0319,
              lng: 39.0411,
              summary: '11 medieval monolithic rock-cut churches carved top-down out of monolithic volcanic red scoria under King Lalibela in the 12th century.',
              detailedText: 'Conceived as a "New Jerusalem" in the Ethiopian highlands. The most iconic, Bete Giyorgis (Church of St. George), is carved in a Greek cross plan 12 meters deep without a single block of mortar or scaffolding, connected by subterranean trenches and tunnels.',
              culturalSignificance: 'Active living spiritual pilgrimage center of the Ethiopian Orthodox Tewahedo Church for over 800 years.',
              custodians: 'Ethiopian Orthodox Church Clergy & ARCCH',
              preservationStatus: 'UNESCO World Heritage Site (1978)',
              citations: 'Gädlä Lalibela (Acts of Lalibela Manuscripts), UNESCO Inscription 18',
              imageUrl: 'https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=800&q=80',
              tags: ['lalibela', 'ethiopia', 'bete giyorgis', 'monolithic', 'unesco world heritage'],
              relatedEntryIds: ['ke-kikuyu']
            }
          ]
        }
      },
      southern_africa: {
        id: 'southern_africa',
        name: 'Southern & Central Africa (Zimbabwe, South Africa, Botswana)',
        shortName: 'Southern Africa',
        description: 'San Bushmen celestial trance dancing, Rooibos and Buchu indigenous pharmacology, and Great Zimbabwe granite stone architecture.',
        lat: -20.2675,
        lng: 30.9333,
        countries: ['Zimbabwe', 'South Africa', 'Botswana'],
        entries: {
          folklore: [
            {
              id: 'za-san-mantis',
              title: 'San Bushmen Lore of /Kaggen (The Mantis) & The Celestial Eland',
              originalName: '/Kaggen & The Sacred Eland',
              phonetic: 'Kah-gen and Ee-land',
              category: 'Folklores & Myths',
              continent: 'Africa',
              region: 'Southern Africa',
              country: 'South Africa',
              lat: -29.0,
              lng: 24.0,
              summary: 'Foundational cosmology of the First Peoples of Southern Africa: /Kaggen the trickster-creator who made the moon from an eland shoe and established kinship with nature.',
              detailedText: 'Preserved in 20,000-year-old Drakensberg rock art. The Eland is the most sacred animal whose fat contains spiritual potency (Num). The San paint with eland blood and natural ochre, entering spirit realms through rhythmic dancing.',
              culturalSignificance: 'The oldest continuous philosophical worldview on Earth, emphasizing egalitarianism and sacred animal communion.',
              custodians: '!Xun and Khwe San Elders & Rock Art Keepers',
              preservationStatus: 'Protected Oral and Rock Art Heritage',
              citations: 'Bleek and Lloyd San Oral Records Collection (1870s), UCT Archives',
              imageUrl: 'https://images.unsplash.com/photo-1529963183134-61a90db47eaf?auto=format&fit=crop&w=800&q=80',
              tags: ['san', 'bushmen', 'kaggen', 'eland', 'rock art', 'drakensberg'],
              relatedEntryIds: ['za-rooibos', 'zw-great-zimbabwe']
            }
          ],
          medicine: [
            {
              id: 'za-rooibos',
              title: 'Khoisan Indigenous Rooibos & Buchu Botanical Pharmacopoeia',
              originalName: 'Aspalathus linearis & Agathosma betulina',
              phonetic: 'Roy-boss and Boo-khoo',
              category: 'Traditional Medicine',
              continent: 'Africa',
              region: 'Southern Africa',
              country: 'South Africa',
              lat: -32.1833,
              lng: 19.0,
              summary: 'Indigenous fynbos remedies harvested by Khoisan healers in the Cederberg mountains for antioxidant protection, kidney health, and inflammation.',
              detailedText: 'The indigenous Khoisan bruised the wild needle-like leaves of Rooibos with axes, cured them in the sun to oxidize, and brewed amber caffeine-free infusions rich in aspalathin. Buchu leaves were steeped in vinegar or brandy as a legendary urinary tonic.',
              remedyOrProtocol: 'Steep 1 tablespoon wild cut fermented Rooibos in boiling spring water for 10 minutes. Sip with honey for soothing allergic and gastrointestinal distress.',
              culturalSignificance: 'First recognized indigenous traditional knowledge benefit-sharing agreement between modern industry and the Khoisan Council.',
              custodians: 'National Khoi and San Council of South Africa',
              preservationStatus: 'Protected Geographical Indication & Traditional Knowledge',
              citations: 'Khoisan Traditional Knowledge Register, South African Medical Journal',
              imageUrl: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80',
              tags: ['rooibos', 'buchu', 'khoisan', 'fynbos', 'traditional medicine'],
              relatedEntryIds: ['za-san-mantis']
            }
          ],
          traditions: [
            {
              id: 'za-san-dance',
              title: 'San Healing Trance Dance (Num Tchai)',
              originalName: 'Num Tchai / Giraffe Song',
              phonetic: 'Noom Chye',
              category: 'Traditional Culture',
              continent: 'Africa',
              region: 'Southern Africa',
              country: 'Botswana',
              lat: -21.0,
              lng: 23.0,
              summary: 'Ancestral communal healing ritual where clapping women and dancing healers heat internal spiritual energy (Num) up the spine into transcendent healing state (Kia).',
              detailedText: 'Held around nighttime fires in the Kalahari. Healers dance in circular ruts for hours, entering Kia to lay hands on every community member, drawing out illness, spiritual discord, and anger into the cool night air.',
              culturalSignificance: 'Preserves psychological health, communal reconciliation, and deep collective resilience among the Kalahari San.',
              custodians: 'Ju/’hoansi San Elders of Nyae Nyae & D’kar',
              preservationStatus: 'Living Intangible Cultural Heritage',
              citations: 'Richard Katz, "Boiling Energy: Community Healing among the Kalahari Kung"',
              imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
              tags: ['san dance', 'num tchai', 'kalahari', 'trance healing', 'botswana'],
              relatedEntryIds: ['za-san-mantis']
            }
          ],
          history: [
            {
              id: 'zw-great-zimbabwe',
              title: 'Great Zimbabwe: Medieval Dry-Stone Royal City',
              originalName: 'Dzimba-dza-Mabwe (Houses of Stone)',
              phonetic: 'Jeem-bah jah Mahb-way',
              category: 'Regional History',
              continent: 'Africa',
              region: 'Southern Africa',
              country: 'Zimbabwe',
              lat: -20.2675,
              lng: 30.9333,
              summary: '11th–15th century stone capital of the Kingdom of Zimbabwe, built entirely of granite dry-stone masonry with walls 11 meters high without mortar.',
              detailedText: 'Epicenter of a vast gold, copper, and cattle empire trading with Kilwa, Persia, and Ming China (yielding Chinese celadon sherds). The Conical Tower in the Great Enclosure reflects supreme precision engineering by ancestral Shona master masons.',
              culturalSignificance: 'National namesake and timeless symbol of indigenous African sovereignty and monumental architecture.',
              custodians: 'National Museums and Monuments of Zimbabwe',
              preservationStatus: 'UNESCO World Heritage Site (1986)',
              citations: 'UNESCO Advisory Evaluation 364, Shona Oral Royal Genealogies',
              imageUrl: 'https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=800&q=80',
              tags: ['great zimbabwe', 'shona', 'granite masonry', 'conical tower', 'unesco world heritage'],
              relatedEntryIds: ['za-san-mantis']
            }
          ]
        }
      }
    }
  },
  americas: {
    id: 'americas',
    name: 'Americas',
    flagIcon: '🌎',
    color: '#2A9D8F',
    lat: 19.4326,
    lng: -99.1332,
    zoomLevel: 3,
    overview: 'From Arctic tundra to Andean highlands: Popol Vuh Maya creation epics, Pachamama Ayni reciprocity, Navajo Juniper healing, and Machu Picchu astronomical stonework.',
    regions: {
      mesoamerica: {
        id: 'mesoamerica',
        name: 'Mesoamerica & Caribbean (Mexico, Guatemala, Maya Lands)',
        shortName: 'Mesoamerica',
        description: 'Popol Vuh creation epic, Temazcal volcanic steam medicine, Día de los Muertos ancestor trails, and Teotihuacan pyramids.',
        lat: 19.4326,
        lng: -99.1332,
        countries: ['Mexico', 'Guatemala', 'Belize'],
        entries: {
          folklore: [
            {
              id: 'gt-popol-vuh',
              title: 'Popol Vuh: Sacred Mayan Book of the Dawn of Life',
              originalName: 'Popol Wuj (Book of the Council)',
              phonetic: 'Poh-pohl Vooh',
              category: 'Folklores & Myths',
              continent: 'Americas',
              region: 'Mesoamerica',
              country: 'Guatemala',
              lat: 14.8347,
              lng: -91.5181,
              summary: 'The master creation epic of the K’iche’ Maya: Hero Twins Hunahpu and Xbalanque descending to the underworld Xibalba and creating humans from maize.',
              detailedText: 'Preserved by K’iche’ nobles in Chichicastenango. The gods Tepeu and Gucumatz attempted creation three times with clay and wood before fashioning true human beings out of ground yellow and white corn (maize) mixed with water, establishing humanity’s kinship with corn agriculture.',
              culturalSignificance: 'The supreme literary work of the Americas, preserving indigenous Mayan astronomy, ethics, and theology.',
              custodians: 'K’iche’ Mayan Elders & National Library of Guatemala',
              preservationStatus: 'National Cultural Monument & UNESCO Memory of the World',
              citations: 'Popol Vuh Manuscript of Father Francisco Ximénez (1701), Newberry Library',
              imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
              tags: ['popol vuh', 'maya', 'kiche', 'creation epic', 'guatemala'],
              relatedEntryIds: ['mx-temazcal', 'mx-teotihuacan']
            }
          ],
          medicine: [
            {
              id: 'mx-temazcal',
              title: 'Temazcalli Volcanic Steam & Copal Cacao Medicine',
              originalName: 'Temazcalli & Kakaw',
              phonetic: 'Teh-mahs-kahl and Kah-kow',
              category: 'Traditional Medicine',
              continent: 'Americas',
              region: 'Mesoamerica',
              country: 'Mexico',
              lat: 17.0732,
              lng: -96.7266,
              summary: 'Ancient Mesoamerican dome steam bath using volcanic grandfather stones (Abuelitas), copal tree resin smoke, and medicinal rosemary infusions for systemic cleansing.',
              detailedText: 'Represents the womb of Mother Earth (Tonantzin). Curanderas splash herbal decoctions of pericón and rosemary on red-hot volcanic stones, guiding participants through thermal sweating and prayer, followed by unrefined stone-ground cacao for cardiovascular vitality.',
              remedyOrProtocol: 'Enter the adobe dome; inhale aromatic copal and rosemary steam for 45 minutes while chanting. Conclude with cool spring water splash and warm bitter cacao with wild chili.',
              culturalSignificance: 'Central to Zapotec and Maya postpartum recovery, joint inflammation therapy, and spiritual renewal.',
              custodians: 'Zapotec & Maya Curandera Guilds of Oaxaca and Yucatan',
              preservationStatus: 'Living Ancestral Healing Tradition',
              citations: 'Florentine Codex (Bernardino de Sahagún, 1577 CE), Badianus Herbal Manuscript',
              imageUrl: 'https://images.unsplash.com/photo-1512290900672-1f023023fb27?auto=format&fit=crop&w=800&q=80',
              tags: ['temazcal', 'cacao', 'copal', 'mexico', 'curandera', 'mesoamerica'],
              relatedEntryIds: ['gt-popol-vuh']
            }
          ],
          traditions: [
            {
              id: 'mx-diadelosmuertos',
              title: 'Día de los Muertos: Indigenous Ancestor Remembrances & Cempasúchil',
              originalName: 'Día de los Muertos (Miccailhuitl)',
              phonetic: 'Dee-ah deh lohs Mwer-tohs',
              category: 'Traditional Culture',
              continent: 'Americas',
              region: 'Mesoamerica',
              country: 'Mexico',
              lat: 19.5,
              lng: -101.6,
              summary: 'UNESCO-inscribed living celebration where families welcome returning souls of loved ones with luminous orange marigold (Cempasúchil) pathways, Copal smoke, and Pan de Muerto.',
              detailedText: 'Synthesizes 3,000-year-old Aztec rituals honoring Mictecacihuatl (Queen of the Underworld) with syncretic All Souls celebrations. Ofrenda altars feature water for thirsty souls, salt for purification, candles for light, and favorite foods.',
              culturalSignificance: 'Transforms human grief into joyful family celebration, viewing death not as an end but as an organic continuation of life.',
              custodians: 'Purépecha, Nahua, and Zapotec Indigenous Communities',
              preservationStatus: 'UNESCO Representative List of Intangible Cultural Heritage (2008)',
              citations: 'UNESCO Inscription 00054, Aztec Florentine Codex',
              imageUrl: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80',
              tags: ['dia de los muertos', 'cempasuchil', 'unesco ich', 'ofrenda', 'mexico'],
              relatedEntryIds: ['mx-temazcal']
            }
          ],
          history: [
            {
              id: 'mx-teotihuacan',
              title: 'Teotihuacan: City of the Gods & Pyramid of the Sun',
              originalName: 'Teōtīhuacān (Place Where Gods Were Born)',
              phonetic: 'Tay-oh-tee-wah-kahn',
              category: 'Regional History',
              continent: 'Americas',
              region: 'Mesoamerica',
              country: 'Mexico',
              lat: 19.6925,
              lng: -98.8438,
              summary: 'Vast pre-Columbian metropolis founded in 100 BCE, aligned along the 4km Avenue of the Dead with the colossal Pyramids of the Sun and Moon.',
              detailedText: 'Home to 125,000 people at its peak, with advanced obsidian tool workshops and multi-family apartment compounds. The Pyramid of the Sun stands 65 meters high, constructed with 1.1 million cubic meters of adobe and stone aligned to solar equinoxes.',
              culturalSignificance: 'Revered by later Aztecs as the sacred birthplace of the Fifth Sun and cosmic time.',
              custodians: 'National Institute of Anthropology and History (INAH)',
              preservationStatus: 'UNESCO World Heritage Site (1987)',
              citations: 'INAH Archaeological Reports, UNESCO Inscription 414',
              imageUrl: 'https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=800&q=80',
              tags: ['teotihuacan', 'pyramid of the sun', 'mexico', 'aztec', 'unesco world heritage'],
              relatedEntryIds: ['gt-popol-vuh']
            }
          ]
        }
      },
      andean: {
        id: 'andean',
        name: 'Andean South America (Peru, Bolivia, Ecuador)',
        shortName: 'Andean South America',
        description: 'Pachamama Pago a la Tierra, Andean Maca & Quinine medicine, Q’ero Paqo shamans, and Machu Picchu granite citadel.',
        lat: -13.1631,
        lng: -72.545,
        countries: ['Peru', 'Bolivia', 'Ecuador'],
        entries: {
          folklore: [
            {
              id: 'pe-titicaca',
              title: 'Inca Creation Lore: Lake Titicaca & The Sun Island',
              originalName: 'Manco Cápac & Mama Ocllo',
              phonetic: 'Mahn-koh Kah-pahk',
              category: 'Folklores & Myths',
              continent: 'Americas',
              region: 'Andean South America',
              country: 'Peru',
              lat: -15.9254,
              lng: -69.3354,
              summary: 'Incan genesis epic where Sun God Inti sends his divine children from the sacred waters of Lake Titicaca with a golden staff to establish the empire at Cusco.',
              detailedText: 'Recorded by Inca Garcilaso de la Vega. Emerging from the Island of the Sun (Isla del Sol), Manco Cápac teaches men agriculture and metallurgy, while Mama Ocllo teaches women textile weaving and herbal medicine, establishing Tawantinsuyu.',
              culturalSignificance: 'Foundation of Quechua and Aymara identity, sacred mountain worship (Apus), and solar calendar governance.',
              custodians: 'Quechua & Aymara Council of Elders',
              preservationStatus: 'Classical Andean Oral Lore',
              citations: 'Inca Garcilaso de la Vega, "Royal Commentaries of the Incas" (1609)',
              imageUrl: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=800&q=80',
              tags: ['lake titicaca', 'manco capac', 'inca', 'andes', 'quechua lore'],
              relatedEntryIds: ['pe-pachamama', 'pe-machu-picchu']
            }
          ],
          medicine: [
            {
              id: 'pe-maca',
              title: 'High-Altitude Andean Maca & Cinchona Bark Medicine',
              originalName: 'Maca (Lepidium meyenii) & Quina',
              phonetic: 'Mah-kah and Kee-nah',
              category: 'Traditional Medicine',
              continent: 'Americas',
              region: 'Andean South America',
              country: 'Peru',
              lat: -11.0,
              lng: -76.0,
              summary: 'Ancient adaptogenic root cultivated at 4,000m on the Junín Plateau for oxygenation and stamina, paired with indigenous Cinchona bark (the world original quinine source).',
              detailedText: 'Sustained Inca mountain armies and runners (Chasquis). Maca contains glucosinolates and macamides that combat hypoxia, fatigue, and endocrine exhaustion under extreme high-altitude UV radiation.',
              remedyOrProtocol: 'Simmer sun-dried black or red maca root powder with cinnamon in spring water for 20 minutes. Consume 1-2 tablespoons daily in the morning.',
              culturalSignificance: 'Regarded by Quechua farmers as a sacred gift from Mother Earth for high-altitude survival.',
              custodians: 'Quechua Farmers of the Bombon Plateau',
              preservationStatus: 'Protected Ancestral Genetic Heritage of Peru',
              citations: 'Father Bernabé Cobo, "History of the New World" (1653)',
              imageUrl: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80',
              tags: ['maca', 'cinchona', 'peru', 'andes', 'adaptogen', 'hypoxia'],
              relatedEntryIds: ['pe-pachamama']
            }
          ],
          traditions: [
            {
              id: 'pe-pachamama',
              title: 'Pachamama Pago a la Tierra: Sacred Earth Offering Rites',
              originalName: 'Haywarikuy (Pago a la Tierra)',
              phonetic: 'Pah-chah-mah-mah and Eye-nee',
              category: 'Traditional Culture',
              continent: 'Americas',
              region: 'Andean South America',
              country: 'Peru',
              lat: -13.5319,
              lng: -71.9675,
              summary: 'Sacred Quechua offering ceremony returning seeds, flowers, unrefined sugar, and coca leaves to Mother Earth in gratitude based on Ayni (reciprocity).',
              detailedText: 'Conducted by Paqo shamans (Q’ero Nation). Healers assemble the Kintu (three perfect coca leaves held like a fan), blow their sacred breath (Phukuy) toward the mountain Apus (Ausangate, Salkantay), and bury the offering wrapped in llama wool in the mountain soil.',
              culturalSignificance: 'Defines the pan-Andean principle of Ayni: "Today for you, tomorrow for me" in harmony with nature.',
              custodians: 'Q’ero Nation Paqo Elders & Quechua Communities',
              preservationStatus: 'National Cultural Heritage of Peru',
              citations: 'Father Bernabé Cobo, History of the Inca Empire (1653), Q’ero Oral Corpus',
              imageUrl: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=800&q=80',
              tags: ['pachamama', 'ayni', 'quechua', 'coca leaves', 'andes', 'qero'],
              relatedEntryIds: ['pe-titicaca']
            }
          ],
          history: [
            {
              id: 'pe-machu-picchu',
              title: 'Machu Picchu: Incan Granite Citadel & Solar Astronomical Estate',
              originalName: 'Machu Pikchu (Old Peak)',
              phonetic: 'Mah-choo Peek-choo',
              category: 'Regional History',
              continent: 'Americas',
              region: 'Andean South America',
              country: 'Peru',
              lat: -13.1631,
              lng: -72.545,
              summary: '15th-century mountain estate built under Inca Emperor Pachacuti from mortarless polished dry-stone ashlar masonry aligned to solstices.',
              detailedText: 'Perched 2,430 meters above the Urubamba River canyon. Features the Intihuatana hitching stone of the sun, Temple of the Sun (Torreón), and 700 agricultural terraces with advanced subterranean stone drainage that prevents landslides.',
              culturalSignificance: 'Supreme architectural embodiment of Incan cosmological harmony, engineering, and astronomical alignment.',
              custodians: 'Ministry of Culture of Peru & SERNANP',
              preservationStatus: 'UNESCO World Heritage Site (1983)',
              citations: 'UNESCO Advisory Evaluation, Hiram Bingham Excavation Records',
              imageUrl: 'https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=800&q=80',
              tags: ['machu picchu', 'inca', 'ashlar masonry', 'intihuatana', 'unesco world heritage'],
              relatedEntryIds: ['pe-pachamama']
            }
          ]
        }
      },
      north_america_indigenous: {
        id: 'north_america_indigenous',
        name: 'North America & Arctic (Turtle Island Nations)',
        shortName: 'North America Indigenous',
        description: 'Anishinaabe Spider Woman dreamcatcher, Navajo Juniper ash & piñon salve, Haudenosaunee Great Law of Peace, and Cahokia Mounds.',
        lat: 46.5,
        lng: -89.0,
        countries: ['United States (Indigenous Nations)', 'Canada (First Nations)', 'Greenland'],
        entries: {
          folklore: [
            {
              id: 'na-spider-woman',
              title: 'Spider Woman (Asibikaashi) & The Sacred Dreamcatcher Lore',
              originalName: 'Asibikaashi (Spider Woman)',
              phonetic: 'Ah-see-bee-kah-shee',
              category: 'Folklores & Myths',
              continent: 'Americas',
              region: 'North America Indigenous',
              country: 'Native America',
              lat: 46.5,
              lng: -89.0,
              summary: 'Sacred Ojibwe (Anishinaabe) oral lore of Spider Woman who protected infant dreams, inspiring clan mothers to weave red willow hoops with single dewdrop beads.',
              detailedText: 'As the Anishinaabe nation spread across North America, Asibikaashi could no longer reach every cradleboard before sunrise. She taught grandmothers how to weave hoops from red willow and sinew, capturing bad dreams in the web to evaporate in morning light while letting good dreams slide down the feather.',
              culturalSignificance: 'Profound symbol of maternal spiritual protection, infant sacredness, and indigenous sacred geometry.',
              custodians: 'Anishinaabe Clan Mothers & Ojibwe Elders',
              preservationStatus: 'Living Indigenous Oral Lore',
              citations: 'Frances Densmore, "Chippewa Customs" (Smithsonian Bureau of American Ethnology, 1929)',
              imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
              tags: ['dreamcatcher', 'ojibwe', 'spider woman', 'anishinaabe', 'oral lore'],
              relatedEntryIds: ['na-juniper-salve']
            }
          ],
          medicine: [
            {
              id: 'na-juniper-salve',
              title: 'Diné (Navajo) Juniper Ash & Piñon Healing Salve',
              originalName: 'Gad (Juniper) & Cha’oł (Piñon)',
              phonetic: 'Gah-d and Cha-olh',
              category: 'Traditional Medicine',
              continent: 'Americas',
              region: 'North America Indigenous',
              country: 'Native America',
              lat: 36.0,
              lng: -109.5,
              summary: 'Ceremonial application of Juniper bough ash for bioavailable calcium and wild Piñon pine resin salve for wound sealing and walking in beauty (Hózhó).',
              detailedText: 'Diné grandmothers burn seasoned juniper boughs into silky grey-white ash, stirring it into blue cornmeal (Tł’oohchin) to unlock calcium. Wild piñon tree sap is gently heated with plant oils to create a resinous antibacterial salve.',
              remedyOrProtocol: 'Melt 20g clean piñon resin in warm sunflower or jojoba oil, strain, and let cool into a solid balm for skin abrasions and respiratory chest rubs.',
              culturalSignificance: 'Maintains Hózhó (harmony, balance, and health) across the four sacred mountains of Diné Bikéyah.',
              custodians: 'Diné Traditional Healers & Grandmothers',
              preservationStatus: 'Living Traditional Knowledge System',
              citations: 'Charlotte Frisbie, "Navajo Medicine Bundles", Diné Ethnobotanical Archives',
              imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
              tags: ['navajo', 'juniper', 'pinon', 'hozho', 'traditional medicine', 'dine'],
              relatedEntryIds: ['na-spider-woman']
            }
          ],
          traditions: [
            {
              id: 'na-haudenosaunee',
              title: 'Haudenosaunee Great Law of Peace (Gayanashagowa)',
              originalName: 'Gayanashagowa (Great Law of Peace)',
              phonetic: 'Gah-yah-nah-shah-goh-wah',
              category: 'Traditional Culture',
              continent: 'Americas',
              region: 'North America Indigenous',
              country: 'Native America',
              lat: 43.0,
              lng: -76.0,
              summary: 'Ancestral constitution of the Iroquois Confederacy, transmitted on woven wampum belts, founding participatory democracy and 7th-generation sustainability.',
              detailedText: 'Established by the Great Peacemaker and Jigonhsasee (Mother of Nations). Unites six sovereign nations (Mohawk, Oneida, Onondaga, Cayuga, Seneca, Tuscarora) under a unicameral council where clan mothers hold veto power and all decisions require consideration of the next 7 generations.',
              culturalSignificance: 'World’s oldest living participatory democracy, recognized by the US Congress (H.Con.Res. 331) as a direct influence on the US Constitution.',
              custodians: 'Haudenosaunee Grand Council of Chiefs & Clan Mothers',
              preservationStatus: 'Living Indigenous Constitutional Heritage',
              citations: 'US Congressional Resolution 331 (1988), Haudenosaunee Wampum Belts',
              imageUrl: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=800&q=80',
              tags: ['haudenosaunee', 'great law of peace', 'wampum', 'democracy', 'clan mothers'],
              relatedEntryIds: ['na-spider-woman']
            }
          ],
          history: [
            {
              id: 'na-cahokia',
              title: 'Cahokia Mounds: Pre-Columbian Mississippian City (Monks Mound)',
              originalName: 'Cahokia Mounds',
              phonetic: 'Cah-hoh-kee-uh',
              category: 'Regional History',
              continent: 'Americas',
              region: 'North America Indigenous',
              country: 'Native America',
              lat: 38.6551,
              lng: -90.0617,
              summary: 'The largest pre-Columbian earthen city north of Mexico, featuring Monks Mound—a 30-meter-high earthen pyramid with a base larger than the Great Pyramid of Giza.',
              detailedText: 'Flourished around 1050–1200 CE with a population exceeding contemporary London. The site includes "Woodhenge" solar calendars, extensive plazas, and sophisticated flood engineering.',
              culturalSignificance: 'Monumental testimony to ancient North American urban planning and astronomical geometry.',
              custodians: 'Illinois Historic Preservation Division',
              preservationStatus: 'UNESCO World Heritage Site (1982)',
              citations: 'Timothy Pauketat, "Cahokia: Ancient America\'s Great City on the Mississippi"',
              imageUrl: 'https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=800&q=80',
              tags: ['cahokia', 'mississippian', 'monks mound', 'earthwork', 'unesco world heritage'],
              relatedEntryIds: ['na-haudenosaunee']
            }
          ]
        }
      }
    }
  },
  europe: {
    id: 'europe',
    name: 'Europe',
    flagIcon: '🏰',
    color: '#457B9D',
    lat: 54.526,
    lng: 15.2551,
    zoomLevel: 3,
    overview: 'Mediterranean classical philosophy, Celtic Otherworld lore, Nordic Yggdrasil world ash tree cosmology, and Arctic Sami Yoik nature chanting.',
    regions: {
      mediterranean: {
        id: 'mediterranean',
        name: 'Mediterranean & Southern Europe (Greece, Italy, Spain)',
        shortName: 'Mediterranean',
        description: 'Homeric Odyssey rhapsodies, Hippocratic Willow Bark medicine, Eleusinian mysteries, and the Parthenon of Athens.',
        lat: 39.0742,
        lng: 21.8243,
        countries: ['Greece', 'Italy', 'Spain'],
        entries: {
          folklore: [
            {
              id: 'gr-odyssey',
              title: 'The Song of the Sirens & Homeric Oral Epics',
              originalName: 'Ὀδύσσεια (Odysseia)',
              phonetic: 'Oh-dees-seh-ah',
              category: 'Folklores & Myths',
              continent: 'Europe',
              region: 'Mediterranean',
              country: 'Greece',
              lat: 38.3667,
              lng: 20.7167,
              summary: 'The rhapsodic oral epic of Odysseus having his sailors plug their ears with beeswax while tying himself to the ship mast to hear the enchanting wisdom song of the Sirens.',
              detailedText: 'Composed around 750 BCE and sung by wandering bards (aoidoi) across ancient Mediterranean amphitheatres in dactylic hexameter meter. The Sirens promise all-knowing wisdom of the past and future.',
              culturalSignificance: 'Foundational allegory for human intellectual hunger, self-restraint against deadly temptation, and the origins of Western oral literature.',
              custodians: 'Hellenic Classical Philologists & World Literature Academies',
              preservationStatus: 'World Epic Literary Heritage',
              citations: 'Homer, Odyssey Book XII (Lines 165–200)',
              imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
              tags: ['homer', 'odyssey', 'greece', 'sirens', 'epic poetry'],
              relatedEntryIds: ['gr-willow-bark', 'gr-parthenon']
            }
          ],
          medicine: [
            {
              id: 'gr-willow-bark',
              title: 'Hippocratic Willow Bark & Wild Thyme Infusion',
              originalName: 'Ιτέα & Θυμάρι (Itea & Thymari)',
              phonetic: 'Ee-teh-ah and Thee-mah-ree',
              category: 'Traditional Medicine',
              continent: 'Europe',
              region: 'Mediterranean',
              country: 'Greece',
              lat: 37.5,
              lng: 22.3,
              summary: 'Classical Hellenic decoction using white willow bark (Salix alba) rich in natural salicin, simmered with wild mountain thyme for joint aches and fevers.',
              detailedText: 'Documented in the Hippocratic Corpus (400 BCE) and Dioscorides’ De Materia Medica. Greek physicians at the Asclepieion healing sanatoriums brewed the bitter inner bark for childbearing pain and inflammatory fevers, providing the direct botanical origin of modern aspirin.',
              remedyOrProtocol: 'Simmer 1 tablespoon shredded white willow bark in 350ml water for 15 minutes. Add 1 teaspoon wild Greek mountain thyme in the last 2 minutes. Strain and sweeten with thyme honey.',
              culturalSignificance: 'Foundational cornerstone of Mediterranean Asclepieion sanatorium medicine.',
              custodians: 'Greek Ethnobotanical Preservers & University of Athens',
              preservationStatus: 'Classical European Herbal Formulary',
              citations: 'Hippocratic Corpus (De Morbis Mulierum), Dioscorides De Materia Medica',
              imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
              tags: ['willow bark', 'hippocrates', 'greece', 'salicin', 'herbal tea'],
              relatedEntryIds: ['gr-odyssey']
            }
          ],
          traditions: [
            {
              id: 'es-castells',
              title: 'Castells: Human Towers of Catalonia',
              originalName: 'Castells de Catalunya',
              phonetic: 'Kah-stells',
              category: 'Traditional Culture',
              continent: 'Europe',
              region: 'Mediterranean',
              country: 'Spain',
              lat: 41.3851,
              lng: 2.1734,
              summary: 'UNESCO-inscribed living Catalan tradition of constructing towering multi-tier human pyramids up to ten levels high in town squares to traditional Gralla music.',
              detailedText: 'Practiced since the 18th century in Valls and Tarragona. Hundreds of townspeople form the massive base (Pinya), upon which athletic climbers build the trunk (Tronc), crowned by a young child (Enxaneta) raising an arm at the summit.',
              culturalSignificance: 'Exemplifies Catalan civic motto: "Strength, balance, courage, and sanity" (Força, equilibri, valor i seny).',
              custodians: 'Castellers Guilds of Catalonia',
              preservationStatus: 'UNESCO Representative List of Intangible Cultural Heritage (2010)',
              citations: 'UNESCO Inscription 00364',
              imageUrl: 'https://images.unsplash.com/photo-1528164344705-475426879c0d?auto=format&fit=crop&w=800&q=80',
              tags: ['castells', 'catalonia', 'spain', 'unesco ich', 'human towers'],
              relatedEntryIds: ['gr-parthenon']
            }
          ],
          history: [
            {
              id: 'gr-parthenon',
              title: 'The Parthenon of Athens: Classical Doric Masterpiece',
              originalName: 'Παρθενών (Parthenon)',
              phonetic: 'Par-theh-non',
              category: 'Regional History',
              continent: 'Europe',
              region: 'Mediterranean',
              country: 'Greece',
              lat: 37.9715,
              lng: 23.7266,
              summary: '5th-century BCE temple dedicated to Goddess Athena Parthenos, constructed from Pentelic marble incorporating subtle optical illusions (Entasis).',
              detailedText: 'Designed by architects Ictinus and Callicrates under Pericles, with sculptural friezes by Phidias. Features no straight lines: columns lean slightly inward and the floor curves upward to appear mathematically flawless to the human eye.',
              culturalSignificance: 'Universal symbol of classical democracy, philosophy, and architectural geometry.',
              custodians: 'Hellenic Ministry of Culture and Sports',
              preservationStatus: 'UNESCO World Heritage Site (1987)',
              citations: 'Plutarch "Life of Pericles", UNESCO Acropolis Inscription 404',
              imageUrl: 'https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=800&q=80',
              tags: ['parthenon', 'athens', 'acropolis', 'doric', 'unesco world heritage'],
              relatedEntryIds: ['gr-odyssey']
            }
          ]
        }
      },
      celtic_nordic: {
        id: 'celtic_nordic',
        name: 'Celtic, Western & Nordic Europe (Ireland, Norway, Finland, Scotland)',
        shortName: 'Celtic & Nordic Europe',
        description: 'Tuatha Dé Danann fairy mounds, Yggdrasil Norse world tree, Celtic Hawthorn heart tonics, and Subarctic Chaga elixirs.',
        lat: 53.1424,
        lng: -7.6921,
        countries: ['Ireland', 'Norway', 'Finland', 'Scotland'],
        entries: {
          folklore: [
            {
              id: 'ie-tuatha',
              title: 'Tuatha Dé Danann & The Hollow Hills (Sídhe) of Tír na nÓg',
              originalName: 'Tuatha Dé Danann (People of Goddess Danu)',
              phonetic: 'Too-ha Day Dah-nan',
              category: 'Folklores & Myths',
              continent: 'Europe',
              region: 'Celtic, Western & Nordic Europe',
              country: 'Ireland',
              lat: 53.58,
              lng: -6.61,
              summary: 'Mythological race of god-like poets, druids, and healers who ruled ancient Ireland with four magical treasures before retreating into fairy mounds.',
              detailedText: 'Documented in the 11th-century Book of Invasions (Lebor Gabála Érenn). Master wielders of the Stone of Destiny (Lia Fáil), Spear of Lugh, Sword of Nuada, and Cauldron of the Dagda. When defeated by the mortal Milesians, they chose to reside beneath the emerald hills (Sídhe) in eternal youth (Tír na nÓg).',
              culturalSignificance: 'Forms the foundational root of Irish storytelling, Samhain (Halloween) hearth gatherings, and fairy tree folklore.',
              custodians: 'Celtic Bardic Keepers & National Folklore Collection UCD',
              preservationStatus: 'National Mythological Heritage of Ireland',
              citations: 'Lebor Gabála Érenn (Book of Invasions), Royal Irish Academy Manuscripts',
              imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
              tags: ['tuatha de danann', 'celtic', 'ireland', 'fairy mounds', 'samhain'],
              relatedEntryIds: ['ie-hawthorn', 'no-yggdrasil']
            },
            {
              id: 'no-yggdrasil',
              title: 'Yggdrasil: The World Ash Tree & Well of Urd',
              originalName: 'Yggdrasill & Urðarbrunnr',
              phonetic: 'Igg-drah-sill and Oor-dar-broon',
              category: 'Folklores & Myths',
              continent: 'Europe',
              region: 'Celtic, Western & Nordic Europe',
              country: 'Norway',
              lat: 60.0,
              lng: 6.5,
              summary: 'Cosmic Norse ash tree connecting the nine realms, watered daily from the sacred Well of Urd by the three Norn maidens of fate.',
              detailedText: 'Preserved in the Poetic Edda (Völuspá). Yggdrasil represents an interconnected living ecological web connecting subterranean roots (Nidhoggr the dragon), earthly human settlements (Midgard), and celestial eagle branches, surviving even the cataclysm of Ragnarok.',
              culturalSignificance: 'Norse philosophical framework for cosmic interconnectedness, fate, and ecological resilience.',
              custodians: 'Old Norse Mythologists & Nordic Skaldic Keepers',
              preservationStatus: 'Classical Eddic Epic Heritage',
              citations: 'Poetic Edda (Völuspá & Grímnismál, Codex Regius c. 1270 CE)',
              imageUrl: 'https://images.unsplash.com/photo-1528164344705-475426879c0d?auto=format&fit=crop&w=800&q=80',
              tags: ['yggdrasil', 'norse', 'poetic edda', 'viking lore', 'world tree'],
              relatedEntryIds: ['no-chaga']
            }
          ],
          medicine: [
            {
              id: 'ie-hawthorn',
              title: 'Celtic Hawthorn (Sceach Gheal) Berry & Blossom Heart Tonic',
              originalName: 'Sceach Gheal (Crataegus monogyna)',
              phonetic: 'Skee-akh Gyuhl',
              category: 'Traditional Medicine',
              continent: 'Europe',
              region: 'Celtic, Western & Nordic Europe',
              country: 'Ireland',
              lat: 53.0,
              lng: -9.0,
              summary: 'Sacred Celtic cardiac tonic made from spring hawthorn blossoms and autumn red haws to support cardiovascular elasticity and emotional soothing.',
              detailedText: 'In Celtic lore, the Hawthorn is the Fairy Tree guarding portals between worlds. Village herbalists infused the ruby haws and white flowers in brandy or heather honey, rich in oligomeric proanthocyanidins and bioflavonoids for gentle arterial relaxation.',
              remedyOrProtocol: 'Simmer 2 cups of ripe hawthorn berries with 1 cinnamon stick in pure water for 30 minutes. Mash, strain, and blend with heather honey. Sip 1 tablespoon daily.',
              culturalSignificance: 'Solitary fairy hawthorns in hedgerows are fiercely protected by Irish farmers to this day.',
              custodians: 'Irish Folk Medicine Preservers & National Herbarium',
              preservationStatus: 'Living Country Lore Heritage',
              citations: 'Lady Wilde, "Ancient Legends and Charms of Ireland" (1887)',
              imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
              tags: ['hawthorn', 'celtic', 'ireland', 'fairy tree', 'cardiovascular'],
              relatedEntryIds: ['ie-tuatha']
            },
            {
              id: 'no-chaga',
              title: 'Arctic Birch Chaga & Angelica Root Elixir',
              originalName: 'Kivikääpä & Kvanne (Angelica archangelica)',
              phonetic: 'Kvah-neh and Chah-gah',
              category: 'Traditional Medicine',
              continent: 'Europe',
              region: 'Celtic, Western & Nordic Europe',
              country: 'Norway',
              lat: 69.6492,
              lng: 18.9553,
              summary: 'Subarctic wild mushroom decoction harvested from birch trunks, slow-simmered with wild Angelica root for immune fortitude during polar nights.',
              detailedText: 'Used by Sami reindeer herders and Norse coastal dwellers to prevent winter infections. Angelica was so revered in Norse law that stealing it from garden patches was penalized with heavy fines in the 10th-century Gulathing Code.',
              remedyOrProtocol: 'Slow-simmer 15g wild chaga chunks with crushed angelica root in spring water for 4 hours. Sip dark amber tea with wild berry honey.',
              culturalSignificance: 'Essential Arctic survival medicine against severe winter cold.',
              custodians: 'Sami Ethnobotanists & Nordic Foragers Guild',
              preservationStatus: 'Protected Nordic Foraging Tradition',
              citations: 'Gulathing Law Code (c. 900 CE), Sami Oral Herbal Records',
              imageUrl: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&w=800&q=80',
              tags: ['chaga', 'angelica', 'norway', 'sami', 'arctic medicine'],
              relatedEntryIds: ['no-yggdrasil']
            }
          ],
          traditions: [
            {
              id: 'no-sami-yoik',
              title: 'Sami Yoik: Nature Chanting & Reindeer Kinship',
              originalName: 'Juoiggus / Yoik',
              phonetic: 'Yoyk',
              category: 'Traditional Culture',
              continent: 'Europe',
              region: 'Celtic, Western & Nordic Europe',
              country: 'Norway',
              lat: 69.0,
              lng: 23.0,
              summary: 'UNESCO-recognized vocal tradition of the indigenous Sami people, capturing the living essence of a person, animal, or landscape through evocative acoustic vocalizations.',
              detailedText: 'One of the oldest continuous song traditions in Europe. A Yoik does not sing "about" something; it "yoiks" the subject into presence, forging a direct acoustic bridge to mountain winds, wild reindeer herds, and ancestors.',
              culturalSignificance: 'Spiritual core of Sami identity and ecological kinship across the Arctic Sápmi tundra.',
              custodians: 'Sami Parliament & Council of Elders',
              preservationStatus: 'Living Indigenous Oral Heritage',
              citations: 'Sami Cultural Heritage Archives (Kautokeino), UNESCO ICH Registers',
              imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
              tags: ['yoik', 'sami', 'sapmi', 'arctic', 'vocal tradition'],
              relatedEntryIds: ['no-chaga']
            }
          ],
          history: [
            {
              id: 'ie-newgrange',
              title: 'Newgrange: 5,200-Year-Old Megalithic Solar Passage Tomb',
              originalName: 'Brú na Bóinne (Newgrange)',
              phonetic: 'Broo nah Boy-nyuh',
              category: 'Regional History',
              continent: 'Europe',
              region: 'Celtic, Western & Nordic Europe',
              country: 'Ireland',
              lat: 53.6947,
              lng: -6.4754,
              summary: 'Older than the Great Pyramids of Giza and Stonehenge: a 5,200-year-old circular stone mound with a roof-box precisely aligned to illuminate the inner chamber on the Winter Solstice.',
              detailedText: 'Constructed around 3200 BCE by Neolithic astronomers in the Boyne Valley. Contains 200,000 tonnes of river stone and white quartz, decorated with megalithic triskele triple-spiral stone carvings.',
              culturalSignificance: 'Supreme Neolithic architectural masterwork celebrating cosmic rebirth at the darkest day of the year.',
              custodians: 'Office of Public Works (OPW) of Ireland',
              preservationStatus: 'UNESCO World Heritage Site (1993)',
              citations: 'Michael J. O’Kelly, "Newgrange: Archaeology, Art and Legend" (1982)',
              imageUrl: 'https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=800&q=80',
              tags: ['newgrange', 'bru na boinne', 'neolithic', 'winter solstice', 'unesco world heritage'],
              relatedEntryIds: ['ie-tuatha']
            }
          ]
        }
      }
    }
  },
  oceania: {
    id: 'oceania',
    name: 'Oceania',
    flagIcon: '🌊',
    color: '#81B29A',
    lat: -25.2744,
    lng: 133.7751,
    zoomLevel: 3,
    overview: '60,000-year-old Dreamtime songlines of Indigenous Australia, Bundjalung Melaleuca tea tree pools, Māori Haka and Rongoā rākau, and Nan Madol megalithic city.',
    regions: {
      australia_indigenous: {
        id: 'australia_indigenous',
        name: 'Indigenous Australia (Dreamtime Songlines & Bush Medicine)',
        shortName: 'Indigenous Australia',
        description: 'Rainbow Serpent Dreamtime creation songlines, Bundjalung Melaleuca pools, Didgeridoo ceremony, and Kakadu rock art galleries.',
        lat: -12.5,
        lng: 132.8,
        countries: ['Australia (First Nations)'],
        entries: {
          folklore: [
            {
              id: 'au-rainbow-serpent',
              title: 'The Tale of the Rainbow Serpent (Ngalyod) & Water Gorges',
              originalName: 'Ngalyod (The Rainbow Serpent)',
              phonetic: 'Ngal-yod Rain-boh Sur-pent',
              category: 'Folklores & Myths',
              continent: 'Oceania',
              region: 'Indigenous Australia',
              country: 'Australia',
              lat: -12.5,
              lng: 132.8,
              summary: 'Foundational Aboriginal Dreamtime (Jukurrpa) creator who carved river gorges, filled billabongs, and established seasonal water custodianship law.',
              detailedText: 'Passed through 60,000-year-old oral songlines across Arnhem Land and Kakadu. The colossal serpent moved beneath the red earth, creating valleys, rock waterholes, and seasonal monsoon rains. Traditional law dictates never polluting pristine spring heads and singing respect songs before approaching secluded waterholes.',
              culturalSignificance: 'Central to Indigenous Australian environmental governance, kinship law, and rock art ceremonial sanctuaries.',
              custodians: 'Bininj / Mungguy Traditional Custodians of Kakadu',
              preservationStatus: 'Living Oral Tradition (Oldest Continuous Culture)',
              citations: 'Arnhem Land Songlines & Kakadu Epigraphic Rock Art Archives',
              imageUrl: 'https://images.unsplash.com/photo-1529963183134-61a90db47eaf?auto=format&fit=crop&w=800&q=80',
              tags: ['dreamtime', 'rainbow serpent', 'songlines', 'aboriginal australia', 'water lore'],
              relatedEntryIds: ['au-tea-tree', 'au-kakadu']
            }
          ],
          medicine: [
            {
              id: 'au-tea-tree',
              title: 'Bundjalung Tea Tree (Melaleuca) Sacred Healing Lagoons',
              originalName: 'Melaleuca alternifolia',
              phonetic: 'Meh-luh-loo-kuh',
              category: 'Traditional Medicine',
              continent: 'Oceania',
              region: 'Indigenous Australia',
              country: 'Australia',
              lat: -28.8,
              lng: 153.2,
              summary: 'Crushed leaves of the paperbark tree steeped into restorative tea-colored antiseptic lagoon pools for wound healing, respiratory steam, and skin purification.',
              detailedText: 'Bundjalung people crushed the aromatic narrow leaves in their hands to inhale volatile terpinen-4-ol for chest coughs, or bathed in natural coastal lagoons where fallen Melaleuca leaves created antiseptic healing waters.',
              remedyOrProtocol: 'Crush fresh green Melaleuca leaves in warm spring water; inhale vapors or bathe skin lesions in warm leaf-infused water.',
              culturalSignificance: 'Bundjalung sacred healing lagoons were revered as miraculous restorative waters.',
              custodians: 'Bundjalung Clan Elders & Healers',
              preservationStatus: 'Protected Indigenous Knowledge',
              citations: 'Bundjalung Oral Botanical Histories, Australian Journal of Ethnobotany',
              imageUrl: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&w=800&q=80',
              tags: ['tea tree', 'melaleuca', 'bundjalung', 'antiseptic', 'aboriginal medicine'],
              relatedEntryIds: ['au-rainbow-serpent']
            }
          ],
          traditions: [
            {
              id: 'au-corroboree',
              title: 'Corroboree & Yidaki (Didgeridoo) Sacred Ceremony',
              originalName: 'Corroboree & Yidaki',
              phonetic: 'Coh-rob-oh-ree and Yee-dah-kee',
              category: 'Traditional Culture',
              continent: 'Oceania',
              region: 'Indigenous Australia',
              country: 'Australia',
              lat: -14.0,
              lng: 133.0,
              summary: 'Ceremonial gathering uniting dance, ochre body painting, and the resonant circular-breathing drone of the termite-hollowed Yidaki.',
              detailedText: 'Yidaki instruments are crafted from naturally hollowed eucalyptus branches found in the bush. When played with circular breathing and accompanied by Bilma clapping sticks, the drone grounds the singers with ancestral earth vibrations.',
              culturalSignificance: 'Sacred vehicle for maintaining Dreamtime law, totemic kinship, and initiation ceremonies.',
              custodians: 'Yolngu Elders of Arnhem Land',
              preservationStatus: 'Living Ancestral Performing Heritage',
              citations: 'Yothu Yindi Foundation Archives, Yolngu Songlines',
              imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
              tags: ['corroboree', 'yidaki', 'didgeridoo', 'aboriginal', 'yolngu'],
              relatedEntryIds: ['au-rainbow-serpent']
            }
          ],
          history: [
            {
              id: 'au-kakadu',
              title: 'Kakadu Ubirr: 20,000-Year-Old Ochre Rock Art Galleries',
              originalName: 'Ubirr Rock Art (Kakadu)',
              phonetic: 'Oo-beer',
              category: 'Regional History',
              continent: 'Oceania',
              region: 'Indigenous Australia',
              country: 'Australia',
              lat: -12.4147,
              lng: 132.9592,
              summary: 'One of the world’s greatest open-air rock art galleries, preserving 20,000 years of continuous X-ray style paintings of extinct megafauna and Dreamtime spirits.',
              detailedText: 'Located in Kakadu National Park. Traditional custodians used natural red, yellow, white, and black mineral pigments to paint anatomical details of fish, wallabies, and the Rainbow Serpent, creating a visual library of law and ecology.',
              culturalSignificance: 'Unrivaled archaeological record of the world’s longest continuous artistic tradition.',
              custodians: 'Kakadu Traditional Owners & Parks Australia',
              preservationStatus: 'UNESCO World Heritage Site (1981)',
              citations: 'UNESCO World Heritage Records 147, Kakadu Board of Management',
              imageUrl: 'https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=800&q=80',
              tags: ['kakadu', 'ubirr', 'rock art', 'x-ray art', 'unesco world heritage'],
              relatedEntryIds: ['au-rainbow-serpent']
            }
          ]
        }
      },
      polynesia_pacific: {
        id: 'polynesia_pacific',
        name: 'Polynesia & Pacific (New Zealand / Aotearoa, Hawaii, Micronesia)',
        shortName: 'Polynesia & Pacific',
        description: 'Māui sun-slowing epic, Māori Kawakawa plant medicine, Haka & Hoʻoponopono rituals, and Nan Madol megalithic stone city.',
        lat: -38.6857,
        lng: 176.0702,
        countries: ['New Zealand (Aotearoa)', 'Hawaii', 'Federated States of Micronesia', 'Fiji'],
        entries: {
          folklore: [
            {
              id: 'nz-maui',
              title: 'The Legend of Māui: Slowing the Sun & Fishing Up the Land',
              originalName: 'Māui-tikitiki-a-Taranga',
              phonetic: 'Mah-oo-ee',
              category: 'Folklores & Myths',
              continent: 'Oceania',
              region: 'Polynesia & Pacific',
              country: 'New Zealand',
              lat: -38.6857,
              lng: 176.0702,
              summary: 'Pan-Polynesian epic of the heroic demi-god Māui who harnessed the sun with flax ropes to lengthen the day and fished up the North Island (Te Ika-a-Māui).',
              detailedText: 'Using his grandmother’s enchanted jawbone, Māui and his brothers snared the sun Tama-nui-te-rā to allow crops to ripen and people to work. Later, with his magic fishhook, he pulled the colossal North Island from the ocean depths.',
              culturalSignificance: 'Central mythic figure across Māori, Hawaiian, Tahitian, and Samoan cultures, celebrating courage and ingenuity.',
              custodians: 'Māori Iwi Councils of Aotearoa',
              preservationStatus: 'Living Polynesian Oral Epic',
              citations: 'Sir George Grey, "Polynesian Mythology and Ancient Traditional History of the New Zealand Race" (1854)',
              imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
              tags: ['maui', 'maori', 'polynesia', 'aotearoa', 'sun epic'],
              relatedEntryIds: ['nz-rongoa', 'fm-nan-madol']
            }
          ],
          medicine: [
            {
              id: 'nz-rongoa',
              title: 'Māori Rongoā Rākau: Sacred Kawakawa Native Medicine',
              originalName: 'Kawakawa (Piper excelsum) & Rongoā',
              phonetic: 'Kah-wah-kah-wah and Rohn-goh-ah',
              category: 'Traditional Medicine',
              continent: 'Oceania',
              region: 'Polynesia & Pacific',
              country: 'New Zealand',
              lat: -36.8485,
              lng: 174.7633,
              summary: 'Holistic Māori botanical healing using wild heart-shaped Kawakawa leaves for skin repair, digestive balance, and spiritual cleansing (Wairua).',
              detailedText: 'Healers (Tohunga Rongoā) harvest leaves with caterpillar holes, believing the plant concentrates its highest bioactive myristicin and diayangambin to fight insect grazing. Prayers (Karakia) are spoken before harvest to thank forest god Tāne Mahuta.',
              remedyOrProtocol: 'Simmer 10 fresh Kawakawa leaves in 1 liter spring water for 15 minutes. Drink tea for bladder and digestive soothing, or apply warm leaf poultice to eczema.',
              culturalSignificance: 'Guaranteed protection under the Treaty of Waitangi as an indigenous Taonga (treasure).',
              custodians: 'Te Paepae Matua mō Rongoā (National Māori Healers Body)',
              preservationStatus: 'Protected Traditional Knowledge of Aotearoa',
              citations: 'Rongoā Māori Herbal Monographs, New Zealand Ministry of Health',
              imageUrl: 'https://images.unsplash.com/photo-1512290900672-1f023023fb27?auto=format&fit=crop&w=800&q=80',
              tags: ['rongoa', 'kawakawa', 'maori', 'new zealand', 'plant medicine'],
              relatedEntryIds: ['nz-maui']
            }
          ],
          traditions: [
            {
              id: 'nz-haka',
              title: 'Māori Haka: Sacred Posture Dance & Unity of Wairua',
              originalName: 'Haka (Ka Mate)',
              phonetic: 'Hah-kah',
              category: 'Traditional Culture',
              continent: 'Oceania',
              region: 'Polynesia & Pacific',
              country: 'New Zealand',
              lat: -38.1368,
              lng: 176.2497,
              summary: 'Powerful ceremonial dance featuring rhythmic foot-stamping, chest-slapping, tongue protrusion (Pūkana), and resonant war chants proclaiming life over death.',
              detailedText: 'Composed around 1820 by Ngāti Toa chief Te Rauparaha after surviving mortal peril. The Haka mobilizes every muscle and spiritual faculty (Wairua), performed at welcoming ceremonies (Pōwhiri), weddings, funerals, and athletic gatherings.',
              culturalSignificance: 'Global symbol of Māori cultural resilience, collective strength, and identity.',
              custodians: 'Ngāti Toa Iwi & Māori Heritage Council',
              preservationStatus: 'Haka Ka Mate Attribution Act (2014) Protected',
              citations: 'Ngāti Toa Cultural Registry, New Zealand Parliamentary Act 2014',
              imageUrl: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=800&q=80',
              tags: ['haka', 'maori', 'ka mate', 'aotearoa', 'ceremony'],
              relatedEntryIds: ['nz-maui']
            }
          ],
          history: [
            {
              id: 'fm-nan-madol',
              title: 'Nan Madol: Megalithic Coral Lagoon City of Pohnpei',
              originalName: 'Nan Madol (Spaces Between)',
              phonetic: 'Nahn Mah-dohl',
              category: 'Regional History',
              continent: 'Oceania',
              region: 'Polynesia & Pacific',
              country: 'Micronesia',
              lat: 6.8458,
              lng: 158.3347,
              summary: 'Venice of the Pacific: an ancient stone city of 92 artificial islets constructed on coral reefs using 750,000 tonnes of columnar basalt under the Saudeleur Dynasty.',
              detailedText: 'Constructed around 1200–1500 CE in Pohnpei. The prismatic basalt columns, weighing up to 50 tonnes each, were transported across the ocean without metal tools or wheels, creating temples, mortuary compounds, and tidal seawalls.',
              culturalSignificance: 'The only ancient city built atop a living coral reef in world history.',
              custodians: 'Pohnpei Historic Preservation Office',
              preservationStatus: 'UNESCO World Heritage Site (2016)',
              citations: 'UNESCO World Heritage Advisory Evaluation 1503',
              imageUrl: 'https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=800&q=80',
              tags: ['nan madol', 'pohnpei', 'micronesia', 'megalithic', 'unesco world heritage'],
              relatedEntryIds: ['nz-maui']
            }
          ]
        }
      }
    }
  }
}

const DELETED_ENTRIES_KEY = 'smriti_deleted_entry_ids'

export function getDeletedEntryIds(): Set<string> {
  try {
    const raw = localStorage.getItem(DELETED_ENTRIES_KEY)
    if (raw) return new Set(JSON.parse(raw))
  } catch (_) {}
  return new Set()
}

export const SMRITI_DATA_CHANGE_EVENT = 'smriti_data_changed'

export function notifyDataChanged(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(SMRITI_DATA_CHANGE_EVENT))
  }
}

export function subscribeToDataChanges(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {}
  window.addEventListener(SMRITI_DATA_CHANGE_EVENT, callback)
  return () => {
    window.removeEventListener(SMRITI_DATA_CHANGE_EVENT, callback)
  }
}

export function markEntryAsDeleted(id: string | number): void {
  const set = getDeletedEntryIds()
  set.add(String(id))
  try {
    localStorage.setItem(DELETED_ENTRIES_KEY, JSON.stringify(Array.from(set)))
  } catch (_) {}
  deleteHeritageEntryFromData(id)
  notifyDataChanged()
}

export function deleteHeritageEntryFromData(id: string | number): void {
  const idStr = String(id).toLowerCase()
  Object.values(CONTINENTS_DATA).forEach((continent) => {
    Object.values(continent.regions).forEach((region) => {
      region.entries.folklore = region.entries.folklore.filter((e) => String(e.id).toLowerCase() !== idStr)
      region.entries.medicine = region.entries.medicine.filter((e) => String(e.id).toLowerCase() !== idStr)
      region.entries.traditions = region.entries.traditions.filter((e) => String(e.id).toLowerCase() !== idStr)
      region.entries.history = region.entries.history.filter((e) => String(e.id).toLowerCase() !== idStr)
    })
  })
}

// Flat lookup helpers for components that query entries across continents
export function getAllHeritageEntries(): HeritageEntry[] {
  const deleted = getDeletedEntryIds()
  const all: HeritageEntry[] = []
  Object.values(CONTINENTS_DATA).forEach((continent) => {
    Object.values(continent.regions).forEach((region) => {
      all.push(
        ...region.entries.folklore,
        ...region.entries.medicine,
        ...region.entries.traditions,
        ...region.entries.history
      )
    })
  })
  return all.filter((e) => {
    if (deleted.has(String(e.id))) return false
    const titleLower = (e.title || '').trim().toLowerCase()
    if (titleLower === 'rand') return false
    return true
  })
}

export function getEntriesByPillar(pillar: PillarCategory): HeritageEntry[] {
  return getAllHeritageEntries().filter((e) => e.category === pillar)
}

export function getEntriesByContinent(continentId: string): HeritageEntry[] {
  const cont = CONTINENTS_DATA[continentId.toLowerCase()]
  if (!cont) return []
  const deleted = getDeletedEntryIds()
  const list: HeritageEntry[] = []
  Object.values(cont.regions).forEach((reg) => {
    list.push(
      ...reg.entries.folklore,
      ...reg.entries.medicine,
      ...reg.entries.traditions,
      ...reg.entries.history
    )
  })
  return list.filter((e) => {
    if (deleted.has(String(e.id))) return false
    const titleLower = (e.title || '').trim().toLowerCase()
    if (titleLower === 'rand') return false
    return true
  })
}

export function getAllCountries(): string[] {
  const countrySet = new Set<string>()
  Object.values(CONTINENTS_DATA).forEach((continent) => {
    Object.values(continent.regions).forEach((reg) => {
      reg.countries.forEach((c: string) => countrySet.add(c))
    })
  })
  return Array.from(countrySet).sort()
}

export function registerNewContribution(entry: HeritageEntry): void {
  const continentKey = (entry.continent || 'asia').toLowerCase()
  const cont = CONTINENTS_DATA[continentKey] || CONTINENTS_DATA.asia
  const regionKeys = Object.keys(cont.regions)
  const regionKey = regionKeys[0]
  const reg = cont.regions[regionKey]

  if (entry.category === 'Traditional Medicine') {
    reg.entries.medicine.push(entry)
  } else if (entry.category === 'Folklores & Myths') {
    reg.entries.folklore.push(entry)
  } else if (entry.category === 'Traditional Culture') {
    reg.entries.traditions.push(entry)
  } else {
    reg.entries.history.push(entry)
  }
  notifyDataChanged()
}

// Synthesize derived backward-compatible COUNTRIES_DATA map
export const COUNTRIES_DATA: Record<string, CountryHeritageData> = (() => {
  const map: Record<string, CountryHeritageData> = {}
  const all = getAllHeritageEntries()
  
  all.forEach((entry) => {
    const countryName = entry.country || 'India'
    if (!map[countryName]) {
      map[countryName] = {
        id: countryName,
        name: countryName,
        code: countryName.substring(0, 2).toUpperCase(),
        flag: (entry.continent || 'Asia') === 'Asia' ? '🌏' : (entry.continent || 'Asia') === 'Africa' ? '🌍' : (entry.continent || 'Asia') === 'Americas' ? '🌎' : (entry.continent || 'Asia') === 'Europe' ? '🏰' : '🌊',
        lat: entry.lat,
        lng: entry.lng,
        region: entry.region,
        continent: entry.continent || 'Asia',
        overview: `Ancestral cultural wisdom of ${countryName} including verified oral folklore, natural medicines, sacred traditions, and monumental history.`,
        capital: countryName,
        primaryLanguages: ['Native Language', 'English'],
        stats: {
          medicines: 0,
          folklore: 0,
          traditions: 0,
          monuments: 0
        },
        featuredEntries: []
      }
    }
    map[countryName].featuredEntries.push(entry)
    if (entry.category === 'Traditional Medicine') map[countryName].stats.medicines++
    else if (entry.category === 'Folklores & Myths') map[countryName].stats.folklore++
    else if (entry.category === 'Traditional Culture') map[countryName].stats.traditions++
    else map[countryName].stats.monuments++
  })

  return map
})()
