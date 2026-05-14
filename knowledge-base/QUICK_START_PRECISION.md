# 精确读取快速开始

## 3 步骤保证使用精确读取

### 步骤 1: 使用包装器（推荐）

```javascript
// ✅ 最简单的方式 - 使用包装器
const PrecisionWrapper = require('./scripts/precision-wrapper');
const wrapper = new PrecisionWrapper();

// 强制读取设计（自动验证）
const { design, validation } = await wrapper.readDesign(
  '120-11727',  // 节点 ID
  'wSrmWpmZBoUGq8AwFYZiCz'  // 文件 Key
);

// 生成代码
const css = wrapper.generateCode(design, 'css');
```

### 步骤 2: 手动使用精确工具

```javascript
// ✅ 手动使用精确读取工具
const FigmaPrecisionReader = require('./scripts/figma-precision-reader');
const DesignValidator = require('./scripts/design-validator');

// 1. 精确读取
const reader = new FigmaPrecisionReader();
const design = reader.readPrecisionDesign(figmaNode);

// 2. 验证设计
const validator = new DesignValidator();
const result = validator.validateComponent(figmaNode, expectedDesign);

// 3. 生成报告
validator.generateReport(result, 'Button');
```

### 步骤 3: 运行自动化检查

```bash
# 检查是否使用了精确读取工具
node knowledge-base/scripts/auto-check.js

# 检查单个文件
node knowledge-base/scripts/checklist.js
```

## 完整使用示例

### 示例 1: 读取按钮设计

```javascript
const PrecisionWrapper = require('./scripts/precision-wrapper');

async function readButtonDesign() {
  const wrapper = new PrecisionWrapper();

  try {
    // 读取设计
    const { design, validation } = await wrapper.readDesign(
      '120-11727',  // 按钮节点 ID
      'wSrmWpmZBoUGq8AwFYZiCz'
    );

    // 生成 CSS
    const css = wrapper.generateCode(design, 'css');
    console.log(css);

    // 生成 React 样式
    const reactStyle = wrapper.generateCode(design, 'react');
    console.log(reactStyle);

  } catch (error) {
    console.error('读取失败:', error.message);
  }
}

readButtonDesign();
```

### 示例 2: 批量读取多个组件

```javascript
const PrecisionWrapper = require('./scripts/precision-wrapper');

async function batchReadComponents() {
  const wrapper = new PrecisionWrapper();

  const designs = [
    { nodeId: '120-11727', fileKey: 'wSrmWpmZBoUGq8AwFYZiCz' },  // Button
    { nodeId: '130-12345', fileKey: 'wSrmWpmZBoUGq8AwFYZiCz' },  // Input
    { nodeId: '140-67890', fileKey: 'wSrmWpmZBoUGq8AwFYZiCz' }   // Tag
  ];

  const results = await wrapper.batchRead(designs);

  // 处理结果
  results.forEach(result => {
    if (result.success) {
      console.log(`✅ ${result.nodeId}: 读取成功`);
    } else {
      console.log(`❌ ${result.nodeId}: ${result.error}`);
    }
  });
}

batchReadComponents();
```

### 示例 3: 验证现有代码

```javascript
const { quickCheck } = require('./scripts/checklist');

// 检查代码是否符合要求
const code = `
  const reader = new FigmaPrecisionReader();
  const design = reader.readPrecisionDesign(figmaNode);
  const validator = new DesignValidator();
  const result = validator.validateComponent(figmaNode, expectedDesign);
`;

const report = quickCheck(code);
console.log('通过率:', report.summary.passRate + '%');
```

## 检查清单

### 每次读取设计时

- [ ] 使用 `PrecisionWrapper.readDesign()` 或 `FigmaPrecisionReader`
- [ ] 传入正确的节点 ID 和文件 Key
- [ ] 验证设计准确性
- [ ] 生成验证报告
- [ ] 使用设计令牌而非硬编码值

### 代码审查时

- [ ] 检查是否使用精确读取工具
- [ ] 检查设计令牌使用
- [ ] 检查硬编码值
- [ ] 检查验证报告

## 常见问题

### Q: 如何确保每次都使用精确读取？

**A**: 使用 `PrecisionWrapper` 包装器，它会强制验证设计准确性。

### Q: 如何检查代码是否符合要求？

**A**: 运行 `node knowledge-base/scripts/auto-check.js` 进行自动化检查。

### Q: 发现硬编码值怎么办？

**A**: 使用设计令牌替换：
```javascript
// ❌ 错误
backgroundColor: '#0D53FF'

// ✅ 正确
backgroundColor: 'var(--color-brand-primary)'
```

### Q: 如何生成验证报告？

**A**: 使用 `validator.generateReport()` 方法：
```javascript
validator.generateReport(result, 'ComponentName');
```

## 快速参考

| 操作 | 命令/代码 |
|------|-----------|
| 读取设计 | `wrapper.readDesign(nodeId, fileKey)` |
| 生成 CSS | `wrapper.generateCode(design, 'css')` |
| 生成 React | `wrapper.generateCode(design, 'react')` |
| 验证设计 | `validator.validateComponent(node, expected)` |
| 检查代码 | `node scripts/auto-check.js` |
| 检查清单 | `node scripts/checklist.js` |

## 下一步

1. **阅读完整指南**: [PRECISION_READING_GUIDE.md](PRECISION_READING_GUIDE.md)
2. **查看工作流程**: [PRECISION_USAGE_WORKFLOW.md](PRECISION_USAGE_WORKFLOW.md)
3. **运行示例**: `node knowledge-base/examples/precision-reading-example.js`
