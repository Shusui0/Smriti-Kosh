#Backend

Build a backend for "Smriti-Kosh" — a platform that collects, organizes, and serves historical/cultural data about traditional cultures, traditional medicine, and folklore, categorized by region and topic.

TECH STACK: Node.js + Express (or FastAPI if Python preferred), MongoDB (or PostgreSQL), with support for file/audio uploads.

CORE FEATURES TO BUILD:

1. DATA INGESTION API
   - POST /api/entries/text — accept text-based submissions (title, description, contributor name, language)
   - POST /api/entries/voice — accept audio file uploads, store the audio, and run speech-to-text transcription (use a free/open STT like Whisper API or Vosk)
   - POST /api/entries/file — accept document uploads (PDF, DOCX, images) and extract text where possible (OCR for scanned docs)

2. CATEGORIZATION & TAGGING
   - Each entry must support: category (e.g., traditional medicine, folklore, ritual, craft), subcategory, region (state/district/village), language, source type (voice/text/file), contributor, date collected
   - Allow multi-tagging (an entry can belong to multiple categories/regions)
   - Auto-suggest category/region tags using simple keyword matching or an LLM call (optional stretch goal)

3. DATABASE SCHEMA
   - Entry model: { id, title, description, transcript (if voice), category[], subcategory[], region{state, district, village}, language, sourceType, contributorName, dateCollected, mediaUrl, rawFileUrl, createdAt }
   - Include indexes on category, region, and text fields for fast search

4. SEARCH & RETRIEVAL API
   - GET /api/entries/search?query=&category=&region=&subcategory= — full-text + filtered search
   - GET /api/entries/region/:regionName — get all entries for a region
   - GET /api/entries/category/:categoryName — get all entries for a category
   - GET /api/entries/:id — get single entry with full details

5. ADMIN/MODERATION (basic)
   - Simple endpoint to approve/reject/edit submitted entries before they go public
   - GET /api/entries/pending

6. FILE STORAGE
   - Store uploaded audio/files locally in /uploads or use a cloud bucket (S3/Cloudinary) — structure it so it's swappable later

7. AUTH (basic)
   - Simple JWT-based auth for contributors and admin only — public search/read endpoints don't need auth

Return: folder structure, all route files, models/schemas, and a README with setup + API documentation. Keep it modular so frontend can be built separately against these endpoints. Include sample seed data (5-10 mock entries across different regions/categories) for testing.