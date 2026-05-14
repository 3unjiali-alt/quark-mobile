# vs code(quark) 文件夹说明

## 配置文件
- **.mcp.json** - MCP (Model Context Protocol) 配置文件，用于配置 Figma MCP 服务器连接
- **.DS_Store** - macOS 系统文件（可忽略）

## 脚本文件

### Figma 相关脚本
- **check_figma.js** - 检查 Figma 配置和连接状态的脚本
- **create_black_circle.js** - 在 Figma 中创建黑色圆形的脚本
- **create_blue_rectangle.js** - 在 Figma 中创建蓝色矩形（圆角8px）的脚本

### Shell 脚本
- **start-styleguide.sh** - 启动样式指南服务的脚本
- **验证Figma配置.sh** - 验证 Figma 配置的脚本（中文文件名）

## 文档文件
- **quark-mobile-figma-mcp-integration-plan.md** - Quark Mobile Figma MCP 集成方案文档（v3.0 优化版）
- **第一阶段总结.md** - 第一阶段工作总结文档

## HTML 文件
- **quark-mobile-design.html** - Quark Mobile 设计预览页面（21KB）

## 文件夹

### .claude/
Claude AI 配置和记忆文件夹

### design-specs-web/
Web 端设计规范实时展示平台
- **client/** - 前端界面（HTML/CSS/JS）
- **server/** - 后端服务器（Express + WebSocket）
- 功能：实时监控 knowledge-base 中的设计规范文件变化，并通过网页展示
- 访问地址：http://localhost:3000

### figma-scripts/
Figma 脚本文件夹

### knowledge-base/
知识库文件夹（合并了原有的 knowledge_base）
- 包含 Quark Mobile 设计系统数据
- 包含组件规范、映射关系等
- 详见 knowledge-base/FILE_EXPLANATIONS.md

### mcp-server-guide/
MCP 服务器指南文件夹

### quark/
Quark 相关文件夹

### scripts/
脚本文件夹（55个文件）
