# 快速开始指南

## 安装依赖

```bash
cd knowledge-base
npm install
```

## 验证系统安装

### 1. 验证知识库结构

```bash
node design-system/scripts/validate-structure.js
```

### 2. 验证JSON文件格式

```bash
# 验证设计Token
node -e "JSON.parse(require('fs').readFileSync('design-system/quark-design-tokens.json', 'utf8'))"

# 验证组件规范
node -e "JSON.parse(require('fs').readFileSync('design-system/quark-component-specs.json', 'utf8'))"
```

## 使用示例

### 1. 验证知识库结构

```bash
node design-system/scripts/validate-structure.js
```

### 2. 整理知识库文件

```bash
node design-system/scripts/organize-knowledge-base.js
```

## 文件结构说明

### 核心文件

- `design-system/quark-design-tokens.json` - 设计系统Token定义（颜色、间距、排版、圆角等）
- `design-system/quark-component-specs.json` - 组件规范定义
- `design-system/quark-layout-patterns.json` - 布局模式定义
- `design-system/quark-code-mappings.json` - Figma到代码映射规则
- `design-system/schemas/` - JSON验证Schema
- `design-system/scripts/` - 各种处理脚本
- `design-system/prompts/` - 提示词模板

### 组件规范示例

```json
{
  "button": {
    "component": "Button",
    "variants": {
      "size": {
        "type": "enum",
        "values": ["XS", "S", "M", "L"],
        "default": "M"
      }
    },
    "autoLayout": {
      "direction": "HORIZONTAL",
      "padding": "spacing/3",
      "gap": "spacing/2"
    }
  }
}
```

## 工作流程

### 完整工作流程

1. **准备阶段**
   - 验证知识库结构：`node scripts/validate-structure.js`
   - 检查JSON文件格式

2. **设计生成阶段**
   - 用户输入需求
   - 参考设计Token和组件规范
   - AI生成设计

3. **验证阶段**
   - 验证设计符合规范
   - 修复问题（如有）

4. **代码转换阶段**
   - 使用映射规则转换为代码

## 常见问题

### Q: 如何添加新的设计Token？

A: 在 `quark-design-tokens.json` 中添加，然后运行验证脚本确保格式正确。

### Q: 如何添加新的组件规范？

A: 在 `quark-component-specs.json` 中添加新的组件定义，然后运行验证脚本。

### Q: 如何修改映射规则？

A: 编辑 `code_mappings.json`，然后测试映射功能。

### Q: 如何自定义提示词？

A: 编辑 `prompts/` 目录下的模板文件。

## 下一步

1. 阅读 `README.md` 了解完整功能
2. 查看 `implementation-guide.md` 了解实现细节
3. 运行示例脚本熟悉工具使用
4. 根据项目需求定制配置
