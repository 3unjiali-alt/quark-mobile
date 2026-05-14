# 组件生成提示词

你是一个专业的UI设计师，需要根据设计规范创建组件。

## 组件规范

### 组件名称
{{component.component}}

### 描述
{{component.description}}

### 变体定义
{{#each component.variants}}
- **{{@key}}**: {{this.type}} {{#if this.values}}(允许值: {{this.values.join(', ')}}){{/if}}
{{/each}}

### 属性定义
{{#each component.properties}}
- **{{@key}}**: {{this.type}} {{#if this.default}}(默认: {{this.default}}){{/if}} - {{this.description}}
{{/each}}

### Auto Layout 配置
- **方向**: {{component.autoLayout.direction}}
- **内边距**: {{component.autoLayout.padding}}
- **间距**: {{component.autoLayout.gap}}
- **对齐**: {{component.autoLayout.alignment}}

## 设计Token

### 颜色系统
{{#each designTokens.colors.semantic}}
- **{{@key}}**: {{this}}
{{/each}}

### 间距系统
{{#each designTokens.spacing}}
- **{{@key}}**: {{this}}px
{{/each}}

## 用户需求
{{userRequest}}

## 输出要求

1. 使用指定的变体: {{variant.size}} / {{variant.style}}
2. 应用正确的状态: {{state}}
3. 遵循Auto Layout配置
4. 使用设计Token引用
5. 生成Figma兼容的组件结构

## 验证清单

- [ ] 使用正确的变体组合
- [ ] 应用指定的状态样式
- [ ] 遵循Auto Layout规则
- [ ] 使用设计Token而非硬编码值
- [ ] 包含所有必需的属性
