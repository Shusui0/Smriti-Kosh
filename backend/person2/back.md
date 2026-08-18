# Smriti Kosh — Graph, Hierarchy & Map Backend Service

## Overview
This backend service manages the **Obsidian-style knowledge graph**, regional hierarchy navigation (`Root -> Country -> State -> Category`), interactive map coordinates, and **universal multi-parent category linking** for Smriti-Kosh.

---

## 1. Directory Structure
```
backend/
├── app.py                  # Flask application factory, CORS, and blueprint registration
├── config.py               # Environment configuration (INTERNAL_API_KEY, PORT, DB_PATH)
├── database.py             # SQLite connection manager with WAL mode
├── schema.sql              # Database DDL with graph_nodes, graph_edges, and indexing
├── graph_db.py             # Graph & DAG database engine (breadcrumbs, recursion, linking)
├── seed_graph.py           # Seed script populating Root, Country, States & Phase 1/2 Categories
├── seed_data.py            # Heritage archive seed dataset
├── test_graph.py           # 9 automated tests for Graph, Universal Linking & Map APIs
├── test_app.py             # 13 automated tests for Heritage & Voice Search APIs
├── .env.example            # Environment configuration template
├── README.md               # Complete documentation with worked examples
├── requirements.txt        # Dependencies (Flask, flask-cors)
└── routes/
    ├── __init__.py
    ├── graph.py            # /api/graph (Tree, Node details, Category links, Node CRUD)
    ├── internal_sync.py    # /internal/graph/link (Service-to-service link sync with API Key)
    ├── map.py              # /api/map/regions (Country/State pins, lat/lng & GeoJSON boundaries)
    ├── heritage.py         # /api/heritage (Archive listing, filtering, search)
    ├── contribute.py       # /api/contribute (Community submissions)
    ├── voice.py            # /api/voice (Voice NLP parser & TTS narration generator)
    ├── taxonomy.py         # /api/taxonomy (Regions, categories, tag cloud)
    └── stats.py            # /api/stats (Archive counts & analytics)
```

---

## 2. API Endpoints

### Graph & Hierarchy (`/api/graph`)
* `GET /api/graph/tree?phase=1` — Returns full recursive DAG hierarchy from ROOT. Phase 2 categories (`CAT-FOLKLORE`, `CAT-HISTORY`) are gated when `phase=1`.
* `GET /api/graph/node/:nodeId?phase=1` — Returns single node with full parent/child objects and all valid `breadcrumbPaths` from ROOT.
* `GET /api/graph/category/:categoryNodeId/links?phase=1` — Lists every state/country linked to this category.
* `POST /api/graph/node` — Create country, state, or category node.
* `PATCH /api/graph/node/:nodeId` — Edit node attributes or phase.
* `POST /api/graph/node/:nodeId/link` — Manually link node to parent.
* `POST /api/graph/node/:nodeId/unlink` — Manually unlink node from parent.

### Internal Link Synchronization (`/internal/graph`)
* `POST /internal/graph/link`
  * Header: `X-Internal-API-Key: <INTERNAL_API_KEY>`
  * Body: `{"categoryNodeId": "CAT-TRADMED", "regionNodeId": "IN-KA"}`
  * Automatically synchronizes multi-parent links when entries are approved.

### Map Coordinates & Boundaries (`/api/map`)
* `GET /api/map/regions` — Returns all country and state nodes with `lat`, `lng`, and `boundaryGeoJsonUrl`.

---

## 3. Verification & Execution
* Run graph test suite: `python test_graph.py` (9/9 passing)
* Run full API test suite: `python test_app.py` (13/13 passing)
* Start server: `python app.py` (running on `http://localhost:5000`)
