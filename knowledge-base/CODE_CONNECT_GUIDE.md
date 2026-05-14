# Code Connect 使用指南

## 概述

Code Connect 是 Figma 提供的一项功能，用于连接 Figma 设计稿与代码库中的实际组件。它解决了设计与开发之间的"翻译"问题，确保设计系统的一致性。

## 为什么样式无法完全匹配？

### 1. 设计 Token 映射不完整
- **问题**：Figma 中的样式名（如 `color/brand/primary`）与代码中的 CSS 变量没有精确映射
- **影响**：颜色、间距、字体等样式无法准确转换

### 2. 组件变体定义不一致
- **问题**：Figma 组件的属性名与代码组件的 props 名不匹配
- **示例**：Figma 中的 `type` 属性在代码中映射为 `variant`

### 3. Auto Layout 到 CSS 的转换差异
- **问题**：Figma 的 Auto Layout 属性（如 padding、gap）到 CSS 的转换存在语义差异
- **影响**：布局效果可能不完全一致

### 4. 设计系统与代码实现的语义差异
- **问题**：设计概念（如 "weak" 样式）在代码中可能需要不同的实现方式
- **影响**：视觉效果可能有细微差别

## 解决方案

### 1. 建立精确的 Code Connect 映射

创建详细的映射文件，如 `tag-code-connect-mapping.json`：

```json
{
  "component": "Tag",
  "figmaComponent": {
    "nodeType": "COMPONENT_SET",
    "componentName": "Tag"
  },
  "reactComponent": {
    "import": "import { Tag } from '@/components/Tag'",
    "component": "Tag"
  },
  "propsMapping": {
    "size": { "figmaProp": "size", "reactProp": "size" },
    "type": { "figmaProp": "type", "reactProp": "variant" },
    "color": { "figmaProp": "color", "reactProp": "color" }
  }
}
```

### 2. 使用 Figma MCP 工具进行映射

#### 步骤 1：获取 Figma 组件信息
```bash
# 使用 MCP 工具获取 Figma 组件的详细信息
node scripts/get-figma-component.js --file-key YOUR_FILE_KEY --node-id YOUR_NODE_ID
```

#### 步骤 2：创建 Code Connect 映射
```bash
# 生成映射文件
node scripts/create-code-connect.js --component Tag --output tag-code-connect-mapping.json
```

#### 步骤 3：验证映射
```bash
# 验证映射是否正确
node scripts/validate-code-connect.js --mapping tag-code-connect-mapping.json
```

### 3. 在项目中使用 Code Connect

#### React 组件示例
```tsx
// Tag.tsx
import React from 'react';
import styles from './Tag.module.css';

interface TagProps {
  size?: 's' | 'm';
  color?: 'green' | 'red' | 'orange' | 'yellow' | 'primary' | 'gold' | 'government' | 'black-light';
  variant?: 'weak' | 'strong' | 'number';
  children?: React.ReactNode;
  icon?: string;
  showIcon?: boolean;
}

export const Tag: React.FC<TagProps> = ({
  size = 'm',
  color = 'primary',
  variant = 'strong',
  children,
  icon,
  showIcon = false
}) => {
  const tagClasses = [
    styles.tag,
    styles[`size-${size}`],
    styles[`color-${color}`],
    styles[`variant-${variant}`]
  ].join(' ');

  return (
    <span className={tagClasses}>
      {showIcon && icon && <span className={styles.icon}>{icon}</span>}
      {children}
    </span>
  );
};
```

#### CSS 模块示例
```css
/* Tag.module.css */
.tag {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-gap-xs);
  padding: var(--spacing-gap-s);
  border-radius: var(--radius-xs);
  font-size: var(--font-size-small);
}

/* Size variants */
.size-s {
  height: 16px;
  font-size: 10px;
  line-height: 14px;
}

.size-m {
  height: 20px;
  font-size: 12px;
  line-height: 16px;
}

/* Color variants */
.color-primary {
  background-color: var(--color-brand-primary);
  color: var(--color-text-inverse);
}

.color-green {
  background-color: var(--color-status-success);
  color: var(--color-text-inverse);
}

/* Type variants */
.variant-weak {
  background-color: var(--color-bg-gold-weak);
  color: var(--color-text-gold);
}

.variant-strong {
  background-color: var(--color-brand-primary);
  color: var(--color-text-inverse);
}
```

### 4. 同步设计与代码

#### 自动化同步流程
1. **设计变更监听**：使用 Figma Webhooks 监听设计变更
2. **代码生成**：根据变更自动生成代码更新
3. **验证对比**：使用视觉回归测试确保一致性

#### 手动同步步骤
1. **更新 Figma 组件**：在 Figma 中修改组件属性
2. **更新 Code Connect 映射**：同步更新映射文件
3. **重新生成代码**：使用映射文件生成更新的代码
4. **验证效果**：对比设计稿与实际渲染效果

## 实际应用案例：Tag 组件

### Figma 设计
- **组件名称**：Tag
- **变体**：size (s/m), color (green/red/orange/yellow/primary/gold/government/black-light), type (weak/strong/number)
- **属性**：text, icon, showIcon

### 代码实现
```tsx
<Tag size="m" color="primary" variant="strong">
  Primary Tag
</Tag>
```

### 映射关系
| Figma 属性 | 代码属性 | 值映射 |
|------------|----------|--------|
| size: "m" | size: "m" | 直接映射 |
| color: "primary" | color: "primary" | 直接映射 |
| type: "strong" | variant: "strong" | type → variant |
| Text: "Primary Tag" | children: "Primary Tag" | Text → children |

## 常见问题

### Q: 如何处理 Figma 中的自定义样式？
A: 在 `styleMappings` 中定义精确的映射关系，包括颜色、间距、字体等。

### Q: 如何处理复杂的布局转换？
A: 在 `autoLayoutMappings` 中定义详细的 CSS 转换规则，包括 flexbox 属性。

### Q: 如何确保设计与代码的一致性？
A: 建立自动化测试流程，包括视觉回归测试和单元测试。

### Q: 如何处理组件状态（hover、disabled 等）？
A: 在 `states` 部分定义不同状态的样式映射，并在代码中实现相应的状态管理。

## 工具脚本

### 1. 获取 Figma 组件信息
```bash
node scripts/get-figma-component.js --file-key YOUR_FILE_KEY --node-id YOUR_NODE_ID
```

### 2. 创建 Code Connect 映射
```bash
node scripts/create-code-connect.js --component Tag --output tag-code-connect-mapping.json
```

### 3. 验证映射
```bash
node scripts/validate-code-connect.js --mapping tag-code-connect-mapping.json
```

### 4. 生成代码示例
```bash
node scripts/generate-code-examples.js --mapping tag-code-connect-mapping.json
```

## 总结

Code Connect 是连接设计与代码的桥梁，通过建立精确的映射关系，可以确保设计系统的一致性。关键在于：

1. **建立完整的映射文件**：包括组件属性、样式、布局的详细映射
2. **使用自动化工具**：减少手动操作，提高效率
3. **建立验证机制**：确保设计与代码的一致性
4. **持续迭代优化**：根据实际使用情况调整映射关系

通过以上方法，可以最大程度地减少设计与代码之间的样式差异，实现高效的设计到代码转换。