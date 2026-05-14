# 🚀 精确读取工具使用指南（傻瓜版）

## 3 秒上手：复制粘贴就能用

### 方式 1：最简单 - 使用包装器（推荐）

```javascript
// ✅ 复制这段代码，替换 nodeId 和 fileKey
const PrecisionWrapper = require('./scripts/precision-wrapper');
const wrapper = new PrecisionWrapper();

// 读取设计
const { design, validation } = await wrapper.readDesign(
  '你的节点ID',      // 例如: '120-11727'
  '你的文件Key'      // 例如: 'wSrmWpmZBoUGq8AwFYZiCz'
);

// 生成 CSS 代码
const css = wrapper.generateCode(design, 'css');
console.log(css);
```

### 方式 2：手动使用精确工具

```javascript
// ✅ 复制这段代码
const FigmaPrecisionReader = require('./scripts/figma-precision-reader');
const DesignValidator = require('./scripts/design-validator');

// 1. 精确读取
const reader = new FigmaPrecisionReader();
const design = reader.readPrecisionDesign(figmaNode);

// 2. 验证设计
const validator = new DesignValidator();
const result = validator.validateComponent(figmaNode, expectedDesign);

// 3. 生成报告
validator.generateReport(result, '组件名称');
```

### 方式 3：运行自动化检查

```bash
# ✅ 在终端运行这条命令
node knowledge-base/scripts/auto-check.js
```

## 完整使用示例

### 示例 1：读取按钮设计并生成代码

```javascript
// 1. 引入工具
const PrecisionWrapper = require('./scripts/precision-wrapper');

// 2. 创建包装器
const wrapper = new PrecisionWrapper();

// 3. 读取设计（替换为你的节点ID和文件Key）
const { design, validation } = await wrapper.readDesign(
  '120-11727',  // 你的 Figma 节点 ID
  'wSrmWpmZBoUGq8AwFYZiCz'  // 你的 Figma 文件 Key
);

// 4. 生成代码
const css = wrapper.generateCode(design, 'css');
console.log('生成的 CSS:');
console.log(css);

// 5. 或者生成 React 样式
const reactStyle = wrapper.generateCode(design, 'react');
console.log('生成的 React 样式:');
console.log(JSON.stringify(reactStyle, null, 2));
```

### 示例 2：批量处理多个组件

```javascript
const PrecisionWrapper = require('./scripts/precision-wrapper');
const wrapper = new PrecisionWrapper();

// 定义要处理的组件
const components = [
  { name: 'Button', nodeId: '120-11727', fileKey: 'wSrmWpmZBoUGq8AwFYZiCz' },
  { name: 'Input', nodeId: '130-12345', fileKey: 'wSrmWpmZBoUGq8AwFYZiCz' },
  { name: 'Tag', nodeId: '140-67890', fileKey: 'wSrmWpmZBoUGq8AwFYZiCz' }
];

// 批量读取
const results = await wrapper.batchRead(components);

// 查看结果
results.forEach(result => {
  if (result.success) {
    console.log(`✅ ${result.nodeId}: 读取成功`);
  } else {
    console.log(`❌ ${result.nodeId}: ${result.error}`);
  }
});
```

### 示例 3：验证现有代码

```javascript
const { quickCheck } = require('./scripts/checklist');

// 检查你的组件代码
const myComponentCode = `
  const style = {
    backgroundColor: 'var(--color-brand-primary)',
    borderRadius: 'var(--radius-xs)'
  };
`;

const report = quickCheck(myComponentCode);
console.log('通过率:', report.summary.passRate + '%');
```

## 常见任务

### 任务 1：读取单个组件设计

```javascript
const wrapper = new PrecisionWrapper();
const { design } = await wrapper.readDesign('节点ID', '文件Key');
```

### 任务 2：生成 CSS 代码

```javascript
const css = wrapper.generateCode(design, 'css');
```

### 任务 3：生成 React 代码

```javascript
const reactStyle = wrapper.generateCode(design, 'react');
```

### 任务 4：检查代码是否符合要求

```bash
node knowledge-base/scripts/auto-check.js
```

### 任务 5：查看验证报告

```bash
ls knowledge-base/check-reports/
```

## 快速参考表

| 任务 | 代码/命令 |
|------|-----------|
| 读取设计 | `wrapper.readDesign(nodeId, fileKey)` |
| 生成 CSS | `wrapper.generateCode(design, 'css')` |
| 生成 React | `wrapper.generateCode(design, 'react')` |
| 批量读取 | `wrapper.batchRead(components)` |
| 检查代码 | `node scripts/auto-check.js` |
| 验证报告 | `node scripts/checklist.js` |

## 常见问题

### Q: 如何获取节点 ID 和文件 Key？

**A**: 从 Figma URL 获取：
- URL: `https://www.figma.com/design/wSrmWpmZBoUGq8AwFYZiCz/Untitled?node-id=120-11727`
- 文件 Key: `wSrmWpmZBoUGq8AwFYZiCz`
- 节点 ID: `120-11727`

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

## 下一步

1. **运行示例**: `node knowledge-base/examples/real-world-usage.js`
2. **查看完整指南**: [PRECISION_READING_GUIDE.md](PRECISION_READING_GUIDE.md)
3. **检查代码**: `node knowledge-base/scripts/auto-check.js`

## 记住

✅ **使用包装器** - 最简单的方式
✅ **运行检查** - 确保代码符合要求
✅ **查看报告** - 追踪设计准确性
