// ===================================
// MOTOTEC 资料上传下载平台 - 后端服务器
// ===================================

const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

// 创建Express应用
const app = express();
const PORT = 3000;

// ===================================
// 中间件配置
// ===================================
app.use(cors()); // 允许跨域请求
app.use(express.json({ limit: '50mb' })); // 解析JSON，支持大文件
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// 静态文件服务 - 提供前端页面
app.use(express.static(path.join(__dirname, '../frontend')));

// ===================================
// 数据存储初始化（使用JSON文件模拟数据库）
// ===================================
const DATA_DIR = path.join(__dirname, 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const PROJECTS_FILE = path.join(DATA_DIR, 'projects.json');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');

// 确保数据目录存在
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
}

// 初始化数据文件
function initDataFile(filePath, defaultData) {
    if (!fs.existsSync(filePath)) {
        fs.writeFileSync(filePath, JSON.stringify(defaultData, null, 2));
    }
}

// 初始化用户数据（包含默认管理员账户）
initDataFile(USERS_FILE, [
    {
        id: 1,
        username: '张三',
        password: 'admin123', // 实际项目中应该加密
        email: 'zhangsan@example.com',
        role: 'superadmin',
        filePermission: 'all',
        createdAt: new Date().toISOString()
    },
    {
        id: 2,
        username: '李四',
        password: 'admin123',
        email: 'lisi@example.com',
        role: 'admin',
        filePermission: 'all',
        createdAt: new Date().toISOString()
    },
    {
        id: 3,
        username: '王五',
        password: 'user123',
        email: 'wangwu@example.com',
        role: 'user',
        filePermission: 'both',
        createdAt: new Date().toISOString()
    }
]);

// 初始化项目数据
initDataFile(PROJECTS_FILE, []);

// 初始化留言数据
initDataFile(MESSAGES_FILE, [
    {
        id: 1,
        name: 'Manus',
        content: '欢迎来到留言板！',
        date: new Date().toLocaleString('zh-CN')
    },
    {
        id: 2,
        name: '项目经理',
        content: '这是一个测试留言。',
        date: new Date().toLocaleString('zh-CN')
    }
]);

// ===================================
// 辅助函数：读写JSON文件
// ===================================
function readJSON(filePath) {
    try {
        const data = fs.readFileSync(filePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error(`读取文件失败: ${filePath}`, error);
        return [];
    }
}

function writeJSON(filePath, data) {
    try {
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
        return true;
    } catch (error) {
        console.error(`写入文件失败: ${filePath}`, error);
        return false;
    }
}

// ===================================
// API 路由：用户认证
// ===================================

// 登录接口
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    
    if (!username || !password) {
        return res.status(400).json({ error: '用户名和密码不能为空' });
    }
    
    const users = readJSON(USERS_FILE);
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        // 返回用户信息（不包含密码）
        const { password, ...userInfo } = user;
        res.json({
            success: true,
            message: '登录成功',
            user: userInfo
        });
    } else {
        res.status(401).json({ error: '用户名或密码错误' });
    }
});

// ===================================
// API 路由：用户管理
// ===================================

// 获取所有用户
app.get('/api/users', (req, res) => {
    const users = readJSON(USERS_FILE);
    // 不返回密码字段
    const safeUsers = users.map(({ password, ...user }) => user);
    res.json(safeUsers);
});

// 创建新用户
app.post('/api/users', (req, res) => {
    const { username, password, role, filePermission } = req.body;
    
    if (!username || !password) {
        return res.status(400).json({ error: '用户名和密码不能为空' });
    }
    
    const users = readJSON(USERS_FILE);
    
    // 检查用户名是否已存在
    if (users.find(u => u.username === username)) {
        return res.status(400).json({ error: '用户名已存在' });
    }
    
    const newUser = {
        id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
        username,
        password,
        email: `${username.toLowerCase().replace(/\s/g, '')}@example.com`,
        role: role || 'user',
        filePermission: filePermission || 'both',
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    
    if (writeJSON(USERS_FILE, users)) {
        const { password, ...userInfo } = newUser;
        res.status(201).json(userInfo);
    } else {
        res.status(500).json({ error: '创建用户失败' });
    }
});

// 更新用户信息
app.put('/api/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const { username, role, filePermission } = req.body;
    
    const users = readJSON(USERS_FILE);
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex === -1) {
        return res.status(404).json({ error: '用户不存在' });
    }
    
    // 更新用户信息
    if (username) users[userIndex].username = username;
    if (role) users[userIndex].role = role;
    if (filePermission) users[userIndex].filePermission = filePermission;
    
    if (writeJSON(USERS_FILE, users)) {
        const { password, ...userInfo } = users[userIndex];
        res.json(userInfo);
    } else {
        res.status(500).json({ error: '更新用户失败' });
    }
});

// 删除用户
app.delete('/api/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    
    let users = readJSON(USERS_FILE);
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex === -1) {
        return res.status(404).json({ error: '用户不存在' });
    }
    
    users = users.filter(u => u.id !== userId);
    
    if (writeJSON(USERS_FILE, users)) {
        res.json({ success: true, message: '用户已删除' });
    } else {
        res.status(500).json({ error: '删除用户失败' });
    }
});

// ===================================
// API 路由：项目管理
// ===================================

// 获取所有项目
app.get('/api/projects', (req, res) => {
    const projects = readJSON(PROJECTS_FILE);
    res.json(projects);
});

// 创建新项目
app.post('/api/projects', (req, res) => {
    const { name, description } = req.body;
    
    if (!name) {
        return res.status(400).json({ error: '项目名称不能为空' });
    }
    
    const projects = readJSON(PROJECTS_FILE);
    
    const newProject = {
        id: Date.now().toString(),
        name,
        description: description || '',
        createTime: new Date().toISOString(),
        data: {}
    };
    
    projects.unshift(newProject);
    
    if (writeJSON(PROJECTS_FILE, projects)) {
        res.status(201).json(newProject);
    } else {
        res.status(500).json({ error: '创建项目失败' });
    }
});

// 获取单个项目详情
app.get('/api/projects/:id', (req, res) => {
    const projectId = req.params.id;
    const projects = readJSON(PROJECTS_FILE);
    const project = projects.find(p => p.id === projectId);
    
    if (project) {
        res.json(project);
    } else {
        res.status(404).json({ error: '项目不存在' });
    }
});

// 更新项目数据
app.put('/api/projects/:id', (req, res) => {
    const projectId = req.params.id;
    const { name, data } = req.body;
    
    const projects = readJSON(PROJECTS_FILE);
    const projectIndex = projects.findIndex(p => p.id === projectId);
    
    if (projectIndex === -1) {
        return res.status(404).json({ error: '项目不存在' });
    }
    
    // 更新项目信息
    if (name) projects[projectIndex].name = name;
    if (data) projects[projectIndex].data = data;
    
    if (writeJSON(PROJECTS_FILE, projects)) {
        res.json(projects[projectIndex]);
    } else {
        res.status(500).json({ error: '更新项目失败' });
    }
});

// 删除项目
app.delete('/api/projects/:id', (req, res) => {
    const projectId = req.params.id;
    
    let projects = readJSON(PROJECTS_FILE);
    const projectIndex = projects.findIndex(p => p.id === projectId);
    
    if (projectIndex === -1) {
        return res.status(404).json({ error: '项目不存在' });
    }
    
    projects = projects.filter(p => p.id !== projectId);
    
    if (writeJSON(PROJECTS_FILE, projects)) {
        res.json({ success: true, message: '项目已删除' });
    } else {
        res.status(500).json({ error: '删除项目失败' });
    }
});

// ===================================
// API 路由：留言板
// ===================================

// 获取所有留言
app.get('/api/messages', (req, res) => {
    const messages = readJSON(MESSAGES_FILE);
    res.json(messages);
});

// 添加新留言
app.post('/api/messages', (req, res) => {
    const { name, content } = req.body;
    
    if (!name || !content) {
        return res.status(400).json({ error: '留言人和内容不能为空' });
    }
    
    const messages = readJSON(MESSAGES_FILE);
    
    const newMessage = {
        id: messages.length > 0 ? Math.max(...messages.map(m => m.id)) + 1 : 1,
        name,
        content,
        date: new Date().toLocaleString('zh-CN')
    };
    
    messages.unshift(newMessage);
    
    if (writeJSON(MESSAGES_FILE, messages)) {
        res.status(201).json(newMessage);
    } else {
        res.status(500).json({ error: '添加留言失败' });
    }
});

// 删除留言
app.delete('/api/messages/:id', (req, res) => {
    const messageId = parseInt(req.params.id);
    
    let messages = readJSON(MESSAGES_FILE);
    const messageIndex = messages.findIndex(m => m.id === messageId);
    
    if (messageIndex === -1) {
        return res.status(404).json({ error: '留言不存在' });
    }
    
    messages = messages.filter(m => m.id !== messageId);
    
    if (writeJSON(MESSAGES_FILE, messages)) {
        res.json({ success: true, message: '留言已删除' });
    } else {
        res.status(500).json({ error: '删除留言失败' });
    }
});

// ===================================
// 根路由 - 重定向到登录页
// ===================================
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/login.html'));
});

// ===================================
// 启动服务器
// ===================================
app.listen(PORT, () => {
    console.log('========================================');
    console.log('  MOTOTEC 资料上传下载平台后端服务器');
    console.log('========================================');
    console.log(`✅ 服务器已启动: http://localhost:${PORT}`);
    console.log(`✅ 前端访问地址: http://localhost:${PORT}/login.html`);
    console.log(`✅ 数据存储目录: ${DATA_DIR}`);
    console.log('========================================');
    console.log('默认管理员账户:');
    console.log('  用户名: 张三  密码: admin123');
    console.log('  用户名: 李四  密码: admin123');
    console.log('========================================');
});

