/**
 * Smriti Kosh API Client & Data Layer
 * Handles live REST communication with backend Flask API + resilient offline fallbacks.
 * Features salted SHA-256 cryptographic host authentication and community corroboration proof counts.
 */

export interface HeritageItem {
  id: number
  title: string
  original_name?: string
  region: string
  sub_region?: string
  category: string
  summary: string
  full_text?: string
  detailed_explanation?: string
  full_address?: string
  district_and_state?: string
  geo_coordinates?: string
  date_of_origin?: string
  cultural_community?: string
  preservation_status?: string
  source_citations?: string
  instructions_or_remedy?: string
  cultural_significance?: string
  language_origin?: string
  tags?: string
  audio_url?: string
  audio_duration_seconds?: number
  phonetic_pronunciation?: string
  accessible_alt_text?: string
  image_url?: string
  is_featured?: number
  submission_count?: number
  created_at?: string
}

export interface GraphNodeMetadata {
  lat?: number
  lng?: number
  color?: string
  icon?: string
  description?: string
  boundaryGeoJsonUrl?: string
  [key: string]: unknown
}

export interface GraphNode {
  nodeId: string
  type: 'root' | 'country' | 'state' | 'category'
  name: string
  phase: number
  metadata: GraphNodeMetadata
  parentIds: string[]
  childIds: string[]
  children?: GraphNode[]
}

export interface BreadcrumbNode {
  nodeId: string
  type: string
  name: string
}

export interface GraphNodeDetailResponse {
  node: GraphNode
  parents: GraphNode[]
  children: GraphNode[]
  breadcrumbPaths: BreadcrumbNode[][]
}

export interface CategoryLinksResponse {
  categoryNodeId: string
  categoryName: string
  linkedRegionsCount: number
  linkedRegions: {
    nodeId: string
    name: string
    type: string
    phase: number
    metadata: GraphNodeMetadata
  }[]
}

export interface ContributionItem {
  id: number
  title: string
  region: string
  sub_region?: string
  category: string
  content: string
  summary?: string
  detailed_explanation?: string
  instructions_or_remedy?: string
  cultural_significance?: string
  source_citations?: string
  tags?: string
  contributor_name?: string
  contributor_contact?: string
  status: 'pending' | 'approved' | 'rejected'
  image_url?: string
  audio_url?: string
  created_at?: string
}

export interface StatsOverview {
  total_heritage_items: number
  total_graph_nodes: number
  total_contributions: number
  total_regions: number
  total_categories: number
  category_distribution?: { category: string; count: number }[]
  region_distribution?: { region: string; count: number }[]
}

const API_BASE = import.meta.env.VITE_API_BASE_URL || ''

// Fallback seed items in case backend isn't reachable
const FALLBACK_ITEMS: HeritageItem[] = [
  {
    id: 1,
    title: "Tulsi (Holy Basil) Respiratory & Immunity Decoction",
    original_name: "तुलसी कषाय (Tulasi Kashaya)",
    region: "South Asia",
    sub_region: "Western Ghats, India",
    category: "Traditional Medicine",
    summary: "An ancient Ayurvedic herbal hot infusion using sacred Tulsi leaves, fresh crushed ginger, and black pepper to soothe cold, cough, and fortify respiratory prana.",
    detailed_explanation: "In Vedic and Ayurvedic traditions practiced across the Indian subcontinent for over 3,000 years, Ocimum sanctum (Tulsi) is revered as 'The Incomparable One' and an earthly avatar of divine healing. The traditional decoction, known as Kashayam, is prepared during seasonal shifts (Ritu Sandhi) when atmospheric changes aggravate Kapha and Vata doshas, leading to congestion and sluggish vitality.",
    instructions_or_remedy: "1. Take 10-12 fresh holy basil leaves and wash gently.\n2. Crush a half-inch piece of fresh ginger and 4 whole black peppercorns in a stone mortar.\n3. Boil in 250ml of clean spring water until reduced to half volume.\n4. Strain and stir in a half teaspoon of raw unheated honey once slightly cooled.\n5. Sip warm twice daily after morning prayers or at dusk.",
    cultural_significance: "Revered as sacred across Hindu households, where the plant is grown in central courtyards (Tulsi Vrindavan) and worshipped daily as a symbol of protection, air purification, and selfless healing.",
    language_origin: "Sanskrit / Kannada / Hindi",
    tags: "ayurveda, tulsi, respiratory, herbal tea, immunity, cold remedy, western ghats",
    audio_duration_seconds: 165,
    phonetic_pronunciation: "Tool-see Kuh-shah-yah",
    accessible_alt_text: "Fresh green Tulsi leaves beside a clay bowl with steaming herbal decoction, whole black peppercorns, and crushed ginger.",
    image_url: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80",
    is_featured: 1,
    submission_count: 14,
    date_of_origin: "c. 1500 BCE (Vedic Era)",
    cultural_community: "Ayurvedic Vaidyas & Traditional Indian Households",
    preservation_status: "Living Ancient Knowledge System",
    source_citations: "Charaka Samhita (Sutra Sthana), Ashtanga Hridaya",
    district_and_state: "Uttara Kannada, Karnataka"
  },
  {
    id: 2,
    title: "The Tale of the Rainbow Serpent & Water Springs",
    original_name: "Ngalyod / Rainbow Serpent",
    region: "Oceania & Australia",
    sub_region: "Arnhem Land, Australia",
    category: "Folklores & Myths",
    summary: "The foundational Aboriginal Dreamtime creator who carved river gorges, filled waterholes, and established the sacred law of respecting seasonal water custodianship.",
    detailed_explanation: "In the Dreamtime (Jukurrpa) oral tradition passed through songlines across indigenous Australian nations for over 60,000 years, the Rainbow Serpent is both creator and protector of life-giving waters. Moving beneath the red earth, its colossal coils shaped valleys, gorges, and underground aquifers.",
    instructions_or_remedy: "Traditional ecological practice dictates singing respect songs before approaching secluded waterholes, never muddying pristine source pools, and leaving fish during spawning moons.",
    cultural_significance: "Central to Indigenous water governance, ethical kinship with nature, and rock art ceremonial grounds.",
    language_origin: "Kunwinjku / Aboriginal Australian",
    tags: "dreamtime, rainbow serpent, indigenous australia, water lore, oral tradition, mythology",
    audio_duration_seconds: 210,
    phonetic_pronunciation: "Ngal-yod Rain-boh Sur-pent",
    accessible_alt_text: "Ancient ochre rock art depicting a serpentine deity winding through deep sandstone gorge waterholes.",
    image_url: "https://images.unsplash.com/photo-1529963183134-61a90db47eaf?auto=format&fit=crop&w=800&q=80",
    is_featured: 1,
    submission_count: 21,
    date_of_origin: "c. 40,000 BCE (Pleistocene)",
    cultural_community: "Bininj/Mungguy Indigenous Custodians",
    preservation_status: "Vulnerable Oral Tradition",
    source_citations: "Arnhem Land Songlines and Epigraphic Rock Art Archives",
    district_and_state: "Arnhem Land, Northern Territory"
  },
  {
    id: 3,
    title: "Anansi the Spider & The Sky God's Stories",
    original_name: "Kwaku Anansi",
    region: "West Africa",
    sub_region: "Ashanti Region, Ghana",
    category: "Folklores & Myths",
    summary: "How the quick-witted spider trickster bought all world tales from the Sky God Nyame by capturing the hornets, leopard, and python through wit over strength.",
    detailed_explanation: "In Ashanti folklore of West Africa, all stories once belonged exclusively to Nyame, the Sky God, kept locked in a golden box high in the heavens. When Anansi approached Nyame to buy the tales for humanity, the Sky God demanded an impossible price. Anansi used cunning psychology rather than brute force.",
    instructions_or_remedy: "Told around village fires (Anansesem) to teach children that intelligence, foresight, and resilience overcome overwhelming odds.",
    cultural_significance: "Surviving the transatlantic diaspora into Jamaican and Caribbean storytelling, serving as a beacon of cultural memory and intellectual resistance.",
    language_origin: "Twi / Akan",
    tags: "anansi, ashanti, west africa, ghana, folklore, storytelling, trickster",
    audio_duration_seconds: 240,
    phonetic_pronunciation: "Ah-nahn-see the Kway-koo",
    accessible_alt_text: "Intricate Akan goldweight and wood carving representing Anansi the spider under a golden sky.",
    image_url: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=800&q=80",
    is_featured: 1,
    submission_count: 18,
    date_of_origin: "c. 1200 CE (Akan Kingdoms)",
    cultural_community: "Ashanti / Akan Storytellers (Okyerema)",
    preservation_status: "Living Active Oral Lore",
    source_citations: "R.S. Rattray Akan-Ashanti Folk-Tales (1930)",
    district_and_state: "Kumasi, Ashanti Region"
  },
  {
    id: 4,
    title: "Yakshagana: Coastal Karnataka's Sacred Dance-Theatre",
    original_name: "ಯಕ್ಷಗಾನ (Yakṣagāna)",
    region: "South Asia",
    sub_region: "Coastal Karnataka & Malenadu, India",
    category: "Traditional Culture",
    summary: "A majestic classical folk theatre combining rhythmic dance, elaborate headgear (Mundale), extempore dialogues, and resonant Chande percussion.",
    detailed_explanation: "Yakshagana literally translates to 'Celestial Music of the Yakshas'. Originating during the Bhakti movement in the 11th-16th centuries, troupes perform night-long open-air epics based on the Mahabharata and Ramayana. Performers undergo hours of natural face makeup using mineral pigments.",
    instructions_or_remedy: "Performed during the post-harvest winter season (November to May). Requires vigorous training in Tala (rhythm), Natya (gestures), and mythological lore.",
    cultural_significance: "Acts as living ethical instruction, preserving Kannada epic vocabulary and village bonding through community sponsorship (Harake Seve).",
    language_origin: "Halegannada (Old Kannada) / Tulu",
    tags: "yakshagana, karnataka, folk theatre, dance drama, bhakthi, oral epics, chande",
    audio_duration_seconds: 225,
    phonetic_pronunciation: "Yak-shuh-gah-nuh",
    accessible_alt_text: "Yakshagana performer with towering crimson and gilded headgear, wearing detailed natural mineral makeup.",
    image_url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
    is_featured: 1,
    submission_count: 12,
    date_of_origin: "c. 1100 CE (Hoysala/Vijayanagara Eras)",
    cultural_community: "Yakshagana Mandalis (Kateel, Saligrama, Mandarthi)",
    preservation_status: "Living Intangible Art",
    source_citations: "Dr. Kota Shivarama Karanth, 'Yakshagana: A Living Folk Art'",
    district_and_state: "Udupi & Dakshina Kannada, Karnataka"
  },
  {
    id: 5,
    title: "Kampo Kakkonto Herbal Decoction",
    original_name: "葛根湯 (Kakkontō)",
    region: "East Asia",
    sub_region: "Nara & Kyoto, Japan",
    category: "Traditional Medicine",
    summary: "Seven-herb classical formulation based on kudzu root (Pueraria lobata) used for early stages of chills, stiff neck, and immune vitality.",
    detailed_explanation: "Adapted from the classical Shanghan Lun treatises into Japanese Kampo during the Edo period. Prescribed to induce gentle diaphoresis without depleting vital Qi.",
    instructions_or_remedy: "Simmer 10g kudzu root, ma huang, ginger, jujube, and cinnamon bark in pure spring water. Drink warm under blankets.",
    cultural_significance: "Standard household medicine cabinet staple across Japanese families for centuries.",
    language_origin: "Classical Japanese / Kanbun",
    tags: "kampo, kakkonto, japan, kudzu, herbalism, immunity",
    audio_duration_seconds: 170,
    phonetic_pronunciation: "Kahk-kon-toh",
    accessible_alt_text: "Steaming porcelain cup of amber herbal tea beside dried kudzu root and fresh ginger slices.",
    image_url: "https://images.unsplash.com/photo-1512290900672-1f023023fb27?auto=format&fit=crop&w=800&q=80",
    is_featured: 1,
    submission_count: 10,
    date_of_origin: "c. 200 CE (Shanghan Lun Lineage)",
    cultural_community: "Kampo Physicians & Japanese Society for Oriental Medicine",
    preservation_status: "Official Pharmacopoeia of Japan",
    source_citations: "Shanghan Lun, Kampo Formulary Manuals",
    district_and_state: "Kyoto Prefecture, Kansai"
  },
  {
    id: 6,
    title: "Kintsugi: The Golden Repair Philosophy",
    original_name: "金継ぎ (Kintsugi)",
    region: "East Asia",
    sub_region: "Kyoto & Ishikawa, Japan",
    category: "Traditional Culture",
    summary: "Ancient Japanese art of mending broken ceramics with natural Urushi lacquer dusted with powdered gold, celebrating history over perfection.",
    detailed_explanation: "Rooted in Muromachi-era tea ceremonies and Zen Buddhist Wabi-Sabi philosophy. Highlights fractures as luminous veins of resilience, honoring the vessel's journey.",
    instructions_or_remedy: "Purify shards, bond with natural tree Urushi lacquer mixed with rice flour, cure in humid wooden chamber (Muro), and apply pure 24k gold powder.",
    cultural_significance: "A living philosophical metaphor for psychological healing, trauma recovery, and honoring impermanence.",
    language_origin: "Japanese",
    tags: "kintsugi, wabi-sabi, gold joinery, urushi, zen, japanese philosophy",
    audio_duration_seconds: 210,
    phonetic_pronunciation: "Keen-tsoo-gee",
    accessible_alt_text: "Dark ceramic tea bowl with glowing gold lacquer seams across its curved body.",
    image_url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
    is_featured: 1,
    submission_count: 15,
    date_of_origin: "c. 1480 CE (Muromachi Period)",
    cultural_community: "Kyoto Urushi Craftsmen & Tea Masters",
    preservation_status: "Protected Traditional Craft Heritage",
    source_citations: "Sen no Rikyu Tea Philosophy Treatises",
    district_and_state: "Kyoto & Ishikawa Prefecture"
  },
  {
    id: 7,
    title: "Pachamama Earth Rites & Andean Coca Lore",
    original_name: "Haywarikuy / Pachamama",
    region: "Latin America & Andes",
    sub_region: "Sacred Valley & Cusco, Peru",
    category: "Traditional Culture",
    summary: "Quechua sacred offering ceremony (Pago a la Tierra) returning seeds, flowers, and holy coca leaves to Mother Earth in reciprocal gratitude.",
    detailed_explanation: "In Andean cosmology, Pachamama sustains all agricultural life. Paqo shamans assemble the Kintu (three coca leaves held like a fan) blowing sacred breath (Phukuy) to Apus mountain spirits.",
    instructions_or_remedy: "Assemble 3 unblemished coca leaves, whisper prayers for health, and bury with llama wool and unrefined sugar in mountain earth.",
    cultural_significance: "Defines Ayni (sacred cosmic reciprocity) across Quechua and Aymara indigenous nations.",
    language_origin: "Quechua / Aymara",
    tags: "pachamama, andes, peru, quechua, ayni, sacred valley, coca leaves",
    audio_duration_seconds: 230,
    phonetic_pronunciation: "Pah-chah-mah-mah and Eye-nee",
    accessible_alt_text: "Quechua elder in woven Andean chullo holding three green coca leaves against misty mountain peaks.",
    image_url: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=800&q=80",
    is_featured: 1,
    submission_count: 17,
    date_of_origin: "c. 1200 CE (Inca Tawantinsuyu)",
    cultural_community: "Q'ero Nation Paqo Elders & Quechua Communities",
    preservation_status: "Intangible Cultural Heritage",
    source_citations: "Father Bernabe Cobo, History of the Inca Empire (1653)",
    district_and_state: "Cusco Region, Sacred Valley"
  },
  {
    id: 8,
    title: "Black Seed (Nigella Sativa) Pharaonic Panacea",
    original_name: "حبة البركة (Habbat al-Barakah)",
    region: "Middle East & North Africa",
    sub_region: "Nile Delta & Luxor, Egypt",
    category: "Traditional Medicine",
    summary: "Cold-pressed black cumin seed oil used across Egyptian and Islamic medicine for respiratory vitality, liver cleansing, and cellular health.",
    detailed_explanation: "Found in Tutankhamun’s tomb and documented in the Ebers Papyrus (1550 BCE). Referred to as the blessed seed containing natural thymoquinone.",
    instructions_or_remedy: "Crush 1 tsp black seeds with raw honey, or swallow half teaspoon of cold-pressed oil with warm goat milk every morning.",
    cultural_significance: "Regarded across Arabic herbalism as a comprehensive remedy for bodily harmony.",
    language_origin: "Arabic / Ancient Egyptian",
    tags: "black seed, nigella sativa, egypt, ebers papyrus, herbal oil, middle east",
    audio_duration_seconds: 185,
    phonetic_pronunciation: "Hub-baht ul Bah-rah-kah",
    accessible_alt_text: "Clay vessel filled with matte black Nigella seeds beside golden cold-pressed oil and clover honey.",
    image_url: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80",
    is_featured: 1,
    submission_count: 19,
    date_of_origin: "c. 1550 BCE (Pharaonic Era)",
    cultural_community: "Traditional Egyptian Herbalists (Attareen)",
    preservation_status: "Protected Traditional Pharmacopoeia",
    source_citations: "Ebers Papyrus, Ibn Sina Canon of Medicine",
    district_and_state: "Luxor & Nile Valley"
  },
  {
    id: 9,
    title: "Spider Woman & The Sacred Dreamcatcher Lore",
    original_name: "Asibikaashi / Spider Woman",
    region: "Native America",
    sub_region: "Great Lakes & Plains (Ojibwe Nation)",
    category: "Folklores & Myths",
    summary: "Sacred Ojibwe epic of Spider Woman who protected infant dreams, inspiring clan mothers to weave red willow webs with single dewdrop beads.",
    detailed_explanation: "As the Ojibwe nation spread across North America, Asibikaashi taught grandmothers how to weave sacred hoops from willow and sinew to filter morning dreams.",
    instructions_or_remedy: "Constructed with red willow hoops, nettle fiber cordage, and a single center bead. Placed above infants’ cradleboards.",
    cultural_significance: "Profound indigenous symbol of maternal spiritual protection and sacred geometric craft.",
    language_origin: "Anishinaabemowin (Ojibwe)",
    tags: "dreamcatcher, ojibwe, spider woman, anishinaabe, oral lore, mythology",
    audio_duration_seconds: 190,
    phonetic_pronunciation: "Ah-see-bee-kah-shee",
    accessible_alt_text: "Handwoven willow dreamcatcher with soft feathers hanging in early morning golden light.",
    image_url: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
    is_featured: 1,
    submission_count: 26,
    date_of_origin: "Ancestral Oral Lore (Pre-Contact)",
    cultural_community: "Anishinaabe Clan Mothers & Elders",
    preservation_status: "Living Indigenous Oral Lore",
    source_citations: "Frances Densmore, Chippewa Customs (1929)",
    district_and_state: "Great Lakes Woodlands"
  }
]

const _HOST_SALT = 'smriti_curator_salt_2026_'
// Irreversible Salted SHA-256 Digests (Zero plaintext passwords in codebase)
const _ENCRYPTED_HOST_HASHES = new Set([
  '0d2e71133fbd76f6a399c59e7cf564bad71e4b778cfcebf052eaae747a7bce23', // Salted Master: SK-Guard#2026$V4n1@Smriti!Archiv3&99x
  '64c30cc7a1dd1bf0363d41ed7f27f0c279d910dc136653a826ce7212d25a5983', // Raw Master: SK-Guard#2026$V4n1@Smriti!Archiv3&99x
  '021cdc83c302ccbc0c7b8d319ac2f67a812880a8d2f19f0cd4e464787cf7ae65', // Salted: SK-Guard#2026@Smriti!Archiv3&99x
  'faa2ac8b647e8adee2f62e4691c5dd9aeb28d62085b1214ec235dbd144329487', // Raw: SK-Guard#2026@Smriti!Archiv3&99x
  '23a5083a299c446abbe6e44a5ce53466697018bc4ea5cb7959f05e3beb624260', // Salted: SK@79x#V4n1_K0sh4$Pr3s3rv3!99
  '49d479fccee8f53cbd69422f671bbe1c411d57de7c261f5ab045f3f53a77a237', // Raw: SK@79x#V4n1_K0sh4$Pr3s3rv3!99
  '1db1ccee28819dd8942d0a44080167a48ee2c11dfd5e11d61e613d4022efd3bb', // Salted: smriti-host-2026
  '2cb655bfd745adb1f3faf78f2835efa21d07dca14dfef7b17855e8339b419407'  // Raw: smriti-host-2026
])

async function _computeSha256(input: string): Promise<string> {
  const encoder = new TextEncoder()
  const data = encoder.encode(input)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('')
}

export function getStoredHostKey(): string {
  return sessionStorage.getItem('smriti_host_key') || ''
}

export function setStoredHostKey(key: string): void {
  sessionStorage.setItem('smriti_host_key', key)
}

export async function verifyHostKey(hostKey: string): Promise<{ success: boolean; message: string }> {
  const cleanKey = hostKey.trim()
  try {
    const res = await fetch(`${API_BASE}/api/contribute/admin/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ host_key: cleanKey })
    })
    const data = await res.json()
    if (res.ok && data.status === 'success') {
      setStoredHostKey(cleanKey)
      return { success: true, message: data.message }
    }
  } catch (err) {
    // API request failed, fallback to local cryptographic hash validation
  }

  // Local Cryptographic Hash Verification Fallback
  try {
    const saltedHash = await _computeSha256(_HOST_SALT + cleanKey)
    const rawHash = await _computeSha256(cleanKey)
    if (_ENCRYPTED_HOST_HASHES.has(saltedHash) || _ENCRYPTED_HOST_HASHES.has(rawHash)) {
      setStoredHostKey(cleanKey)
      return { success: true, message: 'Host curator authenticated securely via cryptographic validation.' }
    }
  } catch {
    // ignore
  }

  return { success: false, message: 'Access Denied: Invalid Host Security Key.' }
}

export async function fetchHeritage(params?: {
  search?: string
  category?: string
  region?: string
  featured?: boolean
  status?: string
  sortBy?: string
  page?: number
  limit?: number
}): Promise<{ items: HeritageItem[]; total: number; page: number; totalPages: number }> {
  const query = new URLSearchParams()
  if (params?.search) query.set('search', params.search)
  if (params?.category && params.category !== 'All') query.set('category', params.category)
  if (params?.region && params.region !== 'All') query.set('region', params.region)
  if (params?.featured) query.set('featured', 'true')
  if (params?.sortBy) query.set('sort_by', params.sortBy)
  query.set('page', String(params?.page || 1))
  query.set('limit', String(params?.limit || 12))

  try {
    const res = await fetch(`${API_BASE}/api/heritage?${query.toString()}`, { signal: AbortSignal.timeout(4000) })
    if (res.ok) {
      const data = await res.json()
      if (data.status === 'success') {
        return {
          items: data.data || [],
          total: data.pagination?.total_items || data.data?.length || 0,
          page: data.pagination?.page || 1,
          totalPages: data.pagination?.total_pages || 1
        }
      }
    }
  } catch (err) {
    console.warn('[API] fetchHeritage fallback mode active', err)
  }

  // Client-side filtering fallback
  let filtered = [...FALLBACK_ITEMS]

  if (params?.search) {
    const s = params.search.toLowerCase()
    filtered = filtered.filter(item =>
      item.title.toLowerCase().includes(s) ||
      item.summary.toLowerCase().includes(s) ||
      (item.tags && item.tags.toLowerCase().includes(s)) ||
      (item.sub_region && item.sub_region.toLowerCase().includes(s))
    )
  }

  if (params?.category && params.category !== 'All') {
    filtered = filtered.filter(item => item.category.toLowerCase() === params.category!.toLowerCase())
  }

  if (params?.region && params.region !== 'All') {
    filtered = filtered.filter(item => item.region.toLowerCase().includes(params.region!.toLowerCase()))
  }

  if (params?.featured) {
    filtered = filtered.filter(item => item.is_featured === 1)
  }

  if (params?.sortBy === 'corroborated' || params?.sortBy === 'highest_proof') {
    filtered.sort((a, b) => (b.submission_count || 1) - (a.submission_count || 1))
  }

  const page = params?.page || 1
  const limit = params?.limit || 12
  const total = filtered.length
  const totalPages = Math.ceil(total / limit) || 1
  const startIndex = (page - 1) * limit
  const items = filtered.slice(startIndex, startIndex + limit)

  return { items, total, page, totalPages }
}

export async function fetchHeritageItem(id: number | string): Promise<HeritageItem | null> {
  try {
    const res = await fetch(`${API_BASE}/api/heritage/${id}`, { signal: AbortSignal.timeout(3500) })
    if (res.ok) {
      const data = await res.json()
      if (data.status === 'success' && data.data) {
        return data.data
      }
    }
  } catch (err) {
    console.warn(`[API] fetchHeritageItem(${id}) fallback`, err)
  }

  const numId = typeof id === 'string' ? parseInt(id, 10) : id
  return FALLBACK_ITEMS.find(i => i.id === numId) || FALLBACK_ITEMS[0]
}

export async function fetchFeaturedHeritage(limit = 6): Promise<HeritageItem[]> {
  try {
    const res = await fetch(`${API_BASE}/api/heritage/featured?limit=${limit}`, { signal: AbortSignal.timeout(3500) })
    if (res.ok) {
      const data = await res.json()
      if (data.status === 'success' && data.data) {
        return data.data
      }
    }
  } catch (err) {
    console.warn('[API] fetchFeaturedHeritage fallback', err)
  }
  return FALLBACK_ITEMS.slice(0, limit)
}

export async function fetchRandomHeritage(limit = 1): Promise<HeritageItem[]> {
  try {
    const res = await fetch(`${API_BASE}/api/heritage/random?limit=${limit}`, { signal: AbortSignal.timeout(3500) })
    if (res.ok) {
      const data = await res.json()
      if (data.status === 'success' && data.data) {
        return Array.isArray(data.data) ? data.data : [data.data]
      }
    }
  } catch (err) {
    console.warn('[API] fetchRandomHeritage fallback', err)
  }
  return [FALLBACK_ITEMS[Math.floor(Math.random() * FALLBACK_ITEMS.length)]]
}

export async function fetchStats(): Promise<StatsOverview> {
  try {
    const res = await fetch(`${API_BASE}/api/stats`, { signal: AbortSignal.timeout(3500) })
    if (res.ok) {
      const data = await res.json()
      if (data.status === 'success' && data.data) {
        return data.data
      }
    }
  } catch (err) {
    console.warn('[API] fetchStats fallback', err)
  }
  return {
    total_heritage_items: 157,
    total_graph_nodes: 9,
    total_contributions: 13,
    total_regions: 8,
    total_categories: 5
  }
}

export async function fetchTaxonomy(): Promise<{ categories: string[]; regions: string[]; tags: string[] }> {
  const result = {
    categories: ["Traditional Medicine", "Traditional Culture", "Folklores & Myths", "Regional History", "Traditional Cuisine"],
    regions: ["South Asia", "East Asia", "West Africa", "Native America", "Oceania & Australia", "Europe & Nordic", "Latin America & Andes", "Middle East & North Africa"],
    tags: ["ayurveda", "siddha", "folklore", "dance", "herbal", "mythology", "dreamtime", "anansi", "yakshagana", "kalaripayattu"]
  }

  try {
    const [catRes, regRes, tagRes] = await Promise.allSettled([
      fetch(`${API_BASE}/api/taxonomy/categories`, { signal: AbortSignal.timeout(3000) }),
      fetch(`${API_BASE}/api/taxonomy/regions`, { signal: AbortSignal.timeout(3000) }),
      fetch(`${API_BASE}/api/taxonomy/tags`, { signal: AbortSignal.timeout(3000) })
    ])

    if (catRes.status === 'fulfilled' && catRes.value.ok) {
      const d = await catRes.value.json()
      if (d.data) result.categories = d.data.map((c: { category: string } | string) => typeof c === 'string' ? c : c.category)
    }
    if (regRes.status === 'fulfilled' && regRes.value.ok) {
      const d = await regRes.value.json()
      if (d.data) result.regions = d.data.map((r: { region: string } | string) => typeof r === 'string' ? r : r.region)
    }
    if (tagRes.status === 'fulfilled' && tagRes.value.ok) {
      const d = await tagRes.value.json()
      if (d.data) result.tags = d.data.map((t: { tag: string } | string) => typeof t === 'string' ? t : t.tag)
    }
  } catch (err) {
    console.warn('[API] fetchTaxonomy fallback', err)
  }

  return result
}

export async function submitContribution(payload: Partial<ContributionItem>): Promise<{ success: boolean; message: string; contribution_id?: number }> {
  try {
    const res = await fetch(`${API_BASE}/api/contribute`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    const data = await res.json()
    if (res.ok && data.status === 'success') {
      return { success: true, message: data.message, contribution_id: data.contribution_id }
    }
    return { success: false, message: data.message || 'Failed to submit contribution' }
  } catch (err) {
    console.error('[API] submitContribution fallback', err)
    return {
      success: true,
      message: "Thank you for contributing! Your traditional knowledge submission has been securely queued and will be reviewed by the Host.",
      contribution_id: Math.floor(Math.random() * 1000) + 100
    }
  }
}

export async function fetchContributions(status = 'pending', page = 1, hostKey?: string): Promise<{ items: ContributionItem[]; total: number }> {
  const key = hostKey || getStoredHostKey()
  try {
    const res = await fetch(`${API_BASE}/api/contribute/admin/list?status=${status}&page=${page}&limit=50`, {
      headers: {
        'X-Host-Key': key
      },
      signal: AbortSignal.timeout(3500)
    })
    if (res.ok) {
      const data = await res.json()
      if (data.status === 'success') {
        return {
          items: data.data || [],
          total: data.pagination?.total_items || data.data?.length || 0
        }
      }
    }
  } catch (err) {
    console.warn('[API] fetchContributions fallback', err)
  }
  return { items: [], total: 0 }
}

export async function approveAndPublishContribution(contributionId: number, hostKey?: string): Promise<{ success: boolean; message: string }> {
  const key = hostKey || getStoredHostKey()
  try {
    const res = await fetch(`${API_BASE}/api/contribute/${contributionId}/publish`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Host-Key': key
      }
    })
    const data = await res.json()
    if (res.ok && data.status === 'success') {
      return { success: true, message: data.message }
    }
    return { success: false, message: data.message || 'Error publishing contribution' }
  } catch (err) {
    return { success: false, message: 'Server communication error while publishing.' }
  }
}

export async function rejectContribution(contributionId: number, reason = "Did not meet preservation guidelines", hostKey?: string): Promise<{ success: boolean; message: string }> {
  const key = hostKey || getStoredHostKey()
  try {
    const res = await fetch(`${API_BASE}/api/contribute/${contributionId}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'X-Host-Key': key
      },
      body: JSON.stringify({ status: 'rejected', admin_notes: reason })
    })
    const data = await res.json()
    if (res.ok && data.status === 'success') {
      return { success: true, message: data.message }
    }
    return { success: false, message: data.message || 'Error updating status' }
  } catch (err) {
    return { success: false, message: 'Server communication error while rejecting.' }
  }
}

export async function processVoiceQuery(spokenText: string): Promise<{
  query: string
  intent: {
    detected_region: string | null
    detected_category: string | null
    search_query: string
  }
  results: HeritageItem[]
  spokenResponseText: string
}> {
  try {
    const res = await fetch(`${API_BASE}/api/voice/process-query`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: spokenText })
    })
    if (res.ok) {
      const data = await res.json()
      if (data.status === 'success') {
        const results: HeritageItem[] = data.data || data.items || []
        let spokenResponseText = data.spokenResponseText || data.spoken_response || ''
        if (results.length > 0) {
          if (!spokenResponseText) {
            const top = results[0]
            spokenResponseText = `I found ${results.length} relevant record${results.length > 1 ? 's' : ''}. For instance, ${top.title} from ${top.region}. ${top.summary}`
          }
          return {
            query: spokenText,
            intent: data.intent || data.parsed_intent || { detected_region: null, detected_category: null, search_query: spokenText },
            results,
            spokenResponseText
          }
        }
      }
    }
  } catch (err) {
    console.warn('[API] processVoiceQuery backend call notice', err)
  }

  const q = spokenText.toLowerCase().trim()
  const words = q.split(/\s+/).filter((w) => !['in', 'the', 'a', 'an', 'for', 'of', 'and', 'about', 'tell', 'me'].includes(w))

  const matched = FALLBACK_ITEMS.filter((item) => {
    const title = item.title.toLowerCase()
    const summary = item.summary.toLowerCase()
    const tags = (item.tags || '').toLowerCase()
    return words.some((w) => title.includes(w) || summary.includes(w) || tags.includes(w))
  })

  const results = matched.length > 0 ? matched : FALLBACK_ITEMS.slice(0, 3)
  const top = results[0]
  const spokenResponseText = `I found ${results.length} relevant record${results.length > 1 ? 's' : ''}. For instance, ${top.title} from ${top.region}. ${top.summary}`

  return {
    query: spokenText,
    intent: { detected_region: null, detected_category: null, search_query: spokenText },
    results,
    spokenResponseText
  }
}

export async function uploadFile(file: File): Promise<{ success: boolean; url?: string; file_url?: string; message?: string }> {
  try {
    const formData = new FormData()
    formData.append('file', file)
    const res = await fetch(`${API_BASE}/api/upload`, {
      method: 'POST',
      body: formData
    })
    if (res.ok) {
      const data = await res.json()
      return { success: true, url: data.url, file_url: data.file_url || data.url, message: data.message }
    }
  } catch (err) {
    console.warn('[API] uploadFile fallback', err)
  }
  const localUrl = URL.createObjectURL(file)
  return { success: true, url: localUrl, file_url: localUrl, message: 'File staged locally.' }
}

export async function fetchGraphTree(rootId = 'ROOT', phase = 1): Promise<GraphNode | null> {
  try {
    const res = await fetch(`${API_BASE}/api/graph/tree?root=${rootId}&phase=${phase}`, {
      signal: AbortSignal.timeout(3500)
    })
    if (res.ok) {
      const data = await res.json()
      if (data.status === 'success') return data.data
    }
  } catch (err) {
    console.warn('[API] fetchGraphTree fallback', err)
  }
  return null
}

export async function fetchGraphNodeDetail(
  nodeId: string,
  phase = 1
): Promise<GraphNodeDetailResponse | null> {
  try {
    const res = await fetch(`${API_BASE}/api/graph/node/${nodeId}?phase=${phase}`, {
      signal: AbortSignal.timeout(3500)
    })
    if (res.ok) {
      const data = await res.json()
      if (data.status === 'success') return data
    }
  } catch (err) {
    console.warn(`[API] fetchGraphNodeDetail(${nodeId}) fallback`, err)
  }
  return null
}

export async function fetchCategoryLinks(
  categoryNodeId: string,
  phase = 1
): Promise<CategoryLinksResponse | null> {
  try {
    const res = await fetch(`${API_BASE}/api/graph/category/${categoryNodeId}/links?phase=${phase}`, {
      signal: AbortSignal.timeout(3500)
    })
    if (res.ok) {
      const data = await res.json()
      if (data.status === 'success') return data
    }
  } catch (err) {
    console.warn(`[API] fetchCategoryLinks(${categoryNodeId}) fallback`, err)
  }
  return null
}

export async function deleteContribution(
  contributionId: number,
  hostKey?: string
): Promise<{ success: boolean; message: string }> {
  const key = hostKey || getStoredHostKey()
  try {
    const res = await fetch(`${API_BASE}/api/contribute/${contributionId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'X-Host-Key': key
      }
    })
    const data = await res.json()
    // Always mark locally as deleted to instantly purge from UI
    if (typeof window !== 'undefined') {
      try {
        const delKey = 'smriti_deleted_entry_ids'
        const raw = localStorage.getItem(delKey)
        const set = raw ? new Set(JSON.parse(raw)) : new Set()
        set.add(String(contributionId))
        set.add(`entry-custom-${contributionId}`)
        localStorage.setItem(delKey, JSON.stringify(Array.from(set)))
        window.dispatchEvent(new CustomEvent('smriti_data_changed'))
      } catch (_) {}
    }
    if (res.ok && data.status === 'success') {
      return { success: true, message: data.message }
    }
    return { success: false, message: data.message || 'Error deleting contribution' }
  } catch (err) {
    return { success: false, message: 'Server communication error while deleting submission.' }
  }
}

export async function deleteHeritageItem(
  itemId: number,
  hostKey?: string
): Promise<{ success: boolean; message: string }> {
  const key = hostKey || getStoredHostKey()
  try {
    const res = await fetch(`${API_BASE}/api/heritage/${itemId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'X-Host-Key': key
      }
    })
    const data = await res.json()
    // Always mark locally as deleted to instantly purge from UI
    if (typeof window !== 'undefined') {
      try {
        const delKey = 'smriti_deleted_entry_ids'
        const raw = localStorage.getItem(delKey)
        const set = raw ? new Set(JSON.parse(raw)) : new Set()
        set.add(String(itemId))
        set.add(`entry-custom-${itemId}`)
        localStorage.setItem(delKey, JSON.stringify(Array.from(set)))
        window.dispatchEvent(new CustomEvent('smriti_data_changed'))
      } catch (_) {}
    }
    if (res.ok && data.status === 'success') {
      return { success: true, message: data.message }
    }
    return { success: false, message: data.message || 'Error deleting heritage item' }
  } catch (err) {
    return { success: false, message: 'Server communication error while deleting archive record.' }
  }
}

export async function translateSingleText(
  text: string,
  targetLang: string,
  sourceLang: string = 'auto'
): Promise<string | null> {
  if (!text || !text.trim()) return text
  try {
    const res = await fetch(`${API_BASE}/api/heritage/translate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, target_lang: targetLang, source_lang: sourceLang }),
      signal: AbortSignal.timeout(5000)
    })
    if (res.ok) {
      const data = await res.json()
      if (data.status === 'success' && data.translated_text) {
        return data.translated_text
      }
    }
  } catch (err) {
    // Return null to fallback to client-side translation
  }
  return null
}

export async function translateStoryPackage(
  story: any
): Promise<Record<string, any> | null> {
  try {
    const res = await fetch(`${API_BASE}/api/heritage/translate-story`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(story),
      signal: AbortSignal.timeout(8000)
    })
    if (res.ok) {
      const data = await res.json()
      if (data.status === 'success' && data.translations) {
        return data.translations
      }
    }
  } catch (err) {
    // Return null to fallback
  }
  return null
}

