# Quark Mobile 知识库结构说明

本文档描述了 Quark Mobile 项目知识库的完整结构、文件用途以及验证方法。

**文件命名规范**: 核心数据文件使用 `quark-` 前缀（如 `quark-design-tokens.json`）。

## 目录结构

```
knowledge-base/
├── design-system/              # 设计系统目录
│   ├── quark-design-tokens.json # 设计系统Token定义 (颜色、间距、排版、圆角等)
│   ├── quark-component-specs.json # 组件规范定义 (Button、Input、Image等组件)
│   ├── quark-layout-patterns.json # 布局模式定义
│   ├── quark-code-mappings.json   # Figma到代码映射规则
│   ├── prompts/              # 提示词模板目录
│   │   ├── system_prompt.md  # 系统提示词
│   │   ├── component_generation.md # 组件生成提示词
│   │   └── layout_generation.md # 布局生成提示词
│   ├── scripts/              # 脚本目录
│   │   ├── validate-structure.js # 知识库结构验证脚本
│   │   ├── component-to-json.js  # 组件转JSON工具
│   │   └── convert-react-to-json.js # React代码转JSON工具
│   ├── schemas/              # JSON验证Schema目录
│   ├── COMPONENT_TO_JSON_GUIDE.md # 组件转JSON指南
│   └── QUICKSTART_COMPONENT_JSON.md # 组件转JSON快速开始
├── workflow/                  # 工作流目录
│   ├── mcp-workflow.md       # MCP 工作流标准
│   ├── mcp-usage-guide.md    # MCP 工具使用指南
│   ├── extract-component.sh  # 组件提取脚本
│   ├── validate-component.js # 组件验证脚本
│   ├── WORKFLOW_SUMMARY.md   # 工作流总结
│   └── QUICK_START.md        # 快速开始指南
├── examples/                  # 示例目录
│   ├── workflow-example.md   # 工作流示例
│   ├── PREVIEW_GUIDE.md      # 预览指南
│   └── ...                   # 预览页面
├── component-extracts/        # 提取结果目录
├── README.md                  # 主文档
├── QUICKSTART.md              # 快速开始指南
└── STRUCTURE_SUMMARY.md       # 本文档
```

## 核心文件说明

### 1. quark-design-tokens.json
设计系统的核心Token定义文件，包含以下部分：

**文件结构：**
```json
{
  "colors": {
    "primitives": { /* 原始颜色定义 */ },
    "semantic": { /* 语义化颜色映射 */ }
  },
  "spacing": { /* 间距系统 */ },
  "typography": { /* 排版系统 */ }
}
```

**详细内容：**

**颜色系统 (Colors)**
- **primitives (原始颜色)**:
  - `darkest`: #0F101E (深色背景)
  - `darker`: #3E4257 (次深色)
  - `dark`: #62697A (暗色)
  - `white`: #FFFFFF (白色)
  - `primary`: #0D53FF (主色调 - 蓝色)
  - `query-red`: #FF002F (查询红)
  - `yellow`: #FB9300 (警告黄)
  - `green`: #00C3AB (成功绿)
  - `red`: #FF594D (错误红)
  - `orange`: #FF6F3D (橙色)
  - `gold`: #DCB470 (金色)
  - `line`: #F8F8FA (线条色)
  - `bg`: #FFFFFF (背景色)

- **semantic (语义化颜色)**:
  - `color/bg/primary`: primitives/bg (主背景)
  - `color/bg/secondary`: primitives/line (次背景)
  - `color/bg/tertiary`: primitives/line-card (三级背景)
  - `color/text/primary`: primitives/darkest (主文本)
  - `color/text/secondary`: primitives/dark (次文本)
  - `color/text/inverse`: primitives/white (反色文本)
  - `color/brand/primary`: primitives/primary (品牌主色)
  - `color/status/error`: primitives/red (错误状态)
  - `color/status/success`: primitives/green (成功状态)
  - `color/status/warning`: primitives/yellow (警告状态)

**间距系统 (Spacing)**
- `spacing/0`: 0px
- `spacing/gap-xs`: 2px
- `spacing/gap-s`: 4px
- `spacing/gap-m`: 8px
- `spacing/gap-l`: 12px
- `spacing/gap-xl-s`: 16px
- `spacing/gap-xl`: 20px
- `spacing/gap-xxl`: 24px

**排版系统 (Typography)**
- 使用字体: PingFang SC (中文), Alibaba Sans (数字英文)
- 包含多种字体样式定义

### 2. quark-component-specs.json
组件规范定义文件，包含多个组件的完整规范。

**文件结构：**
```json
{
  "button": { /* Button组件规范 */ },
  "input": { /* Input组件规范 */ },
  "image": { /* Image组件规范 */ }
}
```

**详细组件规范：**

**Button 组件**
- **组件名称**: Button
- **描述**: 用于用户交互的按钮组件，支持多种尺寸和样式
- **变体 (Variants)**:
  - **尺寸 (size)**: XS, S, M, L (默认: M)
  - **样式 (style)**: Default, Primary, Weak, Disable (默认: Primary)
- **属性 (Properties)**:
  - `disabled`: boolean (默认: false) - 是否禁用
  - `loading`: boolean (默认: false) - 是否加载中
  - `onClick`: function - 点击处理函数
- **自动布局 (AutoLayout)**:
  - 方向: HORIZONTAL (水平)
  - 间距: spacing/3
  - 元素间距: spacing/2
  - 对齐: CENTER (居中)
  - 宽度: fit-content (自适应)
  - 高度: auto (自动)

**Input 组件**
- **组件名称**: Input
- **描述**: 输入框组件，支持多种尺寸、样式和状态
- **变体 (Variants)**:
  - **尺寸 (size)**: S, M, L (默认: M)
  - **样式 (style)**: Gray-bg, Line (默认: Line)
  - **状态 (state)**: Default, Input, Down (默认: Default)
- **属性 (Properties)**:
  - `placeholder`: string - 占位符文本
  - `value`: string - 输入值
  - `disabled`: boolean - 是否禁用
  - `error`: boolean - 是否错误状态
  - `onChange`: function - 值变化处理函数

**Image 组件**
- **组件名称**: Image
- **描述**: 图片展示组件，支持多种布局和样式
- **变体 (Variants)**:
  - **宽高比 (aspectRatio)**: 1:1, 3:2, 3:4, 16:9, max, app (默认: 1:1)
  - **尺寸 (size)**: xxs, xs, s, s2, m, m2, l, xl, xxl (默认: m)
  - **布局 (layout)**: single, slide-image, two-image, three-image, six-image, nine-image, three-nowrap-image (默认: single)
  - **形状 (shape)**: rectangle, rounded, circle (默认: rounded)
  - **填充 (fit)**: cover, contain, stretch (默认: cover)
- **属性 (Properties)**:
  - `src`: string - 图片源地址
  - `alt`: string - 替代文本
  - `images`: array - 图片数组 (用于多图布局)
  - `tag`: string - 标签
  - `shadow`: boolean - 是否显示阴影
- **状态 (States)**:
  - default: 默认状态
  - loading: 加载中状态
  - hover: 悬停状态

### 3. quark-layout-patterns.json
布局模式定义文件，包含6种布局模式。

### 4. quark-code-mappings.json
Figma到代码的映射规则文件。

## 验证方法

### 运行验证脚本
```bash
node design-system/scripts/validate-structure.js
```

### 验证JSON格式
```bash
# 验证设计Token
node -e "JSON.parse(require('fs').readFileSync('design-system/quark-design-tokens.json', 'utf8'))"

# 验证组件规范
node -e "JSON.parse(require('fs').readFileSync('design-system/quark-component-specs.json', 'utf8'))"
```

## 设计Token详情

**注**: 详细内容请参考前面的 "quark-design-tokens.json" 部分，此处为简要汇总。

### 颜色系统 (Colors)
- **原始颜色**: darkest, darker, dark, white, primary, red, green, yellow, orange, gold 等
- **语义颜色**: color/bg/primary, color/text/primary, color/brand/primary, color/status/* 等

### 间距系统 (Spacing)
- 范围: 0px - 24px (spacing/0 到 spacing/gap-xxl)
- 基准: 8px 栅格系统

### 排版系统 (Typography)
- 字体: PingFang SC (中文), Alibaba Sans (数字英文)
- 包含多种字体样式定义

### 圆角系统 (Radius)
- 范围: 4px - 9999px (radius/xxs 到 radius/full)

### 响应式断点 (Breakpoints)
- small: 400px (小屏)
- large: 400px (大屏)

## 组件规范详情

### Button 组件
- **尺寸**: XS, S, M, L (默认: M)
- **样式**: Default, Primary, Weak, Disable (默认: Primary)
- **属性**: disabled, loading, onClick
- **状态**: default, hover, disabled, loading

### Input 组件
- **尺寸**: S, M, L (默认: M)
- **样式**: Gray-bg, Line (默认: Line)
- **状态**: Default, Input, Down (默认: Default)
- **属性**: placeholder, value, disabled, error, onChange

### Image 组件 (来自 Figma 设计)
- **宽高比**: 1:1, 3:2, 3:4, 16:9, max, app (默认: 1:1)
- **尺寸**: xxs, xs, s, s2, m, m2, l, xl, xxl (默认: m)
- **布局**: single, slide-image, two-image, three-image, six-image, nine-image, three-nowrap-image (默认: single)
- **形状**: rectangle, rounded, circle (默认: rounded)
- **填充**: cover, contain, stretch (默认: cover)
- **属性**: src, alt, images (数组), tag, shadow
- **状态**: default, loading, hover

## 组件转JSON工具

### 组件转JSON工具
项目提供了两个工具帮助将组件转换为JSON格式：

1. **component-to-json.js** - 组件规范管理工具
   ```bash
   # 列出所有组件
   node design-system/scripts/component-to-json.js list
   
   # 查看组件详情
   node design-system/scripts/component-to-json.js get button
   
   # 生成示例JSON
   node design-system/scripts/component-to-json.js example
   
   # 验证组件
   node design-system/scripts/component-to-json.js validate button
   ```

2. **convert-react-to-json.js** - React代码转JSON工具
   ```bash
   # 从React组件提取规范
   node design-system/scripts/convert-react-to-json.js Button ./path/to/Button.tsx
   ```

详细使用说明请参考：
- `design-system/COMPONENT_TO_JSON_GUIDE.md` - 详细指南
- `design-system/QUICKSTART_COMPONENT_JSON.md` - 快速开始

## 使用流程

1. **验证知识库结构**
   ```bash
   node design-system/scripts/validate-structure.js
   ```

2. **参考设计Token和组件规范生成设计**

3. **验证生成的设计符合规范**

4. **使用映射规则转换为代码**

## 注意事项

- 所有JSON文件使用UTF-8编码
- 设计Token名称使用斜杠分隔 (如: color/brand/primary)
- 组件规范使用小写键名 (如: "button" 而非 "Button")
- 响应式断点以400px为界区分小屏和大屏
