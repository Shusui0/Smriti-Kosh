"""
Rich seed dataset for Smriti Kosh - Traditional Knowledge & Folklore Archive.
Contains authentic traditional remedies, indigenous folklore, oral epics, and cultural practices.
"""
from database import get_standalone_db, init_db

HERITAGE_SEED_ITEMS = [
    {
        "title": "Tulsi (Holy Basil) Respiratory & Immunity Decoction",
        "original_name": "तुलसी कषाय (Tulasi Kashaya)",
        "region": "South Asia",
        "sub_region": "Western Ghats, India",
        "category": "Traditional Medicine",
        "summary": "An ancient Ayurvedic herbal hot infusion using sacred Tulsi leaves, fresh crushed ginger, and black pepper to soothe cold, cough, and fortify respiratory prana.",
        "full_text": "In Vedic and Ayurvedic traditions practiced across the Indian subcontinent for over 3,000 years, Ocimum sanctum (Tulsi) is revered as 'The Incomparable One' and an earthly avatar of divine healing. The traditional decoction, known as Kashayam, is prepared during seasonal shifts (Ritu Sandhi) when atmospheric changes aggravate Kapha and Vata doshas, leading to congestion and sluggish vitality.",
        "instructions_or_remedy": "1. Take 10-12 fresh holy basil leaves and wash gently.\n2. Crush a half-inch piece of fresh ginger and 4 whole black peppercorns in a stone mortar.\n3. Boil in 250ml of clean spring water until reduced to half volume.\n4. Strain and stir in a half teaspoon of raw unheated honey once slightly cooled.\n5. Sip warm twice daily after morning prayers or at dusk.",
        "cultural_significance": "Revered as sacred across Hindu households, where the plant is grown in central courtyards (Tulsi Vrindavan) and worshipped daily as a symbol of protection, air purification, and selfless healing.",
        "language_origin": "Sanskrit / Kannada / Hindi",
        "tags": "ayurveda, tulsi, respiratory, herbal tea, immunity, cold remedy, western ghats",
        "audio_url": "https://cdn.smriti-kosh.org/audio/tulsi_kashaya.mp3",
        "audio_duration_seconds": 165,
        "phonetic_pronunciation": "Tool-see Kuh-shah-yah",
        "accessible_alt_text": "Fresh green Tulsi leaves beside a clay bowl with steaming herbal decoction, whole black peppercorns, and crushed ginger.",
        "image_url": "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80",
        "is_featured": 1
    },
    {
        "title": "The Tale of the Rainbow Serpent & Water Springs",
        "original_name": "Ngalyod / Rainbow Serpent",
        "region": "Oceania & Australia",
        "sub_region": "Arnhem Land, Australia",
        "category": "Folklores & Myths",
        "summary": "The foundational Aboriginal Dreamtime creator who carved river gorges, filled waterholes, and established the sacred law of respecting seasonal water custodianship.",
        "full_text": "In the Dreamtime (Jukurrpa) oral tradition passed through songlines across indigenous Australian nations for over 60,000 years, the Rainbow Serpent is both creator and protector of life-giving waters. Moving beneath the red earth, its colossal coils shaped valleys, gorges, and underground aquifers. When rain meets sunshine, the arched rainbow is its skyward body traveling between billabongs. Disrespecting sacred water sites or taking more than needed invokes drought or restorative floods.",
        "instructions_or_remedy": "Traditional ecological practice dictates singing respect songs before approaching secluded waterholes, never muddying pristine source pools, and leaving fish during spawning moons.",
        "cultural_significance": "Central to Indigenous water governance, ethical kinship with nature, and rock art ceremonial grounds.",
        "language_origin": "Kunwinjku / Aboriginal Australian",
        "tags": "dreamtime, rainbow serpent, indigenous australia, water lore, oral tradition, mythology",
        "audio_url": "https://cdn.smriti-kosh.org/audio/rainbow_serpent.mp3",
        "audio_duration_seconds": 210,
        "phonetic_pronunciation": "Ngal-yod Rain-boh Sur-pent",
        "accessible_alt_text": "Ancient ochre rock art depicting a serpentine deity winding through deep sandstone gorge waterholes.",
        "image_url": "https://images.unsplash.com/photo-1529963183134-61a90db47eaf?auto=format&fit=crop&w=800&q=80",
        "is_featured": 1
    },
    {
        "title": "Anansi the Spider & The Sky God's Stories",
        "original_name": "Kwaku Anansi",
        "region": "West Africa",
        "sub_region": "Ashanti Region, Ghana",
        "category": "Folklores & Myths",
        "summary": "How the quick-witted spider trickster bought all world tales from the Sky God Nyame by capturing the hornets, leopard, and python through wit over strength.",
        "full_text": "In Ashanti folklore of West Africa, all stories once belonged exclusively to Nyame, the Sky God, kept locked in a golden box high in the heavens. When Anansi approached Nyame to buy the tales for humanity, the Sky God demanded an impossible price: a swarm of biting hornets, Osebo the leopard of terrible teeth, and Onini the python. Anansi used cunning psychology rather than brute force—tricking the hornets into a calabash gourd to 'shelter from rain', measuring the python along a bamboo stick, and binding the leopard. Nyame handed over the golden box, dispersing stories to all humankind.",
        "instructions_or_remedy": "Told around village fires (Anansesem) to teach children that intelligence, foresight, and resilience overcome overwhelming odds.",
        "cultural_significance": "Surviving the transatlantic diaspora into Jamaican (Anansi) and Caribbean storytelling, serving as a beacon of cultural memory and intellectual resistance.",
        "language_origin": "Twi / Akan",
        "tags": "anansi, ashanti, west africa, ghana, folklore, storytelling, trickster",
        "audio_url": "https://cdn.smriti-kosh.org/audio/anansi_stories.mp3",
        "audio_duration_seconds": 240,
        "phonetic_pronunciation": "Ah-nahn-see the Kway-koo",
        "accessible_alt_text": "A decorative woven tapestry representing Anansi the spider weaver against warm terracotta background.",
        "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
        "is_featured": 1
    },
    {
        "title": "Navajo Juniper Ash & Piñon Healing Salve",
        "original_name": "Gad (Juniper) & Cha'oł (Piñon)",
        "region": "Native America",
        "sub_region": "Diné Bikéyah (Navajo Nation), Southwest USA",
        "category": "Traditional Medicine",
        "summary": "A sacred indigenous mineral-rich culinary supplement and soothing tree resin balm used for skin restoration, bone strength, and spiritual harmony.",
        "full_text": "For generations across the high deserts of Diné Bikéyah, the Utah Juniper (Gad) and Piñon Pine (Cha'oł) have provided both vital nutrition and restorative balms. Navajo grandmothers burn juniper boughs to create silky silver-gray ash, which is stirred into blue cornmeal (tsé'édó'ii) to dramatically boost bioavailable calcium and minerals. Concurrently, golden pitch collected from sun-warmed piñon bark is blended with tallow or sunflower oil to craft a drawing salve for thorns, cuts, and winter-chapped hands.",
        "instructions_or_remedy": "1. Burn seasoned juniper needles and twigs into fine white-gray ash over clean metal or clay.\n2. Sift ash through horsehair or fine mesh.\n3. Add 1 teaspoon of ash per cup of blue corn batter to unlock vital nutrients and vibrant indigo hue.\n4. For salve: Gently melt wild harvested piñon sap with pure plant oil and beeswax over low coals.",
        "cultural_significance": "Juniper smoke is also wafted across cradleboards and home doorways to bless newborns and maintain Hózhó (walking in beauty, balance, and health).",
        "language_origin": "Diné Bizaad (Navajo)",
        "tags": "navajo, dineh, juniper ash, pinon pine, native american, blue corn, herbal salve",
        "audio_url": "https://cdn.smriti-kosh.org/audio/navajo_juniper.mp3",
        "audio_duration_seconds": 195,
        "phonetic_pronunciation": "Gahd and Cha-olh",
        "accessible_alt_text": "Branch of cedar juniper with frosted blue berries next to a clay dish with fine gray juniper ash and blue cornmeal.",
        "image_url": "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&w=800&q=80",
        "is_featured": 1
    },
    {
        "title": "Elderberry & Raw Honey Winter Elixir",
        "original_name": "Holunderbeeren Saft",
        "region": "Europe & Nordic",
        "sub_region": "Black Forest & Alpine Valleys, Central Europe",
        "category": "Herbal Remedies",
        "summary": "Traditional Celtic and Germanic herbal immune syrup prepared from dark wild Sambucus nigra berries, whole cloves, and cinnamon bark.",
        "full_text": "In European herbal folklore, the Elder tree (Sambucus nigra) was guarded by the 'Elder Mother' (Frau Holle or Hyldemoer), a protective earth spirit. Country folk never cut an elder without asking permission. In late autumn, heavy clusters of dark purple elderberries were simmered with warming spices to create a syrup that sustained families through harsh winters, effectively soothing chest colds and viral fevers before modern remedies existed.",
        "instructions_or_remedy": "1. Strip 2 cups of ripe black elderberries (discard all green berries and stems, which must never be consumed raw).\n2. Simmer in 4 cups of mountain spring water with 1 cinnamon stick, 4 cloves, and 2 tbsp grated ginger for 40 minutes.\n3. Mash berries to release juices and strain through muslin cloth.\n4. Cool to lukewarm (under 40°C) and stir in 1 cup of raw unfiltered honey to preserve enzymes.\n5. Take 1 tablespoon daily throughout winter.",
        "cultural_significance": "Planted beside cottages and barns across Europe to protect the homestead from lightning and illness, celebrated in both Celtic Samhain and Germanic winter solstices.",
        "language_origin": "German / Old Norse / Celtic",
        "tags": "elderberry, herbal syrup, immunity, winter wellness, european folklore, frau holle",
        "audio_url": "https://cdn.smriti-kosh.org/audio/elderberry_elixir.mp3",
        "audio_duration_seconds": 180,
        "phonetic_pronunciation": "Hoh-loon-der-bay-ren",
        "accessible_alt_text": "Ripe dark purple elderberries dripping with juice beside a vintage amber bottle of spiced honey elixir.",
        "image_url": "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
        "is_featured": 0
    },
    {
        "title": "The Bamboo Cutter's Daughter (Kaguya-hime)",
        "original_name": "竹取物語 (Taketori Monogatari)",
        "region": "East Asia",
        "sub_region": "Kyoto Basin, Japan",
        "category": "Folklores & Myths",
        "summary": "Japan's oldest recorded narrative prose, detailing the luminous moon child discovered inside a glowing bamboo stalk and her celestial return to the heavens.",
        "full_text": "Written in the 10th century during the Heian period, Taketori Monogatari is considered the ancestor of all Japanese storytelling. An elderly bamboo cutter named Taketori no Okina finds a stalk shining in the twilight; inside sits a tiny girl no bigger than a thumb. She grows into a maiden of ethereal grace whose radiance illuminates darkness. Noble suitors and even the Emperor seek her hand, but she assigns impossible quests for mythical relics (a jeweled branch of Horai, the fire-rat robe) before revealing she belongs to the Moon Capital and must ascend on a chariot of celestial light.",
        "instructions_or_remedy": "Traditional narrative preserved through Kamishibai paper theater and ancient lunar autumn festivals (Tsukimi).",
        "cultural_significance": "Deeply embedded in Japanese aesthetic concepts of 'Mono no aware' (the pathos and transience of beauty) and autumn moon-viewing rituals.",
        "language_origin": "Classical Japanese (Yamato-kotoba)",
        "tags": "kaguya hime, bamboo cutter, japanese folklore, heian period, moon lore, tsukimi",
        "audio_url": "https://cdn.smriti-kosh.org/audio/kaguya_hime.mp3",
        "audio_duration_seconds": 230,
        "phonetic_pronunciation": "Tah-kay-toh-ree Moh-noh-gah-tah-ree",
        "accessible_alt_text": "A moonlit bamboo forest with golden glowing light illuminating a bamboo stalk.",
        "image_url": "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80",
        "is_featured": 1
    },
    {
        "title": "Turmeric & Amla Radiant Golden Tonic (Haldi-Amla Ras)",
        "original_name": "हरिद्रा आमलकी रसायन (Haridra Amalaki Rasayana)",
        "region": "South Asia",
        "sub_region": "Kerala & Tamil Nadu, India",
        "category": "Traditional Medicine",
        "summary": "Classic rejuvenating Rasayana blending raw wild turmeric root and Indian gooseberry (Amla) for metabolic balance, digestion, and cellular longevity.",
        "full_text": "Described in the Charaka Samhita as the premier Rasayana (rejuvenator) for balancing all three doshas—particularly Pitta and Kapha. Fresh Amla (Emblica officinalis), possessing five of the six traditional Ayurvedic tastes, provides unmatched Vitamin C and bioflavonoids, while Haridra (Curcuma longa) purifies the blood channels (Srotas) and calms inflammation throughout the digestive tract.",
        "instructions_or_remedy": "1. Extract fresh juice from 2 fresh green Amla fruits.\n2. Grate a 1-inch rhizome of fresh yellow turmeric and squeeze out juice.\n3. Combine 15ml amla juice and 5ml turmeric juice in half glass of warm water.\n4. Add a pinch of black salt (Kala Namak) or honey.\n5. Drink on an empty stomach at sunrise.",
        "cultural_significance": "Fundamental staple of South Indian home kitchen pharmacy ('Anjaraipetti') passed down by grandmothers through generations.",
        "language_origin": "Sanskrit / Tamil / Malayalam",
        "tags": "ayurveda, turmeric, amla, golden tonic, longevity, rasayana, kerala healing",
        "audio_url": "https://cdn.smriti-kosh.org/audio/haridra_amalaki.mp3",
        "audio_duration_seconds": 170,
        "phonetic_pronunciation": "Hah-rid-rah Ah-muh-luh-kee",
        "accessible_alt_text": "Bright orange turmeric roots and plump green amla berries arranged on a banana leaf.",
        "image_url": "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80",
        "is_featured": 0
    },
    {
        "title": "Muña & Coca Leaf High-Altitude Infusion",
        "original_name": "Infusión de Muña Andina",
        "region": "Latin America & Andes",
        "sub_region": "Cusco & Sacred Valley, Peru",
        "category": "Traditional Medicine",
        "summary": "Indigenous Quechua highland aromatic mint tea used for centuries to overcome soroche (altitude sickness), ease stomach cramping, and warm the Andean spirit.",
        "full_text": "In the high altitudes of the Peruvian Andes (above 3,500m), Minthostachys mollis (Muña) grows wild along ancient Incan stone terraces. Known as the 'Andean Mint', its aromatic leaves are rich in essential oils like pulegone and menthone. Quechua communities combine freshly gathered muña leaves with sacred coca leaves (Kuka) to oxygenate blood, prevent nausea during steep mountain journeys, and soothe digestive ailments after hearty quinoa and potato stews.",
        "instructions_or_remedy": "1. Steep a small palmful of fresh or sun-dried muña sprigs in near-boiling water for 5-7 minutes.\n2. Inhale the refreshing vapor deeply to open nasal passages.\n3. Drink unsweetened or with a drop of raw chancaca (unrefined cane sugar) while ascending mountain passes.",
        "cultural_significance": "Offered during 'Pago a la Tierra' (Pachamama earth offerings) as a fragrant gift of gratitude to mountain deities (Apus).",
        "language_origin": "Quechua / Andean Spanish",
        "tags": "quechua, andes, peru, muna mint, altitude sickness, incan medicine, pachamama",
        "audio_url": "https://cdn.smriti-kosh.org/audio/muna_infusion.mp3",
        "audio_duration_seconds": 185,
        "phonetic_pronunciation": "Moon-yah Ahn-dee-nah",
        "accessible_alt_text": "Ceramic clay mug of steaming green muña mint tea overlooking Incan mountain terraces.",
        "image_url": "https://images.unsplash.com/photo-1509299349698-dd22323b5963?auto=format&fit=crop&w=800&q=80",
        "is_featured": 1
    },
    {
        "title": "The Legend of the White Snake (Bai Suzhen)",
        "original_name": "白蛇传 (Bái Shé Zhuàn)",
        "region": "East Asia",
        "sub_region": "Hangzhou, West Lake, China",
        "category": "Folklores & Myths",
        "summary": "One of China's four great folk folktales, celebrating love, traditional Chinese herbal medicine, and the powerful white snake spirit who ran a healing pharmacy.",
        "full_text": "Originating during the Tang and Song Dynasties and popularized in Ming opera, the Legend tells of Bai Suzhen, a thousand-year-old white snake immortal who takes human form. Along the Broken Bridge at West Lake in Hangzhou, she meets and marries Xu Xian, an apprentice apothecary. Together they open the Baohe Tang pharmacy, where Bai Suzhen uses her supernatural insight and deep herbal knowledge to cure common townspeople of plague and fevers for free, defying dogmatic prejudice.",
        "instructions_or_remedy": "Celebrated during Dragon Boat Festival (Duanwu Jie) with the traditional drinking of Realgar wine and hanging of Artemisia (mugwort) bundles on doorposts.",
        "cultural_significance": "Symbol of unwavering devotion, public health service through herbal medicine, and resistance to rigid orthodoxy.",
        "language_origin": "Mandarin Chinese",
        "tags": "white snake, west lake, hangzhou, chinese folklore, herbal pharmacy, duanwu",
        "audio_url": "https://cdn.smriti-kosh.org/audio/white_snake.mp3",
        "audio_duration_seconds": 255,
        "phonetic_pronunciation": "Bye Shoo-jen By-Shuh-Jwahn",
        "accessible_alt_text": "Mist-covered Chinese willow tree and ancient arched stone bridge on Hangzhou West Lake.",
        "image_url": "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?auto=format&fit=crop&w=800&q=80",
        "is_featured": 0
    },
    {
        "title": "Frankincense (Luban) & Myrrh Purification Steam",
        "original_name": "لبان عماني (Luban Dhofari)",
        "region": "Middle East & North Africa",
        "sub_region": "Dhofar Governorate, Oman",
        "category": "Cultural Rites",
        "summary": "Ancient resin fumigation and medicinal water infusions used along the Incense Route for pulmonary health, oral hygiene, and sacred atmospheric cleansing.",
        "full_text": "Harvested from Boswellia sacra trees clinging to limestone cliffs in Southern Oman's Dhofar region, Hojari Frankincense was once worth more than its weight in gold. Bedouin families and coastal traders have burned tears of green frankincense on charcoal censers (Majmar) for over four millennia. Beyond aromatic hospitality, the smoke sanitizes indoor air, repels desert insects, and soothes bronchial spasms, while white resin droplets are chewed as traditional gum for teeth and stomach comfort.",
        "instructions_or_remedy": "1. Soak 2-3 translucent green Hojari frankincense tears in a pitcher of pure cool water overnight.\n2. Sip the fragrant water through the day to calm gastritis and soothe throat inflammation.\n3. Place tears upon burning coconut charcoal in a traditional clay burner to fumigate living spaces after recovery from illness.",
        "cultural_significance": "Essential element of Arabian hospitality, wedding rites, and ancient trade routes connecting the Mediterranean, Mesopotamia, and India.",
        "language_origin": "Arabic / Jebbali",
        "tags": "frankincense, luban, oman, dhofar, incense route, purification, resin remedy",
        "audio_url": "https://cdn.smriti-kosh.org/audio/frankincense_luban.mp3",
        "audio_duration_seconds": 200,
        "phonetic_pronunciation": "Loo-bahn Dhoh-fah-ree",
        "accessible_alt_text": "Translucent amber and green tears of raw frankincense resin resting on a carved Arabian clay burner.",
        "image_url": "https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=800&q=80",
        "is_featured": 1
    },
    {
        "title": "Kawakawa Leaf Healing Poultice & Tonic",
        "original_name": "Rongoā Māori: Kawakawa",
        "region": "Oceania & Australia",
        "sub_region": "Aotearoa (New Zealand)",
        "category": "Traditional Medicine",
        "summary": "Core plant medicine of Rongoā Māori traditional healing, using heart-shaped Piper excelsum leaves for eczema, bruises, and toothache relief.",
        "full_text": "In Māori traditional medicine (Rongoā Māori), Kawakawa is recognized by its heart-shaped, aromatic leaves, often riddled with holes created by looper caterpillars—a sign Māori healers look for, as caterpillars target the most chemically potent leaves. Kawakawa contains myristicin and diayangambin, providing natural analgesic and anti-inflammatory effects. Leaves are steeped as a bitter cleansing tea or crushed into warm poultices applied directly to aching joints.",
        "instructions_or_remedy": "1. Gather leaves with permission (karakia/prayer) in the morning, selecting caterpillar-nibbled leaves.\n2. Bruise 5 leaves in boiling water for 10 minutes.\n3. Drink warm for digestion or chill to use as an antiseptic wash for skin irritations.",
        "cultural_significance": "Emblematic of Rongoā Māori, where healing is holistic—incorporating Taha Tinana (physical), Taha Hinengaro (mental), Taha Wairua (spiritual), and Taha Whānau (family).",
        "language_origin": "Te Reo Māori",
        "tags": "maori, rongoa, kawakawa, aotearoa, new zealand, plant medicine, poultice",
        "audio_url": "https://cdn.smriti-kosh.org/audio/kawakawa_maori.mp3",
        "audio_duration_seconds": 190,
        "phonetic_pronunciation": "Kah-wah-kah-wah",
        "accessible_alt_text": "Vibrant green heart-shaped Kawakawa leaves with natural caterpillar markings on native moss.",
        "image_url": "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80",
        "is_featured": 0
    },
    {
        "title": "The Epic of Gilgamesh & The Herb of Immortality",
        "original_name": "Old Babylonian Gilgamesh Epic",
        "region": "Middle East & North Africa",
        "sub_region": "Mesopotamia (Modern Iraq)",
        "category": "Oral Epics",
        "summary": "Humanity's oldest recorded epic poem on friendship, grief, and the spiky water-thorn 'Old Man Becomes Young' found at the bottom of the cosmic sea.",
        "full_text": "Inscribed on clay cuneiform tablets discovered at Nineveh, the epic recounts the heroic journey of King Gilgamesh of Uruk. Grief-stricken over the death of his beloved friend Enkidu, Gilgamesh crosses the Waters of Death seeking eternal life from the flood survivor Utnapishtim. Utnapishtim reveals the secret of a prickly plant growing in the abyssal depths (Abzu) that restores youth. Gilgamesh ties stones to his feet, dives into the deep, and claims the plant, intending to share it with his city's elders, before a serpent steals it while he bathes.",
        "instructions_or_remedy": "Historically recited by bardic poets (Nāru) accompanied by lyre and drum during royal coronations and midwinter festivals.",
        "cultural_significance": "The primordial archetypal hero's journey dealing with human mortality, grief, community duty, and botanical wisdom.",
        "language_origin": "Akkadian / Sumerian",
        "tags": "gilgamesh, mesopotamia, uruk, cuneiform, epic, immortality herb, oral literature",
        "audio_url": "https://cdn.smriti-kosh.org/audio/gilgamesh_epic.mp3",
        "audio_duration_seconds": 260,
        "phonetic_pronunciation": "Gil-gah-mesh of Oo-rook",
        "accessible_alt_text": "Ancient Mesopotamian cuneiform clay tablet with carved wedge script in golden sidelight.",
        "image_url": "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80",
        "is_featured": 1
    }
]

def seed_database(force_recreate=False):
    """Seed SQLite database with rich heritage folklore and medicinal entries."""
    if force_recreate:
        init_db()
    
    conn = get_standalone_db()
    try:
        # Check if already seeded
        cursor = conn.cursor()
        cursor.execute("SELECT COUNT(*) as count FROM heritage_items;")
        row = cursor.fetchone()
        if row and row["count"] > 0 and not force_recreate:
            print(f"Database already contains {row['count']} heritage entries. Skipping seed.")
            return row["count"]

        insert_sql = """
            INSERT INTO heritage_items (
                title, original_name, region, sub_region, category, summary,
                full_text, instructions_or_remedy, cultural_significance,
                language_origin, tags, audio_url, audio_duration_seconds,
                phonetic_pronunciation, accessible_alt_text, image_url, is_featured
            ) VALUES (
                :title, :original_name, :region, :sub_region, :category, :summary,
                :full_text, :instructions_or_remedy, :cultural_significance,
                :language_origin, :tags, :audio_url, :audio_duration_seconds,
                :phonetic_pronunciation, :accessible_alt_text, :image_url, :is_featured
            );
        """
        cursor.executemany(insert_sql, HERITAGE_SEED_ITEMS)
        conn.commit()
        print(f"Successfully seeded {len(HERITAGE_SEED_ITEMS)} heritage items into database!")
        return len(HERITAGE_SEED_ITEMS)
    finally:
        conn.close()

if __name__ == "__main__":
    init_db()
    seed_database(force_recreate=True)
