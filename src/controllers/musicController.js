const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { auth } = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

// 模拟数据库
let music = [];

// 获取所有音乐
exports.getAll = (req, res) => {
  const userId = req.user.userId;
  const userMusic = music.filter(m => m.userId === userId);
  
  res.json(userMusic.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
};

// 上传音乐
exports.upload = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: '请上传文件' });
    }

    const track = {
      _id: uuidv4(),
      userId: req.user.userId,
      filename: req.file.filename,
      originalName: req.file.originalname,
      url: `/uploads/music/${req.file.filename}`,
      title: req.body.title || req.file.originalname,
      artist: req.body.artist || '未知艺术家',
      album: req.body.album || '未分类',
      coverUrl: null,
      duration: 0, // 实际应提取
      size: req.file.size,
      playCount: 0,
      createdAt: new Date()
    };

    music.push(track);
    res.status(201).json(track);
  } catch (error) {
    console.error('上传音乐错误:', error);
    res.status(500).json({ error: '上传失败' });
  }
};

// 流式播放
exports.stream = (req, res) => {
  const track = music.find(m => m._id === req.params.id);
  
  if (!track) {
    return res.status(404).json({ error: '音乐不存在' });
  }

  if (track.userId !== req.user.userId) {
    return res.status(403).json({ error: '无权访问' });
  }

  // 增加播放次数
  track.playCount = (track.playCount || 0) + 1;

  const filePath = `uploads/music/${track.filename}`;
  const stat = require('fs').statSync(filePath);
  const range = req.headers.range;

  if (range) {
    const parts = range.replace(/bytes=/, '').split('-');
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : stat.size - 1;
    const chunksize = (end - start) + 1;
    const file = require('fs').createReadStream(filePath, { start, end });
    
    const headers = {
      'Content-Range': `bytes ${start}-${end}/${stat.size}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': chunksize,
      'Content-Type': 'audio/mpeg',
    };
    
    res.writeHead(206, headers);
    file.pipe(res);
  } else {
    const headers = {
      'Content-Length': stat.size,
      'Content-Type': 'audio/mpeg',
    };
    
    res.writeHead(200, headers);
    require('fs').createReadStream(filePath).pipe(res);
  }
};

// 删除音乐
exports.delete = (req, res) => {
  const musicIndex = music.findIndex(m => m._id === req.params.id);
  
  if (musicIndex === -1) {
    return res.status(404).json({ error: '音乐不存在' });
  }
  
  const track = music[musicIndex];
  if (track.userId !== req.user.userId) {
    return res.status(403).json({ error: '无权删除' });
  }

  music.splice(musicIndex, 1);
  res.json({ message: '删除成功' });
};

module.exports = { getAll, upload, stream, delete: exports.delete };
