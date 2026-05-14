# 组件转JSON指南

本文档介绍如何将组件转换为JSON格式，并存储在 `quark-component-specs.json` 文件中。

## 快速开始

### 1. 查看现有组件

```bash
# 列出所有组件
node scripts/component-to-json.js list

# 查看特定组件详情
node scripts/component-to-json.js get button

# 验证组件规范
node scripts/component-to-json.js validate input
```

### 2. 查看示例格式

```bash
# 显示示例组件JSON格式
node scripts/component-to-json.js example
```

## JSON组件规范结构

每个组件必须包含以下字段：

```json
{
  "componentName": {
    "component": "ComponentName",           // 组件名称（大写开头）
    "description": "组件描述",               // 组件描述
    "variants": {                          // 变体定义
      "size": {
        "type": "enum",                    // 变体类型：enum, boolean, number
        "values": ["S", "M", "L"],         // 可选值
        "default": "M"                     // 默认值
      }
    },
    "properties": {                        // 组件属性
      "disabled": {
        "type": "boolean",                 // 属性类型
        "default": false,                  // 默认值
        "description": "是否禁用"           // 描述
      }
    },
    "autoLayout": {                        // 自动布局配置
      "direction": "HORIZONTAL",           // 布局方向
      "padding": "spacing/gap-m",          // 内边距（引用设计Token）
      "gap": "spacing/gap-s",              // 间距（引用设计Token）
      "alignment": "CENTER",               // 对齐方式
      "sizing": {                          // 尺寸配置
        "width": "fit-content",
        "height": "auto"
      }
    },
    "states": {                            // 组件状态
      "default": {
        "styleOverrides": {}               // 默认样式
      },
      "hover": {
        "styleOverrides": {                // 悬停样式
          "backgroundColor": "color/brand/primary-hover"
        }
      }
    },
    "figmaMapping": {                      // Figma到代码映射
      "nodeType": "COMPONENT",             // Figma节点类型
      "componentName": "Button",           // Figma组件名称
      "propsMapping": {                    // 属性映射
        "size": "size",
        "style": "variant"
      }
    }
  }
}
```

## 添加新组件

### 方法1：使用脚本添加

```bash
# 准备组件JSON数据
node scripts/component-to-json.js example > new-component.json

# 编辑 new-component.json 文件
# 然后运行：
node scripts/component-to-json.js add mycomponent "$(cat new-component.json)"
```

### 方法2：手动编辑

直接编辑 `quark-component-specs.json` 文件，添加新的组件定义。

## 组件类型定义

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

## 示例：Button组件

```json
"button": {
  "component": "Button",
  "description": "Button component with multiple sizes and styles",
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
```

## 验证组件

### 自动验证
```bash
node scripts/component-to-json.js validate button
```

### 手动验证
检查组件是否包含所有必需字段：
- ✅ `component` - 组件名称
- ✅ `description` - 组件描述
- ✅ `variants` - 变体定义
- ✅ `properties` - 属性定义
- ✅ `autoLayout` - 布局配置

## 最佳实践

1. **命名规范**
   - 组件名称使用大写开头（如：Button, Input）
   - 变体名称使用小写（如：size, style）
   - 属性名称使用小写驼峰（如：disabled, onClick）

2. **引用设计Token**
   - 间距使用 `spacing/` 前缀
   - 颜色使用 `color/` 前缀
   - 字体使用 `typography/` 前缀

3. **状态定义**
   - 必须包含 `default` 状态
   - 可选状态：hover, disabled, loading, focus, error

4. **Figma映射**
   - 明确指定 `nodeType`: COMPONENT/FRAME/INSTANCE
   - 提供完整的 `propsMapping` 映射

## 故障排除

### 问题：JSON格式错误
**解决方案**：使用在线JSON验证工具检查格式

### 问题：缺少必需字段
**解决方案**：参考示例组件，确保包含所有必需字段

### 问题：设计Token引用错误
**解决方案**：查看 `quark-design-tokens.json` 文件确认Token名称

## 相关文件

- `quark-component-specs.json` - 组件规范存储文件
- `quark-design-tokens.json` - 设计Token定义
- `schemas/component-specs-schema.json` - JSON验证Schema
- `scripts/component-to-json.js` - 转换工具脚本
