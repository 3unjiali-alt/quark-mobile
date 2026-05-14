# MCP 组件识别工作流总结

## 🎯 目标完成

已建立精准、细粒度的 MCP 组件识别工作流，确保从 Figma 设计中提取最深层的组件规范。

## 📁 创建的文件

### 1. 工作流标准文档
- **文件**: `workflow/mcp-workflow.md`
- **内容**: 完整的 MCP 组件识别工作流标准
- **特点**: 包含步骤、规则、验证清单、质量标准

### 2. 提取脚本
- **文件**: `workflow/extract-component.sh`
- **功能**: 自动化组织提取流程
- **特点**: 生成报告模板，指导 MCP 工具调用

### 3. 验证脚本
- **文件**: `workflow/validate-component.js`
- **功能**: 验证组件规范完整性
- **特点**: 检查必需字段、变体系统、属性系统等

### 4. 使用指南
- **文件**: `workflow/mcp-usage-guide.md`
- **内容**: MCP 工具详细使用说明
- **特点**: 包含实际案例、常见问题、工作模板

### 5. 工作流示例
- **文件**: `examples/workflow-example.md`
- **内容**: Tag 和 Picture 组件提取示例
- **特点**: 步骤详细、可操作性强

### 6. 更新文档
- **文件**: `README.md`
- **更新**: 添加工作流说明、工具介绍、快速开始

## 🚀 使用方法

### 快速开始

1. **提取组件**:
   ```bash
   cd "/Users/3un/Desktop/vs code(quark)/knowledge-base"
   ./workflow/extract-component.sh 79:523 abc123 Tag
   ```

2. **在 Claude Code 中调用 MCP 工具**:
   ```
   使用 get_design_context 获取完整设计信息
   - nodeId: 79:523
   - fileKey: abc123
   - clientLanguages: "typescript,html,css"
   - clientFrameworks: "react"
   ```

3. **验证组件规范**:
   ```bash
   node workflow/validate-component.js Tag
   ```

4. **查看预览**:
   ```bash
   cd "/Users/3un/Desktop/vs code(quark)/knowledge-base/examples"
   node serve-preview.js
   ```

### 详细步骤

参考 `workflow/mcp-usage-guide.md` 中的详细使用流程：

1. 确定目标组件（节点 ID、文件 Key）
2. 调用 MCP 工具（按顺序）
3. 分析返回结果
4. 更新组件规范
5. 验证和预览

## 📊 工作流特点

### 1. 精准性
- 精确到像素的尺寸信息
- 完整的变体系统定义
- 详细的设计令牌映射

### 2. 细粒度
- 深度解析组件后代树
- 提取所有变体组合
- 记录布局约束和状态变化

### 3. 可追溯性
- 每个属性对应 Figma 设计
- 提取过程有详细记录
- 验证清单确保完整性

### 4. 自动化
- 提取脚本自动化流程
- 验证脚本自动检查
- 预览页面自动生成

## 🎯 组件提取示例

### Tag 组件
- **节点ID**: `79:523`
- **变体**: size (s, m), color (8种), type (weak, strong, number)
- **总变体数**: 48 种
- **预览**: http://localhost:3001/tag-all-variations.html

### Picture 组件
- **节点ID**: `71:3617`
- **变体**: aspectRatio (7种), size (9种), layout (7种)
- **布局实现**: 精确的 CSS 定位
- **预览**: http://localhost:3001/picture-all-variations.html

## 🔧 工具说明

### extract-component.sh
- **功能**: 组织提取流程，生成报告模板
- **输出**: EXTRACT_REPORT.md（指导 MCP 工具调用）

### validate-component.js
- **功能**: 验证组件规范完整性
- **检查**: 必需字段、变体系统、属性系统等

### MCP 工具
- **get_design_context**: 获取设计上下文（React 代码、设计令牌）
- **get_context_for_code_connect**: 获取组件元数据（变体、属性、后代树）
- **get_variable_defs**: 获取设计变量
- **get_code_connect_map**: 验证映射关系

## 📋 质量标准

### 优秀组件规范的特征
1. **完整性**: 包含所有变体维度和值
2. **精确性**: 尺寸、颜色、间距精确到设计系统
3. **可追溯性**: 每个属性都能对应到 Figma 设计
4. **可实现性**: 能够直接转换为代码实现
5. **可测试性**: 能够生成完整的预览页面

### 验证检查清单
- [ ] 所有变体维度已识别
- [ ] 所有变体值已列出
- [ ] 默认值已标注
- [ ] 尺寸信息精确到像素
- [ ] 设计令牌已正确映射
- [ ] 布局约束已记录
- [ ] 状态变化已定义
- [ ] Figma 映射关系完整
- [ ] 生成预览页面验证

## 🐛 常见问题解决

### 提取脚本执行失败
- **原因**: MCP 工具需要在 Claude Code 中调用
- **解决**: 使用 `workflow/extract-component.sh` 生成报告模板，然后在 Claude Code 中按步骤调用 MCP 工具

### 变体提取不完整
- **原因**: 未分析所有后代节点
- **解决**: 使用 `get_metadata` 查看完整节点结构，检查嵌套组件

### 尺寸信息不精确
- **原因**: 未读取元数据中的精确尺寸
- **解决**: 查看设计上下文中的尺寸信息，对比 Figma 设计

### 预览页面显示错误
- **原因**: CSS 实现与 Figma 设计不一致
- **解决**: 对比 Figma 截图和预览页面，检查 CSS 定位和尺寸

## 📚 参考文档

1. **MCP 工作流标准**: `workflow/mcp-workflow.md`
2. **MCP 使用指南**: `workflow/mcp-usage-guide.md`
3. **工作流示例**: `examples/workflow-example.md`
4. **组件规范**: `quark-component-specs.json`
5. **设计令牌**: `quark-design-tokens.json`
6. **预览指南**: `examples/PREVIEW_GUIDE.md`

## 🔄 下一步

1. **测试工作流**: 使用 Tag 或 Picture 组件测试完整流程
2. **提取更多组件**: 按照工作流提取其他 Figma 组件
3. **完善规范**: 根据提取结果更新 `quark-component-specs.json`
4. **优化脚本**: 根据使用反馈优化提取和验证脚本

---

**工作流版本**: v1.0
**最后更新**: 2026-04-02
**状态**: ✅ 已完成
