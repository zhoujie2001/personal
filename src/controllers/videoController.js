const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { auth } = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

// 模拟数据库
let videos = [];

// 获取所有视频
exports.getAll = (req, res) => {
  const userId = req.user.userId;
  const userVideos = videos.filter(v => v.userId === userId);
  
  res.json(userVideos.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
};

// 上传视频
exports.upload = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: '请上传文件' });
    }

    const video = {
      _id: uuidv4(),
      userId: req.user.userId,
      filename: req.file.filename,
      originalName: req.file.originalname,
      url: `/uploads/videos/${req.file.filename}`,
      thumbnailUrl: `/uploads/videos/thumbs/${req.file.filename}`,
      duration: 0, // 实际应提取
      size: req.file.size,
      playProgress: 0,
      createdAt: new Date()
    };

    videos.push(video);
    res.status(201).json(video);
  } catch (error) {
    console.error('上传视频错误:', error);
    res.status(500).json({ error: '上传失败' });
  }
};

// 更新播放进度
exports.updateProgress = (req, res) => {
  const { progress } = req.body;
  const video = videos.find(v => v._id === req.params.id);
  
  if (!video || video.userId !== req.user.userId) {
    return res.status(404).json({ error: '视频不存在' });
  }

  video.playProgress = Math.min(100, Math.max(0, progress));
  res.json(video);
};

// 删除视频
exports.delete = (req, res) => {
  const videoIndex = videos.findIndex(v => v._id === req.params.id);
  
  if (videoIndex === -1) {
    return res.status(404).json({ error: '视频不存在' });
  }
  
  const video = videos[videoIndex];
  if (video.userId !== req.user.userId) {
    return res.status(403).json({ error: '无权删除' });
  }

  videos.splice(videoIndex, 1);
  res.json({ message: '删除成功' });
};

module.exports = { getAll, upload, updateProgress, delete: exports.delete };
