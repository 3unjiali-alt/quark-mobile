# 组件设计令牌使用指南

本文档记录了所有夸克移动端组件的设计令牌（Design Tokens）使用规范，确保所有组件都使用统一的 Token 系统。

## 设计令牌索引

### 颜色令牌 (Colors)

#### 基础颜色 (Primitives)
| Token 名称 | 值 | 用途 |
|-----------|-----|------|
| `primitives/darkest` | `#0F101E` | 最深色，用于主文本 |
| `primitives/darker` | `#3E4257` | 深色 |
| `primitives/dark` | `#62697A` | 次要文本颜色 |
| `primitives/white` | `#FFFFFF` | 白色 |
| `primitives/primary` | `#0D53FF` | 主品牌色 |
| `primitives/primary-light` | `#0D53FF` | 主品牌色（浅色） |
| `primitives/line` | `#F8F8FA` | 线条/背景色 |
| `primitives/line-button` | `#F8F8FA` | 按钮背景色 |
| `primitives/line-card` | `#F3F3F5` | 卡片背景色 |
| `primitives/bg` | `#FFFFFF` | 背景色 |
| `primitives/bg-button` | `#F8F8FA` | 按钮背景色 |
| `primitives/gold` | `#DCB470` | 金色 |
| `primitives/gold-light` | `#DCB470` | 浅金色 |
| `primitives/gold-text` | `#C4823E` | 金色文本 |

#### 语义颜色 (Semantic)
| Token 名称 | 映射值 | 用途 |
|-----------|--------|------|
| `color/bg/primary` | `primitives/bg` | 主背景色 |
| `color/bg/secondary` | `primitives/line` | 次要背景色 |
| `color/bg/tertiary` | `primitives/line-card` | 第三背景色 |
| `color/text/primary` | `primitives/darkest` | 主文本颜色 |
| `color/text/secondary` | `primitives/dark` | 次要文本颜色 |
| `color/text/inverse` | `primitives/white` | 反色文本 |
| `color/brand/primary` | `primitives/primary` | 品牌主色 |
| `color/brand/primary-hover` | `primitives/primary-light` | 品牌悬停色 |
| `color/border/default` | `primitives/line` | 默认边框色 |
| `color/status/error` | `primitives/red` | 错误状态色 |
| `color/status/success` | `primitives/green` | 成功状态色 |
| `color/status/warning` | `primitives/yellow` | 警告状态色 |
| `color/bg/gold-weak` | `primitives/gold-light` | 弱金色背景 |
| `color/text/gold` | `primitives/gold-text` | 金色文本 |

### 间距令牌 (Spacing)
| Token 名称 | 值 | 用途 |
|-----------|-----|------|
| `spacing/0` | 0 | 无间距 |
| `spacing/gap-xs` | 2px | 超小间距 |
| `spacing/gap-s` | 8px | 小间距 |
| `spacing/gap-m` | 8px | 中间距 |
| `spacing/gap-l` | 12px | 大间距 |
| `spacing/gap-xl-s` | 16px | 超大间距（小） |
| `spacing/gap-xl` | 20px | 超大间距 |
| `spacing/gap-xxl` | 24px | 特大间距 |

### 圆角令牌 (Radius)
| Token 名称 | 值 | 用途 |
|-----------|-----|------|
| `radius/none` | 0 | 无圆角 |
| `radius/xxs` | 4px | 超小圆角 |
| `radius/xs` | 6px | 小圆角 |
| `radius/s` | 8px | 中圆角 |
| `radius/m` | 10px | 大圆角 |
| `radius/l` | 16px | 超大圆角 |
| `radius/full` | 9999px | 完全圆角（圆形） |

### 字体令牌 (Typography)
| Token 名称 | 字体族 | 字号 | 行高 | 用途 |
|-----------|--------|------|------|------|
| `typography/title-card` | PingFang SC | 18px | 26px | 卡片标题 |
| `typography/title-list` | PingFang SC | 16px | 24px | 列表标题 |
| `typography/title-pic` | PingFang SC | 14px | 22px | 图片标题 |
| `typography/title-source` | PingFang SC | 12px | 16px | 来源标题 |
| `typography/title-tag` | PingFang SC | 10px | 14px | 标签标题 |
| `typography/body-l` | PingFang SC | 16px | 26px | 大正文 |
| `typography/body-m` | PingFang SC | 14px | 22px | 中正文 |
| `typography/body-s` | PingFang SC | 12px | 16px | 小正文 |
| `typography/body-xs` | PingFang SC | 10px | 14px | 超小正文 |
| `typography/number-max` | Alibaba Sans | 32px | 40px | 最大数字 |
| `typography/number-title` | Alibaba Sans | 16px | 24px | 数字标题 |
| `typography/number-content` | Alibaba Sans | 14px | 22px | 数字内容 |
| `typography/number-tag-m` | Alibaba Sans | 12px | 16px | 数字标签（中） |
| `typography/number-tag-s` | Alibaba Sans | 10px | 14px | 数字标签（小） |

### 边框令牌 (Borders)
| Token 名称 | 值 | 用途 |
|-----------|-----|------|
| `border/width-default` | 1px | 默认边框宽度 |
| `border/color-default` | `primitives/line-card` | 默认边框颜色 |

### 效果令牌 (Effects)
| Token 名称 | 类型 | 值 | 用途 |
|-----------|------|-----|------|
| `shadow/inner-small` | innerShadow | 颜色: #000000, 透明度: 0.1, X: 0, Y: 1, 模糊: 2 | 小内阴影 |
| `shadow/inner-medium` | innerShadow | 颜色: #000000, 透明度: 0.15, X: 0, Y: 2, 模糊: 4 | 中内阴影 |

---

## 组件令牌使用规范

### 1. Gray Button Group 组件

#### 尺寸定义
| 属性 | Token | 值 |
|------|-------|-----|
| 容器宽度 | - | 327px |
| 按钮宽度 | - | 109px |
| M 尺寸高度 | - | 44px |
| S 尺寸高度 | - | 32px |
| 按钮间距 | `spacing/gap-m` | 8px |

#### 样式定义
| 属性 | Token | 值 |
|------|-------|-----|
| 背景色 | `color/bg/button` | `#F8F8FA` |
| 圆角 | `radius/xs` | 6px |
| 文本字体族 | `typography/body-m/fontFamily` | PingFang SC |
| 文本字号 | `typography/body-m/fontSize` | 14px |
| 文本行高 | `typography/body-m/lineHeight` | 22px |
| 文本字重 | - | 600 (Semibold) |
| 文本颜色 | `color/text/primary` | `#0F101E` |

#### React 实现示例
```typescript
const designTokens = {
  colors: {
    'color/bg/button': '#F8F8FA',
    'color/text/primary': '#0F101E',
  },
  spacing: {
    'spacing/gap-m': 8,
  },
  radius: {
    'radius/xs': 6,
  },
  typography: {
    'body-m': {
      fontFamily: 'PingFang SC',
      fontSize: 14,
      lineHeight: 22,
      fontWeight: 600,
    },
  },
};

const buttonStyle = {
  width: '109px',
  height: isM ? '44px' : '32px',
  backgroundColor: designTokens.colors['color/bg/button'],
  borderRadius: designTokens.radius['radius/xs'],
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const textStyle = {
  fontFamily: designTokens.typography['body-m'].fontFamily,
  fontSize: designTokens.typography['body-m'].fontSize,
  lineHeight: `${designTokens.typography['body-m'].lineHeight}px`,
  fontWeight: designTokens.typography['body-m'].fontWeight,
  color: designTokens.colors['color/text/primary'],
};
```

#### CSS 实现示例
```css
.gray-button-group {
  display: flex;
  gap: var(--spacing-gap-m, 8px);
  align-items: center;
  justify-content: center;
  width: 327px;
}

.gray-button {
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-bg-button, #F8F8FA);
  border-radius: var(--radius-xs, 6px);
}

.gray-button span {
  font-family: var(--typography-body-m-fontFamily, 'PingFang SC');
  font-size: var(--typography-body-m-fontSize, 14px);
  line-height: var(--typography-body-m-lineHeight, 22px);
  font-weight: 600;
  color: var(--color-text-primary, #0F101E);
}

.gray-button-group.size-m .gray-button {
  width: 109px;
  height: 44px;
}

.gray-button-group.size-s .gray-button {
  width: 109px;
  height: 32px;
}
```

---

### 2. Tab 组件

#### 尺寸定义
| 属性 | Token | 值 |
|------|-------|-----|
| 容器宽度 | - | 100% |
| 标签高度 | - | 44px |
| 标签间距 | `spacing/0` | 0px |
| 指示条宽度 | - | 20px |
| 指示条高度 | - | 3px |

#### 样式定义
| 属性 | Token | 值 |
|------|-------|-----|
| 底部边框宽度 | `border/width-default` | 1px |
| 底部边框颜色 | `color/bg/secondary` | `#F8F8FA` |
| 标签文本字体族 | `typography/body-m/fontFamily` | PingFang SC |
| 标签文本字号 | `typography/body-m/fontSize` | 14px |
| 标签文本字重 | - | 400 (Regular) |
| 标签文本颜色 | `color/text/secondary` | `#62697A` |
| 激活文本字重 | - | 500 (Medium) |
| 激活文本颜色 | `color/brand/primary` | `#0D53FF` |
| 指示条颜色 | `color/brand/primary` | `#0D53FF` |
| 指示条圆角 | `radius/xxs` | 4px |

#### React 实现示例
```typescript
const designTokens = {
  colors: {
    'color/bg/secondary': '#F8F8FA',
    'color/text/secondary': '#62697A',
    'color/brand/primary': '#0D53FF',
  },
  spacing: {
    'spacing/0': 0,
  },
  radius: {
    'radius/xxs': 4,
  },
  borders: {
    'border/width-default': 1,
  },
  typography: {
    'body-m': {
      fontFamily: 'PingFang SC',
      fontSize: 14,
      lineHeight: 22,
      fontWeight: 400,
    },
  },
};

const tabContainerStyle = {
  display: 'flex',
  gap: designTokens.spacing['spacing/0'],
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  borderBottom: `${designTokens.borders['border/width-default']}px solid ${designTokens.colors['color/bg/secondary']}`,
};

const tabItemStyle = {
  flex: 1,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '12px 0',
  fontFamily: designTokens.typography['body-m'].fontFamily,
  fontSize: designTokens.typography['body-m'].fontSize,
  fontWeight: designTokens.typography['body-m'].fontWeight,
  color: designTokens.colors['color/text/secondary'],
};

const tabItemActiveStyle = {
  ...tabItemStyle,
  fontWeight: 500,
  color: designTokens.colors['color/brand/primary'],
};

const indicatorStyle = {
  position: 'absolute',
  bottom: '-1px',
  left: '50%',
  transform: 'translateX(-50%)',
  width: '20px',
  height: '3px',
  backgroundColor: designTokens.colors['color/brand/primary'],
  borderRadius: designTokens.radius['radius/xxs'],
};
```

#### CSS 实现示例
```css
.tab-component {
  display: flex;
  gap: var(--spacing-0, 0);
  align-items: center;
  justify-content: center;
  width: 100%;
  border-bottom: var(--border-width-default, 1px) solid var(--color-bg-secondary, #F8F8FA);
}

.tab-item {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px 0;
  font-family: var(--typography-body-m-fontFamily, 'PingFang SC');
  font-size: var(--typography-body-m-fontSize, 14px);
  font-weight: 400;
  color: var(--color-text-secondary, #62697A);
  cursor: pointer;
  position: relative;
}

.tab-item.active {
  font-weight: 500;
  color: var(--color-brand-primary, #0D53FF);
}

.tab-item.active::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 50%;
  transform: translateX(-50%);
  width: 20px;
  height: 3px;
  background-color: var(--color-brand-primary, #0D53FF);
  border-radius: var(--radius-xxs, 4px);
}
```

---

## 组件回测页面 Token 使用

### Gray Button Group 回测样式
```css
.gray-button-group {
  display: flex;
  gap: var(--spacing-gap-m, 8px);
  align-items: center;
  justify-content: center;
  width: 327px;
  position: relative;
}

.gray-button {
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-bg-button, #F8F8FA);
  border-radius: var(--radius-xs, 6px);
}

.gray-button span {
  font-family: var(--typography-body-m-fontFamily, 'PingFang SC');
  font-size: var(--typography-body-m-fontSize, 14px);
  line-height: var(--typography-body-m-lineHeight, 22px);
  font-weight: 600;
  color: var(--color-text-primary, #0F101E);
}

.gray-button-group.size-m .gray-button {
  width: 109px;
  height: 44px;
}

.gray-button-group.size-s .gray-button {
  width: 109px;
  height: 32px;
}
```

### Tab 组件回测样式
```css
.tab-component {
  display: flex;
  gap: var(--spacing-0, 0);
  align-items: center;
  justify-content: center;
  width: 100%;
  position: relative;
  border-bottom: var(--border-width-default, 1px) solid var(--color-bg-secondary, #F8F8FA);
}

.tab-item {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px 0;
  cursor: pointer;
  position: relative;
  font-family: var(--typography-body-m-fontFamily, 'PingFang SC');
  font-size: var(--typography-body-m-fontSize, 14px);
  font-weight: 400;
  color: var(--color-text-secondary, #62697A);
  transition: color 0.2s ease;
}

.tab-item.active {
  font-weight: 500;
  color: var(--color-brand-primary, #0D53FF);
}

.tab-item.active::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 50%;
  transform: translateX(-50%);
  width: 20px;
  height: 3px;
  background-color: var(--color-brand-primary, #0D53FF);
  border-radius: var(--radius-xxs, 4px);
}
```

---

## 检查清单

确保所有组件都使用了设计令牌：

- [ ] Gray Button Group 组件
  - [ ] 背景色使用 `color/bg/button`
  - [ ] 圆角使用 `radius/xs`
  - [ ] 间距使用 `spacing/gap-m`
  - [ ] 文本样式使用 `typography/body-m`

- [ ] Tab 组件
  - [ ] 底部边框颜色使用 `color/bg/secondary`
  - [ ] 文本颜色使用 `color/text/secondary`
  - [ ] 激活状态颜色使用 `color/brand/primary`
  - [ ] 圆角使用 `radius/xxs`
  - [ ] 间距使用 `spacing/0`

---

## 更新日志

- **2026-04-14**: 创建组件设计令牌使用指南
- **2026-04-14**: 添加 Gray Button Group 组件令牌规范
- **2026-04-14**: 添加 Tab 组件令牌规范
