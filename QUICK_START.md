# 🦞 个人后台管理系统 - 快速启动指南

## ✅ 系统已搭建完成！

**位置**: `/home/gem/workspace/agent/skills/team-dev/personal-backend/`

---

## 🚀 立即启动

### 1. 配置环境变量
```bash
cd /home/gem/workspace/agent/skills/team-dev/personal-backend
cp .env.example .env
# 编辑 .env 文件，设置 JWT_SECRET
```

### 2. 启动服务器
```bash
# 开发模式（推荐）
npm run dev

# 生产模式
npm start
```

### 3. 访问 API
- **健康检查**: `http://localhost:5000/health`
- **API 端点**: `http://localhost:5000/api/*`

---

## 📡 API 端点列表

### 认证 (Auth)
| 方法 | 路径 | 说明 |
|------|------|------|
| POST | `/api/auth/register` | 注册新用户 |
| POST | `/api/auth/login` | 用户登录 |
| GET | `/api/auth/me` | 获取当前用户信息 |

### 日记 (Diaries)
| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/diaries` | 获取所有日记 |
| GET | `/api/diaries/:id` | 获取单条日记 |
| POST | `/api/diaries` | 创建日记 |
| PUT | `/api/diaries/:id` | 更新日记 |
| DELETE | `/api/diaries/:id` | 删除日记 |

### 照片 (Photos)
| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/photos` | 获取所有照片 |
| POST | `/api/photos` | 上传照片 |
| DELETE | `/api/photos/:id` | 删除照片 |

### 视频 (Videos)
| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/videos` | 获取所有视频 |
| POST | `/api/videos` | 上传视频 |
| PUT | `/api/videos/:id/progress` | 更新播放进度 |
| DELETE | `/api/videos/:id` | 删除视频 |

### 音乐 (Music)
| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/music` | 获取所有音乐 |
| POST | `/api/music` | 上传音乐 |
| GET | `/api/music/:id/stream` | 流式播放 |
| DELETE | `/api/music/:id` | 删除音乐 |

---

## 💻 前端集成示例

### 1. 安装 Axios
```bash
npm install axios
```

### 2. 配置 API 客户端
```javascript
// src/api/client.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// 请求拦截器 - 自动添加 Token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 响应拦截器 - 处理错误
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
```

### 3. 使用示例
```javascript
// 登录
const login = async (email, password) => {
  const res = await api.post('/auth/login', { email, password });
  localStorage.setItem('token', res.data.token);
  return res.data;
};

// 创建日记
const createDiary = async (diaryData) => {
  const res = await api.post('/diaries', diaryData);
  return res.data;
};

// 上传照片
const uploadPhoto = async (file) => {
  const formData = new FormData();
  formData.append('photo', file);
  
  const res = await api.post('/photos', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return res.data;
};

// 获取日记列表
const getDiaries = async () => {
  const res = await api.get('/diaries');
  return res.data;
};
```

---

## 🔒 安全特性

✅ **JWT Token 认证** - 所有受保护路由需要 Token  
✅ **密码加密** - bcrypt 加密存储  
✅ **CORS 配置** - 限制跨域访问  
✅ **文件类型验证** - 防止恶意上传  
✅ **文件大小限制** - 默认 100MB  

---

## 📊 数据库设计

当前使用**内存存储**（模拟数据库），适合开发和测试。

### 生产环境建议
- **MongoDB** - 推荐用于文档型数据
- **PostgreSQL** - 关系型数据
- **Redis** - 缓存和会话管理

---

## 🌐 与 GitHub Pages 前端对接

### 1. 修改 CORS 配置
```javascript
// server.js
app.use(cors({
  origin: ['http://localhost:3000', 'https://zhoujie2001.github.io'],
  credentials: true
}));
```

### 2. 前端环境变量
```bash
# .env
VITE_API_URL=http://localhost:5000/api
```

### 3. 部署到生产环境
```bash
# 后端部署到 VPS 或云服务
# 前端部署到 GitHub Pages
```

---

## 🛠️ 后续扩展计划

### Phase 1: 完善功能
- [ ] 实现 MongoDB 数据库连接
- [ ] 图片缩略图自动生成
- [ ] 视频转码支持
- [ ] 音乐歌词同步

### Phase 2: 云存储
- [ ] AWS S3 集成
- [ ] CDN 加速
- [ ] 异地备份

### Phase 3: AI 功能
- [ ] 图片智能标签
- [ ] 语音转文字（日记）
- [ ] 人脸识别（照片）

---

## 📝 注意事项

⚠️ **当前为开发版本**：
- 使用内存存储，重启后数据丢失
- 未启用 HTTPS
- 未配置生产级日志

⚠️ **生产部署前请**：
1. 更换 `JWT_SECRET` 为强随机字符串
2. 配置 MongoDB 数据库
3. 启用 HTTPS
4. 配置防火墙规则
5. 设置定期备份策略

---

*由弗诺伦蒂诺 🦞 自动生成 | 2026-03-22*
