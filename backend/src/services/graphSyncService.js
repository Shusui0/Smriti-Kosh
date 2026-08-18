/**
 * Graph Service Synchronization Hook
 * Sends approved category-region relationships to the Graph Service to auto-link nodes.
 */

class GraphSyncService {
  /**
   * Syncs a categoryNodeId and regionNodeId pairing to the external Graph Service.
   * Non-blocking and failure-tolerant: errors are logged as warnings and do not abort parent operations.
   *
   * @param {string} categoryNodeId - e.g. "CAT-TRADMED", "CAT-TRADCULT"
   * @param {string} regionNodeId - e.g. "IN-KA", "IN-TN"
   * @returns {Promise<{ success: boolean, data?: any, error?: string }>}
   */
  async syncCategoryRegionLink(categoryNodeId, regionNodeId) {
    const graphServiceUrl = process.env.GRAPH_SERVICE_URL || 'http://localhost:6000';
    const targetEndpoint = `${graphServiceUrl.replace(/\/$/, '')}/internal/graph/link`;

    const payload = {
      categoryNodeId: categoryNodeId?.trim()?.toUpperCase(),
      regionNodeId: regionNodeId?.trim()?.toUpperCase()
    };

    console.log(`[GraphSyncService] Attempting to sync graph link: (${payload.categoryNodeId} <-> ${payload.regionNodeId}) -> ${targetEndpoint}`);

    try {
      // Timeout controller to prevent hanging if external service is silent
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);

      const response = await fetch(targetEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'User-Agent': 'SmritiKosh-Backend/1.0'
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorBody = await response.text().catch(() => '');
        console.warn(`[GraphSyncService] Graph service returned HTTP ${response.status} for link (${payload.categoryNodeId}, ${payload.regionNodeId}): ${errorBody}`);
        return {
          success: false,
          error: `Graph service returned HTTP ${response.status}`
        };
      }

      const data = await response.json().catch(() => ({}));
      console.log(`[GraphSyncService] Successfully synchronized link with Graph Service:`, data);
      return { success: true, data };
    } catch (err) {
      // Graph service is optional / may be offline during local dev
      console.warn(`[GraphSyncService] Warning: Could not reach Graph Service at ${targetEndpoint} (${err.message}). Approval succeeded, graph link sync deferred.`);
      return {
        success: false,
        error: err.message
      };
    }
  }
}

module.exports = new GraphSyncService();
