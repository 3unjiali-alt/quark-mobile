# 从 Figma 组件库提取组件规范并转换为 JSON

## 概述

如果你只有 Figma 组件库而没有代码组件，可以使用以下流程将 Figma 组件转换为 JSON 规范：

## 流程图

```mermaid
graph TD
    A[Figma 组件库] --> B[提取组件信息]
    B --> C[生成 JSON 规范]
    C --> D[添加到 quark-component-specs.json]
    D --> E[验证组件规范]
    E --> F[完成]
```

## 步骤 1: 获取 Figma 文件信息

### 方法 A: 使用 Figma URL
1. 打开 Figma 设计文件
2. 复制浏览器地址栏中的 URL
3. URL 格式：`https://figma.com/design/{fileKey}/{fileName}?node-id={nodeId}`

### 方法 B: 使用文件 Key 和节点 ID
- **fileKey**: Figma 文件的唯一标识符
- **nodeId**: 组件的节点 ID（格式：`1:2` 或 `1-2`）

## 步骤 2: 使用 Figma MCP 工具提取组件信息

### 2.1 获取设计上下文
使用 `get_design_context` 工具获取组件的完整信息：

```javascript
// 工具: mcp__figma__get_design_context
// 参数:
// - nodeId: 组件节点 ID
// - fileKey: Figma 文件 Key
```

这将返回：
- 组件代码（React + Tailwind）
- 截图
- 上下文提示

### 2.2 获取组件元数据
使用 `get_metadata` 工具获取组件结构信息：

```javascript
// 工具: mcp__figma__get_metadata
// 参数:
// - nodeId: 组件节点 ID
// - fileKey: Figma 文件 Key
```

### 2.3 获取变量定义
使用 `get_variable_defs` 工具获取设计 Token：

```javascript
// 工具: mcp__figma__get_variable_defs
// 参数:
// - nodeId: 组件节点 ID
// - fileKey: Figma 文件 Key
```

## 步骤 3: 分析 Figma 组件结构

### 3.1 识别组件变体
Figma 组件通常有以下变体：
- **Size**: XS, S, M, L
- **Style**: Default, Primary, Secondary
- **State**: Default, Hover, Disabled

### 3.2 提取属性
从 Figma 组件中提取：
- 组件名称
- 可用变体
- 属性（props）
- 布局信息
- 状态样式

## 步骤 4: 生成 JSON 规范

### 4.1 使用转换工具
使用我们创建的工具从 Figma 信息生成 JSON：

```bash
# 进入知识库目录
cd knowledge-base

# 生成示例 JSON
node design-system/scripts/component-to-json.js example > figma-component.json
```

### 4.2 手动创建 JSON
根据 Figma 组件信息创建 JSON：

```json
{
  "component": "ComponentName",
  "description": "从 Figma 提取的组件描述",
  "variants": {
    "size": {
      "type": "enum",
      "values": ["XS", "S", "M", "L"],
      "default": "M"
    },
    "style": {
      "type": "enum",
      "values": ["Default", "Primary"],
      "default": "Default"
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
    },
    "hover": {
      "styleOverrides": {
        "backgroundColor": "color/brand/primary-hover"
      }
    }
  },
  "figmaMapping": {
    "nodeType": "COMPONENT",
    "componentName": "ComponentName",
    "propsMapping": {
      "size": "size",
      "style": "variant"
    }
  }
}
```

## 步骤 5: 添加到组件规范文件

### 5.1 使用脚本添加
```bash
# 添加组件到规范文件
node scripts/component-to-json.js add componentname "$(cat figma-component.json)"
```

### 5.2 手动编辑
直接编辑 `quark-component-specs.json` 文件，添加新的组件定义。

## 步骤 6: 验证组件规范

### 6.1 自动验证
```bash
node scripts/component-to-json.js validate componentname
```

### 6.2 手动验证
检查是否包含所有必需字段：
- ✅ `component` - 组件名称
- ✅ `description` - 组件描述
- ✅ `variants` - 变体定义
- ✅ `properties` - 属性定义
- ✅ `autoLayout` - 布局配置

## 示例：从 Figma Button 组件提取规范

### Figma 信息
- **组件名称**: Button
- **变体**: Size (XS, S, M, L), Style (Default, Primary, Weak, Disable)
- **属性**: disabled, loading, onClick
- **状态**: default, hover, disabled, loading

### 生成的 JSON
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
        "description": "Whether the button is disabled"
      },
      "loading": {
        "type": "boolean",
        "default": false,
        "description": "Whether the button is in loading state"
      },
      "onClick": {
        "type": "function",
        "description": "Click handler function"
      }
    },
    "autoLayout": {
      "direction": "HORIZONTAL",
      "padding": "spacing/gap-m",
      "gap": "spacing/gap-s",
      "alignment": "CENTER",
      "sizing": {
        "width": "fit-content",
        "height": "auto"
      }
    },
    "states": {
      "default": {
        "styleOverrides": {}
      },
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
      },
      "loading": {
        "styleOverrides": {
          "opacity": 0.8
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

## 工具参考

### Figma MCP 工具
1. **get_design_context** - 获取设计上下文（代码、截图、提示）
2. **get_metadata** - 获取节点元数据（结构、位置、大小）
3. **get_variable_defs** - 获取变量定义（设计 Token）
4. **get_screenshot** - 获取组件截图
5. **search_design_system** - 搜索设计系统组件

### 本地工具
1. **component-to-json.js** - 组件规范管理工具
2. **convert-react-to-json.js** - React 代码转 JSON 工具

## 设计 Token 映射

从 Figma 变量映射到设计 Token：

### 颜色映射
```javascript
// Figma 变量 → 设计 Token
"Primary Color" → "color/brand/primary"
"Error Color" → "color/status/error"
"Success Color" → "color/status/success"
```

### 间距映射
```javascript
// Figma 间距 → 设计 Token
4px → "spacing/gap-s"
8px → "spacing/gap-m"
16px → "spacing/gap-xl-s"
```

## 最佳实践

1. **组件命名**
   - 使用大写开头（如：Button, Input）
   - 与 Figma 组件名称保持一致

2. **变体定义**
   - 明确指定类型（enum, boolean, number）
   - 提供默认值

3. **属性映射**
   - Figma 属性 → React props
   - 保持命名一致性

4. **状态样式**
   - 包含默认状态
   - 添加常见状态（hover, disabled）

5. **布局配置**
   - 使用设计 Token 引用
   - 明确布局方向和对齐方式

## 常见问题

### Q: 如何获取 Figma 文件 Key？
A: 从 URL 中提取：`https://figma.com/design/{fileKey}/{fileName}`

### Q: 如何获取组件节点 ID？
A: 在 Figma 中右键组件 → Copy → Copy link to selection

### Q: 如何处理多个组件？
A: 为每个组件重复步骤 2-5

### Q: 如何更新现有组件？
A: 修改 JSON 后重新添加，或直接编辑 `quark-component-specs.json`

### Q: 如何验证 Figma 映射？
A: 使用 `get_design_context` 检查代码是否匹配设计

## 下一步

1. 提供你的 Figma 文件 URL
2. 我将使用 Figma MCP 工具提取组件信息
3. 生成 JSON 规范并添加到组件库
4. 验证组件规范的正确性
