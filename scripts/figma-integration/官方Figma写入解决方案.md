# 官方 Figma 写入解决方案

## 🎯 目标

通过官方 Figma MCP 方案，实现 AI 直接在 Figma 画布上创建红色圆形。

## 📋 当前状态

### 已验证
- ✅ Figma MCP 服务器正在运行（版本 0.8.0）
- ✅ 可用工具：`get_figma_data`（只读）、`download_figma_images`（只读）
- ❌ `figma-use` 技能不可用（当前 MCP 服务器不包含）

### 问题分析
根据官方文档 [Figma skills for MCP](https://help.figma.com/hc/en-us/articles/39166810751895-Figma-skills-for-MCP)：

**`figma-use` 技能特点：**
- 支持直接在画布上创建/修改内容
- 需要通过 **Figma MCP 插件** 使用
- 不是通过标准 MCP 服务器提供

**当前限制：**
- 标准 Figma MCP 服务器（0.8.0）只提供读取功能
- `figma-use` 技能需要在支持的 AI 助手中通过插件使用

## 🚀 解决方案

### 方案 1：在支持的 AI 助手中使用（官方推荐）

**步骤：**

1. **打开支持的 AI 助手**
   - Claude Code
   - Cursor

2. **安装 Figma MCP 插件**
   - 在 AI 助手中安装 Figma MCP 插件
   - 插件将自动包含 `figma-use` 技能

3. **输入官方指令**
   ```
   Using this Figma file: https://www.figma.com/design/lfEAKUOtwyPLTtcxHrkP2j/test330,
   创建一个红色圆形，位置 (100, 100)，直径 100px
   ```

4. **AI 助手执行**
   - 自动调用 `figma-use` 技能
   - 直接在 Figma 画布上创建红色圆形

**预期结果：**
- 红色圆形出现在位置 (100, 100)
- 直径 100px
- 节点可编辑

### 方案 2：使用 Figma 插件 API（备选）

如果官方方案无法满足需求，可以使用 Figma 插件 API：

**步骤：**

1. **生成插件脚本**
   ```javascript
   // 创建红色圆形
   const ellipse = figma.createEllipse();
   ellipse.name = "红色圆形";
   ellipse.fills = [{ type: 'SOLID', color: { r: 1, g: 0, b: 0 } }];
   ellipse.resize(100, 100);
   ellipse.x = 100;
   ellipse.y = 100;
   ellipse.cornerRadius = 50;
   page.appendChild(ellipse);
   ```

2. **在 Figma 编辑器中运行**
   - 打开 Figma 文件
   - 按 Ctrl+Shift+P → "Run plugin"
   - 粘贴插件脚本并运行

## 📝 官方指令格式

### 标准格式
```
Using this Figma file: <URL>, <your request>
```

### 示例
```
Using this Figma file: https://www.figma.com/design/lfEAKUOtwyPLTtcxHrkP2j/test330,
创建一个红色圆形，位置 (100, 100)，直径 100px
```

### 支持的请求类型
- 创建形状（圆形、方形等）
- 放置设计系统组件
- 设置变量
- 布局自动排列

## ✅ 验证步骤

### 环境检查
1. ✅ Figma MCP 服务器运行中
2. ✅ Figma 文件可访问
3. ⏳ 需要安装 Figma MCP 插件

### 功能测试
1. 在支持的 AI 助手中输入官方指令
2. 检查 AI 助手是否调用 `figma-use` 技能
3. 验证 Figma 画布上是否出现红色圆形

### 结果验证
1. 打开 Figma 文件：https://www.figma.com/design/lfEAKUOtwyPLTtcxHrkP2j/test330
2. 检查画布上是否出现红色圆形
3. 验证位置 (100, 100)、直径 100px
4. 确认节点可编辑

## 🎯 总结

**当前状态：**
- ✅ Figma MCP 服务器运行中
- ❌ `figma-use` 技能不可用（需要插件）

**官方解决方案：**
1. 在 Claude Code 或 Cursor 中安装 Figma MCP 插件
2. 输入官方指令：`Using this Figma file: <URL>, <your request>`
3. AI 助手将自动使用 `figma-use` 技能写入 Figma

**下一步：**
- 在支持的 AI 助手中安装 Figma MCP 插件
- 使用官方指令格式执行
- 验证 Figma 画布上的结果

## 🔗 相关资源

- [Figma skills for MCP](https://help.figma.com/hc/en-us/articles/39166810751895-Figma-skills-for-MCP)
- [Use skills with the Figma MCP server](https://help.figma.com/hc/en-us/articles/39166810751895-Figma-skills-for-MCP)
- [Figma Community skills](https://www.figma.com/community)
