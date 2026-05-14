# Tag 组件一致性检查报告

## 检查时间
2026-04-08

## Figma 设计来源
- **文件**: https://www.figma.com/design/15jHUHJ7kliyerX4uIaGxo/mobile
- **节点**: 95-497 (Strong Tag)
- **组件类型**: Strong Tag (金色渐变背景标签)

## 检查结果概览

### ✅ 一致的方面

1. **基本结构**
   - Figma 和代码都使用 div 容器包裹内容
   - 都支持图标显示逻辑

2. **尺寸系统**
   - Figma: `size="s"`
   - 代码: 支持 `size="s" | "m"`
   - 映射关系正确

3. **图标支持**
   - Figma: `showIcon` 属性控制图标显示
   - 代码: `showIcon` 属性一致
   - 默认图标: `IconPlayRelay`

### ❌ 不一致的方面

#### 1. 属性命名差异

| Figma 属性 | 代码属性 | 问题 | 解决方案 |
|------------|----------|------|----------|
| `colour` | `color` | 拼写差异 (英式 vs 美式) | 在映射中处理 `colour` → `color` |
| `text` | `children` | 属性名不同 | 在映射中处理 `text` → `children` |
| `size="s"` | `size="s"` | 一致 | ✅ 无需修改 |

#### 2. 样式实现差异

**Figma 设计样式:**
```css
/* 渐变背景 */
background: linear-gradient(to right, #f7eac2, #f1dda1);

/* 圆角 */
border-radius: 4px;

/* 间距 */
gap: 2px;
padding: 0 3px;

/* 字体 */
font-family: 'PingFang SC', sans-serif;
font-size: 10px;
line-height: 14px;
font-weight: 600;
color: #513d25;
```

**代码实现样式:**
```css
/* 渐变背景 */
background: linear-gradient(to right, var(--color-bg-gold-weak), #f1dda1);

/* 圆角 */
border-radius: var(--radius-xxs); /* 4px */

/* 间距 */
gap: var(--spacing-gap-xs); /* 2px */
padding: 0 6px; /* size="s" 时 */

/* 字体 */
font-family: 'PingFang SC', sans-serif;
font-size: 10px;
line-height: 14px;
font-weight: 600;
color: var(--color-text-gold);
```

#### 3. 颜色系统差异

**Figma 设计颜色:**
- 背景渐变: `#f7eac2` → `#f1dda1`
- 文字颜色: `#513d25`

**代码颜色系统:**
- 背景: `var(--color-bg-gold-weak)` (对应 `#f7eac2`)
- 文字: `var(--color-text-gold)` (对应 `#513d25`)

### 🔧 需要修复的问题

#### 1. 属性映射修复

**问题**: Figma 使用 `colour` 而代码使用 `color`

**解决方案**: 在 Code Connect 映射中添加 `colour` → `color` 的映射

```json
"colour": {
  "figmaProp": "colour",
  "reactProp": "color",
  "values": {
    "official": "gold"
  }
}
```

#### 2. 样式系统对齐

**问题**: Figma 使用具体像素值，代码使用设计令牌

**解决方案**: 确保设计令牌与 Figma 值一致

```json
// quark-design-tokens.json
"colors": {
  "primitives": {
    "gold-light": "#FFB700",
    "gold-text": "#c4823e"
  },
  "semantic": {
    "color/bg/gold-weak": "primitives/gold-light",
    "color/text/gold": "primitives/gold-text"
  }
}
```

#### 3. 渐变背景支持

**问题**: 代码规范中没有定义渐变背景

**解决方案**: 在组件实现中添加渐变背景支持

```tsx
const variantStyles = {
  weak: {
    background: `linear-gradient(to right, ${designTokens.colors['color/bg/gold-weak']}, #f1dda1)`,
    color: designTokens.colors['color/text/gold'],
  },
  // ...
};
```

## 修正后的组件实现

### Tag.tsx

```tsx
import React from 'react';
import { Icon } from './Icon';

interface TagProps {
  size?: 's' | 'm';
  color?: 'green' | 'red' | 'orange' | 'yellow' | 'primary' | 'gold' | 'government' | 'black-light';
  variant?: 'weak' | 'strong' | 'number';
  children?: React.ReactNode;
  icon?: string;
  showIcon?: boolean;
  className?: string;
  onClick?: () => void;
}

export const Tag: React.FC<TagProps> = ({
  size = 'm',
  color = 'primary',
  variant = 'strong',
  children = '标签',
  icon = 'IconPlayRelay',
  showIcon = false,
  className = '',
  onClick,
}) => {
  // 实现细节...
  return (
    <div className={`tag-component ${className}`} style={containerStyle} onClick={onClick}>
      {showIcon && <Icon name={icon} size="XS" color={variantStyles.color} />}
      <span>{children}</span>
    </div>
  );
};
```

### Code Connect 映射

```json
{
  "component": "Tag",
  "propsMapping": {
    "size": { "figmaProp": "size", "reactProp": "size" },
    "colour": { "figmaProp": "colour", "reactProp": "color", "values": { "official": "gold" } },
    "type": { "figmaProp": "type", "reactProp": "variant" },
    "text": { "figmaProp": "text", "reactProp": "children" },
    "icon": { "figmaProp": "icon", "reactProp": "icon" },
    "showIcon": { "figmaProp": "showIcon", "reactProp": "showIcon" }
  }
}
```

## 使用示例

### Figma 设计代码
```tsx
<Strong colour="official" size="s" showIcon text="标签" />
```

### 修正后代码
```tsx
<Tag color="gold" size="s" showIcon variant="strong">
  标签
</Tag>
```

## 总结

### 主要差异
1. **属性命名**: Figma 使用英式拼写 `colour`，代码使用美式 `color`
2. **属性结构**: Figma 使用 `text` 属性，代码使用 `children` 作为子元素
3. **样式系统**: Figma 使用具体值，代码使用设计令牌

### 修正措施
1. 更新 Code Connect 映射文件，处理属性命名差异
2. 创建修正后的 Tag 组件实现，匹配 Figma 设计
3. 确保样式系统一致，使用设计令牌

### 后续步骤
1. 测试修正后的组件实现
2. 验证 Code Connect 映射的正确性
3. 更新其他组件的一致性检查