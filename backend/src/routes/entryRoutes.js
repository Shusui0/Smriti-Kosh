const express = require('express');
const router = express.Router();

const {
  createTextEntry,
  createVoiceEntry,
  createFileEntry,
  searchEntries,
  getEntriesByRegion,
  getEntriesByCategory,
  getEntryById
} = require('../controllers/entryController');

const {
  getPendingEntries,
  approveEntry,
  rejectEntry,
  updateEntry
} = require('../controllers/moderationController');

const { protect, authorize, optionalAuth } = require('../middleware/auth');
const { uploadAudio, uploadDoc } = require('../middleware/upload');
const { validateEntryPayload, validateTextEntry } = require('../middleware/validate');

// ==========================================
// 1. INGESTION ENDPOINTS (Authenticated)
// ==========================================

// POST /api/entries/text - submit text entry
router.post('/text', protect, validateEntryPayload, validateTextEntry, createTextEntry);

// POST /api/entries/voice - submit voice recording + automated Whisper STT
router.post('/voice', protect, uploadAudio.single('audio'), validateEntryPayload, createVoiceEntry);

// POST /api/entries/file - submit scanned document / image + OCR
router.post('/file', protect, uploadDoc.single('file'), validateEntryPayload, createFileEntry);

// ==========================================
// 2. MODERATION ENDPOINTS (Admin Only)
// ==========================================

// GET /api/entries/pending - list unapproved submissions
router.get('/pending', protect, authorize('admin'), getPendingEntries);

// PATCH /api/entries/:id/approve - approve entry & trigger Graph-Sync Hook
router.patch('/:id/approve', protect, authorize('admin'), approveEntry);

// PATCH /api/entries/:id/reject - reject entry with reason
router.patch('/:id/reject', protect, authorize('admin'), rejectEntry);

// ==========================================
// 3. SEARCH & RETRIEVAL ENDPOINTS (Public)
// ==========================================

// GET /api/entries/search - full-text search with filters & phase gating
router.get('/search', searchEntries);

// GET /api/entries/region/:regionNodeId - approved entries for a state/region
router.get('/region/:regionNodeId', getEntriesByRegion);

// GET /api/entries/category/:categoryNodeId - approved entries for a category
router.get('/category/:categoryNodeId', getEntriesByCategory);

// ==========================================
// 4. SINGLE ENTRY OPERATIONS
// ==========================================

// PATCH /api/entries/:id - edit metadata before/after approval
router.patch('/:id', protect, updateEntry);

// GET /api/entries/:id - single entry detail (public if approved, auth if pending)
router.get('/:id', optionalAuth, getEntryById);

module.exports = router;
