# 🎯 如何使用精确读取工具

## 最简单的方式（推荐）

### 1. 创建使用文件

在项目根目录创建 `use-precision.js`：

```javascript
const PrecisionWrapper = require('./knowledge-base/scripts/precision-wrapper');

async function main() {
  const wrapper = new PrecisionWrapper();

  // 读取设计（替换为你的节点ID和文件Key）
  const { design } = await wrapper.readDesign(
    '120-11727',  // 你的 Figma 节点 ID
    'wSrmWpmZBoUGq8AwFYZiCz'  // 你的 Figma 文件 Key
  );

  // 生成 CSS
  const css = wrapper.generateCode(design, 'css');
  console.log(css);
}

main().catch(console.error);
```

### 2. 运行

```bash
cd /Users/3un/Desktop/vs code(quark)
node use-precision.js
```

### 3. 查看结果

终端会显示生成的 CSS 代码。

## 实际演示

我已经创建了演示文件，直接运行：

```bash
node use-precision-example.js
```

这会显示：
- ✅ 设计读取成功
- 位置、尺寸、颜色信息
- 生成的 CSS 代码
- 生成的 React 样式

## 常用功能

### 读取设计

```javascript
const wrapper = new PrecisionWrapper();
const { design } = await wrapper.readDesign('节点ID', '文件Key');
```

### 生成 CSS

```javascript
const css = wrapper.generateCode(design, 'css');
```

### 生成 React 样式

```javascript
const reactStyle = wrapper.generateCode(design, 'react');
```

### 检查代码

```bash
node knowledge-base/scripts/auto-check.js
```

## 获取 Figma 信息

从 Figma URL 获取节点 ID 和文件 Key：

```
https://www.figma.com/design/wSrmWpmZBoUGq8AwFYZiCz/Untitled?node-id=120-11727
                              ^^^^^^^^^^^^^^^^^^^^^^^^          ^^^^^^^^^^^^^^
                              文件 Key                          节点 ID
```

## 文件位置

| 文件 | 说明 |
|------|------|
| `use-precision-example.js` | 使用示例（直接运行） |
| `knowledge-base/README_USAGE.md` | 详细使用指南 |
| `knowledge-base/scripts/precision-wrapper.js` | 包装器工具 |

## 记住

✅ **使用包装器** - 最简单的方式
✅ **运行检查** - 确保代码符合要求
✅ **使用设计令牌** - 不要硬编码值

现在就去试试吧！运行 `node use-precision-example.js` 看看效果。
