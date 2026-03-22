# Personal Backend API - 个人信息后台管理系统

## 🎯 功能特性

### 1. 日记管理 (Diaries)
- ✅ 创建/编辑/删除日记
- ✅ 支持标签分类
- ✅ 时间戳自动记录
- ✅ 全文搜索

### 2. 照片管理 (Photos)
- ✅ 图片上传（支持批量）
- ✅ 自动缩略图生成
- ✅ 相册分类
- ✅ EXIF 元数据提取

### 3. 视频管理 (Videos)
- ✅ 视频上传
- ✅ 自动生成缩略图
- ✅ 播放进度记录
- ✅ 转码支持（可选）

### 4. 音乐管理 (Music)
- ✅ 音频上传（MP3, WAV, FLAC）
- ✅ 专辑封面提取
- ✅ 播放列表管理
- ✅ 歌词同步（可选）

### 5. 用户认证 (Auth)
- ✅ JWT Token 认证
- ✅ 密码加密存储
- ✅ 权限控制（管理员/普通用户）

## 📁 项目结构

```
personal-backend/
├── src/
│   ├── config/          # 配置文件
│   │   └── database.js  # 数据库配置
│   ├── controllers/     # 控制器
│   │   ├── authController.js
│   │   ├── diaryController.js
│   │   ├── photoController.js
│   │   ├── videoController.js
│   │   └── musicController.js
│   ├── models/          # 数据模型
│   │   ├── User.js
│   │   ├── Diary.js
│   │   ├── Photo.js
│   │   ├── Video.js
│   │   └── Music.js
│   ├── routes/          # 路由定义
│   │   ├── auth.js
│   │   ├── diaries.js
│   │   ├── photos.js
│   │   ├── videos.js
│   │   └── music.js
│   ├── middleware/      # 中间件
│   │   ├── auth.js      # 认证中间件
│   │   └── upload.js    # 文件上传中间件
│   └── utils/           # 工具函数
│       └── storage.js   # 文件存储管理
├── uploads/             # 上传文件目录
│   ├── photos/
│   ├── videos/
│   └── music/
├── .env                 # 环境变量
├── server.js            # 服务器入口
└── package.json
```

## 🚀 快速开始

### 1. 安装依赖
```bash
npm install
```

### 2. 配置环境变量
```bash
cp .env.example .env
# 编辑 .env 文件，设置必要参数
```

### 3. 启动服务
```bash
# 开发模式
npm run dev

# 生产模式
npm start
```

### 4. 访问 API
```
http://localhost:5000/api/docs
```

## 📡 API 端点

### 认证
- `POST /api/auth/register` - 注册
- `POST /api/auth/login` - 登录
- `GET /api/auth/me` - 获取当前用户

### 日记
- `GET /api/diaries` - 获取所有日记
- `GET /api/diaries/:id` - 获取单条日记
- `POST /api/diaries` - 创建日记
- `PUT /api/diaries/:id` - 更新日记
- `DELETE /api/diaries/:id` - 删除日记

### 照片
- `GET /api/photos` - 获取所有照片
- `POST /api/photos` - 上传照片
- `DELETE /api/photos/:id` - 删除照片

### 视频
- `GET /api/videos` - 获取所有视频
- `POST /api/videos` - 上传视频
- `PUT /api/videos/:id/progress` - 更新播放进度

### 音乐
- `GET /api/music` - 获取所有音乐
- `POST /api/music` - 上传音乐
- `GET /api/music/:id/stream` - 流式播放

## 🔒 安全特性

- ✅ JWT Token 认证
- ✅ 密码 bcrypt 加密
- ✅ CORS 跨域配置
- ✅ 文件类型验证
- ✅ 文件大小限制
- ✅ SQL 注入防护

## 📊 数据库设计

### Users 表
```javascript
{
  _id: ObjectId,
  username: String,
  email: String,
  passwordHash: String,
  role: 'admin' | 'user',
  createdAt: Date,
  updatedAt: Date
}
```

### Diaries 表
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  title: String,
  content: String,
  tags: [String],
  mood: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Photos 表
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  filename: String,
  originalName: String,
  thumbnailUrl: String,
  url: String,
  album: String,
  exif: {
    date: Date,
    location: { lat, lng },
    camera: String
  },
  createdAt: Date
}
```

### Videos 表
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  filename: String,
  url: String,
  thumbnailUrl: String,
  duration: Number,
  size: Number,
  playProgress: Number, // 0-100
  createdAt: Date
}
```

### Music 表
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  filename: String,
  url: String,
  title: String,
  artist: String,
  album: String,
  coverUrl: String,
  duration: Number,
  playCount: Number,
  createdAt: Date
}
```

## 🌐 前端集成示例

```javascript
// 登录
const login = async (email, password) => {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const data = await res.json();
  localStorage.setItem('token', data.token);
};

// 上传日记
const createDiary = async (diaryData) => {
  const token = localStorage.getItem('token');
  const res = await fetch('/api/diaries', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(diaryData)
  });
  return await res.json();
};

// 上传图片
const uploadPhoto = async (file) => {
  const token = localStorage.getItem('token');
  const formData = new FormData();
  formData.append('photo', file);
  
  const res = await fetch('/api/photos', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`
    },
    body: formData
  });
  return await res.json();
};
```

## 🔄 与前端对接

### 环境变量配置
```javascript
// 在前端项目中配置
VITE_API_URL=http://localhost:5000/api
VITE_AUTH_URL=http://localhost:5000/api/auth
```

### CORS 配置
```javascript
// 后端允许跨域
app.use(cors({
  origin: ['http://localhost:3000', 'https://your-domain.com'],
  credentials: true
}));
```

## 🛠️ 后续扩展

1. **云存储集成**
   - AWS S3
   - 阿里云 OSS
   - 腾讯云 COS

2. **CDN 加速**
   - Cloudflare
   - 七牛云

3. **AI 功能**
   - 图片智能标签
   - 语音转文字（日记）
   - 人脸识别（照片）

4. **备份策略**
   - 定期数据库备份
   - 文件异地存储

---

*由弗诺伦蒂诺 🦞 自动生成 | 2026-03-22*
