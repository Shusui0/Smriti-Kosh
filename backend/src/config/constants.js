/**
 * Smriti-Kosh Backend Constants & Seed Node ID Definitions
 */

const SEED_CATEGORY_NODES = {
  // Phase 1 Category Node IDs
  'CAT-TRADMED': {
    id: 'CAT-TRADMED',
    name: 'Traditional Medicine',
    phase: 1,
    description: 'Indigenous healing systems, herbal remedies, Ayurveda, Siddha, and tribal medical practices'
  },
  'CAT-TRADCULT': {
    id: 'CAT-TRADCULT',
    name: 'Traditional Culture',
    phase: 1,
    description: 'Living rituals, native crafts, performing arts, handloom traditions, and cultural ceremonies'
  },
  // Phase 2 Category Node IDs (supported now, gated from public search unless phase=2 is specified)
  'CAT-FOLKLORE': {
    id: 'CAT-FOLKLORE',
    name: 'Folklore & Oral Tales',
    phase: 2,
    description: 'Oral storytelling, regional myths, folk songs, ballads, and village legends'
  },
  'CAT-HISTORY': {
    id: 'CAT-HISTORY',
    name: 'Regional History',
    phase: 2,
    description: 'Local historical events, architecture chronicles, inscription records, and community lineages'
  }
};

const SEED_REGION_NODES = {
  'IN-KA': { id: 'IN-KA', countryCode: 'IN', stateCode: 'KA', name: 'Karnataka' },
  'IN-TN': { id: 'IN-TN', countryCode: 'IN', stateCode: 'TN', name: 'Tamil Nadu' },
  'IN-KL': { id: 'IN-KL', countryCode: 'IN', stateCode: 'KL', name: 'Kerala' },
  'IN-MH': { id: 'IN-MH', countryCode: 'IN', stateCode: 'MH', name: 'Maharashtra' },
  'IN-RJ': { id: 'IN-RJ', countryCode: 'IN', stateCode: 'RJ', name: 'Rajasthan' },
  'IN-WB': { id: 'IN-WB', countryCode: 'IN', stateCode: 'WB', name: 'West Bengal' },
  'IN-AS': { id: 'IN-AS', countryCode: 'IN', stateCode: 'AS', name: 'Assam' }
};

const VALID_SOURCE_TYPES = ['voice', 'text', 'file'];
const VALID_ENTRY_STATUSES = ['pending', 'approved', 'rejected'];
const VALID_USER_ROLES = ['contributor', 'admin'];

/**
 * Region ID validation pattern: {countryCode}-{stateCode}
 * e.g. "IN-KA", "IN-TN", "US-CA"
 */
const REGION_NODE_ID_REGEX = /^[A-Z]{2}-[A-Z0-9]+$/i;

/**
 * Helper to extract Country Code from regionNodeId
 * @param {string} regionNodeId
 * @returns {string}
 */
const deriveCountryCode = (regionNodeId) => {
  if (!regionNodeId || typeof regionNodeId !== 'string') return 'IN';
  const parts = regionNodeId.trim().toUpperCase().split('-');
  return parts[0] || 'IN';
};

/**
 * Helper to derive Phase from categoryNodeId
 * @param {string} categoryNodeId
 * @returns {number} 1 or 2
 */
const derivePhase = (categoryNodeId) => {
  const normalized = (categoryNodeId || '').trim().toUpperCase();
  if (SEED_CATEGORY_NODES[normalized]) {
    return SEED_CATEGORY_NODES[normalized].phase;
  }
  // Default to phase 1 if unknown or standard
  return 1;
};

/**
 * Check if categoryNodeId is in the seed list or valid format
 * @param {string} categoryNodeId
 * @returns {boolean}
 */
const isValidCategoryNodeId = (categoryNodeId) => {
  if (!categoryNodeId || typeof categoryNodeId !== 'string') return false;
  const normalized = categoryNodeId.trim().toUpperCase();
  return Boolean(SEED_CATEGORY_NODES[normalized]);
};

/**
 * Check if regionNodeId matches expected pattern
 * @param {string} regionNodeId
 * @returns {boolean}
 */
const isValidRegionNodeId = (regionNodeId) => {
  if (!regionNodeId || typeof regionNodeId !== 'string') return false;
  return REGION_NODE_ID_REGEX.test(regionNodeId.trim());
};

module.exports = {
  SEED_CATEGORY_NODES,
  SEED_REGION_NODES,
  VALID_SOURCE_TYPES,
  VALID_ENTRY_STATUSES,
  VALID_USER_ROLES,
  REGION_NODE_ID_REGEX,
  deriveCountryCode,
  derivePhase,
  isValidCategoryNodeId,
  isValidRegionNodeId
};
