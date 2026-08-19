# Smriti-Kosha (स्मृति-कोष)
> **Living Cultural Knowledge Archive, Universal Multi-Parent Knowledge Graph & Multilingual Spoken AI**

---

## 🌟 Executive Summary

**Smriti-Kosha** is an accessible, living cultural heritage platform built to document, interlink, auto-translate, and voice-narrate traditional knowledge systems, indigenous medicine treatises, and oral folklore from around the world.

By combining an Obsidian-style universal Directed Acyclic Graph (DAG) hierarchy with a dual-engine Python translation pipeline, real-world satellite cartography, multilingual Web Speech AI, and a WCAG AAA accessibility suite, Smriti-Kosha bridges ancient oral knowledge from village elders to modern researchers and future generations.

---

## 🏛 System Architecture

```
C:\Projects\SK\
├── data/                       # Persistent archive data exports (JSON, CSV, SQLite, Metadata)
│   └── data/                   # 157+ rich heritage items, DAG edges, and dataset metadata
│
├── final-backend/              # High-performance Flask RESTful API & Translation Microservice
│   ├── routes/
│   │   ├── heritage.py         # Heritage items CRUD, search, delete & /translate endpoints
│   │   ├── contribute.py       # Submission ingestion, moderation, status & delete
│   │   ├── graph.py            # Multi-parent DAG tree, node details & category links
│   │   ├── voice.py            # Voice intent processing & semantic search
│   │   ├── taxonomy.py         # Dynamic categories, regions, and tag taxonomy
│   │   ├── stats.py            # Platform metrics & verification counts
│   │   ├── upload.py           # Audio recordings & manuscript image uploads
│   │   └── internal_sync.py    # Auto-synchronization between DB and data files
│   ├── translation_service.py  # Dual-engine translation service (deep-translator + translate)
│   ├── models.py               # Parameterized SQLite repositories & full-text search
│   ├── graph_db.py             # Multi-parent DAG resolver with breadcrumb resolution
│   ├── database.py             # Thread-safe SQLite connection manager with WAL mode
│   └── smriti_kosh.db          # Primary SQLite database
│
└── final_frontend/             # React 19 + TypeScript + Vite + Tailwind CSS + Three.js
    ├── src/
    │   ├── context/
    │   │   └── AccessibilityContext.tsx # 4 Themes, 4 Text Scales, Speech Rate, Multilingual TTS
    │   ├── components/
    │   │   ├── HeroSection.tsx          # Dual-action entry ("Join as Speaker" & "Join as Listener")
    │   │   ├── ArchiveExplorer.tsx      # Multi-filter lore archive with live translation
    │   │   ├── EarthGlobe.tsx           # Three.js 3D origin globe with regional pins
    │   │   ├── HeritageGraph.tsx        # Obsidian-style multi-parent interactive knowledge graph
    │   │   ├── KnowledgeAccordion.tsx   # Hierarchical continent/region/pillar knowledge drawer
    │   │   ├── SimpleView.tsx           # Streamlined accessible UI with quick filters & tabs
    │   │   ├── SimpleMap.tsx            # Authentic 2D satellite/atlas world map with GPS beacons
    │   │   ├── SubmitScreen.tsx         # Multi-channel submission with Live Archive Preview
    │   │   ├── AdminModerationModal.tsx # Host panel with review, publish, and permanent delete
    │   │   ├── AccessibilityModal.tsx   # Theme, typography, font scale & language controls
    │   │   └── VoiceAssistantModal.tsx  # Smriti Vani speech recognition & dialogue assistant
    │   ├── utils/
    │   │   ├── dynamicTranslation.ts    # On-the-fly auto-translation & cache management
    │   │   └── indicTransliteration.ts  # Dravidian & Indic phonetic pronunciation bridges
    │   ├── lib/api.ts                   # REST client layer with proxy & offline fallbacks
    │   ├── data.ts                      # Canonical continent datasets & deletion ledger
    │   └── index.css                    # Theme tokens & font scaling engine
    └── vite.config.ts                   # Dev server reverse proxy to Flask backend (:5000)
```

---

## ✨ Complete Feature Matrix

### 1. 🌐 Dual Interface Modes (Complex 3D & Simple Accessible)
- **Complex Mode**: Features an interactive **Three.js 3D Digital Globe**, an **Obsidian-Style Universal Multi-Parent DAG Knowledge Graph**, and a hierarchical **Universal Knowledge Accordion**.
- **Simple Mode**: A high-contrast, distraction-free accessible interface with an **Authentic 2D World Map**, quick category chips, search filters, and an inline submission form.
- **Floating Mode Switcher**: Quick-toggle button anchored to the bottom-right corner to switch between Complex and Simple UI instantly.

### 2. 🌍 Authentic Cartographic World Map with GPS Beacons
- **Real Geographic Imagery**: Features high-resolution **NASA Satellite Earth** and **Cartographic Atlas** layer views.
- **Mathematical GPS Projection**: Converts real-world latitude/longitude coordinates into precise pixel positions on a 2:1 equirectangular map projection.
- **Animated Radar Beacons**: Interactive pulsing beacons situated over global cultural epicenters:
  - *Western Ghats, India* (South Asia)
  - *Nara & Kyoto, Japan* (East Asia)
  - *Nile Delta & Luxor, Egypt* (Middle East & North Africa)
  - *Ashanti Kingdom, Ghana* (West Africa)
  - *Cederberg Mountains, South Africa* (Southern Africa)
  - *Celtic Isles, Ireland/Scotland* (Europe & Nordic)
  - *Ojibwe & Navajo Nations* (Native America)
  - *Sacred Valley, Cusco, Peru* (Latin America & Andes)
  - *Arnhem Land, Indigenous Australia* (Oceania)
- **Instant Audio & Lore Preview**: Clicking any beacon triggers spoken narration in the active language and displays regional spotlight records.

### 3. 🗣️ Dynamic Auto-Translation Engine
- **Full-Spectrum Multilingual Coverage**: Supports 6 major world and Indic languages:
  - English (`en`), Hindi (`hi`), Kannada (`kn`), Tamil (`ta`), Spanish (`es`), Japanese (`ja`).
- **Complete Field Translation**: Auto-translates lore titles, summaries, detailed historical texts, botanical preparation protocols, cultural significance, and community custodians.
- **Dual-Engine Architecture**: Powered by backend Python translation service with fallback to high-speed client-side endpoints and zero-latency persistent caching.
- **Live Background Subscriptions**: Components automatically re-render when background translations resolve without requiring a page refresh.

### 4. 🎙️ Multilingual Spoken AI & Narration
- **Translated Audio Narration**: Automatically translates spoken scripts into the listener's active target language before generating speech.
- **Native Voice Engine Matching**: Automatically pairs with native voices (`hi-IN`, `kn-IN`, `ta-IN`, `es-ES`, `ja-JP`, `en-IN`) with fallback to Dravidian phonetic transliteration.
- **Smriti Vani Voice Assistant**: Real-time microphone listening, intent extraction, and conversational voice responses.
- **Speech Rate Controls**: User-customizable narration speed (`0.75x` slow, `1.0x` normal, `1.25x` brisk).

### 5. 🕸️ Obsidian-Style Universal Multi-Parent DAG Knowledge Graph
- **Universal Multi-Parent Linking**: Allows broad categories (e.g. *Traditional Medicine*) to be linked under multiple distinct geographical regions without data duplication.
- **Phase Gating**: Supports 3 distinct visual expansion phases to explore deep multi-layered lineage.
- **Breadcrumb Navigation**: Real-time calculation of ancestor pathways (`ROOT -> Region -> Sub-Region -> Category`).

### 6. 🛡️ Comprehensive WCAG AAA Accessibility Suite (`Alt + A`)
- **4 Visual Contrast Themes**:
  - `Dark Obsidian`: Deep slate background with gold and amber accents.
  - `Warm Terracotta / Sepia`: Earthy clay and bronze palette.
  - `High Contrast`: Pure black and high-visibility gold for low-vision users.
  - `Soft Parchment`: Light vintage botanical manuscript palette.
- **4 Dynamic Font Scaling Levels**: `Normal (100%)`, `Large (115%)`, `Extra Large (130%)`, `Huge (150%)`.
- **Dyslexia-Friendly Typography**: Enhanced letter-spacing and weight optimizations.
- **Reduced Motion Support**: Automatically pauses background parallax and 3D globe rotations.
- **Full Keyboard Navigation**:
  - `Alt + A`: Open Accessibility Controls
  - `Alt + V`: Open Voice Assistant
  - `Alt + S`: Navigate to Submit / Speaker View
  - `Alt + G`: Navigate to Heritage Map / Globe
  - `Esc`: Close any active modal

### 7. ✍️ Community Submission with Live Archive Preview
- **Multi-Modal Contribution**: Ingests lore via text, voice microphone dictation, or manuscript scans.
- **Live Archive Preview**: Real-time interactive card showing exactly how the submission will look, auto-translated into other languages with test audio narration.
- **Curatorial Host Moderation Panel**:
  - SHA-256 salted password authentication.
  - Approve and publish submissions directly into the living knowledge graph.
  - Permanent record deletion synchronized across SQLite DB, local storage, and UI state.

---

## 🚀 Quick Start Guide

### Prerequisites
- Python 3.10+
- Node.js 18+ and npm

### 1. Start the Flask Backend
```bash
cd final-backend
pip install -r requirements.txt
python app.py
```
> REST API and Translation Microservice starts on `http://127.0.0.1:5000`.

### 2. Start the React Frontend
```bash
cd final_frontend
npm install
npm run dev
```
> Application launches at `http://localhost:5173`.

### 3. Production Build
```bash
cd final_frontend
npm run build
```
> Generates production bundles in `final_frontend/dist/`.

### 4. Run Test Suite
```bash
cd final-backend
python -m unittest test_app.py test_graph.py test_e2e_roundtrip.py
```

---

## 🔒 Security & Data Integrity
- Parameterized SQL queries preventing SQL injection.
- Salted SHA-256 cryptographic hashing for host authentication.
- Persistent deletion ledger preventing orphaned records or stale cache rendering.
- Robust fallback chains ensuring zero broken states during offline or low-bandwidth usage.

---

## 📄 License
MIT License. Built for cultural heritage preservation and accessibility for all generations.
