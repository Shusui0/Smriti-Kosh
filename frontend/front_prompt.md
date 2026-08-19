#Frontend

Build a frontend for "Smriti-Kosh" — a platform where users browse, search, and contribute historical/cultural data about traditional cultures, traditional medicine, and folklore, organized by region and category.

TECH STACK: React + Tailwind CSS (Vite setup). Assume a REST backend is already running with these endpoints:
- POST /api/entries/text, /api/entries/voice, /api/entries/file
- GET /api/entries/search?query=&category=&region=&subcategory=
- GET /api/entries/region/:regionName
- GET /api/entries/category/:categoryName
- GET /api/entries/:id

CORE PAGES/FEATURES TO BUILD:

1. HOME PAGE
   - Hero section explaining Smriti-Kosh's purpose
   - Quick search bar (searches across all entries)
   - Browse-by-category tiles (Traditional Medicine, Folklore, Rituals, Crafts, etc.)
   - Browse-by-region map or dropdown/list selector

2. SEARCH & BROWSE PAGE
   - Search bar with live filtering
   - Filter sidebar: category, subcategory, region, language, source type
   - Results shown as cards (title, short description, region tag, category tag)
   - Pagination or infinite scroll

3. ENTRY DETAIL PAGE
   - Full entry view: title, description/transcript, region, category, contributor, date, source type
   - If voice entry: embedded audio player + transcript below it
   - If file entry: preview/download link
   - "Related entries" section (same region or category)

4. CONTRIBUTE PAGE
   - Tabbed interface: "Text", "Voice", "Upload File"
   - Text tab: form with title, description, category dropdown, region dropdown/input, language
   - Voice tab: audio recorder (browser mic) + upload option, same metadata fields
   - File tab: drag-and-drop file upload, same metadata fields
   - Submit button posts to respective backend endpoint, shows success/pending confirmation

5. REGION EXPLORER PAGE
   - Visual/list-based region selector (India map or state list)
   - Clicking a region shows all entries tagged to it, grouped by category

6. CATEGORY EXPLORER PAGE
   - Similar to region explorer but grouped by category, showing regional variations of the same category (e.g., "Traditional Medicine across regions")

DESIGN NOTES:
- Warm, earthy color palette reflecting cultural/traditional themes (terracotta, deep greens, ochre) — avoid generic corporate blue
- Clean typography, easy-to-read layout for non-technical users
- Mobile-responsive
- Simple, minimal-click navigation — this is for general public use, not technical users

Return: full component structure, routing setup (React Router), API integration layer (axios/fetch hooks), and a README with setup instructions. Use mock data initially if backend isn't reachable, structured to match the API response shape above.