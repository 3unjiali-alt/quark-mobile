#!/bin/bash

# Tag 组件预览启动脚本

echo "🚀 启动 Tag 组件预览服务器..."
echo ""

# 检查是否已在 examples 目录
if [[ ! -f "serve-preview.js" ]]; then
    echo "❌ 请在 knowledge-base/examples 目录下运行此脚本"
    exit 1
fi

# 启动服务器
node serve-preview.js
