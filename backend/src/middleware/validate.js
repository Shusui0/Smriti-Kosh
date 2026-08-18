const { isValidCategoryNodeId, isValidRegionNodeId } = require('../config/constants');

/**
 * Validates common metadata for all entry ingestion endpoints
 */
const validateEntryPayload = (req, res, next) => {
  const { title, categoryNodeId, regionNodeId, contributorName } = req.body;
  const errors = [];

  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    errors.push('title is required and must be a non-empty string');
  }

  if (!categoryNodeId || !isValidCategoryNodeId(categoryNodeId)) {
    errors.push(
      `categoryNodeId is required and must be one of: 'CAT-TRADMED', 'CAT-TRADCULT', 'CAT-FOLKLORE', 'CAT-HISTORY'`
    );
  }

  if (!regionNodeId || !isValidRegionNodeId(regionNodeId)) {
    errors.push(
      `regionNodeId is required and must follow the format '{countryCode}-{stateCode}' (e.g., 'IN-KA', 'IN-TN', 'IN-KL')`
    );
  }

  if (!contributorName || typeof contributorName !== 'string' || contributorName.trim().length === 0) {
    errors.push('contributorName is required and must be a non-empty string');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed for entry submission payload',
      errors
    });
  }

  next();
};

/**
 * Validates text entry specific fields
 */
const validateTextEntry = (req, res, next) => {
  const { description } = req.body;

  if (!description || typeof description !== 'string' || description.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: ['description is required for text submissions']
    });
  }

  next();
};

module.exports = {
  validateEntryPayload,
  validateTextEntry
};
