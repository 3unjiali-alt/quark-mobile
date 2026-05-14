# quark-mobile 设计系统规范

## 概述
quark-mobile 是一个专为移动端应用设计的设计系统，提供一致的视觉语言、组件规范和交互模式。

**版本**: 1.0.0
**创建日期**: 2026-04-02
**适用平台**: 移动端 (iOS/Android/Web)

---

## 1. 设计令牌 (Design Tokens)

### 1.1 颜色系统 (colors)

#### 原始颜色 (primitives)
```json
{
  "darkest": "#0F101E",
  "darker": "#3E4257",
  "dark": "#62697A",
  "white": "#FFFFFF",
  "primary": "#0D53FF",
  "red": "#FF594D",
  "yellow": "#FB9300",
  "green": "#00C3AB",
  "orange": "#FF6F3D",
  "gold": "#DCB470",
  "line": "#F8F8FA",
  "line-card": "#F3F3F5",
  "bg": "#FFFFFF",
  "bg-button": "#F8F8FA"
}
```

#### 语义颜色 (semantic)
```json
{
  "color/bg/primary": "primitives/bg",
  "color/bg/secondary": "primitives/line",
  "color/bg/tertiary": "primitives/line-card",
  "color/text/primary": "primitives/darkest",
  "color/text/secondary": "primitives/dark",
  "color/text/inverse": "primitives/white",
  "color/brand/primary": "primitives/primary",
  "color/brand/primary-hover": "primitives/primary-light",
  "color/border/default": "primitives/line",
  "color/status/error": "primitives/red",
  "color/status/success": "primitives/green",
  "color/status/warning": "primitives/yellow"
}
```

### 1.2 间距系统 (spacing)

```json
{
  "spacing/0": 0,
  "spacing/gap-xs": 2,
  "spacing/gap-s": 4,
  "spacing/gap-m": 8,
  "spacing/gap-l": 12,
  "spacing/gap-xl-s": 16,
  "spacing/gap-xl": 20,
  "spacing/gap-xxl": 24
}
```

### 1.3 排版系统 (typography)

#### 中文字体 (PingFang SC)
```json
{
  "typography/title-card": {
    "fontFamily": "PingFang SC",
    "fontSize": 18,
    "lineHeight": 26
  },
  "typography/title-list": {
    "fontFamily": "PingFang SC",
    "fontSize": 16,
    "lineHeight": 24
  },
  "typography/title-pic": {
    "fontFamily": "PingFang SC",
    "fontSize": 14,
    "lineHeight": 22,
    "fontWeight": 600
  },
  "typography/title-source": {
    "fontFamily": "PingFang SC",
    "fontSize": 12,
    "lineHeight": 16
  },
  "typography/title-tag": {
    "fontFamily": "PingFang SC",
    "fontSize": 10,
    "lineHeight": 14
  },
  "typography/body-l": {
    "fontFamily": "PingFang SC",
    "fontSize": 16,
    "lineHeight": 26
  },
  "typography/body-m": {
    "fontFamily": "PingFang SC",
    "fontSize": 14,
    "lineHeight": 22
  },
  "typography/body-s": {
    "fontFamily": "PingFang SC",
    "fontSize": 12,
    "lineHeight": 16
  },
  "typography/body-xs": {
    "fontFamily": "PingFang SC",
    "fontSize": 10,
    "lineHeight": 14
  }
}
```

#### 数字字体 (Alibaba Sans)
```json
{
  "typography/number-max": {
    "fontFamily": "Alibaba Sans",
    "fontSize": 32,
    "lineHeight": 40
  },
  "typography/number-title": {
    "fontFamily": "Alibaba Sans",
    "fontSize": 16,
    "lineHeight": 24
  },
  "typography/number-content": {
    "fontFamily": "Alibaba Sans",
    "fontSize": 14,
    "lineHeight": 22
  },
  "typography/number-tag-m": {
    "fontFamily": "Alibaba Sans",
    "fontSize": 12,
    "lineHeight": 16
  },
  "typography/number-tag-s": {
    "fontFamily": "Alibaba Sans",
    "fontSize": 10,
    "lineHeight": 14
  }
}
```

#### 标题字体
```json
{
  "typography/sgs-title-1": {
    "fontFamily": "PingFang SC",
    "fontSize": 18,
    "lineHeight": 26
  },
  "typography/sgs-title-2": {
    "fontFamily": "PingFang SC",
    "fontSize": 16,
    "lineHeight": 26
  }
}
```

### 1.4 圆角系统 (radius)

```json
{
  "radius/none": 0,
  "radius/xxs": 4,
  "radius/xs": 6,
  "radius/s": 8,
  "radius/m": 10,
  "radius/l": 16,
  "radius/full": 9999
}
```

### 1.5 边框系统 (borders)

```json
{
  "border/width-default": 1,
  "border/color-default": "primitives/line-card"
}
```

### 1.6 响应式断点 (breakpoints)

```json
{
  "breakpoint/small": 400,
  "breakpoint/large": 400
}
```

**说明**: 400px 以下为小屏，400px 及以上为大屏。

---

## 2. 组件规范

### 2.1 按钮组件 (Button)

#### 变体类型
```json
{
  "size": {
    "type": "enum",
    "values": ["XS", "S", "M", "L"],
    "default": "M"
  },
  "style": {
    "type": "enum",
    "values": ["Default", "Primary", "Weak", "Disable"],
    "default": "Primary"
  }
}
```

#### 属性
- **disabled**: 是否禁用 (boolean, default: false)
- **loading**: 是否加载中 (boolean, default: false)
- **onClick**: 点击处理函数

#### 状态
- **default**: 默认状态
- **hover**: 悬停状态 (背景色: `color/brand/primary-hover`)
- **disabled**: 禁用状态 (透明度: 0.5, 光标: not-allowed)
- **loading**: 加载状态 (透明度: 0.8)

### 2.2 输入框组件 (Input)

#### 变体类型
```json
{
  "style": {
    "type": "enum",
    "values": ["Gray-bg", "Line"],
    "default": "Line"
  },
  "status": {
    "type": "enum",
    "values": ["Default", "Input", "Down"],
    "default": "Default"
  },
  "size": {
    "type": "enum",
    "values": ["S", "M", "L"],
    "default": "M"
  }
}
```

#### 属性
- **placeholder**: 占位符文本 (string)
- **value**: 输入值 (string)
- **disabled**: 是否禁用 (boolean, default: false)
- **error**: 是否错误 (boolean, default: false)
- **onChange**: 变更处理函数

#### 状态
- **default**: 默认状态
- **focus**: 聚焦状态 (边框颜色: `color/brand/primary`)
- **disabled**: 禁用状态 (背景色: `color/bg/tertiary`, 光标: not-allowed)
- **error**: 错误状态 (边框颜色: `color/status/error`)

### 2.3 搜索组件 (Search)

#### 变体类型
```json
{
  "style": {
    "type": "enum",
    "values": ["gray-bg", "line"],
    "default": "gray-bg"
  },
  "status": {
    "type": "enum", 
    "values": ["Default", "search", "down"],
    "default": "Default"
  }
}
```

#### 属性
- **placeholder**: 占位符文本 (string, default: "输入提示")
- **value**: 输入值 (string)
- **disabled**: 是否禁用 (boolean, default: false)
- **onCancel**: 取消按钮点击处理函数 (当 status="search" 时显示)
- **onChange**: 输入变更处理函数

#### 设计规格
- **尺寸**: 宽度 335px，高度 46px
- **内边距**: 水平方向 `spacing/gap-l` (12px)
- **间距**: 内部元素间距 `spacing/gap-l` (12px)，文本与光标间距 `spacing/gap-s` (4px)
- **圆角**: `radius/s` (8px)

#### 样式映射
- **背景色**:
  - `style="gray-bg"`: `color/bg/secondary` (#F8F8FA)
  - `style="line"`: `color/bg/primary` (#FFFFFF)
- **边框**:
  - `style="line"`: 1px solid `color/border/default` (#F8F8FA)
- **文本颜色**:
  - `status="Default"`: `color/text/secondary` 60% 透明度 (#62697A 99)
  - `status="down"`: `color/text/primary` (#0F101E)
  - `status="search"`: `color/text/primary` (#0F101E)
- **光标颜色**: `color/brand/primary` (#0D53FF)
- **字体**:
  - `status="Default"`: `typography/body-m` (PingFang SC Regular, 14px, 行高22px)
  - `status="down"`, `status="search"`: `typography/title-pic` (PingFang SC Semibold, 14px, 行高22px)

#### 状态
- **Default**: 显示占位符文本，颜色较浅
- **search**: 显示输入内容和光标，右侧显示“取消”按钮
- **down**: 显示用户输入的文本，无光标

---

## 3. 布局模式

### 3.1 常见布局模式

#### 水平布局 (Horizontal Layout)
- **模式**: Flexbox 水平排列
- **间距**: `spacing/gap-m` 到 `spacing/gap-xl`
- **对齐**: `center` (垂直居中)

#### 垂直布局 (Vertical Layout)
- **模式**: Flexbox 垂直排列
- **间距**: `spacing/gap-s` 到 `spacing/gap-l`
- **对齐**: `flex-start` (顶部对齐)

#### 卡片布局
- **间距**: `spacing/gap-m`
- **圆角**: `radius/l`
- **边框**: 1px `primitives/line-card`

---

## 4. 交互规范

### 4.1 按钮状态
- **默认**: 正常显示
- **悬停**: 背景色变为 `color/brand/primary-hover`
- **禁用**: 透明度 50%，光标不可点击
- **加载**: 透明度 80%

### 4.2 输入框状态
- **默认**: 边框颜色 `color/border/default`
- **聚焦**: 边框颜色 `color/brand/primary`
- **错误**: 边框颜色 `color/status/error`
- **禁用**: 背景色 `color/bg/tertiary`，光标不可点击

---

## 5. Figma 到代码映射

### 5.1 颜色映射
| Figma 样式名 | Design Token | 说明 |
|-------------|--------------|------|
| Primary | `color/brand/primary` | 主色调 |
| Error | `color/status/error` | 错误色 |
| Success | `color/status/success` | 成功色 |
| Warning | `color/status/warning` | 警告色 |
| font-darkest | `color/text/primary` | 最深文本色 |
| qk-color-dark-light | `color/text/secondary` | 浅色文本 (60% 透明度) |
| bg-white | `color/bg/primary` | 白色背景 |
| bg-gray | `color/border/default` | 灰色边框/背景 |
| Grays/line | `color/border/default` | 线条灰色 |

### 5.2 组件映射
| Figma 组件 | 组件规范 | React 组件 |
|-----------|----------|------------|
| Button | `button` | `<Button>` |
| Input | `input` | `<Input>` |
| Profile | `profile` | `<Profile>` |
| Feed | `feed` | `<Feed>` |
| Text-img | `text-img` | `<TextImg>` |
| Shopping | `shopping` | `<Shopping>` |
| Search | `search` | `<Search>` |

---

## 6. 组件样式规范

基于 Figma 设计文件 (`15jHUHJ7kliyerX4uIaGxo/mobile`) 提取的组件样式细节，按 Quark 设计令牌系统整理。

### 6.1 Profile 组件 (个人资料)

**组件ID**: `131:14022` (Profile frame)

#### 变体类型
```json
{
  "size": {
    "type": "enum",
    "values": ["l", "m", "s", "xs"],
    "default": "l",
    "description": "组件尺寸变体"
  },
  "button": {
    "type": "boolean",
    "default": true,
    "description": "是否显示操作按钮"
  }
}
```

#### 样式规范

**布局结构**:
- 容器宽度: 327px
- 水平排列，两端对齐 (l/m/s 尺寸) 或左对齐 (xs 尺寸)
- 左侧: 头像 + 文本信息区
- 右侧: 操作按钮 (可选)

**间距系统**:
- 主容器间距: `spacing/gap-l-2` (12px) - l/m 尺寸
- 头像与文本间距: `spacing/gap-l-2` (12px) - l/m 尺寸，`spacing/gap-m` (8px) - s/xs 尺寸
- 标题与描述间距: `spacing/gap-xs` (2px) - l/m/s 尺寸
- 按钮内部间距: 2px (垂直排列 icon + 文字)

**文本样式**:
- 标题: `typography/title-list` (PingFang SC Semibold 16px/24px) - l 尺寸
- 标题: `typography/title-pic` (PingFang SC Semibold 14px/22px) - m 尺寸  
- 标题: `typography/title-source` (PingFang SC Semibold 12px/16px) - s 尺寸
- 标题: `typography/title-tag` (PingFang SC Semibold 10px/14px) - xs 尺寸 (仅显示标题，不显示描述)
- 描述: `typography/body-s` (PingFang SC Regular 12px/16px) - l/m/s 尺寸

**颜色映射**:
- 标题文字颜色: `color/text/primary` (#0F101E)
- 描述文字颜色: `color/text/secondary` (#62697A) - l/m/s 尺寸
- 描述文字颜色: `color/text/primary` (#0F101E) - xs 尺寸
- 按钮文字颜色: `color/text/primary` (#0F101E)
- 按钮图标: 使用图标组件 (20px)

**按钮规格**:
- 按钮尺寸: 20px icon + 文字组合
- 文字: "播放" (PingFang SC Semibold 12px/16px)

**容器样式**:
- 背景色: `color/bg/primary` (#FFFFFF)
- 圆角: `radius/s` (8px)
- 阴影: `shadow/pic` (内阴影, 透明度 4%)
- 内边距: `spacing/gap-l-2` (12px)

### 6.2 Feed 组件 (信息流)

**组件ID**: `207:2452` (feed frame)

#### 变体类型
```json
{
  "img": {
    "type": "enum",
    "values": ["not", "3:2", "atlas"],
    "default": "not",
    "description": "图片布局类型"
  }
}
```

#### 样式规范

**布局结构**:
- 容器宽度: 327px
- 无图片模式: 垂直居中布局
- 3:2图片模式: 水平排列，间距12px
- 图集模式: 垂直排列

**间距系统**:
- 3:2模式水平间距: `spacing/gap-l-2` (12px)
- 图集模式垂直间距: `spacing/gap-m` (8px)

**文本样式**:
- 标题: `typography/title-list` (PingFang SC Semibold 16px/24px)
- 文字颜色: `color/text/primary` (#0F101E)

**阴影效果**:
- `shadow/pic`: 内阴影 (INNER_SHADOW)
- 颜色: #0000000A (透明度 4%)
- 偏移: (0, 0)
- 半径: 30px
- 扩展: 0

### 6.3 Text-img 组件 (图文)

**组件ID**: `212:231` (Text-img frame)

#### 变体类型
```json
{
  "img": {
    "type": "enum",
    "values": ["1:1", "3:2", "3:4"],
    "default": "1:1",
    "description": "图片比例"
  },
  "type": {
    "type": "enum",
    "values": ["4"],
    "default": "4",
    "description": "组件类型"
  }
}
```

#### 样式规范

**布局结构**:
- 图文组合布局
- 图片与文本关联显示

**文本样式**:
- 正文: `typography/body-m` (PingFang SC Regular 14px/22px)
- 标签: `typography/title-tag` (PingFang SC Semibold 10px/14px)
- 文字颜色: `color/text/primary` (#0F101E)
- 图片比例: 1:1, 3:2, 3:4
- 组件类型: type=4

**阴影效果**:
- `shadow/pic`: 内阴影 (INNER_SHADOW)
- 颜色: #0000000A (透明度 4%)
- 偏移: (0, 0)
- 半径: 30px
- 扩展: 0

### 6.4 Shopping 组件 (购物)

**组件ID**: `658:118` (shopping frame)

#### 变体类型
```json
{
  "type": {
    "type": "enum",
    "values": ["4"],
    "default": "4",
    "description": "组件类型"
  }
}
```

#### 样式规范

**布局结构**:
- 容器宽度: 360px
- 水平排列，间距12px
- 左侧: 文本信息区
- 右侧: 商品图片

**间距系统**:
- 主容器间距: `spacing/gap-l-2` (12px)
- 内部区块间距: `spacing/gap-m` (8px)
- 价格区块间距: 3px (水平，直接使用数值)
- 标签间距: `spacing/gap-s` (4px)
- 价格符号间距: `spacing/gap-xs` (2px)

**文本样式**:
- 商品标题: `typography/title-list` (PingFang SC Semibold 16px/24px)
- 价格数字: `typography/number-title` (Alibaba Sans Medium 16px/24px)
- 价格符号: `typography/number-content` (Alibaba Sans Regular 12px/22px)
- 原价: `typography/body-s` (PingFang SC Regular 12px/16px) + 删除线
- 店铺名称: `typography/body-s` (PingFang SC Regular 12px/16px)
- 销量信息: `typography/body-s` (PingFang SC Regular 12px/16px)

**颜色映射**:
- 商品标题: `color/text/primary` (#0F101E)
- 当前价格: `color/query` (#FF002F)
- 原价: `color/text/secondary` (#62697A)
- 店铺信息: `color/text/secondary` (#62697A)
- 销量信息: `color/text/secondary` (#62697A)
- 价格符号: `color/query` (#FF002F)

**阴影效果**:
- `shadow/pic`: 内阴影 (INNER_SHADOW)
- 颜色: #0000000A (透明度 4%)
- 偏移: (0, 0)
- 半径: 30px
- 扩展: 0

---

## 7. 新增设计令牌

基于 Figma 设计提取，需要添加到现有令牌系统：

### 7.1 新增原始颜色
```json
{
  "query": "#FF002F"
}
```

### 7.2 新增语义颜色
```json
{
  "color/query": "primitives/query"
}
```

### 7.3 新增间距token
```json
{
  "spacing/gap-l-2": 12
}
```


### 7.4 新增阴影token
```json
{
  "shadow/pic": {
    "type": "INNER_SHADOW",
    "color": "#0000000A",
    "offset": {"x": 0, "y": 0},
    "radius": 30,
    "spread": 0
  }
}
```

---

## 8. 使用示例

### 8.1 React 组件示例
```tsx
// 主要按钮
<Button variant="Primary" size="M">
  点击我
</Button>

// 输入框
<Input
  placeholder="请输入内容"
  style="Line"
  error={false}
/>

// Profile 组件 (个人资料)
<Profile
  size="l"
  button={true}
/>

// Feed 组件 (信息流)
<Feed
  img="3:2"
/>

// TextImg 组件 (图文)
<TextImg
  img="1:1"
  type="4"
/>

// Shopping 组件 (购物)
<Shopping
  type="4"
/>
```

### 8.2 CSS 变量示例
```css
:root {
  --color-brand-primary: #0D53FF;
  --color-bg-primary: #FFFFFF;
  --color-text-primary: #0F101E;
  --color-text-secondary: #62697A;
  --color-query: #FF002F;
  --spacing-gap-xs: 2px;
  --spacing-gap-s: 4px;
  --spacing-gap-m: 8px;
  --spacing-gap-l: 12px;
  --spacing-gap-l-2: 12px;
  --radius-m: 10px;
}

.button-primary {
  background-color: var(--color-brand-primary);
  padding: var(--spacing-gap-m) var(--spacing-gap-xl);
  border-radius: var(--radius-m);
}

.profile-container {
  width: 327px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-gap-l-2);
}

.feed-title {
  font-family: "PingFang SC", sans-serif;
  font-weight: 600;
  font-size: 16px;
  line-height: 24px;
  color: var(--color-text-primary);
}
```

---

## 9. 设计原则

### 9.1 一致性
- 所有组件使用相同的设计令牌
- 统一的间距和圆角系统
- 一致的交互模式

### 9.2 可访问性
- 颜色对比度符合 WCAG AA 标准
- 支持键盘导航
- 提供适当的焦点状态

### 9.3 响应式
- 适配不同屏幕尺寸 (小屏 < 400px, 大屏 >= 400px)
- 触摸目标最小 44x44px
- 考虑横屏模式

---

## 10. 版本历史

| 版本 | 日期 | 说明 |
|------|------|------|
| 1.0.0 | 2026-04-01 | 初始版本，基于 Figma 设计系统提取 |
| 1.0.1 | 2026-04-02 | 更新设计Token，匹配最新规范 |
| 1.1.0 | 2026-04-16 | 新增组件样式规范，基于 Figma 设计文件 `15jHUHJ7kliyerX4uIaGxo/mobile` 提取 |

---

**文档维护**: quark-mobile 团队
**最后更新**: 2026-04-16
