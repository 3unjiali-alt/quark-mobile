# Figma MCP 集成设置指南

## 概述

本指南说明如何设置 Figma MCP 集成环境，包括 API 密钥配置和安全注意事项。

## API 密钥配置

### 安全警告

**重要**：不要在 `.mcp.json` 文件中硬编码 API 密钥！这会导致密钥泄露。

### 正确的配置方式

#### 方法 1：使用环境变量（推荐）

1. 设置环境变量：
   ```bash
   export FIGMA_API_KEY=your_figma_api_key_here
   ```

2. `.mcp.json` 文件应使用环境变量引用：
   ```json
   {
     "mcpServers": {
       "figma-developer-mcp": {
         "command": "/Users/3un/.local/node_modules/.bin/figma-developer-mcp",
         "args": ["--stdio"],
         "env": {
           "FIGMA_API_KEY": "${FIGMA_API_KEY}"
         }
       }
     }
   }
   ```

#### 方法 2：使用配置文件

创建一个 `.env` 文件（添加到 `.gitignore`）：
```
FIGMA_API_KEY=your_figma_api_key_here
```

然后在脚本中加载环境变量：
```javascript
require('dotenv').config();
```

## 获取 Figma API 密钥

1. 登录 Figma 账户
2. 访问账户设置
3. 在 "Personal access tokens" 部分生成新的 API 密钥
4. 复制密钥并安全保存

## 当前状态

### 已完成的工作

1. ✅ 修复了 `.mcp.json` 中的 API 密钥安全问题
2. ✅ 验证了 Figma MCP 连接
3. ✅ 开发了自然语言解析系统
4. ✅ 创建了形状创建脚本和文档

### 当前限制

1. ⚠️ Figma REST API 不支持直接创建节点（404 错误）
2. ⚠️ Figma MCP 服务器 (`figma-developer-mcp`) 主要用于读取数据
3. ⚠️ 需要通过 Claude Code 或手动方式创建形状

## 使用方法

### 方案 1：使用 Claude Code 自然语言提示词（推荐）

1. 打开 Claude Code
2. 输入提示词创建形状：
   - 红色圆形：`在 Figma 文件 lfEAKUOtwyPLTtcxHrkP2j 中创建一个红色圆形，位置 (100, 100)，直径 100px`
   - 蓝色方形：`在 Figma 文件 lfEAKUOtwyPLTtcxHrkP2j 中创建一个蓝色方形，位置 (250, 100)，尺寸 100x100px`

### 方案 2：手动在 Figma 中创建

1. 打开 Figma 文件：https://www.figma.com/design/lfEAKUOtwyPLTtcxHrkP2j/test330?node-id=0-1&p=f&m=dev
2. 使用椭圆工具创建红色圆形
3. 使用矩形工具创建蓝色方形

## 相关文件

- `scripts/test_figma_mcp.js` - Figma MCP 连接测试
- `scripts/test_claude_figma_integration.js` - 自然语言解析测试
- `scripts/create_shapes_final.js` - 形状创建演示
- `scripts/使用Claude创建Figma形状.md` - 使用说明
- `.mcp.json` - MCP 服务器配置

## 故障排除

### 问题 1：FIGMA_API_KEY 环境变量未设置

**解决方案**：
```bash
export FIGMA_API_KEY=your_api_key_here
```

### 问题 2：无法访问 Figma 文件

**解决方案**：
1. 检查 API 密钥是否正确
2. 确认文件 ID 是否正确
3. 检查网络连接

### 问题 3：无法创建形状

**解决方案**：
1. 使用 Claude Code 自然语言提示词
2. 或手动在 Figma 中创建
3. Figma REST API 目前不支持直接创建节点

## 下一步

1. 设置正确的 API 密钥环境变量
2. 测试 Figma MCP 连接
3. 使用自然语言提示词创建形状
4. 验证 Figma 文件中的结果
