# 从 Figma 组件库提取 JSON 规范 - 快速开始

## 你需要什么

1. **Figma 文件 URL** - 包含组件库的设计文件
2. **组件节点 ID** - 要提取的组件的 ID

## 快速流程

### 步骤 1: 提供 Figma 信息
```bash
# 示例 URL 格式
https://figma.com/design/abc123/MyDesign?node-id=1-2
```

### 步骤 2: 提取组件信息
我将使用 Figma MCP 工具获取：
- 组件代码
- 截图
- 设计 Token
- 组件结构

### 步骤 3: 生成 JSON 规范
根据提取的信息创建 JSON 文件：

```json
{
  "component": "ComponentName",
  "description": "组件描述",
  "variants": { /* 变体定义 */ },
  "properties": { /* 属性定义 */ },
  "autoLayout": { /* 布局配置 */ },
  "states": { /* 状态样式 */ },
  "figmaMapping": { /* Figma 映射 */ }
}
```

### 步骤 4: 添加到组件库
```bash
cd knowledge-base
node scripts/component-to-json.js add componentname "$(cat component.json)"
```

### 步骤 5: 验证
```bash
node scripts/component-to-json.js validate componentname
```

## 示例：提取 Button 组件

### 输入
- Figma URL: `https://figma.com/design/abc123/Button?node-id=1-2`

### 输出 JSON
```json
{
  "button": {
    "component": "Button",
    "description": "从 Figma 提取的 Button 组件",
    "variants": {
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
    },
    "properties": {
      "disabled": {
        "type": "boolean",
        "default": false,
        "description": "是否禁用"
      },
      "loading": {
        "type": "boolean",
        "default": false,
        "description": "加载状态"
      },
      "onClick": {
        "type": "function",
        "description": "点击处理函数"
      }
    },
    "autoLayout": {
      "direction": "HORIZONTAL",
      "padding": "spacing/gap-m",
      "gap": "spacing/gap-s",
      "alignment": "CENTER"
    },
    "states": {
      "default": { "styleOverrides": {} },
      "hover": {
        "styleOverrides": {
          "backgroundColor": "color/brand/primary-hover"
        }
      },
      "disabled": {
        "styleOverrides": {
          "opacity": 0.5,
          "cursor": "not-allowed"
        }
      }
    },
    "figmaMapping": {
      "nodeType": "COMPONENT",
      "componentName": "Button",
      "propsMapping": {
        "size": "size",
        "style": "variant",
        "disabled": "disabled",
        "loading": "loading"
      }
    }
  }
}
```

## 工具命令

### 查看现有组件
```bash
cd knowledge-base
node scripts/component-to-json.js list
```

### 生成示例 JSON
```bash
node scripts/component-to-json.js example > my-component.json
```

### 添加组件
```bash
node scripts/component-to-json.js add mycomponent "$(cat my-component.json)"
```

### 验证组件
```bash
node scripts/component-to-json.js validate mycomponent
```

## 文件位置

- **组件规范**: `knowledge-base/quark-component-specs.json`
- **转换工具**: `knowledge-base/scripts/component-to-json.js`
- **Figma 指南**: `knowledge-base/FIGMA_TO_JSON_GUIDE.md`
- **快速开始**: `knowledge-base/FIGMA_TO_JSON_QUICKSTART.md`

## 下一步

请提供你的 Figma 文件 URL，我将帮你：
1. 提取组件信息
2. 生成 JSON 规范
3. 添加到组件库
4. 验证组件格式

**示例 URL 格式**:
- Design 文件: `https://figma.com/design/abc123/MyFile?node-id=1-2`
- Branch 文件: `https://figma.com/design/abc123/branch/def456/MyFile`
- Make 文件: `https://figma.com/make/abc123/MyMakeFile`
