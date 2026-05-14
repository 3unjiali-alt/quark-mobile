# 官方 Figma 直接写入方案

## 🎯 目标

通过官方 Figma MCP 技能，实现 AI 直接在 Figma 画布上创建设计元素。

## 📋 官方技能概述

根据 [Figma skills for MCP](https://help.figma.com/hc/en-us/articles/39166810751895-Figma-skills-for-MCP)，Figma 官方提供以下技能：

### 核心技能

| 技能 | 功能 | 写入能力 |
|------|------|---------|
| **figma-use** | 直接在画布上创建/修改内容 | ✅ 完全支持 |
| figma-create-new-file | 创建新 Figma 文件 | ✅ 支持 |
| figma-implement-design | 将设计转换为代码 | ❌ 只读 |
| figma-code-connect-components | 连接代码组件 | ❌ 只读 |

### 示例技能（写入 canvas）

| 技能 | 功能 |
|------|------|
| **figma-generate-library** | 从代码库生成设计系统库 |
| **figma-generate-design** | 使用设计系统组件构建页面 |

## 🔑 关键发现：figma-use 技能

### 官方说明

> "figma-use is the skill that powers write-to-canvas. When you want your assistant to create or modify content directly in a Figma file, such as building frames, placing components from your design system, setting up variables, arranging auto layout, this is the skill that makes it possible."

### 支持的操作

- ✅ 创建帧（frames）
- ✅ 放置设计系统组件
- ✅ 设置变量
- ✅ 布局自动排列
- ✅ 直接在画布上写入真实的、可编辑的 Figma 内容

### 使用要求

1. **Figma 文件 URL** 或特定选择的链接
2. **编辑权限** 到该文件
3. **Full 或 Dev seats**（付费计划）

## 🚀 实施步骤

### 步骤 1: 安装 Figma MCP 插件

**支持的工具**：
- Claude Code
- Cursor

**安装方法**：
1. 在 AI 助手中安装 Figma MCP 插件
2. 技能将自动包含

### 步骤 2: 使用 figma-use 技能

**指令格式**：
```
Using this Figma file: <URL>, <your request>
```

**示例**：
```
Using this Figma file: https://www.figma.com/design/lfEAKUOtwyPLTtcxHrkP2j/test330,
create a red circle at position (100, 100) with diameter 100px
```

### 步骤 3: AI 助手执行

AI 助手将：
1. 识别请求
2. 使用 figma-use 技能
3. 直接在 Figma 画布上创建红色圆形
4. 返回结果

## 📝 完整示例

### 用户请求

```
Using this Figma file: https://www.figma.com/design/lfEAKUOtwyPLTtcxHrkP2j/test330,
创建一个红色圆形，位置 (100, 100)，直径 100px
```

### AI 助手执行流程

1. **解析请求**：识别形状、颜色、位置、尺寸
2. **调用 figma-use**：使用官方技能写入画布
3. **创建节点**：使用 `figma.createEllipse()` 创建圆形
4. **设置属性**：颜色、位置、尺寸
5. **返回结果**：成功/失败信息

### 预期结果

- 红色圆形出现在 Figma 画布上
- 位置：(100, 100)
- 尺寸：100x100px
- 节点可编辑

## ✅ 验证步骤

### 1. 环境检查

```bash
# 检查 Figma MCP 配置
cat .mcp.json

# 检查是否安装 Figma MCP 插件
# 在 Claude Code 或 Cursor 中检查
```

### 2. 权限检查

- 确保对 Figma 文件有编辑权限
- 确保是 Full 或 Dev seats 用户

### 3. 功能测试

```bash
# 在 AI 助手中输入
Using this Figma file: https://www.figma.com/design/lfEAKUOtwyPLTtcxHrkP2j/test330,
create a red circle at position (100, 100) with diameter 100px
```

### 4. 结果验证

1. 打开 Figma 文件
2. 检查画布上是否出现红色圆形
3. 验证位置、尺寸、颜色是否正确
4. 确认节点可编辑

## 🎯 总结

### 官方方案优势

1. **直接写入**：AI 可直接在 Figma 画布上创建内容
2. **真实节点**：创建的是可编辑的 Figma 节点，不是静态图像
3. **设计系统集成**：支持使用现有组件和变量
4. **官方支持**：Figma 官方提供的技能

### 当前状态

- ✅ 官方技能文档已阅读
- ✅ figma-use 技能确认支持写入
- ✅ 实施方案已制定
- ⏳ 等待实际测试

### 下一步

1. 在 AI 助手中使用 figma-use 技能
2. 输入官方指令格式
3. 验证 Figma 画布上的结果
4. 探索更多官方技能

## 🔗 相关资源

- [Figma skills for MCP](https://help.figma.com/hc/en-us/articles/39166810751895-Figma-skills-for-MCP)
- [Use skills with the Figma MCP server](https://help.figma.com/hc/en-us/articles/39166810751895-Figma-skills-for-MCP)
- [Figma Community skills](https://www.figma.com/community)
