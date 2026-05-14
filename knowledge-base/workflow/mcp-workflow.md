# MCP 组件识别工作流标准

## 🎯 目标
建立精准、细粒度的 MCP 组件识别工作流，确保从 Figma 设计中提取最深层的组件规范。

## 📋 工作流步骤

### 第一步：获取 Figma 节点信息（预检查）
在 Claude Code 中调用 MCP 工具：
```
使用 get_metadata 获取节点结构
- nodeId: [目标节点ID]
- fileKey: [Figma 文件 Key]
```

**关键检查点：**
1. **识别节点类型**：COMPONENT / COMPONENT_SET / FRAME / SYMBOL
2. **检查是否为容器**：如果节点包含多个子节点，可能是容器框架
3. **记录精确尺寸**：从元数据中提取 width, height
4. **检查子节点**：如果节点是容器，需要提取单个子节点而非容器本身

**容器框架识别规则：**
- 如果 `get_metadata` 返回多个 `<symbol>` 或 `<frame>` 子节点
- 如果节点名称包含 "number" 但包含多个数字变体
- 如果节点尺寸明显大于单个组件（如 186x133px vs 16x16px）
- **处理方式**：提取第一个子节点作为目标组件

### 第二步：获取设计上下文（核心步骤）
在 Claude Code 中调用 MCP 工具：
```
使用 get_design_context 获取完整设计信息
- nodeId: [目标节点ID]
- fileKey: [Figma 文件 Key]
- clientLanguages: "typescript,html,css"
- clientFrameworks: "react"
```

**返回内容分析：**
1. **Code Connect 映射** - 组件与代码的对应关系
2. **React 代码示例** - 精确的组件实现
3. **设计令牌引用** - 颜色、间距、字体等 token
4. **组件属性定义** - props 和 variants
5. **截图** - 视觉参考

### 第三步：获取组件元数据（深度解析）
在 Claude Code 中调用 MCP 工具：
```
使用 get_context_for_code_connect 获取详细组件结构
- nodeId: [目标节点ID]
- fileKey: [Figma 文件 Key]
- clientLanguages: "typescript,html,css"
- clientFrameworks: "react"
```

**返回内容分析：**
1. **属性定义** - 每个 variant 的类型和值
2. **变体选项** - 所有可能的组合
3. **后代树结构** - 组件内部的嵌套结构
4. **文本节点引用** - 文字内容和样式

### 第四步：获取设计令牌
在 Claude Code 中调用 MCP 工具：
```
使用 get_variable_defs 获取设计变量
- nodeId: [目标节点ID]
- fileKey: [Figma 文件 Key]
```

### 第五步：验证 Code Connect 映射
在 Claude Code 中调用 MCP 工具：
```
检查现有映射
- nodeId: [目标节点ID]
- fileKey: [Figma 文件 Key]
```

## 🎨 组件规范提取标准

### 1. 组件基础信息
```json
{
  "component": "组件名称",
  "description": "组件描述",
  "figmaNode": "节点ID",
  "figmaFile": "文件Key"
}
```

### 2. 变体系统（Variants）
每个变体必须包含：
- **类型**：enum / boolean / string / number
- **值列表**：所有可能的值
- **默认值**：默认选项
- **描述**：变体用途说明
- **尺寸映射**（如适用）：精确的像素尺寸

```json
"variants": {
  "size": {
    "type": "enum",
    "values": ["s", "m", "l"],
    "default": "m",
    "description": "组件尺寸",
    "dimensions": {
      "s": { "width": "auto", "height": 16, "paddingX": 6, "fontSize": 10 },
      "m": { "width": "auto", "height": 20, "paddingX": 8, "fontSize": 12 }
    }
  }
}
```

### 3. 属性系统（Properties）
```json
"properties": {
  "text": {
    "type": "string",
    "description": "文本内容"
  },
  "icon": {
    "type": "string",
    "description": "图标名称"
  }
}
```

### 4. 布局系统（AutoLayout）
```json
"autoLayout": {
  "direction": "HORIZONTAL",
  "padding": "spacing/gap-m",
  "gap": "spacing/gap-s",
  "alignment": "CENTER",
  "sizing": {
    "width": "fit-content",
    "height": "auto"
  }
}
```

### 5. 状态系统（States）
```json
"states": {
  "default": {
    "styleOverrides": {}
  },
  "hover": {
    "styleOverrides": {
      "backgroundColor": "color/brand/primary-hover"
    }
  }
}
```

### 6. Figma 映射（figmaMapping）
```json
"figmaMapping": {
  "nodeType": "COMPONENT_SET",
  "componentName": "Tag",
  "propsMapping": {
    "size": "size",
    "color": "color",
    "type": "type"
  }
}
```

## 🔍 深度解析规则

### 规则 1：变体组合爆炸处理
当组件有多个变体维度时：
- 计算总组合数：`N = variant1_values × variant2_values × ...`
- 优先提取核心变体
- 使用矩阵方式展示所有组合

### 规则 2：嵌套组件处理
当组件包含子组件时：
- 递归提取子组件规范
- 记录父子关系
- 标注布局约束（间距、对齐）

### 规则 3：设计令牌映射
- 颜色 → `color/` 命名空间
- 间距 → `spacing/` 命名空间
- 字体 → `typography/` 命名空间
- 圆角 → `radius/` 命名空间

### 规则 4：精确尺寸提取
从 Figma 元数据中提取：
- 宽度、高度（像素）
- 内边距（padding）
- 外边距（margin）
- 最小/最大尺寸限制

## 📊 验证清单

完成组件提取后，检查以下项目：

- [ ] **节点类型确认**：确认提取的是组件而非容器
- [ ] **尺寸验证**：元数据尺寸与实现尺寸一致
- [ ] 所有变体维度已识别
- [ ] 所有变体值已列出
- [ ] 默认值已标注
- [ ] 尺寸信息精确到像素
- [ ] 设计令牌已正确映射
- [ ] 布局约束已记录
- [ ] 状态变化已定义
- [ ] Figma 映射关系完整
- [ ] 生成预览页面验证

### 容器框架检查清单
当节点包含多个子节点时：
- [ ] 确认是否为容器框架（多个相似子节点）
- [ ] 提取单个子节点而非容器本身
- [ ] 验证子节点尺寸是否合理（单个组件通常 < 100px）
- [ ] 检查子节点名称是否包含变体信息（如 "size=s, number=1"）

## 🛠️ 实际应用示例

### Tag 组件提取流程
1. **节点ID**: `79:523`
2. **获取设计上下文** → 得到 React 代码和设计令牌
3. **获取组件元数据** → 得到变体定义和后代树
4. **提取变体**:
   - size: s, m
   - color: green, red, orange, yellow, primary, gold, government, black-light
   - type: weak, strong, number
5. **计算组合**: 2 × 8 × 3 = 48 种变体
6. **生成预览**: 平铺展示所有变体

### Picture 组件提取流程
1. **节点ID**: `71:3617`
2. **获取设计上下文** → 得到 Atlas 布局组件代码
3. **获取组件元数据** → 得到布局变体定义
4. **提取变体**:
   - aspectRatio: 1:1, 3:2, 3:4, 16:9, max, app, profile
   - size: xxs, xs, s, s2, m, m2, l, xl, xxl
   - layout: single, slide-image, two-image, three-image, six-image, nine-image, three-nowrap-image
5. **精确布局实现**:
   - 三图横向: 328×72, 图片位置精确到像素
   - 轮播图: 355×148, 带指示器
   - 九宫格: 328×328, 3×3 网格

## 📝 工作流模板

```markdown
## 组件名称: [Component Name]

### 1. Figma 信息
- 节点ID: [nodeId]
- 文件Key: [fileKey]
- 组件类型: [COMPONENT/COMPONENT_SET]

### 2. 变体系统
| 变体维度 | 类型 | 值列表 | 默认值 | 描述 |
|----------|------|--------|--------|------|
| size | enum | s, m | m | 尺寸 |
| color | enum | ... | primary | 颜色 |

### 3. 属性系统
| 属性 | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| text | string | - | 文本内容 |

### 4. 布局系统
- 方向: HORIZONTAL/VERTICAL
- 间距: [token]
- 对齐: [alignment]

### 5. 状态系统
- default: [styles]
- hover: [styles]
- disabled: [styles]

### 6. 预览实现
- [ ] 生成预览页面
- [ ] 验证所有变体
- [ ] 检查尺寸精确性
- [ ] 验证布局实现
```

## 🚀 自动化脚本

创建自动化脚本 `extract-component.sh`:

```bash
#!/bin/bash

# MCP 组件提取脚本
# 用法: ./extract-component.sh [nodeId] [fileKey]

NODE_ID=$1
FILE_KEY=$2

echo "🚀 开始提取组件: $NODE_ID"

# 1. 获取设计上下文
echo "📊 获取设计上下文..."
mcp__figma__get_design_context --nodeId $NODE_ID --fileKey $FILE_KEY

# 2. 获取组件元数据
echo "🔧 获取组件元数据..."
mcp__figma__get_context_for_code_connect --nodeId $NODE_ID --fileKey $FILE_KEY

# 3. 获取设计令牌
echo "🎨 获取设计令牌..."
mcp__figma__get_variable_defs --nodeId $NODE_ID --fileKey $FILE_KEY

echo "✅ 组件提取完成"
```

## 📈 质量评估标准

### 优秀组件规范的特征
1. **完整性**: 包含所有变体维度和值
2. **精确性**: 尺寸、颜色、间距精确到设计系统
3. **可追溯性**: 每个属性都能对应到 Figma 设计
4. **可实现性**: 能够直接转换为代码实现
5. **可测试性**: 能够生成完整的预览页面

### 常见问题及解决方案
| 问题 | 原因 | 解决方案 |
|------|------|----------|
| 变体遗漏 | 未检查所有组合 | 使用矩阵方式验证 |
| 尺寸不精确 | 未读取元数据 | 使用 get_context_for_code_connect |
| 布局错误 | 未分析后代树 | 递归提取子组件结构 |
| 令牌映射错误 | 未获取变量定义 | 使用 get_variable_defs |
| **容器误识别** | **将框架当作组件** | **预检查元数据，提取子节点** |
| **尺寸错误** | **使用容器尺寸** | **验证元数据尺寸合理性** |

## 📚 参考文档

- [Figma MCP 文档](https://www.figma.com/developers/api)
- [设计系统规范](quark-design-tokens.json)
- [组件规范示例](quark-component-specs.json)
- [预览指南](examples/PREVIEW_GUIDE.md)

---

**工作流版本**: v1.0
**最后更新**: 2026-04-02
**维护者**: MCP 组件识别团队
