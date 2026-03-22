const { v4: uuidv4 } = require('uuid');

// 模拟数据库
let diaries = [];

// 获取所有日记
exports.getAll = (req, res) => {
  const userId = req.user.userId;
  const userDiaries = diaries.filter(d => d.userId === userId);
  
  res.json(userDiaries.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
};

// 获取单条日记
exports.getById = (req, res) => {
  const diary = diaries.find(d => d._id === req.params.id);
  
  if (!diary) {
    return res.status(404).json({ error: '日记不存在' });
  }
  
  if (diary.userId !== req.user.userId) {
    return res.status(403).json({ error: '无权访问' });
  }
  
  res.json(diary);
};

// 创建日记
exports.create = (req, res) => {
  try {
    const { title, content, tags, mood } = req.body;
    
    if (!title || !content) {
      return res.status(400).json({ error: '标题和内容不能为空' });
    }

    const diary = {
      _id: uuidv4(),
      userId: req.user.userId,
      title,
      content,
      tags: tags || [],
      mood: mood || 'neutral',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    diaries.push(diary);
    res.status(201).json(diary);
  } catch (error) {
    console.error('创建日记错误:', error);
    res.status(500).json({ error: '服务器错误' });
  }
};

// 更新日记
exports.update = (req, res) => {
  const diaryIndex = diaries.findIndex(d => d._id === req.params.id);
  
  if (diaryIndex === -1) {
    return res.status(404).json({ error: '日记不存在' });
  }
  
  const diary = diaries[diaryIndex];
  if (diary.userId !== req.user.userId) {
    return res.status(403).json({ error: '无权修改' });
  }

  const { title, content, tags, mood } = req.body;
  
  diary.title = title || diary.title;
  diary.content = content || diary.content;
  diary.tags = tags || diary.tags;
  diary.mood = mood || diary.mood;
  diary.updatedAt = new Date();

  res.json(diary);
};

// 删除日记
exports.delete = (req, res) => {
  const diaryIndex = diaries.findIndex(d => d._id === req.params.id);
  
  if (diaryIndex === -1) {
    return res.status(404).json({ error: '日记不存在' });
  }
  
  const diary = diaries[diaryIndex];
  if (diary.userId !== req.user.userId) {
    return res.status(403).json({ error: '无权删除' });
  }

  diaries.splice(diaryIndex, 1);
  res.json({ message: '删除成功' });
};
