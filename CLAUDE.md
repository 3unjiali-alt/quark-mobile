# Quark Mobile 设计系统规则

## Figma MCP 集成

### 设计稿实现流程

1. `get_design_context` 获取节点的结构化表示
2. `get_screenshot` 获取视觉参考
3. 将 Figma 输出映射到 Quark 组件（参考 `knowledge-base/design-system/quark-code-mappings.json`）
4. 所有样式使用设计令牌，禁止硬编码
5. 完成后对照截图验证 1:1 视觉还原

### Figma 源文件

- 主文件: `15jHUHJ7kliyerX4uIaGxo` (mobile)
- 新文件: `wSrmWpmZBoUGq8AwFYZiCz`

---

## 一、设计令牌系统（最高优先级）

**IMPORTANT: 所有颜色、间距、圆角、字体必须通过设计令牌引用，严禁硬编码任何值。**

### 令牌定义文件
- `knowledge-base/design-system/quark-design-tokens.json`

### 颜色令牌（CSS 变量格式）

| 用途 | 令牌 |
|------|------|
| 主背景 | `var(--color-bg-primary, #FFFFFF)` |
| 次要背景 | `var(--color-bg-secondary, #F8F8FA)` |
| 按钮背景 | `var(--grays/bg-button, #F8F8FA)` |
| 卡片边框 | `var(--grays/line-card, #F3F3F5)` |
| 灰色边框 | `var(--grays/line, #F8F8FA)` |
| 主文本 | `var(--font-darkest, #0F101E)` |
| 次要文本 | `#62697A` |
| 品牌主色 | `#0D53FF` |
| 红球/错误 | `#D92626` |

### 间距令牌

| 令牌 | 值 | 用途 |
|------|-----|------|
| `var(--gap-s, 4px)` | 4px | 紧密元素 |
| `var(--gap-m, 8px)` | 8px | 元素间 |
| `var(--gap-l-2, 12px)` | 12px | 模块间 / 卡片左右内边距 |
| `var(--gap-l-3, 16px)` | 16px | 卡片上下内边距 |

### 圆角令牌

| 令牌 | 值 | 用途 |
|------|-----|------|
| `var(--radius-xs, 6px)` | 6px | 小组件圆角 |
| `var(--radius-s, 8px)` | 8px | 中圆角 |
| `var(--radius-m, 10px)` | 10px | 卡片圆角 |

### 正误对照

```css
/* ✅ 正确 — 使用令牌 */
background: var(--grays/bg-button, #F8F8FA);
border-radius: var(--radius-xs, 6px);
gap: var(--gap-m, 8px);

/* ❌ 错误 — 禁止硬编码 */
background: #F8F8FA;
border-radius: 6px;
gap: 8px;
```

---

## 二、组件优先铁律

**IMPORTANT: 所有 UI 元素必须使用 Quark 设计系统组件实例。禁止手画 Frame/Text 替代任何已有组件。**

### 元素 → 组件映射表

| UI 元素 | Quark 组件 | 说明 |
|---------|-----------|------|
| 按钮 | **btn** / **btn-group** | size(m/s/xs), type(default/primary/weak) |
| 输入框 | **Input** | style(Gray-bg/Line), status(Default/Input/Down) |
| 下拉筛选 | **Select** | 文本 + IconFilterArrows |
| 标签 | **Tag** | size(s/m), style(Solid/Outline), color |
| 播放时长 | **TabPlay** | 黑色半透明底 + 白色文字 |
| Tab 切换 | **gray-bg** (equal-division) | 激活项白底 |
| 搜索栏 | **SearchBar** | 搜索框 + 筛选 tabs |
| 图片 | **Picture** | scale(1:1/3:2/3:4/16:9/max) |
| 视频 | **Video** | scale(3-2/16-9/max), style(strong/weak) |
| 图标 | **Icon** (标准图标库) | size(XS/S/M/L) |
| 底部导航 | **ToolBar** | Status Bars / Bottom Bar |
| 提示 | **Tips** | type(Info/Success/Warning/Error) |
| 空状态 | **EmptyState** | Default / Minimal |
| 时间线 | **Timeline** | Vertical / Horizontal |
| 页头 | **header** (INSTANCE) | content, suffix, showSource, subtext, tag |
| 标签:值文字 | **text-1** (INSTANCE) | Semibold 标签 + Regular 值 |
| 正文段落 | **paragraph** (INSTANCE) | text, color="darkest", size="m" |
| 来源区 | **footer** (INSTANCE) | type="Source", sourceText, avatar |

### 图标库

**IMPORTANT: 禁止引入第三方图标库（如 lucide, heroicons）。所有图标必须来自 Figma 中的 Quark Icon Library。**

图标资源位置: `knowledge-base/design-system/icon-code-connect-mapping.json`

---

## 三、卡片组件生成铁律

### 3.1 卡片外壳

**IMPORTANT: 生成任何卡片前，必须先使用 Quark 的 `search card` 组件集（组件集 key: `903:6278`）。禁止手画 Frame 做卡片外壳。**

```
卡片规格:
  width: 351px (screen=375) / 378px (screen=402)
  border: 1px solid var(--grays/line-card, #F3F3F5)
  border-radius: var(--radius-m, 10px)
  padding: 16px(上下) 12px(左右)
  background: #FFFFFF
  flex-direction: column
```

### 3.2 search card 变体

| Property 1 | screen=375 尺寸 | screen=402 尺寸 |
|------------|----------------|----------------|
| text | 351×138 | 378×138 |
| text+3:2 | 351×160 | 378×164 |
| text+1:1 | 351×204 | 378×206 |
| text+3:4 | 351×226 | 378×229 |

### 3.3 卡片结构

```
text 变体:              text+image 变体:
┌ card ───────┐        ┌ card ──────────┐
│ header      │        │ header         │
│ paragraph   │        │ Frame 2 (gap10)│
│             │        │ ├ text col     │
│ footer      │        │ │ text-1       │
└─────────────┘        │ │ paragraph    │
                       │ └ Picture      │
                       │ footer         │
                       └────────────────┘
```

### 3.4 卡片使用流程

1. 从 mobile 库导入 `search card` 组件集: `importComponentSetByKeyAsync("903:6278")`
2. 选择变体: `compSet.findChild(n => n.name === "Property 1=text+3:2, screen=375")`
3. 创建实例: `variant.createInstance()`
4. 覆盖子组件属性（header 文案、paragraph 内容、footer 来源等）

### 3.5 卡片分区规则

- 卡片 padding 在外壳上，不要嵌套 content wrapper
- 独立模块用 `border-top` 分隔
- 关联内容用嵌套 Frame 包裹
- 号码球: Frame + rounded 15px + 文字绝对居中（红色底 `#D92626`）

---

## 四、内容分区规则

- 卡片 padding 在外壳上，不是嵌套 content frame。卡片直接包含子组件，无需额外 content wrapper
- 逻辑独立的模块用 `border-top` 分隔
- 关联内容用嵌套 Frame 包裹
- 间距严格使用设计令牌

---

## 五、错误模式速查

| ❌ 错误 | ✅ 正确 |
|---------|---------|
| 手画 Frame 做卡片外壳 | 使用 search card 组件实例 |
| 卡片内嵌套 content Frame 加 padding | 卡片本身有 padding，子组件直接放 |
| 手画 Frame + Text 做下拉框 | 使用 Select 组件实例 |
| 手画 Frame + 3行 Text 做奖池信息 | 使用 3个 text-1 组件实例 |
| 手画3个 Frame 做 Tab | 使用 gray-bg 组件实例 |
| 手画 Frame + Text 做来源 | 使用 Footer 组件实例 |
| 手画圆角 Frame 做按钮 | 使用 btn / btn-group 组件实例 |
| `#f8f8fa` 硬编码 | `var(--grays/bg-button, #F8F8FA)` |
| `gap: 12px` 硬编码 | `var(--gap-l-2, 12px)` |
| 号码球用 Ellipse | Frame + rounded 15px + 文字绝对居中 |

---

## 六、Figma 写入规则

当使用 `use_figma` 在 Figma 中创建元素时:

1. **先搜索后创建**: 用 `search_design_system` 查找已有 Quark 组件
2. **导入而非重画**: 用 `importComponentSetByKeyAsync` 导入组件集
3. **令牌绑定**: 所有颜色/间距/圆角绑定到 Figma 变量，不写死
4. **自动布局**: 所有 Frame 使用 auto-layout
5. **组件实例**: 可复用的元素必须创建为组件

### 设计系统库

- mobile 文件: `15jHUHJ7kliyerX4uIaGxo`
- Quark 组件在此文件中，通过 `search_design_system` 搜索

---

## 七、生成前自检清单

每个 Figma 元素生成后，确认:

- [ ] 使用了 Quark 组件实例？（非手画 Frame/Text）
- [ ] 所有颜色/间距/圆角使用了设计令牌？（非硬编码值）
- [ ] 卡片使用了 search card 组件实例？（非手画 Frame）
- [ ] 标题区使用了 header 组件实例？
- [ ] "xxx：yyy" 格式使用了 text-1 组件？
- [ ] Tab 切换使用了 gray-bg 组件？
- [ ] 按钮使用了 btn 或 btn-group 组件？
- [ ] 图片使用了 Picture 组件？
- [ ] 下拉筛选使用了 Select 组件？
- [ ] 卡片宽度正确: 375 页面 → 351px，402 页面 → 378px
