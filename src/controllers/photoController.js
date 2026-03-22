const { v4: uuidv4 } = require('uuid');

// 模拟数据库
let photos = [];

// 获取所有照片
const getAll = (req, res) => {
  const userId = req.user.userId;
  const userPhotos = photos.filter(p => p.userId === userId);
  
  res.json(userPhotos.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
};

// 上传照片
const uploadPhoto = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: '请上传文件' });
    }

    const photo = {
      _id: uuidv4(),
      userId: req.user.userId,
      filename: req.file.filename,
      originalName: req.file.originalname,
      url: `/uploads/photos/${req.file.filename}`,
      thumbnailUrl: `/uploads/photos/thumbs/${req.file.filename}`, // 实际应生成缩略图
      album: req.body.album || '默认相册',
      size: req.file.size,
      mimeType: req.file.mimetype,
      createdAt: new Date()
    };

    photos.push(photo);
    res.status(201).json(photo);
  } catch (error) {
    console.error('上传照片错误:', error);
    res.status(500).json({ error: '上传失败' });
  }
};

// 删除照片
const deletePhoto = (req, res) => {
  const photoIndex = photos.findIndex(p => p._id === req.params.id);
  
  if (photoIndex === -1) {
    return res.status(404).json({ error: '照片不存在' });
  }
  
  const photo = photos[photoIndex];
  if (photo.userId !== req.user.userId) {
    return res.status(403).json({ error: '无权删除' });
  }

  photos.splice(photoIndex, 1);
  res.json({ message: '删除成功' });
};

module.exports = { getAll, upload: uploadPhoto, delete: deletePhoto };
