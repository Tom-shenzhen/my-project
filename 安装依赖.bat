@echo off
chcp 65001 >nul
echo ========================================
echo   安装项目依赖
echo ========================================
echo.
echo 正在进入backend目录...
cd backend
echo.
echo 正在安装依赖包，请稍候...
echo 这可能需要几分钟时间...
echo.
call npm install
echo.
if %errorlevel% equ 0 (
    echo ========================================
    echo   依赖安装成功！
    echo ========================================
    echo.
    echo 现在可以运行"启动服务器.bat"来启动系统了
) else (
    echo ========================================
    echo   依赖安装失败！
    echo ========================================
    echo.
    echo 请检查：
    echo 1. 是否已安装Node.js？
    echo 2. 网络连接是否正常？
    echo 3. 是否有足够的磁盘空间？
)
echo.
pause

