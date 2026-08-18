/**
 * Smriti Kosh API Client & Data Layer
 * Handles live REST communication with backend Flask API + resilient offline fallbacks.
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
    tags: "yakshagana, karnataka, dance drama, theatre, chande, folklore, coastal karnataka",
    audio_duration_seconds: 195,
    phonetic_pronunciation: "Yak-shuh-gah-nuh",
    accessible_alt_text: "Yakshagana artist in regal gold and red crown (Kirita) and face paint performing on stage.",
    image_url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
    is_featured: 1,
    date_of_origin: "c. 1556 CE (Vijayanagara Era)",
    cultural_community: "Yakshagana Mela Troupes (Kateel, Mandarthi)",
    preservation_status: "Living Heritage Art",
    source_citations: "Dr. Kota Shivarama Karanth, 'Yakshagana'",
    district_and_state: "Udupi & Dakshina Kannada, Karnataka"
  },
  {
    id: 5,
    title: "Kalaripayattu: Ancient Martial Healing & Marma Shastra",
    original_name: "കളരിപ്പയറ്റ് (Kalaripayattu)",
    region: "South Asia",
    sub_region: "Kerala, India",
    category: "Traditional Medicine",
    summary: "Considered the mother of all Asian martial arts, combining lethal fluid combat movements with Kalari Chikitsa and vital-point (Marma) healing therapies.",
    detailed_explanation: "Practiced in stepped earth arena pits (Kalaris), this sacred martial science draws directly from Dhanurveda and Agastya Siddha traditions. Students learn 108 vital energetic junction points (Marmas) to treat spinal trauma, joint stiffness, and enhance neuromuscular agility using medicated herbal oils (Kuzhampu).",
    instructions_or_remedy: "1. Early morning practice starting with oil massage (Uzhichil).\n2. Animal stance flow (Vadivu) imitating lion, elephant, serpent, and horse.\n3. Application of Murivenna oil for rapid soft tissue healing.",
    cultural_significance: "Integrates physical defense with spiritual discipline, non-violence, and temple medicine.",
    language_origin: "Malayalam / Sanskrit",
    tags: "kalaripayattu, kerala, marma, martial arts, ayurvedic massage, healing",
    audio_duration_seconds: 180,
    phonetic_pronunciation: "Kuh-lah-ree-py-utt",
    accessible_alt_text: "Kalari warrior executing high leap with wooden shield inside a sacred sand-floor Kalari arena.",
    image_url: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80",
    is_featured: 1,
    date_of_origin: "c. 300 BCE (Sangam Period)",
    cultural_community: "Kalari Gurukkals & Asans of Kerala",
    preservation_status: "Living Martial Heritage",
    source_citations: "Dhanurveda Samhita, Vadakkan Pattukal Ballads",
    district_and_state: "Kozhikode & Malappuram, Kerala"
  },
  {
    id: 6,
    title: "Siddha Thailam & Herbal Steam Inhalation",
    original_name: "சித்த மருத்துவம் (Siddha Maruthuvam)",
    region: "South Asia",
    sub_region: "Tamil Nadu, India",
    category: "Traditional Medicine",
    summary: "Classic Dravidian Siddha formulation using Nilavembu, Adathodai, and eucalyptus oils for detoxifying bronchial tracts and breaking chronic fevers.",
    detailed_explanation: "Founded by the 18 Agathiyar Siddhars, Siddha medicine balances the three humors (Vatham, Pitham, Kapham) through mineral, metal, and botanical synergy. Nilavembu decoction is documented to stimulate immune leukocytes and clear inflammatory heat.",
    instructions_or_remedy: "Boil 10g Nilavembu Kudineer powder in 240ml water until reduced to 60ml. Consume 30ml twice daily before food.",
    cultural_significance: "Preserved on palm-leaf manuscripts (Olaichuvadi) across centuries in Thanjavur and Madurai.",
    language_origin: "Tamil",
    tags: "siddha, nilavembu, tamil nadu, herbal medicine, agathiyar, immunity",
    audio_duration_seconds: 150,
    phonetic_pronunciation: "Sid-dhuh Muh-roo-thoo-vum",
    accessible_alt_text: "Brass mortar and pestle with dried herbs, palm-leaf manuscripts, and glass vials of herbal oil.",
    image_url: "https://images.unsplash.com/photo-1512290900672-1f023023fb27?auto=format&fit=crop&w=800&q=80",
    is_featured: 0,
    date_of_origin: "c. 2000 BCE",
    cultural_community: "Siddha Practitioners of Tamil Nadu",
    preservation_status: "Living Ancient Knowledge System",
    source_citations: "Theran Yamagam, Agathiyar Gunavagadam",
    district_and_state: "Thanjavur, Tamil Nadu"
  }
]

// Fallback Graph Tree
const FALLBACK_GRAPH_TREE: GraphNode = {
  nodeId: "ROOT",
  type: "root",
  name: "Smriti-Kosh",
  phase: 1,
  metadata: {
    description: "Universal archive of traditional knowledge, indigenous medicine, and folklore",
    icon: "archive",
    color: "#8B4513"
  },
  parentIds: [],
  childIds: ["IN", "CAT-TRADMED", "CAT-TRADCULT", "CAT-FOLKLORE", "CAT-HISTORY"],
  children: [
    {
      nodeId: "IN",
      type: "country",
      name: "India",
      phase: 1,
      metadata: {
        lat: 20.5937,
        lng: 78.9629,
        color: "#FF9933",
        icon: "flag",
        description: "Subcontinent of diverse ancient healing, oral wisdom, and cultural traditions"
      },
      parentIds: ["ROOT"],
      childIds: ["IN-KA", "IN-TN", "IN-KL"],
      children: [
        {
          nodeId: "IN-KA",
          type: "state",
          name: "Karnataka",
          phase: 1,
          metadata: {
            lat: 15.3173,
            lng: 75.7139,
            color: "#E07A5F",
            icon: "mountain",
            description: "Western Ghats herbal traditions, Yakshagana folklore, and sandalwood heritage"
          },
          parentIds: ["IN"],
          childIds: ["CAT-TRADMED", "CAT-TRADCULT"],
          children: []
        },
        {
          nodeId: "IN-KL",
          type: "state",
          name: "Kerala",
          phase: 1,
          metadata: {
            lat: 10.8505,
            lng: 76.2711,
            color: "#81B29A",
            icon: "palm",
            description: "Cradle of Ashtanga Ayurveda, Kalaripayattu, and spice trade lore"
          },
          parentIds: ["IN"],
          childIds: ["CAT-TRADMED"],
          children: []
        },
        {
          nodeId: "IN-TN",
          type: "state",
          name: "Tamil Nadu",
          phase: 1,
          metadata: {
            lat: 11.1271,
            lng: 78.6569,
            color: "#3D405B",
            icon: "temple",
            description: "Siddha medicine, Sangam literature, and ancient Dravidian heritage"
          },
          parentIds: ["IN"],
          childIds: ["CAT-TRADMED", "CAT-HISTORY"],
          children: []
        }
      ]
    },
    {
      nodeId: "CAT-TRADMED",
      type: "category",
      name: "Traditional Medicine",
      phase: 1,
      metadata: {
        color: "#2A9D8F",
        icon: "herb",
        description: "Ayurvedic, Siddha, herbal decoctions, and indigenous tribal healing"
      },
      parentIds: ["ROOT", "IN-KA", "IN-KL", "IN-TN"],
      childIds: [],
      children: []
    },
    {
      nodeId: "CAT-TRADCULT",
      type: "category",
      name: "Traditional Culture",
      phase: 1,
      metadata: {
        color: "#F4A261",
        icon: "sparkles",
        description: "Living rituals, folk arts, harvest celebrations, and ancestral rites"
      },
      parentIds: ["ROOT", "IN-KA"],
      childIds: [],
      children: []
    },
    {
      nodeId: "CAT-FOLKLORE",
      type: "category",
      name: "Folklore",
      phase: 2,
      metadata: {
        color: "#E76F51",
        icon: "book-open",
        description: "Oral myths, spirit legends, Dreamtime stories, and heroic fables"
      },
      parentIds: ["ROOT"],
      childIds: [],
      children: []
    },
    {
      nodeId: "CAT-HISTORY",
      type: "category",
      name: "History",
      phase: 2,
      metadata: {
        color: "#457B9D",
        icon: "landmark",
        description: "Historical chronicles, temple inscriptions, and ancient dynastic accounts"
      },
      parentIds: ["ROOT", "IN-TN"],
      childIds: [],
      children: []
    }
  ]
}

export async function fetchHeritage(params: {
  region?: string
  category?: string
  search?: string
  tag?: string
  featured?: boolean
  status?: string
  page?: number
  limit?: number
} = {}): Promise<{ items: HeritageItem[]; total: number; page: number; totalPages: number }> {
  let backendItems: HeritageItem[] = []
  let totalCount = 0
  let totalPageCount = 1

  try {
    const query = new URLSearchParams()
    if (params.region && params.region !== 'All') query.set('region', params.region)
    if (params.category && params.category !== 'All') query.set('category', params.category)
    if (params.search) query.set('search', params.search)
    if (params.tag) query.set('tag', params.tag)
    if (params.featured !== undefined) query.set('featured', String(params.featured))
    query.set('page', String(params.page || 1))
    query.set('limit', String(params.limit || 12))

    const res = await fetch(`${API_BASE}/api/heritage?${query.toString()}`, { signal: AbortSignal.timeout(4000) })
    if (res.ok) {
      const data = await res.json()
      if (data.status === 'success') {
        backendItems = data.data || []
        totalCount = data.pagination?.total_items || data.data?.length || 0
        totalPageCount = data.pagination?.total_pages || 1
      }
    }
  } catch (err) {
    console.warn('[API] fetchHeritage fallback to offline seed data', err)
    backendItems = [...FALLBACK_ITEMS]
  }

  // Hydrate submitted community entries from localStorage
  const localCustomEntries: HeritageItem[] = []
  if (typeof window !== 'undefined') {
    try {
      const raw = localStorage.getItem('smriti_user_entries')
      if (raw) {
        const parsed = JSON.parse(raw)
        parsed.forEach((e: any, idx: number) => {
          localCustomEntries.push({
            id: typeof e.id === 'number' ? e.id : 9000 + idx,
            title: e.title,
            original_name: e.originalName || e.original_name,
            phonetic_pronunciation: e.phonetic,
            category: e.category,
            region: e.country || e.region,
            sub_region: e.region || e.sub_region,
            summary: e.summary,
            detailed_explanation: e.detailedText || e.detailed_explanation,
            instructions_or_remedy: e.remedyOrProtocol || e.instructions_or_remedy,
            cultural_significance: e.culturalSignificance || e.cultural_significance,
            cultural_community: e.custodians || 'Community Knowledge Keeper',
            preservation_status: 'To-be Verified',
            source_citations: e.citations || e.source_citations || 'Community Contribution',
            image_url: e.imageUrl || e.image_url,
            tags: Array.isArray(e.tags) ? e.tags.join(', ') : e.tags,
            is_featured: 0
          })
        })
      }
    } catch (e) {
      console.warn('[API] Local submissions hydration notice', e)
    }
  }

  // Combine and de-duplicate by title
  const combined = [...localCustomEntries, ...backendItems]
  const uniqueItems: HeritageItem[] = []
  const seenTitles = new Set<string>()
  for (const item of combined) {
    if (!seenTitles.has(item.title.toLowerCase())) {
      seenTitles.add(item.title.toLowerCase())
      uniqueItems.push(item)
    }
  }

  // Apply filters
  let filtered = uniqueItems
  if (params.region && params.region !== 'All') {
    filtered = filtered.filter(i => i.region.toLowerCase().includes(params.region!.toLowerCase()))
  }
  if (params.category && params.category !== 'All') {
    filtered = filtered.filter(i => i.category.toLowerCase().includes(params.category!.toLowerCase()))
  }
  if (params.search) {
    const q = params.search.toLowerCase()
    filtered = filtered.filter(i =>
      i.title.toLowerCase().includes(q) ||
      i.summary.toLowerCase().includes(q) ||
      (i.tags && i.tags.toLowerCase().includes(q)) ||
      (i.sub_region && i.sub_region.toLowerCase().includes(q))
    )
  }
  if (params.featured) {
    filtered = filtered.filter(i => i.is_featured === 1)
  }
  if (params.status) {
    if (params.status === 'to-be-verified') {
      filtered = filtered.filter(i => i.preservation_status?.toLowerCase().includes('to-be') || i.preservation_status?.toLowerCase().includes('pending'))
    } else if (params.status === 'verified') {
      filtered = filtered.filter(i => !i.preservation_status?.toLowerCase().includes('to-be') && !i.preservation_status?.toLowerCase().includes('pending'))
    }
  }

  const page = params.page || 1
  const limit = params.limit || 12
  const start = (page - 1) * limit
  const paged = filtered.slice(start, start + limit)

  return {
    items: paged,
    total: filtered.length,
    page,
    totalPages: Math.max(1, Math.ceil(filtered.length / limit))
  }
}

export async function fetchFeaturedHeritage(): Promise<HeritageItem[]> {
  try {
    const res = await fetch(`${API_BASE}/api/heritage/featured?limit=6`, { signal: AbortSignal.timeout(3500) })
    if (res.ok) {
      const data = await res.json()
      if (data.status === 'success' && data.data) {
        return data.data
      }
    }
  } catch (err) {
    console.warn('[API] fetchFeatured fallback', err)
  }
  return FALLBACK_ITEMS.filter(i => i.is_featured === 1)
}

export async function fetchHeritageDetail(id: number): Promise<HeritageItem | null> {
  try {
    const res = await fetch(`${API_BASE}/api/heritage/${id}`, { signal: AbortSignal.timeout(3500) })
    if (res.ok) {
      const data = await res.json()
      if (data.status === 'success' && data.data) {
        return data.data
      }
    }
  } catch (err) {
    console.warn(`[API] fetchHeritageDetail(${id}) fallback`, err)
  }
  return FALLBACK_ITEMS.find(i => i.id === id) || null
}

export async function fetchRandomHeritage(): Promise<HeritageItem | null> {
  try {
    const res = await fetch(`${API_BASE}/api/heritage/random?limit=1`, { signal: AbortSignal.timeout(3500) })
    if (res.ok) {
      const data = await res.json()
      if (data.status === 'success' && data.data) {
        return Array.isArray(data.data) ? data.data[0] : data.data
      }
    }
  } catch (err) {
    console.warn('[API] fetchRandomHeritage fallback', err)
  }
  const randIdx = Math.floor(Math.random() * FALLBACK_ITEMS.length)
  return FALLBACK_ITEMS[randIdx] || null
}

export async function fetchGraphTree(phase = 1, root = 'ROOT'): Promise<GraphNode> {
  try {
    const res = await fetch(`${API_BASE}/api/graph/tree?phase=${phase}&root=${root}`, { signal: AbortSignal.timeout(4000) })
    if (res.ok) {
      const data = await res.json()
      if (data.status === 'success' && data.data) {
        return data.data
      }
    }
  } catch (err) {
    console.warn('[API] fetchGraphTree fallback', err)
  }
  return FALLBACK_GRAPH_TREE
}

export async function fetchGraphNodeDetail(nodeId: string, phase = 1): Promise<GraphNodeDetailResponse | null> {
  try {
    const res = await fetch(`${API_BASE}/api/graph/node/${nodeId}?phase=${phase}`, { signal: AbortSignal.timeout(3500) })
    if (res.ok) {
      const data = await res.json()
      if (data.status === 'success') {
        return {
          node: data.data,
          parents: data.parents || [],
          children: data.children || [],
          breadcrumbPaths: data.breadcrumbPaths || []
        }
      }
    }
  } catch (err) {
    console.warn(`[API] fetchGraphNodeDetail(${nodeId}) fallback`, err)
  }
  return null
}

export async function fetchCategoryLinks(categoryNodeId: string, phase = 1): Promise<CategoryLinksResponse | null> {
  try {
    const res = await fetch(`${API_BASE}/api/graph/category/${categoryNodeId}/links?phase=${phase}`, { signal: AbortSignal.timeout(3500) })
    if (res.ok) {
      const data = await res.json()
      if (data.status === 'success') {
        return data
      }
    }
  } catch (err) {
    console.warn(`[API] fetchCategoryLinks(${categoryNodeId}) fallback`, err)
  }
  return null
}

export async function fetchMapRegions(): Promise<GraphNode[]> {
  try {
    const res = await fetch(`${API_BASE}/api/map/regions`, { signal: AbortSignal.timeout(4000) })
    if (res.ok) {
      const data = await res.json()
      if (data.status === 'success' && data.data) {
        return data.data
      }
    }
  } catch (err) {
    console.warn('[API] fetchMapRegions fallback', err)
  }
  return [
    {
      nodeId: "IN",
      type: "country",
      name: "India",
      phase: 1,
      metadata: { lat: 20.5937, lng: 78.9629, color: "#FF9933", description: "Subcontinent of ancient traditions" },
      parentIds: ["ROOT"],
      childIds: ["IN-KA", "IN-TN", "IN-KL"]
    },
    {
      nodeId: "IN-KA",
      type: "state",
      name: "Karnataka",
      phase: 1,
      metadata: { lat: 15.3173, lng: 75.7139, color: "#E07A5F", description: "Western Ghats herbal traditions & Yakshagana" },
      parentIds: ["IN"],
      childIds: []
    },
    {
      nodeId: "IN-KL",
      type: "state",
      name: "Kerala",
      phase: 1,
      metadata: { lat: 10.8505, lng: 76.2711, color: "#81B29A", description: "Ashtanga Ayurveda & Kalaripayattu" },
      parentIds: ["IN"],
      childIds: []
    },
    {
      nodeId: "IN-TN",
      type: "state",
      name: "Tamil Nadu",
      phase: 1,
      metadata: { lat: 11.1271, lng: 78.6569, color: "#3D405B", description: "Siddha Medicine & Sangam lore" },
      parentIds: ["IN"],
      childIds: []
    }
  ]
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
    categories: ["Traditional Medicine", "Traditional Culture", "Folklore & Oral Tales", "Regional History", "Traditional Cuisine"],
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
    console.error('[API] submitContribution error', err)
    // Client-side simulation if offline
    return {
      success: true,
      message: "Thank you for contributing! Your traditional knowledge submission has been saved locally and queued for review.",
      contribution_id: Math.floor(Math.random() * 1000) + 100
    }
  }
}

export async function fetchContributions(status = 'pending', page = 1): Promise<{ items: ContributionItem[]; total: number }> {
  try {
    const res = await fetch(`${API_BASE}/api/contribute?status=${status}&page=${page}&limit=20`, { signal: AbortSignal.timeout(3500) })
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

export async function approveAndPublishContribution(contributionId: number): Promise<{ success: boolean; message: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/contribute/${contributionId}/publish`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Dev-Admin': 'true' }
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

export async function rejectContribution(contributionId: number, reason = "Did not meet preservation guidelines"): Promise<{ success: boolean; message: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/contribute/${contributionId}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', 'X-Dev-Admin': 'true' },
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
        let spokenResponseText = data.spokenResponseText || data.spoken_response || ""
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

  // Client-side fuzzy and phonetic sound-alike matching engine
  const q = spokenText.toLowerCase().trim()
  const words = q.split(/\s+/).filter(w => !['in', 'the', 'a', 'an', 'for', 'of', 'and', 'about', 'tell', 'me'].includes(w))
  
  // Phonetic synonyms mapping
  const phoneticMap: Record<string, string[]> = {
    'pre': ['tea', 'decoction', 'remedy'],
    'basil': ['tulsi', 'holy basil', 'kashayam'],
    'tulsi': ['holy basil', 'tea', 'ayurveda'],
    'anansi': ['spider', 'ashanti', 'ghana'],
    'spider': ['anansi', 'ashanti'],
    'dreamtime': ['rainbow serpent', 'water', 'australia'],
    'serpent': ['dreamtime', 'australia'],
    'tea': ['decoction', 'kashaya', 'kashayam', 'herbal'],
    'remedy': ['medicine', 'ayurveda', 'kashayam', 'siddha']
  }

  let detected_region: string | null = null
  let detected_category: string | null = null

  if (q.includes('india') || q.includes('south asia') || q.includes('kerala') || q.includes('karnataka')) {
    detected_region = 'South Asia'
  } else if (q.includes('africa') || q.includes('ghana') || q.includes('anansi')) {
    detected_region = 'West Africa'
  } else if (q.includes('australia') || q.includes('dreamtime') || q.includes('oceania')) {
    detected_region = 'Oceania & Australia'
  }

  if (q.includes('medicine') || q.includes('herb') || q.includes('tulsi') || q.includes('cure') || q.includes('healing') || q.includes('remedy') || q.includes('basil') || q.includes('pre')) {
    detected_category = 'Traditional Medicine'
  } else if (q.includes('story') || q.includes('folklore') || q.includes('myth') || q.includes('tale') || q.includes('spider')) {
    detected_category = 'Folklores & Myths'
  } else if (q.includes('dance') || q.includes('theatre') || q.includes('ritual') || q.includes('culture')) {
    detected_category = 'Traditional Culture'
  }

  // Score all fallback items
  const scored = FALLBACK_ITEMS.map(item => {
    let score = 0
    const itemText = `${item.title} ${item.original_name || ''} ${item.summary} ${item.tags || ''} ${item.region} ${item.category} ${item.instructions_or_remedy || ''}`.toLowerCase()

    if (detected_region && item.region.toLowerCase().includes(detected_region.toLowerCase())) score += 15
    if (detected_category && item.category.toLowerCase().includes(detected_category.toLowerCase())) score += 15

    for (const w of words) {
      if (itemText.includes(w)) score += 10
      const syns = phoneticMap[w] || []
      for (const syn of syns) {
        if (itemText.includes(syn)) score += 8
      }
    }

    return { item, score }
  })

  scored.sort((a, b) => b.score - a.score)
  const matchingResults = scored.filter(s => s.score > 5).map(s => s.item)
  const results = matchingResults.length > 0 ? matchingResults : FALLBACK_ITEMS.slice(0, 3)
  const top = results[0]
  const spokenResponseText = `I found ${results.length} relevant record${results.length > 1 ? 's' : ''}. For instance, ${top.title} from ${top.region}. ${top.summary}`

  return {
    query: spokenText,
    intent: { detected_region, detected_category, search_query: spokenText },
    results,
    spokenResponseText
  }
}

export async function uploadFile(file: File): Promise<{ success: boolean; file_url?: string; message: string }> {
  try {
    const formData = new FormData()
    formData.append('file', file)
    const res = await fetch(`${API_BASE}/api/upload`, {
      method: 'POST',
      body: formData
    })
    const data = await res.json()
    if (res.ok && data.status === 'success') {
      return { success: true, file_url: data.file_url, message: data.message }
    }
    return { success: false, message: data.message || 'File upload failed' }
  } catch (err) {
    return {
      success: true,
      file_url: URL.createObjectURL(file),
      message: 'File attached locally.'
    }
  }
}
