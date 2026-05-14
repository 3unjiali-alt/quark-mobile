# quark-mobile Figma 到代码映射关系

## 概述
本文档定义了 Figma 设计元素与 quark-mobile 代码组件之间的映射关系，确保 AI 能够准确地将设计转换为代码。

**版本**: 1.0.1
**映射类型**: Figma → quark-mobile → React/CSS
**最后更新**: 2026-04-02

---

## 1. 颜色映射

### 1.1 Figma 样式到 quark-mobile Token

| Figma 样式名称 | quark-mobile Token | 使用场景 |
|---------------|-------------------|----------|
| Primary | `color/brand/primary` | 主要按钮、链接 |
| Primary Hover | `color/brand/primary-hover` | 按钮悬停 |
| Background Primary | `color/bg/primary` | 主要背景 |
| Background Secondary | `color/bg/secondary` | 次要背景 |
| Background Tertiary | `color/bg/tertiary` | 第三背景 |
| Text Primary | `color/text/primary` | 主要文字 |
| Text Secondary | `color/text/secondary` | 次要文字 |
| Text Inverse | `color/text/inverse` | 反色文字 |
| Border Default | `color/border/default` | 默认边框 |
| Status Success | `color/status/success` | 成功状态 |
| Status Warning | `color/status/warning` | 警告状态 |
| Status Error | `color/status/error` | 错误状态 |

### 1.2 原始颜色映射

| 颜色名称 | Hex 值 | 说明 |
|---------|--------|------|
| darkest | #0F101E | 最深色 |
| darker | #3E4257 | 深色 |
| dark | #62697A | 次深色 |
| white | #FFFFFF | 白色 |
| primary | #0D53FF | 主色调 |
| red | #FF594D | 错误/警告色 |
| yellow | #FB9300 | 警告色 |
| green | #00C3AB | 成功色 |
| line | #F8F8FA | 线条色 |
| line-card | #F3F3F5 | 卡片边框色 |
| bg | #FFFFFF | 背景色 |

### 1.3 映射规则

```javascript
// Figma 颜色到 quark-mobile Token 映射
const colorMapping = {
  '#0D53FF': 'color/brand/primary',
  '#0F101E': 'color/text/primary',
  '#62697A': 'color/text/secondary',
  '#FFFFFF': 'color/text/inverse',
  '#F8F8FA': 'color/bg/secondary',
  '#F3F3F5': 'color/bg/tertiary',
  '#FF594D': 'color/status/error',
  '#00C3AB': 'color/status/success',
  '#FB9300': 'color/status/warning'
};
```

---

## 2. 字体映射

### 2.1 Figma 文本样式到 quark-mobile Token

| Figma 文本样式 | quark-mobile Token | 使用场景 |
|---------------|-------------------|----------|
| Title Card (18px) | `typography/title-card` | 卡片标题 |
| Title List (16px) | `typography/title-list` | 列表标题 |
| Title Pic (14px) | `typography/title-pic` | 图片标题 |
| Title Source (12px) | `typography/title-source` | 来源标题 |
| Title Tag (10px) | `typography/title-tag` | 标签标题 |
| Body L (16px) | `typography/body-l` | 正文大号 |
| Body M (14px) | `typography/body-m` | 正文默认 |
| Body S (12px) | `typography/body-s` | 正文小号 |
| Body XS (10px) | `typography/body-xs` | 正文超小 |
| Number Max (32px) | `typography/number-max` | 最大数字 |
| Number Title (16px) | `typography/number-title` | 数字标题 |
| Number Content (14px) | `typography/number-content` | 数字内容 |

### 2.2 字体家族映射

| 字体家族 | 使用场景 |
|---------|----------|
| PingFang SC | 中文文本 |
| Alibaba Sans | 数字英文 |

### 2.3 映射规则

```javascript
// Figma 字体到 quark-mobile Token 映射
const typographyMapping = {
  // 中文字体 (PingFang SC)
  'title-card': { fontFamily: 'PingFang SC', fontSize: 18, lineHeight: 26 },
  'title-list': { fontFamily: 'PingFang SC', fontSize: 16, lineHeight: 24 },
  'body-m': { fontFamily: 'PingFang SC', fontSize: 14, lineHeight: 22 },
  
  // 数字字体 (Alibaba Sans)
  'number-max': { fontFamily: 'Alibaba Sans', fontSize: 32, lineHeight: 40 },
  'number-title': { fontFamily: 'Alibaba Sans', fontSize: 16, lineHeight: 24 }
};
```

---

## 3. 间距映射

### 3.1 Figma 间距到 quark-mobile Token

| Figma 间距值 | quark-mobile Token | 使用场景 |
|-------------|-------------------|----------|
| 0px | `spacing/0` | 无间距 |
| 2px | `spacing/gap-xs` | 超小间距 |
| 4px | `spacing/gap-s` | 小间距 |
| 8px | `spacing/gap-m` | 中等间距 |
| 12px | `spacing/gap-l` | 大间距 |
| 16px | `spacing/gap-xl-s` | 较大间距 |
| 20px | `spacing/gap-xl` | 大间距 |
| 24px | `spacing/gap-xxl` | 特大间距 |

### 3.2 映射规则

```javascript
// Figma 间距到 quark-mobile Token 映射
const spacingMapping = {
  0: 'spacing/0',
  2: 'spacing/gap-xs',
  4: 'spacing/gap-s',
  8: 'spacing/gap-m',
  12: 'spacing/gap-l',
  16: 'spacing/gap-xl-s',
  20: 'spacing/gap-xl',
  24: 'spacing/gap-xxl'
};
```

---

## 4. 圆角映射

### 4.1 Figma 圆角到 quark-mobile Token

| Figma 圆角值 | quark-mobile Token | 使用场景 |
|-------------|-------------------|----------|
| 0px | `radius/none` | 直角 |
| 4px | `radius/xxs` | 超小圆角 |
| 6px | `radius/xs` | 小圆角 |
| 8px | `radius/s` | 较小圆角 |
| 10px | `radius/m` | 默认圆角 |
| 16px | `radius/l` | 大圆角 |
| 9999px | `radius/full` | 圆形 |

### 4.2 映射规则

```javascript
// Figma 圆角到 quark-mobile Token 映射
const radiusMapping = {
  0: 'radius/none',
  4: 'radius/xxs',
  6: 'radius/xs',
  8: 'radius/s',
  10: 'radius/m',
  16: 'radius/l',
  9999: 'radius/full'
};
```

---

## 5. 边框映射

### 5.1 Figma 边框到 quark-mobile Token

| Figma 边框属性 | quark-mobile Token | 值 |
|---------------|-------------------|-----|
| 边框宽度 | `border/width-default` | 1px |
| 边框颜色 | `border/color-default` | `primitives/line-card` (#F3F3F5) |

---

## 6. 响应式断点映射

### 6.1 Figma 画板尺寸到 quark-mobile Token

| 屏幕尺寸 | quark-mobile Token | 值 |
|---------|-------------------|-----|
| 小屏 | `breakpoint/small` | 400px |
| 大屏 | `breakpoint/large` | 400px |

**说明**: 400px 以下为小屏，400px 及以上为大屏。

---

## 7. 组件映射

### 7.1 Figma 组件到 quark-mobile 组件

| Figma 组件类型 | quark-mobile 组件 | React 组件 | 说明 |
|---------------|------------------|------------|------|
| Button | `button` | `<Button>` | 按钮组件 |
| Input Field | `input` | `<Input>` | 输入框组件 |

### 7.2 Figma 组件属性映射

#### Button 组件映射
```javascript
const buttonMapping = {
  // 变体
  'Default': 'Default',
  'Primary': 'Primary',
  'Weak': 'Weak',
  'Disable': 'Disable',
  
  // 尺寸
  'XS': 'XS',
  'S': 'S',
  'M': 'M',
  'L': 'L',
  
  // 状态
  'default': 'default',
  'hover': 'hover',
  'disabled': 'disabled',
  'loading': 'loading'
};
```

#### Input 组件映射
```javascript
const inputMapping = {
  // 样式变体
  'Line': 'Line',
  'Gray-bg': 'Gray-bg',
  
  // 尺寸
  'S': 'S',
  'M': 'M',
  'L': 'L',
  
  // 状态
  'Default': 'Default',
  'Input': 'Input',
  'Down': 'Down'
};
```

### 7.3 Figma Auto Layout 到 CSS 映射

#### 水平布局 (Horizontal)
```javascript
// Figma Auto Layout 属性
const figmaAutoLayout = {
  layoutMode: 'HORIZONTAL',
  itemSpacing: 8,
  paddingLeft: 16,
  paddingRight: 16,
  paddingTop: 12,
  paddingBottom: 12,
  primaryAxisAlignItems: 'CENTER',
  counterAxisAlignItems: 'CENTER'
};

// 映射到 CSS
const cssMapping = {
  display: 'flex',
  flexDirection: 'row',
  gap: 'var(--spacing-gap-m)',
  padding: 'var(--spacing-gap-l) var(--spacing-gap-xl-s)',
  alignItems: 'center',
  justifyContent: 'center'
};
```

#### 垂直布局 (Vertical)
```javascript
// Figma Auto Layout 属性
const figmaAutoLayout = {
  layoutMode: 'VERTICAL',
  itemSpacing: 16,
  paddingLeft: 24,
  paddingRight: 24,
  paddingTop: 20,
  paddingBottom: 20,
  primaryAxisAlignItems: 'FLEX_START',
  counterAxisAlignItems: 'FLEX_START'
};

// 映射到 CSS
const cssMapping = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--spacing-gap-xl-s)',
  padding: 'var(--spacing-gap-xl) var(--spacing-gap-xxl)',
  alignItems: 'flex-start',
  justifyContent: 'flex-start'
};
```

---

## 8. 代码生成模板

### 8.1 React 组件模板

```typescript
// {{component_name}}.tsx
import React from 'react';
import './{{component_name}}.css';

interface {{component_name}}Props {
  // Props derived from Figma component properties
  variant?: {{variant_type}};
  size?: {{size_type}};
  disabled?: boolean;
  // ... other props
}

export const {{component_name}}: React.FC<{{component_name}}Props> = ({
  variant = 'Primary',
  size = 'M',
  disabled = false,
  ...props
}) => {
  const className = `quark-{{component_name}} quark-{{component_name}}-${variant} quark-{{component_name}}-${size}`;
  
  return (
    <div className={className} {...props}>
      {/* Generated from Figma nodes */}
    </div>
  );
};
```

### 8.2 CSS 模板

```css
/* {{component_name}}.css */
:root {
  /* Design tokens - Figma extracted */
  --color-brand-primary: #0D53FF;
  --color-brand-primary-hover: #0D53FF;
  --color-bg-primary: #FFFFFF;
  --color-bg-secondary: #F8F8FA;
  --color-text-primary: #0F101E;
  --color-text-secondary: #62697A;
  --color-status-error: #FF594D;
  --spacing-gap-m: 8px;
  --spacing-gap-xl: 20px;
  --radius-m: 10px;
}

.quark-{{component_name}} {
  /* Base styles */
}

.quark-{{component_name}}-Primary {
  background-color: var(--color-brand-primary);
  color: var(--color-bg-primary);
}

.quark-{{component_name}}-M {
  padding: var(--spacing-gap-m) var(--spacing-gap-xl);
  border-radius: var(--radius-m);
}
```

---

## 9. 映射验证规则

### 9.1 颜色验证
- 检查 Figma 颜色是否在设计令牌中
- 验证颜色使用场景是否正确
- 确保颜色对比度符合可访问性标准

### 9.2 字体验证
- 检查字体大小是否在设计令牌范围内
- 验证字体家族是否正确 (PingFang SC / Alibaba Sans)
- 确保行高符合规范

### 9.3 间距验证
- 检查间距值是否在设计令牌范围内
- 验证间距使用是否一致
- 确保响应式间距正确

### 9.4 组件验证
- 检查组件类型是否支持
- 验证组件属性是否完整
- 确保组件状态正确映射

---

## 10. 映射错误处理

### 10.1 未知颜色处理
```javascript
function handleUnknownColor(figmaColor) {
  // 1. 尝试匹配最接近的设计令牌
  const closestToken = findClosestToken(figmaColor);
  
  // 2. 如果没有匹配，使用默认颜色
  if (!closestToken) {
    return 'color/text/secondary';
  }
  
  return closestToken;
}
```

### 10.2 未知字体处理
```javascript
function handleUnknownFont(figmaFont) {
  // 1. 使用默认字体家族
  const defaultFont = 'PingFang SC';
  
  // 2. 使用最接近的字体大小
  const closestSize = findClosestFontSize(figmaFont.size);
  
  return {
    family: defaultFont,
    size: closestSize
  };
}
```

---

## 11. 映射示例

### 11.1 Figma Button 到 React 代码

**Figma 设计**:
- 类型: Button
- 变体: Primary
- 尺寸: M
- 文字: "点击我"

**生成代码**:
```tsx
<Button variant="Primary" size="M">
  点击我
</Button>
```

### 11.2 Figma Input 到 React 代码

**Figma 设计**:
- 类型: Input Field
- 样式: Line
- 尺寸: M
- 占位符: "请输入内容"

**生成代码**:
```tsx
<Input
  style="Line"
  size="M"
  placeholder="请输入内容"
/>
```

---

## 12. 版本历史

| 版本 | 日期 | 说明 |
|------|------|------|
| 1.0.0 | 2026-04-01 | 初始映射关系定义 |
| 1.0.1 | 2026-04-02 | 更新为最新设计Token规范 |

---

**文档维护**: quark-mobile 团队
**最后更新**: 2026-04-02
