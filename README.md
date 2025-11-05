# MOTOTEC 资料上传下载平台

## 项目简介

这是一个完整的资料上传下载管理平台，包含前端和后端，支持项目管理、文件上传下载、人员权限管理和留言板等功能。

## 技术栈

- **前端**: HTML5, CSS3, JavaScript, TailwindCSS
- **后端**: Node.js, Express.js
- **数据存储**: JSON 文件（轻量级，无需数据库）

## 功能模块

1. **用户登录** - 支持多用户登录验证
2. **项目管理** - 创建和管理项目交接清单
3. **资料上传下载** - 上传项目相关文件和资料
4. **人员管理** - 管理用户权限和角色
5. **留言板** - 团队沟通和留言

## 安装步骤

### 前置要求

- Node.js 版本 >= 14.0.0
- 已安装 npm 或 yarn

### 1. 解压项目

将 `my-project.zip` 解压到你的 D 盘（或任意位置）：

```
D:\my-project\
```

### 2. 安装依赖

打开命令提示符（CMD）或 PowerShell，进入项目的 backend 目录：

```bash
cd D:\my-project\backend
npm install
```

等待依赖安装完成（需要联网）。

## 启动项目

### 启动后端服务器

在 `D:\my-project\backend` 目录下运行：

```bash
node server.js
```

看到以下提示说明启动成功：

```
========================================
  MOTOTEC 资料上传下载平台后端服务器
========================================
✅ 服务器已启动: http://localhost:3000
✅ 前端访问地址: http://localhost:3000/login.html
✅ 数据存储目录: D:\my-project\backend\data
========================================
默认管理员账户:
  用户名: 张三  密码: admin123
  用户名: 李四  密码: admin123
========================================
```

### 访问前端

打开浏览器，访问：

```
http://localhost:3000/login.html
```

## 默认账户

系统预置了以下测试账户：

| 用户名 | 密码 | 角色 | 权限 |
|--------|------|------|------|
| 张三 | admin123 | 超级管理员 | 全部权限 |
| 李四 | admin123 | 管理员 | 全部权限 |
| 王五 | admin123 | 普通用户 | 可上传下载 |

## 目录结构

```
my-project/
├── frontend/              # 前端文件
│   ├── login.html        # 登录页面
│   ├── index.html        # 首页
│   ├── project_list.html # 项目列表
│   ├── upload.html       # 资料上传下载
│   ├── personnel_management.html  # 人员管理
│   └── message_board.html         # 留言板
├── backend/              # 后端文件
│   ├── server.js        # 服务器主文件
│   ├── package.json     # 项目配置
│   └── data/            # 数据存储目录（自动创建）
│       ├── users.json   # 用户数据
│       ├── projects.json # 项目数据
│       └── messages.json # 留言数据
└── README.md            # 本说明文档
```

## 数据存储

所有数据存储在 `backend/data/` 目录下的 JSON 文件中：

- `users.json` - 用户账户信息
- `projects.json` - 项目和文件数据
- `messages.json` - 留言板数据

**重要提示**：这些文件包含所有系统数据，请定期备份！

## 常见问题

### 1. 启动后端时提示端口被占用

**错误信息**: `Error: listen EADDRINUSE: address already in use :::3000`

**解决方法**:
- 检查是否已经有其他程序占用了 3000 端口
- 关闭其他正在运行的 Node.js 进程
- 或者修改 `server.js` 中的端口号（第 6 行）

### 2. 浏览器无法访问

**检查清单**:
- 确认后端服务器已启动
- 确认浏览器地址栏输入的是 `http://localhost:3000/login.html`
- 尝试清除浏览器缓存

### 3. 登录失败

**检查清单**:
- 确认用户名和密码正确（区分大小写）
- 打开浏览器开发者工具（F12）查看控制台错误信息
- 确认后端服务器正在运行

### 4. 数据丢失

**原因**: 
- 删除了 `backend/data/` 目录下的 JSON 文件
- 服务器异常关闭导致数据未保存

**解决方法**:
- 从备份恢复数据文件
- 重启服务器会自动创建默认数据

## 部署到公司服务器

### 准备工作

1. 确保服务器已安装 Node.js（版本 >= 14.0.0）
2. 将整个 `my-project` 文件夹上传到服务器

### 部署步骤

1. 在服务器上进入项目目录：
   ```bash
   cd /path/to/my-project/backend
   ```

2. 安装依赖：
   ```bash
   npm install
   ```

3. 使用 PM2 或其他进程管理工具启动（推荐）：
   ```bash
   npm install -g pm2
   pm2 start server.js --name "mototec-platform"
   pm2 save
   pm2 startup
   ```

4. 配置防火墙，开放 3000 端口

5. 访问服务器 IP 地址：
   ```
   http://服务器IP:3000/login.html
   ```

### 生产环境建议

- 使用 Nginx 作为反向代理
- 配置 HTTPS 证书
- 定期备份 `data/` 目录
- 设置日志记录
- 修改默认密码

## 技术支持

如有问题，请联系 IT 部门或项目开发团队。

---

**版本**: 1.0.0  
**最后更新**: 2025-10-25  


