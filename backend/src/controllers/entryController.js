const Entry = require('../models/Entry');
const whisperService = require('../services/whisperService');
const ocrService = require('../services/ocrService');
const { activeStorage } = require('../services/storage/localStorageAdapter');
const { deriveCountryCode, derivePhase } = require('../config/constants');

/**
 * @desc    Submit a text-based cultural knowledge entry
 * @route   POST /api/entries/text
 * @access  Private (Contributor / Admin)
 */
const createTextEntry = async (req, res, next) => {
  try {
    const {
      title,
      description,
      categoryNodeId,
      regionNodeId,
      language = 'en',
      contributorName,
      contributorContact,
      dateCollected,
      metadata = {}
    } = req.body;

    const entry = await Entry.create({
      title: title.trim(),
      description: description.trim(),
      categoryNodeId: categoryNodeId.trim().toUpperCase(),
      regionNodeId: regionNodeId.trim().toUpperCase(),
      countryCode: deriveCountryCode(regionNodeId),
      phase: derivePhase(categoryNodeId),
      sourceType: 'text',
      language: language.toLowerCase().trim(),
      contributorName: contributorName.trim(),
      contributorContact: contributorContact ? contributorContact.trim() : '',
      dateCollected: dateCollected ? new Date(dateCollected) : new Date(),
      status: 'pending',
      metadata
    });

    res.status(201).json({
      success: true,
      message: 'Text entry submitted successfully and is pending review',
      data: entry
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Submit a voice/audio cultural knowledge entry with automated Whisper STT transcription
 * @route   POST /api/entries/voice
 * @access  Private (Contributor / Admin)
 */
const createVoiceEntry = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No audio file uploaded. Please provide an audio recording file under field "audio" or "file".'
      });
    }

    const {
      title,
      description,
      categoryNodeId,
      regionNodeId,
      language = 'en',
      contributorName,
      contributorContact,
      dateCollected,
      metadata: rawMetadata
    } = req.body;

    let parsedMetadata = {};
    if (typeof rawMetadata === 'string') {
      try {
        parsedMetadata = JSON.parse(rawMetadata);
      } catch (e) {}
    } else if (typeof rawMetadata === 'object') {
      parsedMetadata = rawMetadata || {};
    }

    // 1. Store audio file via storage adapter
    const storedFile = await activeStorage.saveFile(req.file, 'audio');

    // 2. Perform speech-to-text transcription
    let transcriptText = '';
    let sttDetails = {};
    try {
      const sttResult = await whisperService.transcribeAudio(storedFile.localPath || req.file.path, language);
      transcriptText = sttResult.text;
      sttDetails = {
        sttProvider: sttResult.provider,
        sttLanguage: sttResult.language
      };
    } catch (sttErr) {
      console.warn(`[VoiceEntry] STT Transcription warning: ${sttErr.message}`);
      transcriptText = `[Audio recording uploaded: ${req.file.originalname} - pending manual transcription]`;
    }

    // 3. Fallback description if not explicitly provided
    const finalDescription = description && description.trim().length > 0 ? description.trim() : transcriptText;

    // 4. Save Entry to database
    const entry = await Entry.create({
      title: title.trim(),
      description: finalDescription,
      transcript: transcriptText,
      categoryNodeId: categoryNodeId.trim().toUpperCase(),
      regionNodeId: regionNodeId.trim().toUpperCase(),
      countryCode: deriveCountryCode(regionNodeId),
      phase: derivePhase(categoryNodeId),
      sourceType: 'voice',
      language: language.toLowerCase().trim(),
      contributorName: contributorName.trim(),
      contributorContact: contributorContact ? contributorContact.trim() : '',
      mediaUrl: storedFile.url,
      dateCollected: dateCollected ? new Date(dateCollected) : new Date(),
      status: 'pending',
      metadata: {
        ...parsedMetadata,
        audioFile: {
          originalName: req.file.originalname,
          size: req.file.size,
          mimetype: req.file.mimetype,
          ...sttDetails
        }
      }
    });

    res.status(201).json({
      success: true,
      message: 'Voice entry uploaded and transcribed successfully, pending review',
      data: entry
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Submit a scanned document / image entry with automated OCR extraction
 * @route   POST /api/entries/file
 * @access  Private (Contributor / Admin)
 */
const createFileEntry = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No document file uploaded. Please provide a document or image under field "file" or "doc".'
      });
    }

    const {
      title,
      description,
      categoryNodeId,
      regionNodeId,
      language = 'en',
      contributorName,
      contributorContact,
      dateCollected,
      metadata: rawMetadata
    } = req.body;

    let parsedMetadata = {};
    if (typeof rawMetadata === 'string') {
      try {
        parsedMetadata = JSON.parse(rawMetadata);
      } catch (e) {}
    } else if (typeof rawMetadata === 'object') {
      parsedMetadata = rawMetadata || {};
    }

    // 1. Store raw document/image file
    const storedFile = await activeStorage.saveFile(req.file, 'docs');

    // 2. Perform OCR text extraction if description is not manually filled or for archival transcript
    let extractedText = '';
    let ocrInfo = {};
    try {
      const ocrResult = await ocrService.extractText(storedFile.localPath || req.file.path, language);
      extractedText = ocrResult.text;
      ocrInfo = {
        ocrConfidence: ocrResult.confidence,
        ocrEngine: ocrResult.engine
      };
    } catch (ocrErr) {
      console.warn(`[FileEntry] OCR Warning: ${ocrErr.message}`);
      extractedText = `[Uploaded document: ${req.file.originalname}]`;
    }

    const finalDescription = description && description.trim().length > 0 ? description.trim() : extractedText;

    // 3. Save Entry to database
    const entry = await Entry.create({
      title: title.trim(),
      description: finalDescription,
      transcript: extractedText,
      categoryNodeId: categoryNodeId.trim().toUpperCase(),
      regionNodeId: regionNodeId.trim().toUpperCase(),
      countryCode: deriveCountryCode(regionNodeId),
      phase: derivePhase(categoryNodeId),
      sourceType: 'file',
      language: language.toLowerCase().trim(),
      contributorName: contributorName.trim(),
      contributorContact: contributorContact ? contributorContact.trim() : '',
      rawFileUrl: storedFile.url,
      dateCollected: dateCollected ? new Date(dateCollected) : new Date(),
      status: 'pending',
      metadata: {
        ...parsedMetadata,
        docFile: {
          originalName: req.file.originalname,
          size: req.file.size,
          mimetype: req.file.mimetype,
          ...ocrInfo
        }
      }
    });

    res.status(201).json({
      success: true,
      message: 'Document entry uploaded and processed successfully, pending review',
      data: entry
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Search and retrieve public approved entries with filters & pagination
 * @route   GET /api/entries/search
 * @access  Public
 */
const searchEntries = async (req, res, next) => {
  try {
    const {
      query,
      categoryNodeId,
      regionNodeId,
      phase,
      language,
      sourceType,
      page = 1,
      limit = 20
    } = req.query;

    const filter = {
      status: 'approved'
    };

    // Phase Gating: If phase is omitted, default to phase 1 only (Phase 2 hidden unless requested)
    if (phase !== undefined && phase !== null && phase !== '') {
      filter.phase = Number(phase);
    } else {
      filter.phase = 1;
    }

    if (categoryNodeId) {
      filter.categoryNodeId = categoryNodeId.trim().toUpperCase();
    }

    if (regionNodeId) {
      filter.regionNodeId = regionNodeId.trim().toUpperCase();
    }

    if (language) {
      filter.language = language.trim().toLowerCase();
    }

    if (sourceType) {
      filter.sourceType = sourceType.trim().toLowerCase();
    }

    // Text search if query is present
    if (query && query.trim().length > 0) {
      const q = query.trim();
      filter.$or = [
        { $text: { $search: q } },
        { title: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
        { transcript: { $regex: q, $options: 'i' } }
      ];
    }

    const pageNumber = Math.max(1, parseInt(page, 10) || 1);
    const limitNumber = Math.min(100, Math.max(1, parseInt(limit, 10) || 20));
    const skip = (pageNumber - 1) * limitNumber;

    const [entries, totalCount] = await Promise.all([
      Entry.find(filter)
        .sort({ dateCollected: -1, createdAt: -1 })
        .skip(skip)
        .limit(limitNumber),
      Entry.countDocuments(filter)
    ]);

    res.status(200).json({
      success: true,
      data: {
        entries,
        pagination: {
          total: totalCount,
          page: pageNumber,
          limit: limitNumber,
          totalPages: Math.ceil(totalCount / limitNumber)
        },
        appliedFilters: {
          phase: filter.phase,
          categoryNodeId: filter.categoryNodeId || null,
          regionNodeId: filter.regionNodeId || null,
          language: filter.language || null,
          query: query || null
        }
      }
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Get approved entries for a specific region
 * @route   GET /api/entries/region/:regionNodeId
 * @access  Public
 */
const getEntriesByRegion = async (req, res, next) => {
  try {
    const { regionNodeId } = req.params;
    const { phase } = req.query;

    const filter = {
      regionNodeId: regionNodeId.trim().toUpperCase(),
      status: 'approved'
    };

    if (phase !== undefined && phase !== null && phase !== '') {
      filter.phase = Number(phase);
    } else {
      filter.phase = 1;
    }

    const entries = await Entry.find(filter).sort({ dateCollected: -1, createdAt: -1 });

    res.status(200).json({
      success: true,
      regionNodeId: regionNodeId.trim().toUpperCase(),
      count: entries.length,
      data: entries
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Get approved entries for a specific category
 * @route   GET /api/entries/category/:categoryNodeId
 * @access  Public
 */
const getEntriesByCategory = async (req, res, next) => {
  try {
    const { categoryNodeId } = req.params;

    const filter = {
      categoryNodeId: categoryNodeId.trim().toUpperCase(),
      status: 'approved'
    };

    const entries = await Entry.find(filter).sort({ dateCollected: -1, createdAt: -1 });

    res.status(200).json({
      success: true,
      categoryNodeId: categoryNodeId.trim().toUpperCase(),
      count: entries.length,
      data: entries
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Get a single entry with full details by ID
 * @route   GET /api/entries/:id
 * @access  Public (for approved) / Private (for pending/rejected if admin/author)
 */
const getEntryById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const entry = await Entry.findById(id);

    if (!entry) {
      return res.status(404).json({
        success: false,
        message: `Entry with ID '${id}' not found`
      });
    }

    // If entry is not approved, only authenticated admin or contributors can view
    if (entry.status !== 'approved') {
      const user = req.user;
      if (!user || user.role !== 'admin') {
        return res.status(403).json({
          success: false,
          message: 'Entry is currently under moderation review and not publicly viewable'
        });
      }
    }

    res.status(200).json({
      success: true,
      data: entry
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createTextEntry,
  createVoiceEntry,
  createFileEntry,
  searchEntries,
  getEntriesByRegion,
  getEntriesByCategory,
  getEntryById
};
