# 组件转JSON快速开始

## 三种方法将组件变成JSON文件

### 方法1：使用现有工具查看和管理组件

```bash
# 进入知识库目录
cd knowledge-base

# 列出所有组件
node design-system/scripts/component-to-json.js list

# 查看特定组件
node design-system/scripts/component-to-json.js get button

# 查看示例格式
node design-system/scripts/component-to-json.js example
```

### 方法2：从React组件代码提取JSON规范

```bash
# 从React组件文件提取规范
node design-system/scripts/convert-react-to-json.js Button ./path/to/Button.tsx

# 保存到文件
node design-system/scripts/convert-react-to-json.js Button ./path/to/Button.tsx > button-spec.json
```

### 方法3：手动创建JSON文件

1. 复制示例格式：
   ```bash
   node design-system/scripts/component-to-json.js example > my-component.json
   ```

2. 编辑 `my-component.json` 文件，修改为你的组件规范

3. 添加到现有规范文件：
   ```bash
   node design-system/scripts/component-to-json.js add mycomponent "$(cat my-component.json)"
   ```

## JSON组件规范结构

每个组件必须包含以下字段：

```json
{
  "component": "ComponentName",      // 组件名称（大写开头）
  "description": "组件描述",          // 组件描述
  "variants": {                      // 变体定义
    "size": {
      "type": "enum",
      "values": ["S", "M", "L"],
      "default": "M"
    }
  },
  "properties": {                    // 组件属性
    "disabled": {
      "type": "boolean",
      "default": false,
      "description": "是否禁用"
    }
  },
  "autoLayout": {                    // 布局配置
    "direction": "HORIZONTAL",
    "padding": "spacing/gap-m",
    "gap": "spacing/gap-s",
    "alignment": "CENTER"
  },
  "states": {                        // 组件状态
    "default": {
      "styleOverrides": {}
    }
  },
  "figmaMapping": {                  // Figma映射
    "nodeType": "COMPONENT",
    "componentName": "ComponentName",
    "propsMapping": {
      "size": "size"
    }
  }
}
```

## 快速示例：创建一个新组件

### 步骤1：生成示例
```bash
cd knowledge-base
node design-system/scripts/component-to-json.js example > new-component.json
```

### 步骤2：编辑文件
用文本编辑器打开 `new-component.json`，修改为你的组件规范：

```json
{
  "component": "Card",
  "description": "Card component for displaying content in a container",
  "variants": {
    "size": {
      "type": "enum",
      "values": ["S", "M", "L"],
      "default": "M"
    },
    "style": {
      "type": "enum",
      "values": ["Default", "Outlined"],
      "default": "Default"
    }
  },
  "properties": {
    "title": {
      "type": "string",
      "default": "",
      "description": "Card title"
    },
    "children": {
      "type": "element",
      "description": "Card content"
    }
  },
  "autoLayout": {
    "direction": "VERTICAL",
    "padding": "spacing/gap-m",
    "gap": "spacing/gap-s",
    "alignment": "stretch"
  },
  "states": {
    "default": {
      "styleOverrides": {}
    }
  },
  "figmaMapping": {
    "nodeType": "COMPONENT",
    "componentName": "Card",
    "propsMapping": {
      "size": "size",
      "style": "variant"
    }
  }
}
```

### 步骤3：添加到规范文件
```bash
node design-system/scripts/component-to-json.js add card "$(cat new-component.json)"
```

### 步骤4：验证
```bash
node design-system/scripts/component-to-json.js validate card
```

## 类型参考

### 变体类型 (variants.type)
- `enum`: 枚举类型（多个可选值）
- `boolean`: 布尔类型（true/false）
- `number`: 数字类型

### 属性类型 (properties.type)
- `string`: 字符串
- `number`: 数字
- `boolean`: 布尔值
- `function`: 函数
- `element`: React元素
- `any`: 任意类型

### 布局方向 (autoLayout.direction)
- `HORIZONTAL`: 水平布局
- `VERTICAL`: 垂直布局

### 对齐方式 (autoLayout.alignment)
- `start`: 起始对齐
- `center`: 居中对齐
- `end`: 结束对齐
- `stretch`: 拉伸对齐

## 设计Token引用

在 `autoLayout` 和 `states.styleOverrides` 中引用设计Token：

### 间距Token
- `spacing/gap-xs`: 2px
- `spacing/gap-s`: 4px
- `spacing/gap-m`: 8px
- `spacing/gap-l`: 12px
- `spacing/gap-xl-s`: 16px
- `spacing/gap-xl`: 20px
- `spacing/gap-xxl`: 24px

### 颜色Token
- `color/brand/primary`: 主色调
- `color/brand/primary-hover`: 主色调悬停
- `color/status/error`: 错误色
- `color/status/success`: 成功色
- `color/bg/primary`: 背景色

## 文件位置

- **组件规范文件**: `knowledge-base/design-system/quark-component-specs.json`
- **转换工具**: `knowledge-base/design-system/scripts/component-to-json.js`
- **React转换工具**: `knowledge-base/design-system/scripts/convert-react-to-json.js`
- **使用指南**: `knowledge-base/design-system/COMPONENT_TO_JSON_GUIDE.md`
- **设计Token**: `knowledge-base/design-system/quark-design-tokens.json`

## 验证组件

### 自动验证
```bash
node design-system/scripts/component-to-json.js validate button
```

### 手动验证
检查组件是否包含所有必需字段：
- ✅ `component` - 组件名称
- ✅ `description` - 组件描述
- ✅ `variants` - 变体定义
- ✅ `properties` - 属性定义
- ✅ `autoLayout` - 布局配置

## 常见问题

### Q: 如何查看现有组件的JSON格式？
A: 使用 `node design-system/scripts/component-to-json.js get button` 查看特定组件

### Q: 如何添加新组件？
A: 使用 `node design-system/scripts/component-to-json.js example` 生成示例，编辑后使用 `add` 命令

### Q: 如何从React代码提取规范？
A: 使用 `node design-system/scripts/convert-react-to-json.js ComponentName ./path/to/file.tsx`

### Q: 如何验证组件格式？
A: 使用 `node design-system/scripts/component-to-json.js validate componentName`

### Q: 设计Token在哪里查看？
A: 查看 `knowledge-base/quark-design-tokens.json` 文件
