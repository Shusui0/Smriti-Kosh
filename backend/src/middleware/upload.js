const multer = require('multer');
const path = require('path');
const fs = require('fs');

const baseUploadDir = path.resolve(__dirname, '../../uploads');

// Ensure upload subdirectories exist
['audio', 'docs'].forEach((dir) => {
  const dirPath = path.join(baseUploadDir, dir);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
});

// Storage Engine configuration for Audio Files
const audioStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(baseUploadDir, 'audio'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const cleanExt = path.extname(file.originalname).toLowerCase() || '.mp3';
    cb(null, `audio-${uniqueSuffix}${cleanExt}`);
  }
});

// Storage Engine configuration for Document & Image Files
const docStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(baseUploadDir, 'docs'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const cleanExt = path.extname(file.originalname).toLowerCase();
    cb(null, `doc-${uniqueSuffix}${cleanExt}`);
  }
});

// Audio file filter
const audioFileFilter = (req, file, cb) => {
  const allowedExtensions = ['.mp3', '.wav', '.m4a', '.ogg', '.webm', '.aac', '.flac', '.mp4'];
  const ext = path.extname(file.originalname).toLowerCase();
  
  if (file.mimetype.startsWith('audio/') || file.mimetype.startsWith('video/') || allowedExtensions.includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error(`Invalid audio format (${ext}). Supported formats: mp3, wav, m4a, ogg, webm, aac, flac`), false);
  }
};

// Document & Image file filter
const docFileFilter = (req, file, cb) => {
  const allowedExtensions = ['.pdf', '.png', '.jpg', '.jpeg', '.webp', '.tiff', '.bmp', '.doc', '.docx', '.txt'];
  const ext = path.extname(file.originalname).toLowerCase();

  if (
    file.mimetype.startsWith('image/') ||
    file.mimetype === 'application/pdf' ||
    file.mimetype === 'text/plain' ||
    file.mimetype.includes('word') ||
    allowedExtensions.includes(ext)
  ) {
    cb(null, true);
  } else {
    cb(new Error(`Invalid document format (${ext}). Supported formats: PDF, PNG, JPG, JPEG, WEBP, DOCX, TXT`), false);
  }
};

const uploadAudio = multer({
  storage: audioStorage,
  fileFilter: audioFileFilter,
  limits: { fileSize: 50 * 1024 * 1024 } // 50MB
});

const uploadDoc = multer({
  storage: docStorage,
  fileFilter: docFileFilter,
  limits: { fileSize: 25 * 1024 * 1024 } // 25MB
});

module.exports = {
  uploadAudio,
  uploadDoc
};
