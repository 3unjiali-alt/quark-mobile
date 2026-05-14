# MCP 组件识别工作流 - 快速开始

## 🎯 目标

建立精准、细粒度的 MCP 组件识别工作流，确保从 Figma 设计中提取最深层的组件规范。

## 📁 文件结构

```
knowledge-base/
├── README.md                   # 主文档
├── workflow/                   # 工作流文件组
│   ├── QUICK_START.md          # 本文档（快速开始）
│   ├── WORKFLOW_SUMMARY.md     # 工作流总结
│   ├── mcp-workflow.md         # 工作流标准
│   ├── mcp-usage-guide.md      # MCP 工具使用指南
│   ├── extract-component.sh    # 组件提取脚本
│   └── validate-component.js   # 组件验证脚本
├── quark-component-specs.json  # 组件规范数据库
├── quark-design-tokens.json    # 设计令牌数据库
└── examples/
    ├── workflow-example.md     # 工作流示例
    ├── PREVIEW_GUIDE.md        # 预览指南
    └── picture-all-variations.html  # 图片组件预览
```

## 🚀 3 步开始

### 步骤 1: 提取组件

```bash
cd "/Users/3un/Desktop/vs code(quark)/knowledge-base"
./workflow/extract-component.sh 79:523 abc123 Tag
```

这会生成 `component-extracts/Tag/EXTRACT_REPORT.md`，指导你下一步操作。

### 步骤 2: 在 Claude Code 中调用 MCP 工具

根据报告模板，在 Claude Code 中按顺序调用：

1. **获取设计上下文**:
   ```
   使用 get_design_context 获取完整设计信息
   - nodeId: 79:523
   - fileKey: abc123
   - clientLanguages: "typescript,html,css"
   - clientFrameworks: "react"
   ```

2. **获取组件元数据**:
   ```
   使用 get_context_for_code_connect 获取详细组件结构
   - nodeId: 79:523
   - fileKey: abc123
   - clientLanguages: "typescript,html,css"
   - clientFrameworks: "react"
   ```

3. **获取设计令牌**:
   ```
   使用 get_variable_defs 获取设计变量
   - nodeId: 79:523
   - fileKey: abc123
   ```

### 步骤 3: 验证和预览

```bash
# 验证组件规范
node workflow/validate-component.js Tag

# 查看预览
cd "/Users/3un/Desktop/vs code(quark)/knowledge-base/examples"
node serve-preview.js
```

访问: http://localhost:3001/

## 📋 详细文档

### 工作流标准
- **文件**: `workflow/mcp-workflow.md`
- **内容**: 完整的工作流步骤、验证清单、质量标准

### 使用指南
- **文件**: `workflow/mcp-usage-guide.md`
- **内容**: MCP 工具详细说明、实际案例、常见问题

### 工作流示例
- **文件**: `examples/workflow-example.md`
- **内容**: Tag 和 Picture 组件提取示例

## 🔧 工具说明

### extract-component.sh
组织提取流程，生成报告模板，指导 MCP 工具调用。

### validate-component.js
验证组件规范完整性，检查必需字段、变体系统、属性系统等。

### MCP 工具
- `get_design_context`: 获取设计上下文
- `get_context_for_code_connect`: 获取组件元数据
- `get_variable_defs`: 获取设计变量
- `get_code_connect_map`: 验证映射关系

## 🎯 组件示例

### Tag 组件
- **节点ID**: `79:523`
- **变体**: size (s, m), color (8种), type (weak, strong, number)
- **总变体数**: 48 种
- **预览**: http://localhost:3001/tag-all-variations.html

### Picture 组件
- **节点ID**: `71:3617`
- **变体**: aspectRatio (7种), size (9种), layout (7种)
- **预览**: http://localhost:3001/picture-all-variations.html

## 📚 参考文档

1. **工作流总结**: `workflow/WORKFLOW_SUMMARY.md`
2. **工作流标准**: `workflow/mcp-workflow.md`
3. **使用指南**: `workflow/mcp-usage-guide.md`
4. **工作流示例**: `examples/workflow-example.md`
5. **组件规范**: `quark-component-specs.json`
6. **设计令牌**: `quark-design-tokens.json`

## ✅ 状态

- [x] 工作流标准文档
- [x] 提取脚本
- [x] 验证脚本
- [x] 使用指南
- [x] 工作流示例
- [x] 预览页面
- [x] 文档更新

---

**版本**: v1.0
**最后更新**: 2026-04-02
**状态**: ✅ 已完成
