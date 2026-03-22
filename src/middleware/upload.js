const multer = require('multer');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

// 配置存储
const storage = {
  photos: multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, 'uploads/photos/');
    },
    filename: (req, file, cb) => {
      const uniqueName = `${uuidv4()}${path.extname(file.originalname)}`;
      cb(null, uniqueName);
    }
  }),
  videos: multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, 'uploads/videos/');
    },
    filename: (req, file, cb) => {
      const uniqueName = `${uuidv4()}${path.extname(file.originalname)}`;
      cb(null, uniqueName);
    }
  }),
  music: multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, 'uploads/music/');
    },
    filename: (req, file, cb) => {
      const uniqueName = `${uuidv4()}${path.extname(file.originalname)}`;
      cb(null, uniqueName);
    }
  })
};

// 文件类型过滤
const fileFilter = (req, file, cb) => {
  const allowedTypes = {
    photos: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
    videos: ['video/mp4', 'video/webm', 'video/ogg'],
    music: ['audio/mpeg', 'audio/wav', 'audio/flac', 'audio/ogg']
  };

  const typeKey = req.params.type || 'photos';
  if (!allowedTypes[typeKey]?.includes(file.mimetype)) {
    return cb(new Error(`不支持的文件类型：${file.mimetype}`), false);
  }
  
  // 文件大小限制（100MB）
  const maxSize = 100 * 1024 * 1024;
  if (file.size > maxSize) {
    return cb(new Error('文件大小超过限制（最大 100MB）'), false);
  }

  cb(null, true);
};

// 创建上传实例
const upload = {
  photo: multer({ 
    storage: storage.photos, 
    fileFilter: (req, file, cb) => fileFilter(req, file, cb) 
  }),
  video: multer({ 
    storage: storage.videos, 
    fileFilter: (req, file, cb) => fileFilter(req, file, cb) 
  }),
  music: multer({ 
    storage: storage.music, 
    fileFilter: (req, file, cb) => fileFilter(req, file, cb) 
  })
};

module.exports = upload;
