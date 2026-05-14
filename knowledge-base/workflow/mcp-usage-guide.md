# MCP 工具使用指南

本文档说明如何在 Claude Code 中使用 Figma MCP 工具来提取组件规范。

## 🎯 目标

通过 MCP 工具精准读取 Figma 设计规范，提取组件的变体、属性、布局等信息。

## 📋 工具列表

### 1. get_design_context
**功能**: 获取设计上下文，包括 React 代码、设计令牌、组件属性等

**调用方式**:
```
使用 get_design_context 获取完整设计信息
- nodeId: [目标节点ID]
- fileKey: [Figma 文件 Key]
- clientLanguages: "typescript,html,css"
- clientFrameworks: "react"
```

**返回内容**:
- `code`: React 代码示例
- `screenshot`: 设计截图
- `context`: 设计上下文信息

### 2. get_context_for_code_connect
**功能**: 获取组件的详细元数据，包括变体定义、属性、后代树等

**调用方式**:
```
使用 get_context_for_code_connect 获取详细组件结构
- nodeId: [目标节点ID]
- fileKey: [Figma 文件 Key]
- clientLanguages: "typescript,html,css"
- clientFrameworks: "react"
```

**返回内容**:
- `properties`: 属性定义
- `variants`: 变体选项
- `children`: 后代树结构

### 3. get_variable_defs
**功能**: 获取设计变量定义

**调用方式**:
```
使用 get_variable_defs 获取设计变量
- nodeId: [目标节点ID]
- fileKey: [Figma 文件 Key]
```

**返回内容**:
- 变量名称和值的映射

### 4. get_code_connect_map
**功能**: 检查 Code Connect 映射关系

**调用方式**:
```
检查现有映射
- nodeId: [目标节点ID]
- fileKey: [Figma 文件 Key]
```

**返回内容**:
- 组件与代码的映射关系

### 5. get_metadata
**功能**: 获取节点结构信息

**调用方式**:
```
使用 get_metadata 获取节点结构
- nodeId: [目标节点ID]
- fileKey: [Figma 文件 Key]
```

**返回内容**:
- 节点类型、名称、位置、尺寸等

## 🚀 使用流程

### 步骤 1: 确定目标组件

1. 打开 Figma 设计文件
2. 选择目标组件
3. 获取节点 ID (如: `79:523`)
4. 获取文件 Key (URL 中的 `fileKey`)

### 步骤 2: 调用 MCP 工具

在 Claude Code 中按顺序调用以下工具：

#### 2.1 获取设计上下文
```
使用 get_design_context 获取完整设计信息
- nodeId: 79:523
- fileKey: abc123
- clientLanguages: "typescript,html,css"
- clientFrameworks: "react"
```

#### 2.2 获取组件元数据
```
使用 get_context_for_code_connect 获取详细组件结构
- nodeId: 79:523
- fileKey: abc123
- clientLanguages: "typescript,html,css"
- clientFrameworks: "react"
```

#### 2.3 获取设计令牌
```
使用 get_variable_defs 获取设计变量
- nodeId: 79:523
- fileKey: abc123
```

#### 2.4 验证映射关系
```
检查现有映射
- nodeId: 79:523
- fileKey: abc123
```

### 步骤 3: 分析返回结果

#### 分析设计上下文
重点关注:
- React 代码示例中的组件结构
- 设计令牌引用 (颜色、间距、字体等)
- 组件属性定义

**示例分析**:
```javascript
// 从返回的 code 中提取关键信息
<Tag size="m" color="primary" type="strong">
  标签文本
</Tag>
```

#### 分析组件元数据
重点关注:
- 变体定义 (size, color, type)
- 属性类型和默认值
- 后代树结构

**示例分析**:
```json
{
  "variants": {
    "size": {
      "type": "enum",
      "values": ["s", "m"],
      "default": "m"
    },
    "color": {
      "type": "enum",
      "values": ["green", "red", "orange", ...],
      "default": "primary"
    }
  }
}
```

#### 分析设计令牌
重点关注:
- 颜色变量映射
- 间距变量定义
- 字体变量设置

### 步骤 4: 更新组件规范

根据分析结果更新 `quark-component-specs.json`:

1. **添加/更新组件定义**
2. **定义变体系统**
3. **定义属性系统**
4. **定义布局系统**
5. **定义状态系统**
6. **定义 Figma 映射**

### 步骤 5: 验证和预览

1. 运行验证脚本: `node workflow/validate-component.js [componentName]`
2. 生成预览页面
3. 对比 Figma 设计和预览效果

## 📊 实际案例

### 案例 1: Tag 组件

**节点ID**: `79:523`

**MCP 调用**:
```
使用 get_design_context 获取完整设计信息
- nodeId: 79:523
- fileKey: abc123
- clientLanguages: "typescript,html,css"
- clientFrameworks: "react"
```

**返回分析**:
- React 代码显示 Tag 组件有 size, color, type 三个变体
- 设计令牌引用: `color/bg/gold-weak`, `color/text/gold`
- 组件属性: text, icon, showIcon, number

**提取结果**:
```json
{
  "component": "Tag",
  "variants": {
    "size": { "values": ["s", "m"] },
    "color": { "values": ["green", "red", "orange", "yellow", "primary", "gold", "government", "black-light"] },
    "type": { "values": ["weak", "strong", "number"] }
  }
}
```

### 案例 2: Picture 组件

**节点ID**: `71:3617`

**MCP 调用**:
```
使用 get_context_for_code_connect 获取详细组件结构
- nodeId: 71:3617
- fileKey: abc123
- clientLanguages: "typescript,html,css"
- clientFrameworks: "react"
```

**返回分析**:
- Atlas 布局组件包含 6 种布局变体
- 每种布局有精确的尺寸和定位
- 包含阴影效果和圆角设置

**提取结果**:
```json
{
  "component": "Image",
  "variants": {
    "layout": {
      "values": [
        "three-nowrap-image",
        "slide-image",
        "two-image",
        "three-image",
        "six-image",
        "nine-image"
      ]
    }
  }
}
```

## 🔧 常见问题

### 问题 1: MCP 工具调用失败

**原因**: Claude Code 未连接到 Figma MCP 服务

**解决**:
1. 确认 Figma MCP 服务已启动
2. 检查网络连接
3. 重新启动 Claude Code

### 问题 2: 返回结果不完整

**原因**: 节点 ID 或文件 Key 错误

**解决**:
1. 确认节点 ID 格式正确 (如: `79:523`)
2. 确认文件 Key 正确 (URL 中的 `fileKey`)
3. 重新调用工具

### 问题 3: 变体提取不完整

**原因**: 未分析所有后代节点

**解决**:
1. 使用 `get_metadata` 查看完整节点结构
2. 检查是否有嵌套组件
3. 手动补充遗漏变体

## 📝 工作模板

### 组件提取模板

```markdown
## 组件名称: [Component Name]

### Figma 信息
- 节点ID: [nodeId]
- 文件Key: [fileKey]

### MCP 工具调用
1. get_design_context
2. get_context_for_code_connect
3. get_variable_defs
4. get_code_connect_map

### 提取结果
#### 变体系统
- [variant1]: [values]
- [variant2]: [values]

#### 属性系统
- [property1]: [type]
- [property2]: [type]

#### 设计令牌
- [token1]: [value]
- [token2]: [value]

### 更新规范
- [ ] 更新 quark-component-specs.json
- [ ] 验证组件规范
- [ ] 生成预览页面
```

## 📚 参考文档

- [MCP 工作流标准](mcp-workflow.md)
- [组件提取脚本](extract-component.sh)
- [组件规范示例](../quark-component-specs.json)
- [预览指南](../examples/PREVIEW_GUIDE.md)

---

**版本**: v1.0
**最后更新**: 2026-04-02
