#!/bin/bash
# VIBE Interview Generator - 快速启动脚本 (Mac/Linux)

echo "🚀 VIBE Interview Generator - 快速启动"
echo "======================================"
echo ""

# 检查 Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js 未安装"
    echo "📥 请从 https://nodejs.org/ 下载安装"
    exit 1
fi

echo "✅ Node.js 已安装: $(node --version)"
echo "✅ npm 已安装: $(npm --version)"
echo ""

# 检查依赖
if [ ! -d "node_modules" ]; then
    echo "📦 安装依赖中..."
    npm install
else
    echo "✅ 依赖已安装"
fi

echo ""
echo "✨ 启动开发服务器..."
echo "📱 打开浏览器访问: http://localhost:3000"
echo ""
echo "💡 提示:"
echo "  - 按 Ctrl+C 停止服务器"
echo "  - 代码变动会自动热更新"
echo "  - 打开 http://localhost:3000/companies 查看公司管理"
echo ""

npm run dev
