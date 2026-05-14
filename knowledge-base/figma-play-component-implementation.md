# Figma Play Component Implementation

## 概述
基于 Figma 设计规范 (node-id: 76-852) 实现的播放时间标签组件。

## 设计规格

### Figma Design Specs
- **Node ID**: 76-852
- **Background**: rgba(15, 16, 30, 0.4)
- **Padding**: 0 4px
- **Gap**: 2px
- **Border Radius**: 4px
- **Font**: Alibaba Sans Bold
  - Size S: 10px, lineHeight 14px
  - Size M: 12px, lineHeight 16px
- **Text Color**: #FFFFFF
- **Icon Size**: 
  - Size S: 10x10px (SVG viewBox: 24x24)
  - Size M: 12x12px (SVG viewBox: 24x24)

## 实现文件

### 1. IconCircleFillPlaySOne Component
**File**: `knowledge-base/low-code/IconCircleFillPlaySOne.tsx`

- 使用 SVG 路径绘制播放图标
- 支持 's' 和 'm' 两种尺寸
- 基于用户提供的 SVG 代码实现

### 2. Play Component
**File**: `knowledge-base/low-code/Play.tsx`

- 基于 Figma 设计规范实现
- 使用设计令牌系统
- 支持属性：
  - `className`: 自定义类名
  - `icon`: 是否显示图标 (默认: true)
  - `size`: 尺寸变体 ('s' | 'm', 默认: 's')
  - `time`: 播放时间文本 (默认: '06:32')

### 3. 导出配置
**File**: `knowledge-base/low-code/index.ts`

```typescript
export { default as Play } from './Play';
export type { PlayProps } from './Play';
```

## 使用示例

### React 组件
```typescript
import { Play } from '../low-code';

// Size S
<Play size="s" time="06:32" />

// Size M
<Play size="m" time="06:32" />

// Without icon
<Play size="s" time="06:32" icon={false} />

// Custom time
<Play size="m" time="12:34" />
```

### HTML/CSS
```html
<div class="play-component s" id="node-76_841">
    <div class="icon-circle-fill-play-s-one">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect opacity="0.01" width="24" height="24" fill="#0F101E"/>
            <path d="M19.2385 12.3724C19.6852 12.0534 19.6852 11.3895 19.2385 11.0704L8.11489 3.125C7.5854 2.74679 6.8499 3.12529 6.8499 3.77599L6.8499 19.6669C6.8499 20.3176 7.5854 20.6961 8.11489 20.3179L19.2385 12.3724Z" fill="#0F101E"/>
        </svg>
    </div>
    <p id="node-76_763">06:32</p>
</div>
```

## 测试页面

### HTML 测试页面
**File**: `knowledge-base/examples/play-component-test.html`

包含 4 个测试用例：
1. Play Component (Size S)
2. Play Component (Size M)
3. Play Component without Icon
4. Play Component with Custom Time

### React 测试组件
**File**: `knowledge-base/examples/play-component-test.tsx`

## 设计令牌使用

### 颜色令牌
- `bg/play`: rgba(15, 16, 30, 0.4)
- `text/white`: #FFFFFF

### 间距令牌
- `spacing/gap-xs`: 2px
- `spacing/gap-s`: 4px

### 圆角令牌
- `radius/xxs`: 4px

### 字体令牌
- `number-tag-s`: Alibaba Sans, 10px, 14px lineHeight, 700 weight
- `number-tag-m`: Alibaba Sans, 12px, 16px lineHeight, 700 weight

## 节点 ID 映射

| 尺寸 | 容器 ID | 文本 ID |
|------|---------|---------|
| S    | node-76_841 | node-76_763 |
| M    | node-76_853 | node-76_855 |

## 验证方法

1. **浏览器验证**
   - 打开 `knowledge-base/examples/play-component-test.html`
   - 检查视觉效果是否与 Figma 设计一致

2. **React 组件验证**
   - 使用 `knowledge-base/examples/play-component-test.tsx`
   - 检查组件属性和行为

3. **设计令牌验证**
   - 运行 `node knowledge-base/scripts/check-design-tokens.js`
   - 确保所有样式都使用设计令牌

## 更新历史

- **2026-04-17**: 初始实现
  - 创建 `IconCircleFillPlaySOne` 组件 (SVG 版本)
  - 创建 `Play` 组件
  - 导出组件到 `low-code/index.ts`
  - 创建测试页面
