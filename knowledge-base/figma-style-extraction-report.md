# Figma 样式提取报告

**提取日期**: 2026-04-16  
**Figma 文件**: https://www.figma.com/design/15jHUHJ7kliyerX4uIaGxo/mobile  
**目标页面**: Drop down filtering (节点ID: 0:720)  
**文档目的**: 记录从 Figma 设计文件提取的所有样式细节，并按 Quark 设计令牌系统整理组件规范

---

## 1. 提取的样式细节总结

### 1.1 颜色系统 (从 Token Map 页面提取)

| 颜色名称 | HEX值 | Quark Token 映射 | 说明 |
|----------|--------|------------------|------|
| darkest | #0F101E | `primitives/darkest` | 最深文本色 |
| darker | #3E4257 | `primitives/darker` | 较深文本色 |
| dark | #62697A | `primitives/dark` | 普通文本色 |
| white | #FFFFFF | `primitives/white` | 白色背景 |
| primary | #0D53FF | `primitives/primary` | 主品牌色 |
| query-red | #FF002F | `primitives/query-red` | 查询/强调色 |
| line | #F8F8FA | `primitives/line` | 线条/分割线 |
| line-card | #F3F3F5 | `primitives/line-card` | 卡片边框色 |
| bg | #FFFFFF | `primitives/bg` | 主背景色 |
| bg-button | #F8F8FA | `primitives/bg-button` | 按钮背景色 |

### 1.2 字体样式

| 字体样式 | Figma 名称 | Quark Token 映射 | 规格 |
|----------|------------|------------------|------|
| Title/Pic | PingFang SC Semibold | `typography/title-pic` | 14px/22px, 字重600 |
| Title/Source | PingFang SC Semibold | `typography/title-source` | 12px/16px, 字重600 |

### 1.3 组件变体系统

#### Filter 组件 (下拉筛选)
- **theme 变体**: `shadow`, `gray`, `text`
- **status 变体**: `default`, `selected`
- **尺寸规格**: 
  - shadow/gray: 72px × 34px
  - text: 44px × 22px

#### Button 组件
- **size 变体**: `XS`, `S`, `M`, `L`
- **type 变体**: `default`, `primary`, `weak`, `disable`

---

## 2. Filter 组件规范 (按 Quark 设计令牌)

### 2.1 变体类型定义
```json
{
  "theme": {
    "type": "enum",
    "values": ["shadow", "gray", "text"],
    "default": "shadow",
    "description": "主题样式: shadow(阴影背景), gray(灰色背景), text(纯文本)"
  },
  "status": {
    "type": "enum", 
    "values": ["default", "selected"],
    "default": "default",
    "description": "选择状态: default(未选中), selected(已选中)"
  }
}
```

### 2.2 设计令牌映射表

| 样式属性 | theme=shadow | theme=gray | theme=text |
|----------|-------------|------------|------------|
| **背景色** | `color/bg/primary` | `color/bg/tertiary` | `transparent` |
| **文本颜色** | `color/text/primary` | `color/text/primary` | `color/text/secondary` |
| **边框** | `color/border/default` | `color/border/default` | `none` |
| **圆角** | `radius/xs` (6px) | `radius/xs` (6px) | `radius/xxs` (4px) |
| **内边距** | `spacing/gap-m` (8px) | `spacing/gap-m` (8px) | `spacing/gap-s` (4px) |
| **字体** | `typography/title-pic` | `typography/title-pic` | `typography/title-pic` |

### 2.3 像素精确规格

#### 尺寸规格
- **shadow/gray 主题**: 72px × 34px
- **text 主题**: 44px × 22px

#### 间距规范
1. **水平内边距**: 
   - shadow/gray: `spacing/gap-m` (8px)
   - text: `spacing/gap-s` (4px)

2. **图标与文本间距**: `spacing/gap-xs` (2px)

#### 文本规范
- **字体**: PingFang SC Semibold
- **字号**: 14px (`typography/title-pic`)
- **行高**: 22px
- **字重**: 600
- **字间距**: 0

### 2.4 状态管理

| 状态 | 样式变化 | 交互反馈 |
|------|----------|----------|
| **default** | 基础样式 | 正常显示 |
| **selected** | 背景色/文本颜色变化 | 视觉突出显示选中状态 |
| **hover** | 轻微的颜色变化 | 鼠标悬停反馈 |
| **disabled** | 透明度 0.5, 光标 not-allowed | 不可点击状态 |

### 2.5 图标规范
- **图标组件**: `IconFilterArrows`
- **尺寸**: 16px × 16px
- **颜色**: 跟随文本颜色 (`color/text/primary` 或 `color/text/secondary`)
- **位置**: 居左，与文本水平居中

---

## 3. 组件变体映射 (Figma → Quark)

### 3.1 Filter 组件变体映射

| Figma 节点ID | 组件名称 | 主题 | 状态 | 尺寸 | Quark 规范 |
|-------------|----------|------|------|------|------------|
| `128:13867` | theme=shadow, status=default | shadow | default | 72×34 | `Filter(theme="shadow", status="default")` |
| `128:13865` | theme=shadow, status=selected | shadow | selected | 72×34 | `Filter(theme="shadow", status="selected")` |
| `131:13879` | theme=gray, status=default | gray | default | 72×34 | `Filter(theme="gray", status="default")` |
| `131:13883` | theme=gray, status=selected | gray | selected | 72×34 | `Filter(theme="gray", status="selected")` |
| `357:7739` | theme=text, status=default | text | default | 44×22 | `Filter(theme="text", status="default")` |
| `357:7754` | theme=text, status=selected | text | selected | 44×22 | `Filter(theme="text", status="selected")` |

### 3.2 设计文件结构
```
Drop down filtering (0:720)
├── filter (128:13866) - COMPONENT_SET
│   ├── theme=shadow, status=default (128:13867)
│   ├── theme=shadow, status=selected (128:13865)
│   ├── theme=gray, status=default (131:13879)
│   ├── theme=gray, status=selected (131:13883)
│   ├── theme=text, status=default (357:7739)
│   └── theme=text, status=selected (357:7754)
└── filter-group (131:13924) - COMPONENT_SET
    ├── theme=shadow (131:13906)
    └── theme=default (131:13925)
```

---

## 4. 代码实现示例

### 4.1 React 组件实现
```typescript
// Filter.tsx - 基于 Quark 设计令牌
import React from 'react';
import { IconFilterArrows } from './icons';
import { designTokens } from '../design-system/tokens';

interface FilterProps {
  theme?: 'shadow' | 'gray' | 'text';
  status?: 'default' | 'selected';
  label: string;
  disabled?: boolean;
  onClick?: () => void;
}

const Filter: React.FC<FilterProps> = ({
  theme = 'shadow',
  status = 'default',
  label,
  disabled = false,
  onClick
}) => {
  // 根据主题和状态获取样式
  const getStyles = () => {
    const baseStyles = {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: 'none',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      fontFamily: designTokens.typography['title-pic'].fontFamily,
      fontSize: designTokens.typography['title-pic'].fontSize,
      lineHeight: designTokens.typography['title-pic'].lineHeight,
      fontWeight: 600,
    };

    switch (theme) {
      case 'shadow':
        return {
          ...baseStyles,
          width: 72,
          height: 34,
          backgroundColor: designTokens.colors['color/bg/primary'],
          color: designTokens.colors['color/text/primary'],
          border: `1px solid ${designTokens.colors['color/border/default']}`,
          borderRadius: designTokens.radius.xs,
          padding: designTokens.spacing['gap-m'],
        };
      case 'gray':
        return {
          ...baseStyles,
          width: 72,
          height: 34,
          backgroundColor: designTokens.colors['color/bg/tertiary'],
          color: designTokens.colors['color/text/primary'],
          border: `1px solid ${designTokens.colors['color/border/default']}`,
          borderRadius: designTokens.radius.xs,
          padding: designTokens.spacing['gap-m'],
        };
      case 'text':
        return {
          ...baseStyles,
          width: 44,
          height: 22,
          backgroundColor: 'transparent',
          color: status === 'selected' 
            ? designTokens.colors['color/text/primary']
            : designTokens.colors['color/text/secondary'],
          borderRadius: designTokens.radius.xxs,
          padding: designTokens.spacing['gap-s'],
        };
    }
  };

  const styles = getStyles();

  return (
    <button
      style={styles}
      onClick={onClick}
      disabled={disabled}
      aria-label={`筛选: ${label}`}
    >
      <IconFilterArrows size={16} />
      <span style={{ marginLeft: designTokens.spacing['gap-xs'] }}>
        {label}
      </span>
    </button>
  );
};

export default Filter;
```

### 4.2 CSS 变量实现
```css
/* CSS 变量定义 - 遵循 Quark 设计令牌 */
:root {
  /* 颜色令牌 */
  --color-bg-primary: #FFFFFF;
  --color-bg-tertiary: #F3F3F5;
  --color-text-primary: #0F101E;
  --color-text-secondary: #62697A;
  --color-border-default: #F3F3F5;
  
  /* 间距令牌 */
  --spacing-gap-xs: 2px;
  --spacing-gap-s: 4px;
  --spacing-gap-m: 8px;
  
  /* 圆角令牌 */
  --radius-xxs: 4px;
  --radius-xs: 6px;
  
  /* 字体令牌 */
  --typography-title-pic-font-family: 'PingFang SC', -apple-system, sans-serif;
  --typography-title-pic-font-size: 14px;
  --typography-title-pic-line-height: 22px;
  --typography-title-pic-font-weight: 600;
}

/* Filter 组件样式 */
.filter {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  font-family: var(--typography-title-pic-font-family);
  font-size: var(--typography-title-pic-font-size);
  line-height: var(--typography-title-pic-line-height);
  font-weight: var(--typography-title-pic-font-weight);
  cursor: pointer;
}

.filter--shadow {
  width: 72px;
  height: 34px;
  background-color: var(--color-bg-primary);
  color: var(--color-text-primary);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-xs);
  padding: var(--spacing-gap-m);
}

.filter--gray {
  width: 72px;
  height: 34px;
  background-color: var(--color-bg-tertiary);
  color: var(--color-text-primary);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-xs);
  padding: var(--spacing-gap-m);
}

.filter--text {
  width: 44px;
  height: 22px;
  background-color: transparent;
  color: var(--color-text-secondary);
  border-radius: var(--radius-xxs);
  padding: var(--spacing-gap-s);
}

.filter--selected {
  /* 选中状态样式 */
}

.filter--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.filter__icon {
  margin-right: var(--spacing-gap-xs);
}
```

---

## 5. 验证清单

### 5.1 设计令牌使用检查
- [ ] 所有颜色值使用设计令牌变量，无硬编码 HEX 值
- [ ] 所有间距值使用间距令牌 (`spacing/*`)
- [ ] 所有圆角值使用圆角令牌 (`radius/*`)
- [ ] 所有字体样式使用排版令牌 (`typography/*`)
- [ ] 边框样式使用边框令牌 (`border/*`)

### 5.2 组件规范检查
- [ ] 组件变体类型定义完整 (theme × status)
- [ ] 像素精确尺寸匹配 Figma 设计
- [ ] 状态管理完整 (default, selected, hover, disabled)
- [ ] 图标规范符合设计系统
- [ ] 可访问性支持 (ARIA 标签, 键盘导航)

### 5.3 代码质量检查
- [ ] TypeScript 类型定义完整
- [ ] 样式与设计令牌分离
- [ ] 响应式设计考虑
- [ ] 性能优化 (样式复用, 避免重复计算)
- [ ] 测试覆盖 (单元测试, 视觉回归测试)

---

## 6. 后续步骤

### 6.1 设计令牌更新
1. 确认现有 `quark-design-tokens.json` 包含所有提取的颜色
2. 如有缺失，添加新的颜色令牌到 primitives
3. 更新语义颜色映射

### 6.2 组件库集成
1. 创建 Filter 组件目录结构
2. 实现组件变体逻辑
3. 编写组件文档
4. 添加 Storybook 故事
5. 创建测试用例

### 6.3 设计系统同步
1. 更新 Figma 组件库与代码组件映射
2. 建立 Code Connect 映射关系
3. 同步设计令牌变量

---

## 7. 关键发现与建议

### 7.1 设计一致性
- Figma 设计文件中使用了统一的颜色系统，与 Quark 设计令牌高度一致
- 字体系统完全匹配现有的排版令牌
- 间距系统需要验证是否完全覆盖现有设计需求

### 7.2 组件架构建议
1. **基础组件**: 实现 Filter 作为基础筛选组件
2. **组合组件**: 基于 Filter 构建 FilterGroup 组合组件
3. **主题支持**: 支持 shadow/gray/text 三种主题变体
4. **状态管理**: 完整的 default/selected/hover/disabled 状态

### 7.3 性能优化
- 使用 CSS 变量实现主题切换，避免运行时样式计算
- 实现样式缓存机制，避免重复样式计算
- 支持 Tree Shaking，按需引入组件变体

---

**文档维护**: quark-mobile 设计系统团队  
**最后更新**: 2026-04-16  
**相关文档**: 
- [quark-mobile-design-system.md](../quark-mobile-design-system.md)
- [quark-design-tokens.json](../design-system/quark-design-tokens.json)
- [Figma 设计文件](https://www.figma.com/design/15jHUHJ7kliyerX4uIaGxo/mobile)