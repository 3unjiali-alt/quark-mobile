# Figma 形状创建指南

## 目标
在 Figma 文件 `lfEAKUOtwyPLTtcxHrkP2j` 中创建一个红色圆形和一个蓝色方形。

## Figma 文件链接
https://www.figma.com/design/lfEAKUOtwyPLTtcxHrkP2j/test330?node-id=0-1&p=f&m=dev

## 创建步骤

### 方法 1：使用 Claude Code（推荐）

1. **打开 Claude Code**
2. **输入以下提示词创建红色圆形**：
   ```
   在 Figma 文件 lfEAKUOtwyPLTtcxHrkP2j 中创建一个红色圆形，位置 (100, 100)，直径 100px
   ```

3. **输入以下提示词创建蓝色方形**：
   ```
   在 Figma 文件 lfEAKUOtwyPLTtcxHrkP2j 中创建一个蓝色方形，位置 (250, 100)，尺寸 100x100px
   ```

4. **检查 Figma 文件中的结果**

### 方法 2：手动在 Figma 中创建

1. **打开 Figma 文件**
   - 访问：https://www.figma.com/design/lfEAKUOtwyPLTtcxHrkP2j/test330?node-id=0-1&p=f&m=dev

2. **创建红色圆形**：
   - 选择椭圆工具（O）
   - 在画布上绘制一个圆形
   - 设置填充颜色为红色 (#FF0000)
   - 设置尺寸为 100x100px
   - 设置位置为 (100, 100)

3. **创建蓝色方形**：
   - 选择矩形工具（R）
   - 在画布上绘制一个方形
   - 设置填充颜色为蓝色 (#0000FF)
   - 设置尺寸为 100x100px
   - 设置位置为 (250, 100)

## 验证结果

创建完成后，可以通过以下方式验证：

1. **视觉检查**：在 Figma 文件中查看是否出现红色圆形和蓝色方形
2. **API 检查**：使用脚本检查文件中的节点

## 技术说明

### Figma API 限制
- Figma REST API 主要用于读取数据，直接创建节点需要使用 Plugin API
- 通过 MCP 协议，Claude Code 可以调用 Figma 的写入能力
- 建议使用自然语言提示词让 AI 自动创建形状

### 形状属性
- **圆形**：ELLIPSE 类型，宽度=高度，圆角=宽度/2
- **方形**：RECTANGLE 类型，宽度=高度，圆角=0

## 下一步

如果需要自动化创建更多形状，可以：
1. 优化自然语言提示词解析
2. 创建批量形状生成脚本
3. 实现形状样式模板系统
