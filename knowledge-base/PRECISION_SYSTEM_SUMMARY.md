# Figma 精确读取系统总结

## 目标：保证每次都使用精确读取工具

### 创建的工具和文件

#### 1. 核心工具

| 文件 | 功能 | 使用场景 |
|------|------|----------|
| `figma-precision-reader.js` | 精确读取设计信息 | 读取位置、尺寸、颜色 |
| `design-validator.js` | 验证设计准确性 | 检查偏差、生成报告 |
| `precision-wrapper.js` | 强制使用包装器 | 简化使用、强制验证 |

#### 2. 自动化工具

| 文件 | 功能 | 使用场景 |
|------|------|----------|
| `auto-check.js` | 自动化检查代码 | 检查是否使用精确工具 |
| `checklist.js` | 使用检查清单 | 确保每步都正确执行 |

#### 3. 文档和示例

| 文件 | 内容 |
|------|------|
| `PRECISION_READING_GUIDE.md` | 完整使用指南 |
| `PRECISION_USAGE_WORKFLOW.md` | 工作流程设计 |
| `QUICK_START_PRECISION.md` | 快速开始指南 |
| `real-world-usage.js` | 实际使用示例 |

## 使用方法

### 方法 1: 使用包装器（推荐）

```javascript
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

### 方法 2: 手动使用精确工具

```javascript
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

### 方法 3: 运行自动化检查

```bash
# 检查整个项目
node knowledge-base/scripts/auto-check.js

# 检查单个文件
node knowledge-base/scripts/checklist.js
```

## 保证使用机制

### 1. 强制工作流程

```javascript
// 包装器强制验证
class PrecisionWrapper {
  async readDesign(nodeId, fileKey) {
    // 强制使用精确读取
    const design = this.reader.readPrecisionDesign(figmaNode);
    
    // 强制验证
    const validation = this.validator.validateComponent(figmaNode, expectedDesign);
    
    if (!validation.valid) {
      throw new Error('设计验证失败');
    }
    
    return { design, validation };
  }
}
```

### 2. 自动化检查

```bash
# Git Hook
# .git/hooks/pre-commit
node knowledge-base/scripts/auto-check.js

# CI/CD 集成
# .github/workflows/design-validation.yml
- name: Validate Design
  run: node knowledge-base/scripts/validate-design.js
```

### 3. 使用检查清单

每次读取设计时检查：
- [ ] 使用 `PrecisionWrapper.readDesign()` 或 `FigmaPrecisionReader`
- [ ] 传入正确的节点 ID 和文件 Key
- [ ] 验证设计准确性
- [ ] 生成验证报告
- [ ] 使用设计令牌而非硬编码值

## 解决的问题

### 位置不准确
**原因**: Figma 绝对坐标 vs CSS 相对定位
**解决**: 使用 `absoluteBoundingBox` 而非 `x/y` 属性

### 尺寸不准确
**原因**: 单位换算偏差
**解决**: 精确到像素，使用 `Math.round()`

### 颜色不准确
**原因**: RGB → Hex 转换精度损失
**解决**: 精确转换，大小写敏感匹配

### 设计令牌缺失
**原因**: 硬编码值未标准化
**解决**: 自动映射到设计令牌系统

## 验证机制

### 位置验证
```javascript
// 检查位置偏差（> 1px 报警）
if (Math.abs(actualX - expectedX) > 1) {
  issues.push(`位置偏差: ${Math.abs(actualX - expectedX)}px`);
}
```

### 颜色验证
```javascript
// 大小写敏感匹配
if (actualColor.toUpperCase() !== expectedColor.toUpperCase()) {
  issues.push(`颜色不匹配: ${expectedColor} vs ${actualColor}`);
}
```

### 设计令牌验证
```javascript
// 检查是否使用设计令牌
if (!hasDesignTokens) {
  issues.push('未使用设计令牌');
}
```

## 实际使用示例

### 示例 1: 读取组件设计
```javascript
const wrapper = new PrecisionWrapper();
const { design, validation } = await wrapper.readDesign('120-11727', 'fileKey');
```

### 示例 2: 生成组件代码
```javascript
const css = wrapper.generateCode(design, 'css');
const reactStyle = wrapper.generateCode(design, 'react');
```

### 示例 3: 验证现有代码
```javascript
const { quickCheck } = require('./scripts/checklist');
const report = quickCheck(componentCode);
```

### 示例 4: 批量处理
```javascript
const results = await wrapper.batchRead([
  { nodeId: '120-11727', fileKey: 'fileKey' },
  { nodeId: '130-12345', fileKey: 'fileKey' }
]);
```

## 检查和修复

### 运行自动化检查
```bash
node knowledge-base/scripts/auto-check.js
```

### 查看检查报告
```bash
ls knowledge-base/check-reports/
```

### 修复问题
1. 查看检查报告中的问题
2. 按照建议修复代码
3. 重新运行检查

## 总结

通过以下机制保证使用精确读取工具：

1. ✅ **强制工作流程**: 包装器确保强制使用
2. ✅ **自动化检查**: 脚本检查代码符合要求
3. ✅ **使用检查清单**: 每次读取时检查
4. ✅ **验证报告**: 生成详细验证结果
5. ✅ **自动化集成**: Git Hook、CI/CD

这样可以确保每次读取设计时都使用精确工具，保证位置、大小、颜色的准确性。

## 下一步

1. **阅读快速开始**: [QUICK_START_PRECISION.md](QUICK_START_PRECISION.md)
2. **查看完整指南**: [PRECISION_READING_GUIDE.md](PRECISION_READING_GUIDE.md)
3. **运行示例**: `node knowledge-base/examples/real-world-usage.js`
4. **检查代码**: `node knowledge-base/scripts/auto-check.js`
