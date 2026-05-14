# 🎯 精确读取工具使用指南

## 立即使用（3 步骤）

### 步骤 1: 创建使用文件

在项目根目录创建 `use-precision.js`：

```javascript
const PrecisionWrapper = require('./knowledge-base/scripts/precision-wrapper');

async function main() {
  const wrapper = new PrecisionWrapper();

  // 读取设计（替换为你的节点ID和文件Key）
  const { design, validation } = await wrapper.readDesign(
    '120-11727',  // 你的 Figma 节点 ID
    'wSrmWpmZBoUGq8AwFYZiCz'  // 你的 Figma 文件 Key
  );

  // 生成 CSS
  const css = wrapper.generateCode(design, 'css');
  console.log('生成的 CSS:');
  console.log(css);
}

main().catch(console.error);
```

### 步骤 2: 运行

```bash
cd /Users/3un/Desktop/vs code(quark)
node use-precision.js
```

### 步骤 3: 查看结果

终端会显示：
```
🔍 读取设计: 120-11727 (wSrmWpmZBoUGq8AwFYZiCz)
  📖 精确读取设计信息...
  ✅ 验证设计准确性...
  ✅ 设计验证通过
  📄 生成验证报告...
📝 生成精确代码...
✅ CSS 代码已生成

生成的 CSS:
position: absolute;
left: 0px;
top: 0px;
width: 375px;
height: 667px;
background-color: #FFFFFF;
```

## 常用功能

### 1. 读取设计

```javascript
const wrapper = new PrecisionWrapper();
const { design } = await wrapper.readDesign('节点ID', '文件Key');
```

### 2. 生成 CSS

```javascript
const css = wrapper.generateCode(design, 'css');
```

### 3. 生成 React 样式

```javascript
const reactStyle = wrapper.generateCode(design, 'react');
```

### 4. 批量处理

```javascript
const components = [
  { nodeId: '120-11727', fileKey: 'fileKey' },
  { nodeId: '130-12345', fileKey: 'fileKey' }
];
const results = await wrapper.batchRead(components);
```

## 检查代码

### 运行自动化检查

```bash
node knowledge-base/scripts/auto-check.js
```

### 查看检查报告

```bash
ls knowledge-base/check-reports/
```

## 获取 Figma 信息

### 从 URL 获取节点 ID 和文件 Key

```
https://www.figma.com/design/wSrmWpmZBoUGq8AwFYZiCz/Untitled?node-id=120-11727
                              ^^^^^^^^^^^^^^^^^^^^^^^^          ^^^^^^^^^^^^^^
                              文件 Key                          节点 ID
```

## 文件位置

| 文件 | 说明 |
|------|------|
| `knowledge-base/scripts/precision-wrapper.js` | 包装器（推荐使用） |
| `knowledge-base/scripts/figma-precision-reader.js` | 精确读取工具 |
| `knowledge-base/scripts/design-validator.js` | 验证工具 |
| `knowledge-base/README_USAGE.md` | 本指南 |

## 常见问题

### Q: 如何获取节点 ID？

**A**: 在 Figma 中选中组件，按 `Ctrl+L` (Windows) 或 `Cmd+L` (Mac) 复制链接，从链接中提取节点 ID。

### Q: 如何知道代码是否符合要求？

**A**: 运行检查命令：
```bash
node knowledge-base/scripts/auto-check.js
```

### Q: 发现硬编码值怎么办？

**A**: 使用设计令牌替换：
```javascript
// ❌ 错误
backgroundColor: '#0D53FF'

// ✅ 正确
backgroundColor: 'var(--color-brand-primary)'
```

## 记住

✅ **使用包装器** - `PrecisionWrapper` 是最简单的方式
✅ **运行检查** - 确保代码符合要求
✅ **使用设计令牌** - 不要硬编码值
