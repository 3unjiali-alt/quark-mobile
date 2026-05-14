# 使用 Figma 插件 API 创建形状

## 概述

Figma 插件 API 是直接在 Figma 中创建和修改设计元素的正确方式。与 Figma REST API（主要读取）和 MCP 服务器（主要读取）不同，插件 API 支持完整的写入操作。

## 关键区别

| 方法 | 支持读取 | 支持写入 | 适用场景 |
|------|---------|---------|---------|
| Figma REST API | ✅ | ❌ | 读取设计数据 |
| Figma MCP 服务器 | ✅ | ❌ | AI 读取设计上下文 |
| Figma 插件 API | ✅ | ✅ | 创建/修改设计元素 |

## 创建的脚本

### `create_shapes_plugin.js`

这个脚本使用 Figma 插件 API 创建红色圆形和蓝色方形：

```javascript
// 创建红色圆形
const ellipse = figma.createEllipse();
ellipse.name = "红色圆形";
ellipse.fills = [{ type: 'SOLID', color: { r: 1, g: 0, b: 0 } }];
ellipse.resize(100, 100);
ellipse.x = 100;
ellipse.y = 100;
page.appendChild(ellipse);

// 创建蓝色方形
const rectangle = figma.createRectangle();
rectangle.name = "蓝色方形";
rectangle.fills = [{ type: 'SOLID', color: { r: 0, g: 0, b: 1 } }];
rectangle.resize(100, 100);
rectangle.x = 250;
rectangle.y = 100;
page.appendChild(rectangle);
```

## 使用方法

### 方法 1：在 Figma 编辑器中运行插件脚本

1. 打开 Figma 文件：https://www.figma.com/design/lfEAKUOtwyPLTtcxHrkP2j/test330?node-id=0-1&p=f&m=dev

2. 打开 Figma 插件开发工具：
   - 按 `Ctrl + Shift + P` (Windows) 或 `Cmd + Shift + P` (Mac)
   - 输入 "Plugins" 或 "插件"
   - 选择 "Development" → "Run plugin"

3. 创建新插件：
   - 选择 "Create new plugin"
   - 选择 "UI" 或 "Code" 模式
   - 将 `create_shapes_plugin.js` 的内容粘贴到代码编辑器中

4. 运行插件：
   - 点击 "Run" 按钮
   - 插件将在当前页面创建红色圆形和蓝色方形

### 方法 2：使用 Figma CLI 工具

如果安装了 Figma CLI 工具，可以使用以下命令：

```bash
figma run-script --file create_shapes_plugin.js
```

### 方法 3：通过 Figma API 直接执行

使用 Figma REST API 的 POST `/v1/files/{file_id}/plugin_data` 端点（需要认证）：

```bash
curl -X POST "https://api.figma.com/v1/files/lfEAKUOtwyPLTtcxHrkP2j/plugin_data" \
  -H "X-Figma-Token: YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "plugin_id": "your_plugin_id",
    "function_name": "main",
    "function_params": {}
  }'
```

## 预期结果

运行插件后，Figma 文件中将出现：

### 红色圆形
- **类型**：ELLIPSE（椭圆）
- **名称**：红色圆形
- **位置**：(100, 100)
- **尺寸**：100x100px
- **颜色**：红色 (#FF0000)

### 蓝色方形
- **类型**：RECTANGLE（矩形）
- **名称**：蓝色方形
- **位置**：(250, 100)
- **尺寸**：100x100px
- **颜色**：蓝色 (#0000FF)

## 常用 Figma 插件 API 方法

### 创建形状
- `figma.createEllipse()` - 创建椭圆/圆形
- `figma.createRectangle()` - 创建矩形/方形
- `figma.createLine()` - 创建线条
- `figma.createPolygon()` - 创建多边形
- `figma.createStar()` - 创建星形

### 创建文本
- `figma.createText()` - 创建文本节点

### 创建容器
- `figma.createFrame()` - 创建框架/容器
- `figma.createSlice()` - 创建切片

### 修改属性
- `node.resize(width, height)` - 调整尺寸
- `node.x = value` - 设置 X 坐标
- `node.y = value` - 设置 Y 坐标
- `node.fills = [...]` - 设置填充
- `node.strokes = [...]` - 设置描边
- `node.cornerRadius = value` - 设置圆角

## 注意事项

1. **插件权限**：运行插件需要 Figma 账户权限
2. **执行上下文**：插件在 Figma 编辑器中运行，不是在浏览器中
3. **API 限制**：某些操作可能有性能限制
4. **错误处理**：插件脚本应包含适当的错误处理

## 下一步

1. 在 Figma 中运行 `create_shapes_plugin.js` 脚本
2. 验证红色圆形和蓝色方形是否正确创建
3. 探索更多 Figma 插件 API 功能
4. 考虑开发完整的 Figma 插件用于 AI 驱动的设计生成

## 相关资源

- Figma 插件 API 文档：https://www.figma.com/plugin-docs/
- Figma 插件示例：https://www.figma.com/plugin-examples/
- Figma API 参考：https://www.figma.com/developers/api
