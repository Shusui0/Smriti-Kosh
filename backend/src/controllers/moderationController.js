const Entry = require('../models/Entry');
const graphSyncService = require('../services/graphSyncService');
const { deriveCountryCode, derivePhase, isValidCategoryNodeId, isValidRegionNodeId } = require('../config/constants');

/**
 * @desc    Get all pending entries awaiting moderation review
 * @route   GET /api/entries/pending
 * @access  Private (Admin only)
 */
const getPendingEntries = async (req, res, next) => {
  try {
    const { phase, categoryNodeId, regionNodeId, page = 1, limit = 25 } = req.query;

    const filter = {
      status: 'pending'
    };

    if (phase) {
      filter.phase = Number(phase);
    }
    if (categoryNodeId) {
      filter.categoryNodeId = categoryNodeId.trim().toUpperCase();
    }
    if (regionNodeId) {
      filter.regionNodeId = regionNodeId.trim().toUpperCase();
    }

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 25));
    const skip = (pageNum - 1) * limitNum;

    const [entries, totalCount] = await Promise.all([
      Entry.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limitNum),
      Entry.countDocuments(filter)
    ]);

    res.status(200).json({
      success: true,
      data: {
        entries,
        pagination: {
          total: totalCount,
          page: pageNum,
          limit: limitNum,
          totalPages: Math.ceil(totalCount / limitNum)
        }
      }
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Approve an entry and trigger Graph Service Synchronization Hook
 * @route   PATCH /api/entries/:id/approve
 * @access  Private (Admin only)
 */
const approveEntry = async (req, res, next) => {
  try {
    const { id } = req.params;

    const entry = await Entry.findById(id);

    if (!entry) {
      return res.status(404).json({
        success: false,
        message: `Entry with ID '${id}' not found`
      });
    }

    entry.status = 'approved';
    entry.rejectionReason = '';
    await entry.save();

    // Trigger Graph Service Sync Hook
    // Wrapped internally in try/catch to ensure entry approval is never blocked
    const graphSyncResult = await graphSyncService.syncCategoryRegionLink(
      entry.categoryNodeId,
      entry.regionNodeId
    );

    res.status(200).json({
      success: true,
      message: `Entry '${entry.title}' successfully approved.`,
      data: {
        entry,
        graphSync: graphSyncResult
      }
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Reject a submitted entry with optional rejection reason
 * @route   PATCH /api/entries/:id/reject
 * @access  Private (Admin only)
 */
const rejectEntry = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { reason = 'Entry does not meet submission verification standards.' } = req.body;

    const entry = await Entry.findById(id);

    if (!entry) {
      return res.status(404).json({
        success: false,
        message: `Entry with ID '${id}' not found`
      });
    }

    entry.status = 'rejected';
    entry.rejectionReason = reason;
    await entry.save();

    res.status(200).json({
      success: true,
      message: `Entry '${entry.title}' marked as rejected.`,
      data: entry
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Edit/Update metadata of an entry before or after approval
 * @route   PATCH /api/entries/:id
 * @access  Private (Admin or Contributor)
 */
const updateEntry = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const entry = await Entry.findById(id);

    if (!entry) {
      return res.status(404).json({
        success: false,
        message: `Entry with ID '${id}' not found`
      });
    }

    // Role-based editing restrictions
    if (req.user.role !== 'admin' && entry.contributorName !== req.user.username) {
      return res.status(403).json({
        success: false,
        message: 'You can only edit your own submissions'
      });
    }

    // Apply allowed updates
    const allowedFields = [
      'title',
      'description',
      'transcript',
      'categoryNodeId',
      'regionNodeId',
      'language',
      'contributorName',
      'contributorContact',
      'dateCollected',
      'metadata'
    ];

    allowedFields.forEach((field) => {
      if (updates[field] !== undefined) {
        if (field === 'categoryNodeId') {
          if (!isValidCategoryNodeId(updates[field])) {
            throw new Error(`Invalid categoryNodeId '${updates[field]}'`);
          }
          entry.categoryNodeId = updates[field].trim().toUpperCase();
          entry.phase = derivePhase(entry.categoryNodeId);
        } else if (field === 'regionNodeId') {
          if (!isValidRegionNodeId(updates[field])) {
            throw new Error(`Invalid regionNodeId format '${updates[field]}'`);
          }
          entry.regionNodeId = updates[field].trim().toUpperCase();
          entry.countryCode = deriveCountryCode(entry.regionNodeId);
        } else {
          entry[field] = updates[field];
        }
      }
    });

    // If contributor edits an entry, put it back to pending for re-review
    if (req.user.role !== 'admin') {
      entry.status = 'pending';
    }

    await entry.save();

    res.status(200).json({
      success: true,
      message: 'Entry updated successfully',
      data: entry
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getPendingEntries,
  approveEntry,
  rejectEntry,
  updateEntry
};
