@echo off
REM VIBE Interview Generator - 快速启动脚本 (Windows)

echo 🚀 VIBE Interview Generator - 快速启动
echo ======================================
echo.

REM 检查 Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js 未安装
    echo 📥 请从 https://nodejs.org/ 下载安装
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VER=%%i
for /f "tokens=*" %%i in ('npm --version') do set NPM_VER=%%i

echo ✅ Node.js 已安装: %NODE_VER%
echo ✅ npm 已安装: %NPM_VER%
echo.

REM 检查依赖
if not exist node_modules (
    echo 📦 安装依赖中...
    call npm install
) else (
    echo ✅ 依赖已安装
)

echo.
echo ✨ 启动开发服务器...
echo 📱 打开浏览器访问: http://localhost:3000
echo.
echo 💡 提示:
echo   - 按 Ctrl+C 停止服务器
echo   - 代码变动会自动热更新
echo   - 打开 http://localhost:3000/companies 查看公司管理
echo.

call npm run dev
pause
