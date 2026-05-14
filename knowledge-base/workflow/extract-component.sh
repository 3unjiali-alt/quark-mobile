#!/bin/bash

# MCP 组件提取脚本
# 用法: ./extract-component.sh [nodeId] [fileKey] [componentName]
#
# 注意: 此脚本用于组织提取流程，实际的 MCP 调用需要在 Claude Code 中执行
# 因为 MCP 工具是通过 Claude Code 的工具接口调用的，不是直接的 shell 命令

NODE_ID=$1
FILE_KEY=$2
COMPONENT_NAME=$3

if [ -z "$NODE_ID" ] || [ -z "$FILE_KEY" ]; then
    echo "❌ 用法: ./extract-component.sh [nodeId] [fileKey] [componentName]"
    echo "示例: ./extract-component.sh 79:523 abc123 Tag"
    exit 1
fi

if [ -z "$COMPONENT_NAME" ]; then
    COMPONENT_NAME="Unknown"
fi

echo "🚀 开始提取组件: $COMPONENT_NAME"
echo "📁 Node ID: $NODE_ID"
echo "🔑 File Key: $FILE_KEY"
echo ""

# 创建输出目录
OUTPUT_DIR="./component-extracts/$COMPONENT_NAME"
mkdir -p "$OUTPUT_DIR"

# 生成提取报告模板
echo "📄 生成提取报告模板..."
cat > "$OUTPUT_DIR/EXTRACT_REPORT.md" << EOF
# $COMPONENT_NAME 组件提取报告

## 基本信息
- **组件名称**: $COMPONENT_NAME
- **Figma 节点ID**: $NODE_ID
- **Figma 文件Key**: $FILE_KEY
- **提取时间**: $(date +"%Y-%m-%d %H:%M:%S")

## MCP 工具调用步骤

### 步骤 1: 获取设计上下文
在 Claude Code 中调用:
```
使用 get_design_context 获取完整设计信息
- nodeId: $NODE_ID
- fileKey: $FILE_KEY
- clientLanguages: "typescript,html,css"
- clientFrameworks: "react"
```

### 步骤 2: 获取组件元数据
在 Claude Code 中调用:
```
使用 get_context_for_code_connect 获取详细组件结构
- nodeId: $NODE_ID
- fileKey: $FILE_KEY
- clientLanguages: "typescript,html,css"
- clientFrameworks: "react"
```

### 步骤 3: 获取设计令牌
在 Claude Code 中调用:
```
使用 get_variable_defs 获取设计变量
- nodeId: $NODE_ID
- fileKey: $FILE_KEY
```

### 步骤 4: 验证 Code Connect 映射
在 Claude Code 中调用:
```
检查现有映射
- nodeId: $NODE_ID
- fileKey: $FILE_KEY
```

## 提取文件
1. design-context.json - 设计上下文（React代码、设计令牌）
2. component-metadata.json - 组件元数据（变体、属性、后代树）
3. design-tokens.json - 设计令牌变量
4. code-connect-map.json - Code Connect映射关系

## 下一步操作
1. 查看 design-context.json 分析 React 实现代码
2. 查看 component-metadata.json 提取变体定义
3. 对照 design-tokens.json 验证设计令牌映射
4. 根据提取结果更新 quark-component-specs.json
5. 生成预览页面验证实现

## 注意事项
- 确保所有变体维度已识别
- 验证尺寸信息精确到像素
- 检查设计令牌映射正确性
- 测试所有变体组合
EOF

echo "✅ 提取流程已创建！"
echo ""
echo "📁 报告模板保存在: $OUTPUT_DIR/EXTRACT_REPORT.md"
echo ""
echo "📋 下一步操作："
echo "   1. 在 Claude Code 中执行 MCP 工具调用"
echo "   2. 将返回结果保存到对应 JSON 文件"
echo "   3. 查看报告模板了解详细步骤"
echo "   4. 更新 quark-component-specs.json"
echo "   5. 生成预览页面验证"
