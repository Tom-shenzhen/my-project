@echo off
chcp 65001 >nul
echo ========================================
echo   MOTOTEC 资料上传下载平台
echo ========================================
echo.
echo 正在检查并安装依赖...
echo.
cd backend

REM 检查node_modules是否存在
if not exist "node_modules" (
    echo 首次运行，正在安装依赖包，请稍候...
    echo.
    call npm install
    echo.
    echo 依赖安装完成！
    echo.
) else (
    echo 依赖已存在，跳过安装。
    echo.
)

echo 正在启动后端服务器...
echo.
echo 服务器启动后，请在浏览器中访问：
echo http://localhost:3000/login.html
echo.
echo 测试账号：
echo 用户名: 张三
echo 密码: admin123
echo.
echo ========================================
echo.
node server.js
pause

