#!/bin/bash

# quark-mobile 样式指南启动脚本
# 在本地启动 HTTP 服务器并打开样式指南页面

set -e

# 项目根目录
PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
STYLEGUIDE_DIR="$PROJECT_DIR/app/styleguide"
PORT=3000

echo "🚀 启动 quark-mobile 样式指南..."

# 检查样式指南目录是否存在
if [ ! -d "$STYLEGUIDE_DIR" ]; then
    echo "❌ 错误: 样式指南目录不存在: $STYLEGUIDE_DIR"
    echo "请确保项目结构正确"
    exit 1
fi

# 检查 index.html 是否存在
if [ ! -f "$STYLEGUIDE_DIR/index.html" ]; then
    echo "❌ 错误: index.html 文件不存在"
    echo "请确保样式指南已构建"
    exit 1
fi

# 检查端口是否被占用
if lsof -Pi :$PORT -sTCP:LISTEN -t >/dev/null 2>&1; then
    echo "⚠️  端口 $PORT 已被占用，尝试使用端口 $((PORT+1))"
    PORT=$((PORT+1))
fi

echo "📁 项目目录: $PROJECT_DIR"
echo "📁 样式指南目录: $STYLEGUIDE_DIR"
echo "🌐 服务器端口: $PORT"
echo ""

# 启动 Python HTTP 服务器
echo "启动 HTTP 服务器..."
cd "$STYLEGUIDE_DIR"

# 在后台启动 Python 服务器
python3 -m http.server $PORT --bind 0.0.0.0 > /tmp/styleguide-server.log 2>&1 &
SERVER_PID=$!

# 等待服务器启动
sleep 2

# 检查服务器是否运行
if ! kill -0 $SERVER_PID 2>/dev/null; then
    echo "❌ 错误: HTTP 服务器启动失败"
    echo "检查日志: /tmp/styleguide-server.log"
    exit 1
fi

echo "✅ HTTP 服务器已启动 (PID: $SERVER_PID)"
echo "📄 日志文件: /tmp/styleguide-server.log"
echo ""

# 生成访问 URL
URL="http://localhost:$PORT"
echo "🌐 样式指南 URL: $URL"
echo ""

# 尝试在浏览器中打开
echo "尝试在默认浏览器中打开..."
case "$(uname -s)" in
    Darwin)
        # macOS
        open "$URL"
        ;;
    Linux)
        # Linux
        if command -v xdg-open >/dev/null 2>&1; then
            xdg-open "$URL"
        elif command -v gnome-open >/dev/null 2>&1; then
            gnome-open "$URL"
        else
            echo "⚠️  无法自动打开浏览器，请手动访问: $URL"
        fi
        ;;
    CYGWIN*|MINGW32*|MSYS*|MINGW*)
        # Windows
        start "$URL"
        ;;
    *)
        echo "⚠️  无法自动打开浏览器，请手动访问: $URL"
        ;;
esac

echo ""
echo "🎨 样式指南已准备就绪！"
echo ""
echo "控制命令:"
echo "  • 按 Ctrl+C 停止服务器"
echo "  • 查看日志: tail -f /tmp/styleguide-server.log"
echo "  • 停止服务器: kill $SERVER_PID"
echo ""
echo "设计令牌信息:"
echo "  • 设计令牌文件: $PROJECT_DIR/styles/quark-design-tokens.ts"
echo "  • JSON 数据文件: $PROJECT_DIR/knowledge_base/quark-mobile-design-tokens.json"
echo "  • 更新脚本: $PROJECT_DIR/scripts/update-design-tokens-from-figma.js"
echo ""

# 等待用户中断
trap "echo ''; echo '正在停止服务器...'; kill $SERVER_PID; exit 0" INT

echo "服务器正在运行，按 Ctrl+C 停止..."
wait $SERVER_PID