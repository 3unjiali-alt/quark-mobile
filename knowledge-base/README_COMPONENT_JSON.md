# 如何把组件变成JSON文件

## 快速回答

要将组件变成JSON文件，使用以下命令：

```bash
# 1. 查看现有组件
cd knowledge-base
node scripts/component-to-json.js list

# 2. 生成示例JSON格式
node scripts/component-to-json.js example > my-component.json

# 3. 编辑 my-component.json 文件，修改为你的组件规范

# 4. 添加到规范文件
node scripts/component-to-json.js add mycomponent "$(cat my-component.json)"

# 5. 验证组件
node scripts/component-to-json.js validate mycomponent
```

## 三种方法

### 方法1：使用现有工具管理组件

```bash
# 列出所有组件
node scripts/component-to-json.js list

# 查看特定组件
node scripts/component-to-json.js get button

# 验证组件
node scripts/component-to-json.js validate input

# 生成示例
node scripts/component-to-json.js example
```

### 方法2：从React代码提取JSON

```bash
# 从React组件文件提取规范
node scripts/convert-react-to-json.js Button ./path/to/Button.tsx

# 保存到文件
node scripts/convert-react-to-json.js Button ./path/to/Button.tsx > button-spec.json
```

### 方法3：手动创建

1. 复制示例格式：
   ```bash
   node scripts/component-to-json.js example > new-component.json
   ```

2. 编辑 `new-component.json` 文件

3. 添加到规范：
   ```bash
   node scripts/component-to-json.js add newcomponent "$(cat new-component.json)"
   ```

## JSON组件结构

每个组件必须包含：

```json
{
  "component": "ComponentName",
  "description": "组件描述",
  "variants": {
    "size": {
      "type": "enum",
      "values": ["S", "M", "L"],
      "default": "M"
    }
  },
  "properties": {
    "disabled": {
      "type": "boolean",
      "default": false,
      "description": "是否禁用"
    }
  },
  "autoLayout": {
    "direction": "HORIZONTAL",
    "padding": "spacing/gap-m",
    "gap": "spacing/gap-s",
    "alignment": "CENTER"
  },
  "states": {
    "default": {
      "styleOverrides": {}
    }
  },
  "figmaMapping": {
    "nodeType": "COMPONENT",
    "componentName": "ComponentName",
    "propsMapping": {
      "size": "size"
    }
  }
}
```

## 示例：创建Card组件

```bash
# 1. 生成示例
node scripts/component-to-json.js example > card.json

# 2. 编辑 card.json
# 修改为：
{
  "component": "Card",
  "description": "Card component for displaying content",
  "variants": {
    "size": {
      "type": "enum",
      "values": ["S", "M", "L"],
      "default": "M"
    }
  },
  "properties": {
    "title": {
      "type": "string",
      "default": "",
      "description": "Card title"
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
      "size": "size"
    }
  }
}

# 3. 添加到规范
node scripts/component-to-json.js add card "$(cat card.json)"

# 4. 验证
node scripts/component-to-json.js validate card
```

## 文件位置

- **组件规范**: `knowledge-base/quark-component-specs.json`
- **转换工具**: `knowledge-base/scripts/component-to-json.js`
- **React转换工具**: `knowledge-base/scripts/convert-react-to-json.js`
- **详细指南**: `knowledge-base/COMPONENT_TO_JSON_GUIDE.md`
- **快速开始**: `knowledge-base/QUICKSTART_COMPONENT_JSON.md`

## 类型参考

### 变体类型
- `enum`: 枚举类型
- `boolean`: 布尔类型
- `number`: 数字类型

### 属性类型
- `string`: 字符串
- `number`: 数字
- `boolean`: 布尔值
- `function`: 函数
- `element`: React元素
- `any`: 任意类型

### 布局方向
- `HORIZONTAL`: 水平布局
- `VERTICAL`: 垂直布局

### 对齐方式
- `start`: 起始对齐
- `center`: 居中对齐
- `end`: 结束对齐
- `stretch`: 拉伸对齐

## 设计Token引用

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

## 常见问题

**Q: 如何查看现有组件的JSON格式？**
A: `node scripts/component-to-json.js get button`

**Q: 如何添加新组件？**
A: 生成示例 → 编辑 → 添加到规范 → 验证

**Q: 如何从React代码提取？**
A: `node scripts/convert-react-to-json.js ComponentName ./path/to/file.tsx`

**Q: 如何验证组件？**
A: `node scripts/component-to-json.js validate componentName`

**Q: 设计Token在哪里？**
A: 查看 `knowledge-base/quark-design-tokens.json`
