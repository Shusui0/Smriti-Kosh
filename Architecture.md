# Architecture Specification

## 1. Tech Stack
* **Frontend Framework**: Vite + React + Vanilla CSS (Custom Design System, high contrast, WCAG compliant)
* **Voice & Audio**: Native Browser Web Speech API (`webkitSpeechRecognition` / `SpeechRecognition` & `SpeechSynthesis`)
* **State & Data Indexing**: React Context + FlexSearch / Local Index Engine (fast client-side indexing by region, category, keywords)
* **Storage**: LocalStorage for accessibility preferences and local custom entries backup

## 2. Project Directory Structure
```
zonedout/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── VoiceSearch.jsx
│   │   ├── RegionFilter.jsx
│   │   ├── CategoryFilter.jsx
│   │   ├── KnowledgeCard.jsx
│   │   ├── KnowledgeDetailModal.jsx
│   │   ├── AudioPlayer.jsx
│   │   ├── ContributeModal.jsx
│   │   └── AccessibilityToolbar.jsx
│   ├── data/
│   │   └── heritageData.js (Rich seed dataset of folklores, traditional medicine, and regional practices)
│   ├── services/
│   │   ├── searchIndex.js (Indexing and search engine)
│   │   ├── voiceService.js (Voice recognition and text-to-speech engine)
│   │   └── storageService.js (Local persistence)
│   └── styles/
│       ├── theme.css
│       └── accessibility.css
├── PRD.md
├── Architecture.md
├── Rules.md
├── Phases.md
├── Design.md
├── Memory.md
└── GEMINI.md
```

## 3. Data Flow & System Architecture
```
 [User Voice / Text Input]
            │
            ▼
   [VoiceService / Input] ──► [SearchIndex Service]
            │                         │
            ▼                         ▼
   [Speech Recognition]     [Query Tokenization & Filtering]
                                      │
                                      ▼
                        [Knowledge Repository Data]
                                      │
                                      ▼
                      [Accessible UI Card & Detail View]
                                      │
                                      ▼
                     [SpeechSynthesis Audio Output]
```
