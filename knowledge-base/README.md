# Quark 组件识别工作流

本文档说明如何使用 MCP 工具链精准提取 Figma 组件规范。

## 📁 文件结构

```
knowledge-base/
├── README.md                      # 本文档
├── design-system/                 # 设计系统目录
│   ├── quark-component-specs.json # 组件规范数据库
│   ├── quark-design-tokens.json   # 设计令牌数据库
│   ├── prompts/                   # 提示词模板
│   ├── scripts/                   # 设计系统脚本
│   └── schemas/                   # JSON验证Schema
├── workflow/                      # 工作流文件组
│   ├── mcp-workflow.md            # MCP 工作流标准
│   ├── mcp-usage-guide.md         # MCP 工具使用指南
│   ├── extract-component.sh       # 组件提取脚本
│   ├── validate-component.js      # 组件验证脚本
│   ├── WORKFLOW_SUMMARY.md        # 工作流总结
│   └── QUICK_START.md             # 快速开始指南
├── examples/
│   ├── workflow-example.md        # 工作流示例
│   ├── PREVIEW_GUIDE.md           # 预览指南
│   ├── picture-all-variations.html # 图片组件预览
│   └── tag-all-variations.html    # 标签组件预览
└── component-extracts/            # 提取结果目录
```

## 🚀 快速开始

### 1. 提取组件

```bash
cd "/Users/3un/Desktop/vs code(quark)/knowledge-base"
./workflow/extract-component.sh [nodeId] [fileKey] [componentName]
```

**示例**:
```bash
./workflow/extract-component.sh 79:523 abc123 Tag
```

### 2. 验证组件

```bash
node workflow/validate-component.js [componentName]
```

**示例**:
```bash
node workflow/validate-component.js Tag
```

### 3. 查看预览

```bash
cd "/Users/3un/Desktop/vs code(quark)/knowledge-base/examples"
node serve-preview.js
```

访问: http://localhost:3001/

## 📋 工作流步骤

### 步骤 1: 获取 Figma 节点信息

1. 打开 Figma 设计文件
2. 选择目标组件
3. 复制节点 ID (如: `79:523`)
4. 获取文件 Key (URL 中的 `fileKey`)

### 步骤 2: 运行提取脚本

```bash
./extract-component.sh [nodeId] [fileKey] [componentName]
```

脚本会自动执行以下操作:
1. 获取设计上下文 (React 代码、设计令牌)
2. 获取组件元数据 (变体、属性、后代树)
3. 获取设计令牌变量
4. 获取 Code Connect 映射
5. 生成提取报告

### 步骤 3: 分析提取结果

查看提取的 JSON 文件:

```bash
# 查看设计上下文
cat ./component-extracts/[Component]/design-context.json | jq '.code'

# 查看组件元数据
cat ./component-extracts/[Component]/component-metadata.json | jq '.properties'

# 查看设计令牌
cat ./component-extracts/[Component]/design-tokens.json
```

### 步骤 4: 更新组件规范

根据提取结果更新 `quark-component-specs.json`:

1. 添加/更新组件定义
2. 定义变体系统
3. 定义属性系统
4. 定义布局系统
5. 定义状态系统
6. 定义 Figma 映射

### 步骤 5: 验证组件规范

```bash
node workflow/validate-component.js [componentName]
```

### 步骤 6: 生成预览页面

1. 更新预览 HTML 文件
2. 启动预览服务器
3. 访问预览页面验证

## 🎯 组件提取示例

### Tag 组件

**节点ID**: `79:523`

**变体系统**:
- size: s, m
- color: green, red, orange, yellow, primary, gold, government, black-light
- type: weak, strong, number

**总变体数**: 2 × 8 × 3 = 48 种

**预览页面**: http://localhost:3001/tag-all-variations.html

### Picture 组件

**节点ID**: `71:3617`

**变体系统**:
- aspectRatio: 1:1, 3:2, 3:4, 16:9, max, app, profile
- size: xxs, xs, s, s2, m, m2, l, xl, xxl
- layout: single, slide-image, two-image, three-image, six-image, nine-image, three-nowrap-image

**预览页面**: http://localhost:3001/picture-all-variations.html

## 🔧 工具说明

### workflow/extract-component.sh

**功能**: 自动化提取 Figma 组件规范

**参数**:
- `nodeId`: Figma 节点 ID
- `fileKey`: Figma 文件 Key
- `componentName`: 组件名称

**输出**:
- `design-context.json`: 设计上下文
- `component-metadata.json`: 组件元数据
- `design-tokens.json`: 设计令牌
- `code-connect-map.json`: Code Connect 映射
- `EXTRACT_REPORT.md`: 提取报告

### workflow/validate-component.js

**功能**: 验证组件规范完整性

**参数**:
- `componentName`: 组件名称

**验证内容**:
- 必需字段检查
- 变体系统验证
- 属性系统验证
- 布局系统验证
- Figma 映射验证
- 组件特定验证

## 📊 质量标准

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

## 🐛 常见问题

### 提取脚本执行失败

**原因**: MCP 服务未启动或权限不足

**解决**:
1. 重新启动 Claude Code
2. 确认 Figma 连接正常
3. 检查网络连接

### 变体提取不完整

**原因**: 未分析所有组合或后代树

**解决**:
1. 查看 `component-metadata.json`
2. 检查后代树结构
3. 手动补充遗漏变体

### 尺寸信息不精确

**原因**: 未读取元数据中的精确尺寸

**解决**:
1. 查看设计上下文中的尺寸信息
2. 对比 Figma 设计
3. 调整尺寸定义

### 预览页面显示错误

**原因**: CSS 实现与 Figma 设计不一致

**解决**:
1. 对比 Figma 截图和预览页面
2. 检查 CSS 定位和尺寸
3. 验证设计令牌映射

## 📚 参考文档

- [MCP 工作流标准](workflow/mcp-workflow.md)
- [工作流示例](examples/workflow-example.md)
- [预览指南](examples/PREVIEW_GUIDE.md)
- [组件规范](quark-component-specs.json)
- [设计令牌](quark-design-tokens.json)

## 🔄 更新日志

### v1.0 (2026-04-02)
- 初始版本
- 创建提取脚本
- 创建验证脚本
- 创建工作流文档
- 创建预览页面

---

**维护者**: MCP 组件识别团队
**版本**: v1.0
**最后更新**: 2026-04-02
