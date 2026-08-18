# Smriti-Kosha (स्मृति-कोष)
> **Living Cultural Knowledge Archive, Universal Multi-Parent Knowledge Graph & Spoken Folklore AI**

---

## 🌟 Executive Summary

**Smriti-Kosha** is a cultural preservation platform designed to document, interlink, and narrate traditional knowledge systems, indigenous medicine, and oral folklore across the globe.

By uniting an Obsidian-style universal Directed Acyclic Graph (DAG) hierarchy with Web Speech AI, spatial 3D cartography, and a WCAG-compliant accessibility suite, Smriti-Kosha bridges oral knowledge from village elders to modern researchers and the next generation.

---

## 🏛 System Architecture & Folder Connections

The repository is modularly architected into three interconnected directories:

```
Final sk/
├── data/               # Persistent archive data exports (JSON, CSV, SQLite, Metadata)
│   └── data/           # 157+ rich heritage items, DAG edges, and dataset metadata
│
├── final-backend/      # High-performance Flask RESTful API & Graph Service (Python)
│   ├── routes/         # Heritage, Graph DAG, Map, Contribute, Voice, Stats, Upload, Internal Sync
│   ├── models.py       # Parameterized SQL repositories & full-text search
│   ├── graph_db.py     # Multi-parent DAG resolver with breadcrumb resolution & phase gating
│   ├── category_matcher.py # O(1) canonical synonym hashing & deduplication
│   ├── sync_dataset.py # Automated synchronizer between SQLite & data/ exports
│   └── smriti_kosh.db  # Primary WAL-mode SQLite database
│
└── final_frontend/     # React 19 + TypeScript + Vite + Tailwind CSS + Three.js
    ├── src/
    │   ├── context/    # AccessibilityContext (Theme, scaling, TTS, dyslexia font, motion)
    │   ├── components/ # Hero, ArchiveExplorer, HeritageMap (3D Globe), KnowledgeDAG, Modals
    │   ├── lib/api.ts  # Unified API client layer with proxy & offline fallback
    │   └── App.tsx     # Unified layout with global modals & keyboard navigation
    └── vite.config.ts  # Dev server proxy connecting frontend to Flask backend (:5000)
```

---

## ✨ Key Platform Features

### 1. 🔍 Living Oral & Traditional Knowledge Index
- Real-time search across folklores, botanical ingredients, deities, and remedies.
- Multi-faceted filtering by **Category** (*Traditional Medicine, Culture, Folklore, History, Cuisine*), **Region** (*South Asia, East Asia, West Africa, Native America, Oceania, Europe, Andes, MENA*), and **Living Preservation Status**.
- Dual view toggle (Interactive Card Grid & Compact Archival List).
- Phonetic pronunciation guides and bilingual script rendering (Devanagari, Old Kannada, Tamil, Malayalam, etc.).

### 2. 🌐 3D OriginKit Digital Globe & Spatial Matrix
- Interactive Three.js 3D earth visualization with geographic pins across indigenous cultures.
- Regional breakdown cards with real-time lore streams.

### 3. 🕸 Obsidian-Style Universal DAG (Knowledge Graph)
- Demonstrates true **multi-parent universal category linking** (e.g. *Traditional Medicine* linked simultaneously under India, Karnataka, Kerala, Tamil Nadu without data duplication).
- **Phase Gating** selector (Phase 1, Phase 2, Phase 3).
- Instant breadcrumb pathway resolution (`ROOT -> Country -> State -> Category`).

### 4. 🎙 Smriti Vani — Spoken Folklore & Lore Keeper (Voice AI)
- Live speech recognition via Web Speech Recognition API.
- Semantic NLP intent extraction via backend `/api/voice/process-query`.
- Spoken audio synthesis answers via Web Speech Synthesis.

### 5. 🛡 Universal Accessibility Suite (`Alt + A`)
- **4 Visual Contrast Themes**: Obsidian Dark, Warm Terracotta, High-Contrast AAA Black & Gold, Parchment Paper.
- **Dynamic Text Scaling**: 100% Standard, 115% Large, 130% Extra Large.
- **Dyslexia-Friendly Typography**: Letter-spacing and weight optimizations.
- **Reduced Motion**: Automatically pauses background video parallax and heavy 3D globe rotations.
- **Screen Reader Voice Narration**: Click-to-narrate for every folklore tale.
- **Full Keyboard Navigation**: `Alt + A` (Accessibility), `Alt + V` (Voice Keeper), `Alt + C` (Contribute), `Esc` (Close).

### 6. ✍️ Community Wisdom Ingestion & Curatorial Moderation
- Ingestion pipelines for **Text Lore**, **Voice Recording/Dictation**, and **Manuscript/Field Scans**.
- Curatorial Admin Panel for reviewing, approving, and publishing submissions directly into the live archive.

---

## 🚀 Quick Start Guide

### 1. Start Backend Service
```bash
cd final-backend
pip install -r requirements.txt
python app.py
```
> Backend starts on `http://127.0.0.1:5000` with pre-seeded 157+ records and graph DAG.

### 2. Start Frontend Application
```bash
cd final_frontend
npm install
npm run dev
```
> Open `http://localhost:5173` in your browser.

### 3. Synchronize Database & Data Export
```bash
cd final-backend
python sync_dataset.py
```

### 4. Run Backend Test Suite
```bash
cd final-backend
python -m unittest test_app.py test_graph.py test_e2e_roundtrip.py
```

---

## 🏆 Presentation Highlights for Judges
1. **Zero Cold Start**: Frontend features full offline fallbacks so the application never shows broken states.
2. **True Multi-Parent DAG**: Solves traditional folder hierarchy limits by allowing categories to be linked across any number of geographical regions.
3. **Inclusive by Design**: High-contrast, dyslexia-friendly fonts, and voice narration make the platform accessible to elderly storytellers, children, and differently-abled users alike.
