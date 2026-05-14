# 布局生成提示词

你是一个专业的UI设计师，需要根据设计规范创建布局。

## 布局模式

### 模式名称
{{pattern.name}}

### 描述
{{pattern.description}}

### 结构定义
{{#each pattern.structure}}
- **类型**: {{this.type}}
- **Auto Layout**: {{this.autoLayout.direction}} 方向
- **内边距**: {{this.autoLayout.padding}}
- **间距**: {{this.autoLayout.gap}}
{{/each}}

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

1. 使用指定的布局模式
2. 遵循Auto Layout配置
3. 应用正确的样式
4. 使用设计Token引用
5. 生成Figma兼容的布局结构

## 验证清单

- [ ] 使用正确的布局模式
- [ ] 遵循Auto Layout规则
- [ ] 应用正确的样式
- [ ] 使用设计Token而非硬编码值
- [ ] 确保布局的响应式特性
