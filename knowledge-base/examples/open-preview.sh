#!/bin/bash

# 打开 Tag 组件预览页面

echo "🚀 正在打开 Tag 组件预览页面..."

# 检查服务器是否运行
if ! curl -s -o /dev/null -w "%{http_code}" http://localhost:3001/ | grep -q "200"; then
    echo "⚠️  服务器未运行，正在启动..."
    cd "/Users/3un/Desktop/vs code(quark)/knowledge-base/examples"
    node serve-preview.js &
    sleep 2
fi

# 打开浏览器
if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    open http://localhost:3001/
elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
    # Linux
    xdg-open http://localhost:3001/
elif [[ "$OSTYPE" == "msys" || "$OSTYPE" == "win32" ]]; then
    # Windows
    start http://localhost:3001/
else
    echo "请手动打开: http://localhost:3001/"
fi

echo "✅ 预览页面已打开: http://localhost:3001/"
