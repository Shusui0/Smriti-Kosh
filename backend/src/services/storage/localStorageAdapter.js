const fs = require('fs');
const path = require('path');
const StorageAdapter = require('./storageAdapter');

class LocalStorageAdapter extends StorageAdapter {
  constructor() {
    super();
    this.baseUploadDir = path.resolve(__dirname, '../../../uploads');
    this.ensureDirectories();
  }

  ensureDirectories() {
    const folders = ['audio', 'docs'];
    folders.forEach((folder) => {
      const dirPath = path.join(this.baseUploadDir, folder);
      if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
      }
    });
  }

  /**
   * Saves a multer file to the local storage target directory
   * @param {Object} file - Multer file object
   * @param {string} folder - 'audio' | 'docs'
   * @returns {Promise<{ url: string, key: string, size: number, mimetype: string, localPath: string }>}
   */
  async saveFile(file, folder = 'docs') {
    if (!file) {
      throw new Error('No file provided to storage adapter');
    }

    const filename = file.filename || `${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
    const destinationPath = path.join(this.baseUploadDir, folder, filename);

    // If multer already saved to disk in temp or destination
    if (file.path && file.path !== destinationPath) {
      fs.copyFileSync(file.path, destinationPath);
      // Clean up original temp if outside destination
      try {
        if (fs.existsSync(file.path) && file.path !== destinationPath) {
          fs.unlinkSync(file.path);
        }
      } catch (err) {
        // non-blocking
      }
    } else if (file.buffer) {
      fs.writeFileSync(destinationPath, file.buffer);
    }

    const publicUrl = this.getUrl(filename, folder);

    return {
      url: publicUrl,
      key: `${folder}/${filename}`,
      filename,
      size: file.size,
      mimetype: file.mimetype,
      localPath: destinationPath
    };
  }

  /**
   * Delete a file
   * @param {string} key - e.g. "audio/172390123-recording.mp3"
   */
  async deleteFile(key) {
    try {
      const filePath = path.join(this.baseUploadDir, key);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
        return true;
      }
      return false;
    } catch (err) {
      console.error(`[LocalStorage] Error deleting file ${key}:`, err.message);
      return false;
    }
  }

  /**
   * Get public URL for static serving
   */
  getUrl(filename, folder) {
    const baseUrl = process.env.BASE_URL || `http://localhost:${process.env.PORT || 5000}`;
    return `${baseUrl}/uploads/${folder}/${filename}`;
  }
}

// Factory instantiation
const storageDriver = (process.env.STORAGE_DRIVER || 'local').toLowerCase();

let activeStorage;
switch (storageDriver) {
  case 'local':
  default:
    activeStorage = new LocalStorageAdapter();
    break;
}

module.exports = {
  LocalStorageAdapter,
  activeStorage
};
