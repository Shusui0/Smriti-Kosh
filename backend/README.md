# Smriti-Kosh: Content & Contribution Backend

Backend service for **Smriti-Kosh** — a digital preservation and indexing platform for regional historical knowledge: **Traditional Medicine**, **Traditional Culture** (Phase 1), and **Folklore & History** (Phase 2).

---

## 🏛️ Graph Service Integration Architecture

> **Crucial Integration Rule**: This backend service does **NOT** own category or region hierarchies. Categories and regions are graph nodes owned and maintained by a separate **Graph Service**. 
>
> Every entry in Smriti-Kosh references an opaque `categoryNodeId` and a state-level `regionNodeId` (formatted as `{countryCode}-{stateCode}`).

### Seed Node Identifiers

| Category Node ID | Name | Phase | Status |
| :--- | :--- | :---: | :--- |
| `CAT-TRADMED` | Traditional Medicine | 1 | **Active** (Visible by default) |
| `CAT-TRADCULT` | Traditional Culture | 1 | **Active** (Visible by default) |
| `CAT-FOLKLORE` | Folklore & Oral Tales | 2 | **Supported** (Gated; requires `?phase=2`) |
| `CAT-HISTORY` | Regional History | 2 | **Supported** (Gated; requires `?phase=2`) |

#### Sample Region Node IDs
* `IN-KA` (Karnataka, India)
* `IN-TN` (Tamil Nadu, India)
* `IN-KL` (Kerala, India)
* `IN-MH` (Maharashtra, India)
* `IN-RJ` (Rajasthan, India)
* `IN-WB` (West Bengal, India)

### Graph-Sync Hook
When any submission is **approved** by an administrator (`PATCH /api/entries/:id/approve`), this backend automatically triggers a non-blocking hook to the Graph Service:
```http
POST {GRAPH_SERVICE_URL}/internal/graph/link
Content-Type: application/json

{
  "categoryNodeId": "CAT-TRADMED",
  "regionNodeId": "IN-KA"
}
```
*If the Graph Service is unreachable during local development, a warning is logged and the approval completes successfully without failing.*

---

## 📂 Project Directory Structure

```
backend/
├── .env.example              # Environment variables template
├── .gitignore                # Git exclusions (node_modules, uploads, .env)
├── package.json              # Express, Mongoose, Multer, Tesseract.js, JWT, Bcrypt
├── README.md                 # Complete API documentation & guide
├── scripts/
│   └── seed.js               # Database seeder with 10 mock entries across regions/phases
├── src/
│   ├── app.js                # Express app setup, CORS, static uploads, routing
│   ├── server.js             # HTTP server bootstrap & graceful shutdown
│   ├── config/
│   │   ├── constants.js      # Seed node IDs, phase derivation, region regex
│   │   └── db.js             # MongoDB connection via Mongoose
│   ├── controllers/
│   │   ├── authController.js       # Auth (register, login, getMe)
│   │   ├── entryController.js      # Text, voice, file ingestion & public search
│   │   └── moderationController.js # Pending review, approval + graph-sync, rejection
│   ├── middleware/
│   │   ├── auth.js           # JWT authentication & role-based authorization
│   │   ├── errorHandler.js   # Centralized error handler + 404 handler
│   │   ├── upload.js         # Multer configuration for audio & docs/images
│   │   └── validate.js       # Payload validation for node IDs & formats
│   ├── models/
│   │   ├── Entry.js          # Cultural entry schema + full-text search index
│   │   └── User.js           # Contributor & Admin user schema
│   ├── routes/
│   │   ├── authRoutes.js     # /api/auth routes
│   │   └── entryRoutes.js    # /api/entries routes
│   ├── services/
│   │   ├── graphSyncService.js      # Non-blocking graph link synchronization
│   │   ├── ocrService.js            # Tesseract OCR text extraction for docs/images
│   │   ├── whisperService.js        # OpenAI Whisper STT API + offline fallback
│   │   └── storage/
│   │       ├── storageAdapter.js     # Abstract storage interface
│   │       └── localStorageAdapter.js# Local disk storage (/uploads/audio, /uploads/docs)
└── uploads/
    ├── audio/                # Uploaded audio recordings (.mp3, .wav, .m4a, etc.)
    └── docs/                 # Uploaded documents & scanned images (.pdf, .jpg, etc.)
```

---

## ⚙️ Setup & Installation

### 1. Prerequisites
- **Node.js**: v18+ 
- **MongoDB**: Local instance running on `mongodb://127.0.0.1:27017` or a MongoDB Atlas URI.

### 2. Environment Configuration
Create a `.env` file from `.env.example`:
```bash
cp .env.example .env
```

Example `.env`:
```env
PORT=5000
NODE_ENV=development
DB_URI=mongodb://127.0.0.1:27017/smriti_kosh
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=7d
GRAPH_SERVICE_URL=http://localhost:6000
WHISPER_API_KEY=your_openai_whisper_key_or_leave_empty_for_mock_stt
STORAGE_DRIVER=local
BASE_URL=http://localhost:5000
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Seed Database with Mock Archival Data
```bash
npm run seed
```
Creates:
- **Admin**: `admin@smritikosh.org` / `adminPassword123`
- **Contributor**: `scholar@smritikosh.org` / `scholarPassword123`
- **10 Mock Entries** covering `IN-KA`, `IN-TN`, `IN-KL`, `IN-MH`, `IN-RJ` across Phase 1 (`CAT-TRADMED`, `CAT-TRADCULT`) and Phase 2 (`CAT-FOLKLORE`, `CAT-HISTORY`).

### 5. Start the Server
```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

---

## 📡 Complete API Reference

### 1. Authentication Endpoints

#### `POST /api/auth/register`
Register a new contributor or admin account.

*Request Body:*
```json
{
  "username": "kavitha_folk",
  "email": "kavitha@smritikosh.org",
  "password": "securePassword123",
  "fullName": "Dr. Kavitha Rao",
  "role": "contributor"
}
```

*Response (201 Created):*
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "_id": "66c1f8a7e4b0123456789abc",
      "username": "kavitha_folk",
      "email": "kavitha@smritikosh.org",
      "fullName": "Dr. Kavitha Rao",
      "role": "contributor",
      "createdAt": "2026-08-18T06:45:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### `POST /api/auth/login`
Log in and retrieve a JWT bearer token.

*Request Body:*
```json
{
  "emailOrUsername": "admin@smritikosh.org",
  "password": "adminPassword123"
}
```

*Response (200 OK):*
```json
{
  "success": true,
  "message": "Logged in successfully",
  "data": {
    "user": {
      "_id": "66c1f8a7e4b0123456789def",
      "username": "admin",
      "email": "admin@smritikosh.org",
      "role": "admin"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### `GET /api/auth/me`
*Headers:* `Authorization: Bearer <TOKEN>`

---

### 2. Ingestion Endpoints (Authenticated)

#### `POST /api/entries/text`
Submit text-based cultural knowledge.

*Headers:* `Authorization: Bearer <TOKEN>`, `Content-Type: application/json`

*Request Body:*
```json
{
  "title": "Kashaya Herbal Decoction for Monsoon Health",
  "description": "Crushed black pepper, coriander seeds, cumin, and dry ginger boiled in water with jaggery.",
  "categoryNodeId": "CAT-TRADMED",
  "regionNodeId": "IN-KA",
  "language": "kn",
  "contributorName": "Dr. Ayush Sharma",
  "contributorContact": "ayush@heritage.org",
  "dateCollected": "2025-09-12"
}
```

*Response (201 Created):*
```json
{
  "success": true,
  "message": "Text entry submitted successfully and is pending review",
  "data": {
    "id": "66c1fab1e4b0123456789001",
    "title": "Kashaya Herbal Decoction for Monsoon Health",
    "description": "Crushed black pepper, coriander seeds, cumin, and dry ginger boiled in water with jaggery.",
    "categoryNodeId": "CAT-TRADMED",
    "regionNodeId": "IN-KA",
    "countryCode": "IN",
    "phase": 1,
    "sourceType": "text",
    "language": "kn",
    "contributorName": "Dr. Ayush Sharma",
    "status": "pending",
    "dateCollected": "2025-09-12T00:00:00.000Z",
    "createdAt": "2026-08-18T06:50:00.000Z"
  }
}
```

#### `POST /api/entries/voice`
Submit audio recording with automatic **Whisper STT** transcription.

*Headers:* `Authorization: Bearer <TOKEN>`, `Content-Type: multipart/form-data`

*Form-Data Fields:*
- `audio`: File (e.g. `recording.mp3`, `voice.wav`)
- `title`: "Oral Ballad of Malnad Folk Healers"
- `categoryNodeId`: "CAT-TRADMED"
- `regionNodeId`: "IN-KA"
- `language`: "kn"
- `contributorName`: "Shambhu Bhat"
- `description`: *(optional; auto-filled by STT transcript if omitted)*

*Response (201 Created):*
```json
{
  "success": true,
  "message": "Voice entry uploaded and transcribed successfully, pending review",
  "data": {
    "id": "66c1fac3e4b0123456789002",
    "title": "Oral Ballad of Malnad Folk Healers",
    "transcript": "Traditional oral knowledge recorded from local elder explaining seasonal herbs...",
    "mediaUrl": "http://localhost:5000/uploads/audio/audio-1723963800000-12345.mp3",
    "categoryNodeId": "CAT-TRADMED",
    "regionNodeId": "IN-KA",
    "countryCode": "IN",
    "phase": 1,
    "sourceType": "voice",
    "status": "pending"
  }
}
```

#### `POST /api/entries/file`
Submit scanned document or image with automatic **Tesseract OCR** text extraction.

*Headers:* `Authorization: Bearer <TOKEN>`, `Content-Type: multipart/form-data`

*Form-Data Fields:*
- `file`: File (e.g. `palm_leaf_scan.jpg`, `manuscript.pdf`)
- `title`: "Ancient Palm Leaf Inscription on Kaveri River Dykes"
- `categoryNodeId`: "CAT-HISTORY"
- `regionNodeId`: "IN-TN"
- `language`: "ta"
- `contributorName`: "Prof. S. Krishnan"

*Response (201 Created):*
```json
{
  "success": true,
  "message": "Document entry uploaded and processed successfully, pending review",
  "data": {
    "id": "66c1fad7e4b0123456789003",
    "title": "Ancient Palm Leaf Inscription on Kaveri River Dykes",
    "rawFileUrl": "http://localhost:5000/uploads/docs/doc-1723963800000-67890.jpg",
    "transcript": "[Extracted text from palm leaf inscription...]",
    "categoryNodeId": "CAT-HISTORY",
    "regionNodeId": "IN-TN",
    "countryCode": "IN",
    "phase": 2,
    "sourceType": "file",
    "status": "pending"
  }
}
```

---

### 3. Search & Retrieval Endpoints (Public)

#### `GET /api/entries/search`
Full-text search across titles, descriptions, and transcripts with filtering & pagination.

*Query Parameters:*
- `query` *(optional)*: Full-text search term
- `categoryNodeId` *(optional)*: e.g. `CAT-TRADMED`
- `regionNodeId` *(optional)*: e.g. `IN-KA`
- `phase` *(optional)*: `1` or `2` (Defaults to `1` — Phase 2 entries are hidden by default)
- `language` *(optional)*: e.g. `kn`, `ta`, `en`
- `page` *(optional, default 1)*
- `limit` *(optional, default 20)*

*Example Request:*
`GET /api/entries/search?query=monsoon&regionNodeId=IN-KA`

*Response (200 OK):*
```json
{
  "success": true,
  "data": {
    "entries": [
      {
        "id": "66c1fab1e4b0123456789001",
        "title": "Kashaya Herbal Decoction for Seasonal Respiratory Wellness",
        "description": "A time-tested Malnad household remedy...",
        "categoryNodeId": "CAT-TRADMED",
        "regionNodeId": "IN-KA",
        "countryCode": "IN",
        "phase": 1,
        "sourceType": "voice",
        "status": "approved"
      }
    ],
    "pagination": {
      "total": 1,
      "page": 1,
      "limit": 20,
      "totalPages": 1
    },
    "appliedFilters": {
      "phase": 1,
      "categoryNodeId": null,
      "regionNodeId": "IN-KA",
      "language": null,
      "query": "monsoon"
    }
  }
}
```

#### `GET /api/entries/region/:regionNodeId`
Get all approved entries for a specific state/region.

*Example:* `GET /api/entries/region/IN-TN`

#### `GET /api/entries/category/:categoryNodeId`
Get all approved entries for a category across all regions.

*Example:* `GET /api/entries/category/CAT-TRADMED`

#### `GET /api/entries/:id`
Get full details of a single entry. Public for approved entries; requires auth for pending/rejected entries.

---

### 4. Moderation Endpoints (Admin Only)

#### `GET /api/entries/pending`
List unapproved submissions awaiting review.

*Headers:* `Authorization: Bearer <ADMIN_TOKEN>`

*Query Parameters:* `?phase=1&categoryNodeId=CAT-TRADMED&page=1&limit=25`

#### `PATCH /api/entries/:id/approve`
Approve an entry and dispatch the **Graph-Sync Hook** to link category and region.

*Headers:* `Authorization: Bearer <ADMIN_TOKEN>`

*Response (200 OK):*
```json
{
  "success": true,
  "message": "Entry 'Warli Indigenous Wall Art' successfully approved.",
  "data": {
    "entry": {
      "id": "66c1fae0e4b0123456789004",
      "title": "Warli Indigenous Rice-Paste Sacred Wall Art",
      "categoryNodeId": "CAT-TRADCULT",
      "regionNodeId": "IN-MH",
      "status": "approved"
    },
    "graphSync": {
      "success": true,
      "data": { "linked": true }
    }
  }
}
```

#### `PATCH /api/entries/:id/reject`
Reject a submission with an archival review reason.

*Headers:* `Authorization: Bearer <ADMIN_TOKEN>`

*Request Body:*
```json
{
  "reason": "Audio recording contains background noise obscuring herb proportions."
}
```

#### `PATCH /api/entries/:id`
Edit metadata of an entry before or after approval. Contributor can edit their own submissions; Admin can edit any submission.

---

### 5. Diagnostics & Node Reference

- `GET /api/health` — System status, service identifier, and server timestamp.
- `GET /api/nodes` — Seed catalog of recognized `categoryNodeId` and `regionNodeId` nodes.

---

## 🔒 Security & Data Validation

1. **Password Hashing**: Passwords stored via `bcryptjs` with salt work factor of 10.
2. **JWT Authorization**: Enforces role gates (`admin`, `contributor`, public).
3. **Mongoose Text Index**: Optimizes multi-field regex and weighted text search on `title` (wt: 10), `description` (wt: 5), and `transcript` (wt: 3).
4. **Resilient Graph Hook**: Graph synchronization operates in an isolated non-blocking try/catch loop with a 5s AbortController timeout.
5. **Storage Decoupling**: Storage interface contract (`StorageAdapter`) allows zero-code-change migration to AWS S3 or Cloudinary.
