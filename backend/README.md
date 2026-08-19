# Smriti Kosh — Graph, Hierarchy & Map Backend Service

This service powers the **Obsidian-style knowledge graph**, regional hierarchy navigation (`Root -> Country -> State -> Category`), interactive map rendering, and universal multi-parent category linking for **Smriti-Kosh**.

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

## 2. Core Concept: Universal Multi-Parent DAG

Category nodes like **"Traditional Medicine" (`CAT-TRADMED`)** are **universally linked**:
- A single category node exists once in the database.
- It is reachable both directly from the `ROOT` node (`ROOT > CAT-TRADMED`) and from any state that possesses entries in that category (`ROOT > IN > IN-KA > CAT-TRADMED` and `ROOT > IN > IN-TN > CAT-TRADMED`).
- Nodes contain a `parentIds: string[]` array and an inverse `childIds: string[]` array kept in sync.

### Node Schema
```json
{
  "nodeId": "CAT-TRADMED",
  "type": "category",
  "name": "Traditional Medicine",
  "parentIds": ["ROOT", "IN-KA", "IN-TN"],
  "childIds": [],
  "phase": 1,
  "metadata": {
    "color": "#2A9D8F",
    "icon": "herb",
    "description": "Ayurvedic, Siddha, herbal decoctions, and indigenous healing"
  },
  "createdAt": "2026-08-18 12:22:00",
  "updatedAt": "2026-08-18 12:24:00"
}
```

---

## 3. Worked Example: Universal Category Linking

### Step 1: Initial Seed State
Initially, `CAT-TRADMED` is linked globally to `ROOT`:
```
ROOT (Smriti-Kosh)
 ├── IN (India)
 │    ├── IN-KA (Karnataka)
 │    ├── IN-TN (Tamil Nadu)
 │    └── IN-KL (Kerala)
 ├── CAT-TRADMED (Traditional Medicine)
 └── CAT-TRADCULT (Traditional Culture)
```

### Step 2: Ingestion Service Adds Karnataka Entry
Dev 1's Content Service approves a Karnataka herbal remedy and calls:
```http
POST /internal/graph/link HTTP/1.1
Host: localhost:5000
X-Internal-API-Key: smriti_internal_secret_sync_key_2026
Content-Type: application/json

{
  "categoryNodeId": "CAT-TRADMED",
  "regionNodeId": "IN-KA"
}
```
**Response (200 OK):**
```json
{
  "status": "success",
  "message": "Successfully synchronized universal link: 'IN-KA' -> 'CAT-TRADMED'.",
  "data": {
    "regionNode": {
      "nodeId": "IN-KA",
      "type": "state",
      "name": "Karnataka",
      "parentIds": ["IN"],
      "childIds": ["CAT-TRADMED"]
    },
    "categoryNode": {
      "nodeId": "CAT-TRADMED",
      "type": "category",
      "name": "Traditional Medicine",
      "parentIds": ["ROOT", "IN-KA"]
    }
  }
}
```

### Step 3: Ingestion Service Adds Tamil Nadu Entry
Content Service approves a Tamil Siddha entry and calls:
```http
POST /internal/graph/link
X-Internal-API-Key: smriti_internal_secret_sync_key_2026

{
  "categoryNodeId": "CAT-TRADMED",
  "regionNodeId": "IN-TN"
}
```

### Step 4: Querying Node Details & Multi-Breadcrumb Paths
When the user or frontend navigates to `CAT-TRADMED`:
```http
GET /api/graph/node/CAT-TRADMED?phase=1
```
**Response (200 OK):**
```json
{
  "status": "success",
  "phase": 1,
  "data": {
    "nodeId": "CAT-TRADMED",
    "type": "category",
    "name": "Traditional Medicine",
    "parentIds": ["ROOT", "IN-KA", "IN-TN"],
    "childIds": [],
    "phase": 1,
    "metadata": {
      "color": "#2A9D8F",
      "icon": "herb"
    }
  },
  "parents": [
    { "nodeId": "ROOT", "name": "Smriti-Kosh", "type": "root" },
    { "nodeId": "IN-KA", "name": "Karnataka", "type": "state" },
    { "nodeId": "IN-TN", "name": "Tamil Nadu", "type": "state" }
  ],
  "children": [],
  "breadcrumbPaths": [
    [
      { "nodeId": "ROOT", "name": "Smriti-Kosh", "type": "root" },
      { "nodeId": "CAT-TRADMED", "name": "Traditional Medicine", "type": "category" }
    ],
    [
      { "nodeId": "ROOT", "name": "Smriti-Kosh", "type": "root" },
      { "nodeId": "IN", "name": "India", "type": "country" },
      { "nodeId": "IN-KA", "name": "Karnataka", "type": "state" },
      { "nodeId": "CAT-TRADMED", "name": "Traditional Medicine", "type": "category" }
    ],
    [
      { "nodeId": "ROOT", "name": "Smriti-Kosh", "type": "root" },
      { "nodeId": "IN", "name": "India", "type": "country" },
      { "nodeId": "IN-TN", "name": "Tamil Nadu", "type": "state" },
      { "nodeId": "CAT-TRADMED", "name": "Traditional Medicine", "type": "category" }
    ]
  ]
}
```

### Step 5: Visualizing Category Regional Links
```http
GET /api/graph/category/CAT-TRADMED/links?phase=1
```
**Response (200 OK):**
```json
{
  "status": "success",
  "phase": 1,
  "categoryNodeId": "CAT-TRADMED",
  "categoryName": "Traditional Medicine",
  "linkedRegionsCount": 3,
  "linkedRegions": [
    { "nodeId": "ROOT", "type": "root", "name": "Smriti-Kosh" },
    { "nodeId": "IN-KA", "type": "state", "name": "Karnataka" },
    { "nodeId": "IN-TN", "type": "state", "name": "Tamil Nadu" }
  ]
}
```

---

## 4. API Reference

### 1. Tree & Graph Hierarchy
* **`GET /api/graph/tree?phase=1`**
  * Returns full nested DAG structure starting at `ROOT`.
  * Phase gating: If `phase=1`, Phase 2 categories (`CAT-FOLKLORE`, `CAT-HISTORY`) are excluded. Calling with `phase=2` dynamically enables them.
* **`GET /api/graph/node/:nodeId?phase=1`**
  * Returns single node, resolved parent/child objects, and all valid `breadcrumbPaths`.
* **`GET /api/graph/category/:categoryNodeId/links?phase=1`**
  * Returns all states/countries linked to this category.

### 2. Internal Link Synchronization (Service-to-Service)
* **`POST /internal/graph/link`**
  * **Headers**: `X-Internal-API-Key: <INTERNAL_API_KEY>`
  * **Body**: `{"categoryNodeId": "CAT-TRADMED", "regionNodeId": "IN-KA"}`
  * Automatically links category to state upon entry approval.

### 3. Interactive Map Data
* **`GET /api/map/regions`**
  * Returns all countries and states with coordinates and GeoJSON boundary links:
  ```json
  {
    "status": "success",
    "count": 4,
    "data": [
      {
        "nodeId": "IN-KA",
        "name": "Karnataka",
        "type": "state",
        "lat": 15.3173,
        "lng": 75.7139,
        "boundaryGeoJsonUrl": "https://raw.githubusercontent.com/geohacker/india/master/state/karnataka.geojson",
        "color": "#E07A5F",
        "icon": "mountain"
      }
    ]
  }
  ```

### 4. Admin Node Management
* **`POST /api/graph/node`**: Create new country, state, or category node.
* **`PATCH /api/graph/node/:nodeId`**: Edit name, metadata, or phase.
* **`POST /api/graph/node/:nodeId/link`**: Manually link a node to a parent (`{"parentNodeId": "IN-KA"}`).
* **`POST /api/graph/node/:nodeId/unlink`**: Manually unlink a node from a parent (`{"parentNodeId": "IN-KA"}`).

---

## 5. Running & Testing

### Environment Setup
```bash
cp .env.example .env
```

### Run Tests
```bash
python test_graph.py
python test_app.py
```

### Start Development Server
```bash
python app.py
```
* Server URL: `http://localhost:5000`
* Health check: `GET http://localhost:5000/api/health`
