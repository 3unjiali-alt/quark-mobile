# 🎯 精确读取工具最终使用指南

## 3 步立即使用

### 步骤 1: 打开终端

```bash
cd /Users/3un/Desktop/vs code(quark)
```

### 步骤 2: 运行快速开始

```bash
node knowledge-base/scripts/quick-start.js --read
```

### 步骤 3: 查看结果

终端会显示：
- ✅ 设计读取成功
- 位置、尺寸、颜色信息
- 生成的 CSS 代码

## 完整使用流程

### 1. 读取设计（最常用）

```javascript
// 在你的项目中创建文件: read-design.js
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
  console.log(css);
}

main();
```

运行：
```bash
node read-design.js
```

### 2. 检查代码是否符合要求

```bash
# 检查整个项目
node knowledge-base/scripts/auto-check.js

# 检查单个文件
node knowledge-base/scripts/checklist.js
```

### 3. 查看验证报告

```bash
# 查看报告目录
ls knowledge-base/check-reports/

# 查看最新报告
cat knowledge-base/check-reports/*.json | tail -20
```

## 常见任务

### 任务 1: 读取单个组件

```javascript
const wrapper = new PrecisionWrapper();
const { design } = await wrapper.readDesign('节点ID', '文件Key');
```

### 任务 2: 生成 CSS 代码

```javascript
const css = wrapper.generateCode(design, 'css');
```

### 任务 3: 生成 React 组件

```javascript
const reactStyle = wrapper.generateCode(design, 'react');

const componentCode = `
import React from 'react';

const MyComponent = () => {
  const style = ${JSON.stringify(reactStyle)};
  return <div style={style}>Content</div>;
};
`;
```

### 任务 4: 批量处理多个组件

```javascript
const components = [
  { name: 'Button', nodeId: '120-11727', fileKey: 'fileKey' },
  { name: 'Input', nodeId: '130-12345', fileKey: 'fileKey' }
];

const results = await wrapper.batchRead(components);
```

## 快速命令参考

| 任务 | 命令 |
|------|------|
| 读取设计 | `node knowledge-base/scripts/quick-start.js --read` |
| 检查代码 | `node knowledge-base/scripts/quick-start.js --check` |
| 运行示例 | `node knowledge-base/scripts/quick-start.js --all` |
| 查看帮助 | `node knowledge-base/scripts/quick-start.js --help` |

## 文件位置

### 工具文件
- `knowledge-base/scripts/precision-wrapper.js` - 包装器（推荐使用）
- `knowledge-base/scripts/figma-precision-reader.js` - 精确读取工具
- `knowledge-base/scripts/design-validator.js` - 验证工具

### 文档文件
- `knowledge-base/USAGE_GUIDE_SIMPLE.md` - 简单使用指南
- `knowledge-base/QUICK_START_PRECISION.md` - 快速开始
- `knowledge-base/PRECISION_READING_GUIDE.md` - 完整指南

### 示例文件
- `knowledge-base/examples/usage-example.js` - 使用示例
- `knowledge-base/examples/real-world-usage.js` - 实际示例

## 获取 Figma 信息

### 如何获取节点 ID 和文件 Key

从 Figma URL 获取：
```
https://www.figma.com/design/wSrmWpmZBoUGq8AwFYZiCz/Untitled?node-id=120-11727
                              ^^^^^^^^^^^^^^^^^^^^^^^^          ^^^^^^^^^^^^^^
                              文件 Key                          节点 ID
```

### 如何获取节点 ID

1. 在 Figma 中选中组件
2. 按 `Ctrl+L` (Windows) 或 `Cmd+L` (Mac) 复制链接
3. 从链接中提取节点 ID

## 常见问题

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

### Q: 如何查看验证结果？

**A**: 检查报告会自动保存到：
```
knowledge-base/check-reports/
```

### Q: 如何运行示例？

**A**: 运行：
```bash
node knowledge-base/examples/usage-example.js
```

## 记住这些要点

✅ **使用包装器** - `PrecisionWrapper` 是最简单的方式
✅ **运行检查** - 确保代码符合要求
✅ **查看报告** - 追踪设计准确性
✅ **使用设计令牌** - 不要硬编码值

## 下一步

1. **运行快速开始**: `node knowledge-base/scripts/quick-start.js --read`
2. **查看简单指南**: `open knowledge-base/USAGE_GUIDE_SIMPLE.md`
3. **检查代码**: `node knowledge-base/scripts/auto-check.js`
4. **运行示例**: `node knowledge-base/examples/usage-example.js`

## 总结

通过以下方式保证使用精确读取工具：

1. ✅ 使用 `PrecisionWrapper` 包装器
2. ✅ 运行自动化检查
3. ✅ 查看验证报告
4. ✅ 使用设计令牌

这样可以确保每次读取设计时都使用精确工具，保证位置、大小、颜色的准确性。
