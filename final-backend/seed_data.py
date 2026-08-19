"""
Rich seed dataset for Smriti Kosh - Traditional Knowledge & Folklore Archive.
Contains authentic traditional remedies, indigenous folklore, oral epics, and cultural practices
across multiple continents with corroborated submission proof counts.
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
        "is_featured": 1,
        "submission_count": 14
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
        "is_featured": 1,
        "submission_count": 21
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
        "image_url": "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=800&q=80",
        "is_featured": 1,
        "submission_count": 18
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
        "is_featured": 1,
        "submission_count": 23
    },
    {
        "title": "Spider Woman & The Sacred Dreamcatcher Lore",
        "original_name": "Asibikaashi / Spider Woman",
        "region": "Native America",
        "sub_region": "Great Lakes & Plains, Ojibwe Nation",
        "category": "Folklores & Myths",
        "summary": "The sacred Ojibwe epic of the Spider Woman who protected infant dreams, inspiring mothers to weave willow hoop webs with dewdrop beads to trap bad omens.",
        "full_text": "As the Ojibwe nation spread across the vast woodlands and lakes of North America, Asibikaashi (Spider Woman) found it difficult to visit every newborn cradleboard before nightfall. She taught clan mothers and grandmothers how to weave sacred webs out of sinew and willow branches, decorated with feathers and sacred stones. The good dreams find their way through the central hole and slide gently down the soft feathers to the sleeping child, while troublesome thoughts are caught in the web and evaporate in the morning sun.",
        "instructions_or_remedy": "Constructed traditionally with red willow hoops, nettle fiber cordage, and a single center bead. Placed above infants' sleeping hammocks.",
        "cultural_significance": "A profound indigenous symbol of ancestral maternal protection, ecological kinship with insects, and sacred geometric craft.",
        "language_origin": "Anishinaabemowin (Ojibwe)",
        "tags": "dreamcatcher, ojibwe, spider woman, anishinaabe, oral lore, mythology",
        "audio_url": "https://cdn.smriti-kosh.org/audio/spider_woman.mp3",
        "audio_duration_seconds": 190,
        "phonetic_pronunciation": "Ah-see-bee-kah-shee",
        "accessible_alt_text": "Handwoven willow dreamcatcher with soft feathers hanging in early morning golden light.",
        "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
        "is_featured": 1,
        "submission_count": 26
    },
    {
        "title": "Yakshagana: Coastal Karnataka's Sacred Dance-Theatre",
        "original_name": "ಯಕ್ಷಗಾನ (Yakṣagāna)",
        "region": "South Asia",
        "sub_region": "Coastal Karnataka, India",
        "category": "Traditional Culture",
        "summary": "A majestic classical folk theatre combining rhythmic dance, elaborate headgear (Mundale), extempore dialogues, and resonant Chande percussion.",
        "full_text": "Yakshagana literally translates to 'Celestial Music of the Yakshas'. Originating during the Bhakti movement in the 11th-16th centuries, troupes perform night-long open-air epics based on the Mahabharata and Ramayana. Performers undergo hours of natural face makeup using mineral pigments.",
        "instructions_or_remedy": "Performed during the post-harvest winter season (November to May). Requires vigorous training in Tala (rhythm), Natya (gestures), and mythological lore.",
        "cultural_significance": "Acts as living ethical instruction, preserving Kannada epic vocabulary and village bonding through community sponsorship (Harake Seve).",
        "language_origin": "Halegannada (Old Kannada) / Tulu",
        "tags": "yakshagana, karnataka, folk theatre, dance drama, bhakthi, oral epics, chande",
        "audio_url": "https://cdn.smriti-kosh.org/audio/yakshagana_lore.mp3",
        "audio_duration_seconds": 225,
        "phonetic_pronunciation": "Yak-shuh-gah-nuh",
        "accessible_alt_text": "Yakshagana artist in magnificent gold and crimson headgear with expressive face paint and vibrant silk attire.",
        "image_url": "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
        "is_featured": 1,
        "submission_count": 12
    },
    {
        "title": "Kampo Kakkonto Herbal Decoction",
        "original_name": "葛根湯 (Kakkontō)",
        "region": "East Asia",
        "sub_region": "Nara & Kyoto, Japan",
        "category": "Traditional Medicine",
        "summary": "Seven-herb classical formulation based on kudzu root (Pueraria lobata) used for early stages of chills, stiff neck, and immune vitality.",
        "full_text": "Adapted from the classical Shanghan Lun treatises into Japanese Kampo during the Edo period. Prescribed to induce gentle diaphoresis without depleting vital Qi. Widely revered across Kansai households.",
        "instructions_or_remedy": "Simmer 10g kudzu root, ma huang, ginger, jujube, and cinnamon bark in pure water. Drink warm under blankets.",
        "cultural_significance": "Standard household medicine cabinet staple across Japanese families for centuries.",
        "language_origin": "Classical Japanese / Kanbun",
        "tags": "kampo, kakkonto, japan, kudzu, herbalism, immunity",
        "audio_url": "https://cdn.smriti-kosh.org/audio/kakkonto.mp3",
        "audio_duration_seconds": 170,
        "phonetic_pronunciation": "Kahk-kon-toh",
        "accessible_alt_text": "Steaming porcelain cup of amber herbal tea beside dried kudzu root and fresh ginger slices.",
        "image_url": "https://images.unsplash.com/photo-1512290900672-1f023023fb27?auto=format&fit=crop&w=800&q=80",
        "is_featured": 1,
        "submission_count": 10
    },
    {
        "title": "Kintsugi: The Golden Repair Philosophy",
        "original_name": "金継ぎ (Kintsugi)",
        "region": "East Asia",
        "sub_region": "Kyoto & Ishikawa, Japan",
        "category": "Traditional Culture",
        "summary": "Ancient Japanese art of mending broken ceramics with natural Urushi lacquer dusted with powdered gold, celebrating history over perfection.",
        "full_text": "Rooted in Muromachi-era tea ceremonies and Zen Buddhist Wabi-Sabi philosophy. Instead of disguising fractures, Kintsugi highlights them as luminous veins of resilience, honoring the vessel's journey.",
        "instructions_or_remedy": "Purify shards, bond with natural tree Urushi lacquer mixed with rice flour, cure in humid wooden chamber (Muro), and apply pure 24k gold powder.",
        "cultural_significance": "A living philosophical metaphor for psychological healing, trauma recovery, and honoring impermanence.",
        "language_origin": "Japanese",
        "tags": "kintsugi, wabi-sabi, gold joinery, urushi, zen, japanese philosophy",
        "audio_url": "https://cdn.smriti-kosh.org/audio/kintsugi.mp3",
        "audio_duration_seconds": 210,
        "phonetic_pronunciation": "Keen-tsoo-gee",
        "accessible_alt_text": "Dark ceramic tea bowl with glowing gold lacquer seams across its curved body.",
        "image_url": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
        "is_featured": 1,
        "submission_count": 15
    },
    {
        "title": "Pachamama Earth Rites & Andean Coca Lore",
        "original_name": "Haywarikuy / Pachamama",
        "region": "Latin America & Andes",
        "sub_region": "Sacred Valley & Cusco, Peru",
        "category": "Traditional Culture",
        "summary": "Quechua sacred offering ceremony (Pago a la Tierra) returning seeds, flowers, and holy coca leaves to Mother Earth in reciprocal gratitude.",
        "full_text": "In Andean cosmology, Pachamama (Mother Time and Earth) sustains all agricultural life and mountain waters. During the month of August (Chakrayapuy), Paqo shamans assemble the Kintu—three unblemished coca leaves held like a fan—blowing their breath (Phukuy) towards the mountain spirits (Apus) before offering them to the earth with chicha de jora.",
        "instructions_or_remedy": "Assemble an unblemished trio of green coca leaves, whisper prayers of gratitude for health and clean harvest, and bury within sacred earth with unrefined sugar and llama wool.",
        "cultural_significance": "Defines Ayni (sacred reciprocity) across the Quechua and Aymara nations of Peru and Bolivia.",
        "language_origin": "Quechua / Aymara",
        "tags": "pachamama, andes, peru, quechua, ayni, sacred valley, coca leaves",
        "audio_url": "https://cdn.smriti-kosh.org/audio/pachamama.mp3",
        "audio_duration_seconds": 230,
        "phonetic_pronunciation": "Pah-chah-mah-mah and Eye-nee",
        "accessible_alt_text": "Quechua elder in woven Andean chullo holding three green coca leaves against misty mountain peaks.",
        "image_url": "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=800&q=80",
        "is_featured": 1,
        "submission_count": 17
    },
    {
        "title": "Black Seed (Nigella Sativa) Pharaonic Panacea",
        "original_name": "حبة البركة (Habbat al-Barakah)",
        "region": "Middle East & North Africa",
        "sub_region": "Nile Delta & Luxor, Egypt",
        "category": "Traditional Medicine",
        "summary": "Ancient Egyptian and Mediterranean cold-pressed black cumin seed oil used for digestive restoration, asthma relief, and dermatological vitality.",
        "full_text": "Found in the tomb of Pharaoh Tutankhamun and recorded in the Ebers Papyrus (c. 1550 BCE). Referred to across Arabic traditional medicine as 'Habbat al-Barakah' (the seed of blessing), containing potent thymoquinone known to modulate inflammatory cascades.",
        "instructions_or_remedy": "Crush 1 teaspoon of whole black seeds with raw clover honey, or take half teaspoon of cold-pressed oil in warm goat milk each morning.",
        "cultural_significance": "A revered universal restorative across Greco-Roman, Egyptian, and Islamic herbal pharmacopoeia.",
        "language_origin": "Arabic / Ancient Egyptian",
        "tags": "black seed, nigella sativa, egypt, ebers papyrus, herbal oil, middle east",
        "audio_url": "https://cdn.smriti-kosh.org/audio/black_seed.mp3",
        "audio_duration_seconds": 185,
        "phonetic_pronunciation": "Hub-baht ul Bah-rah-kah",
        "accessible_alt_text": "Clay vessel filled with matte black Nigella seeds beside golden cold-pressed oil and clover honey.",
        "image_url": "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80",
        "is_featured": 1,
        "submission_count": 19
    },
    {
        "title": "Hippocratic Willow Bark & Wild Thyme Infusion",
        "original_name": "Ιτέα & Θυμάρι (Itea & Thymari)",
        "region": "Europe & Nordic",
        "sub_region": "Peloponnese & Mount Olympus, Greece",
        "category": "Traditional Medicine",
        "summary": "Classical Hellenic botanical decoction using white willow bark (Salix alba) rich in natural salicin, simmered with wild mountain thyme for aches and fevers.",
        "full_text": "Inscribed by Hippocrates of Kos in the 4th century BCE and later detailed by Dioscorides in De Materia Medica. Greek healers prescribed teas made from the bitter inner bark of willow trees growing along riverbanks to relieve joint stiffness and childbirth pains, forming the historical predecessor to modern salicylic medicine.",
        "instructions_or_remedy": "Simmer 1 tablespoon of shredded dried willow bark in 300ml spring water for 15 minutes. Add a sprig of wild mountain thyme in the last 2 minutes, strain, and sweeten with thyme honey.",
        "cultural_significance": "Foundational pillar of classical Greek medicine and European monastic herbal treatises.",
        "language_origin": "Ancient Greek",
        "tags": "greece, hippocrates, willow bark, salicin, herbal tea, mediterranean",
        "audio_url": "https://cdn.smriti-kosh.org/audio/greek_willow.mp3",
        "audio_duration_seconds": 175,
        "phonetic_pronunciation": "Ee-teh-ah and Thee-mah-ree",
        "accessible_alt_text": "Dried willow bark strips beside wild purple thyme flowers and a brass measuring balance.",
        "image_url": "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
        "is_featured": 1,
        "submission_count": 11
    },
    {
        "title": "Temazcal Copal Steam & Sacred Cacao Medicine",
        "original_name": "Temazcalli & Kakaw",
        "region": "Latin America & Andes",
        "sub_region": "Oaxaca & Yucatan, Mexico",
        "category": "Traditional Medicine",
        "summary": "Indigenous Mesoamerican domed volcanic steam lodge ritual using fragrant copal tree resin, rosemary, and ceremonial stone-ground cacao for cellular detox.",
        "full_text": "In Mayan and Nahuatl tradition, the Temazcalli (house of heat) represents the womb of Tonantzin (Mother Earth). Participants enter in darkness as volcanic stones (Abuelitas) are splashed with herbal infusions of rosemary and copal resin. Accompanied by ceremonial stone-ground Theobroma cacao, the ritual purges respiratory congestion, stimulates peripheral circulation, and realigns spiritual equilibrium.",
        "instructions_or_remedy": "Drink warm stone-ground cacao infused with chili and wild honey prior to entering the heated adobe lodge. Bathe in steam scented with copal and eucalyptus boughs.",
        "cultural_significance": "Central to traditional Zapotec and Maya post-partum restoration and seasonal spiritual renewal.",
        "language_origin": "Nahuatl / Mayan",
        "tags": "temazcal, cacao, copal, mexico, maya, herbal steam, nahua",
        "audio_url": "https://cdn.smriti-kosh.org/audio/temazcal.mp3",
        "audio_duration_seconds": 220,
        "phonetic_pronunciation": "Teh-mahs-kahl and Kah-kow",
        "accessible_alt_text": "Adobe domed temazcal lodge surrounded by fragrant smoke of burning copal incense and clay cups of raw cacao.",
        "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
        "is_featured": 1,
        "submission_count": 20
    }
]

def seed_database(force_recreate=False):
    """Seed SQLite database with rich heritage folklore and medicinal entries."""
    if force_recreate:
        init_db()
    
    conn = get_standalone_db()
    try:
        cursor = conn.cursor()
        if force_recreate:
            cursor.execute("DELETE FROM heritage_items;")
            cursor.execute("DELETE FROM sqlite_sequence WHERE name='heritage_items';")
            conn.commit()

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
                phonetic_pronunciation, accessible_alt_text, image_url, is_featured, submission_count
            ) VALUES (
                :title, :original_name, :region, :sub_region, :category, :summary,
                :full_text, :instructions_or_remedy, :cultural_significance,
                :language_origin, :tags, :audio_url, :audio_duration_seconds,
                :phonetic_pronunciation, :accessible_alt_text, :image_url, :is_featured, :submission_count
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
