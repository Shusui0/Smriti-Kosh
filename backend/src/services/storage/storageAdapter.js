/**
 * Base Storage Adapter Interface
 * All storage providers (Local, S3, Cloudinary) must implement these methods.
 */
class StorageAdapter {
  /**
   * Save a file buffer or stream
   * @param {Object} file - Multer file object
   * @param {string} folder - 'audio' | 'docs'
   * @returns {Promise<{ url: string, key: string, size: number, mimetype: string }>}
   */
  async saveFile(file, folder = 'docs') {
    throw new Error('Method saveFile() must be implemented by storage adapter');
  }

  /**
   * Delete a file by key/path
   * @param {string} key
   * @returns {Promise<boolean>}
   */
  async deleteFile(key) {
    throw new Error('Method deleteFile() must be implemented by storage adapter');
  }

  /**
   * Resolve public URL for a file
   * @param {string} filename
   * @param {string} folder
   * @returns {string}
   */
  getUrl(filename, folder) {
    throw new Error('Method getUrl() must be implemented by storage adapter');
  }
}

module.exports = StorageAdapter;
