# Figma 精确读取使用工作流程

## 目标：保证每次都使用精确读取工具

### 问题：为什么经常忘记使用？

1. **工具分散**：多个工具需要手动调用
2. **流程复杂**：需要多个步骤
3. **缺乏强制检查**：没有自动化验证

### 解决方案：建立强制工作流程

## 工作流程设计

### 流程图

```
开始读取设计
    ↓
[自动] 检查是否使用精确读取工具
    ↓
    ├─ 是 → 继续读取
    └─ 否 → 提示使用精确读取工具
    ↓
[强制] 使用 FigmaPrecisionReader
    ↓
[强制] 使用 DesignValidator
    ↓
[自动] 生成验证报告
    ↓
[自动] 检查设计一致性
    ↓
结束
```

## 具体实现

### 1. 创建主工作流程脚本

```javascript
// precision-workflow.js
class PrecisionWorkflow {
  constructor() {
    this.reader = new FigmaPrecisionReader();
    this.validator = new DesignValidator();
    this.usageLog = [];
  }

  // 强制使用精确读取
  async readDesign(nodeId, fileKey) {
    // 记录使用
    this.logUsage('readDesign', { nodeId, fileKey });

    // 获取 Figma 数据
    const figmaNode = await this.getFigmaNode(nodeId, fileKey);

    // 强制使用精确读取
    const design = this.reader.readPrecisionDesign(figmaNode);

    // 强制验证
    const validation = this.validator.validateComponent(figmaNode, this.getExpectedDesign(nodeId));

    // 生成报告
    this.validator.generateReport(validation, nodeId);

    return { design, validation };
  }

  logUsage(action, data) {
    this.usageLog.push({
      timestamp: new Date().toISOString(),
      action,
      data
    });
  }
}
```

### 2. 创建自动化检查脚本

```javascript
// auto-check.js
class AutoCheck {
  // 检查是否使用了精确读取
  static checkPrecisionUsage(code) {
    const requiredPatterns = [
      /FigmaPrecisionReader/,
      /readPrecisionDesign/,
      /DesignValidator/,
      /validateComponent/
    ];

    const missing = requiredPatterns.filter(pattern => !pattern.test(code));

    if (missing.length > 0) {
      console.warn('⚠️ 未使用精确读取工具:');
      missing.forEach((pattern, index) => {
        console.warn(`  ${index + 1}. ${pattern}`);
      });
      return false;
    }

    return true;
  }

  // 检查设计令牌使用
  static checkDesignTokens(code) {
    const tokenPattern = /var\(--[^)]+\)|designTokens\./;
    return tokenPattern.test(code);
  }

  // 检查硬编码值
  static checkHardcodedValues(code) {
    const hardcodedPatterns = [
      /#[0-9A-F]{6}/i,  // Hex 颜色
      /\d+px/,          // 像素值
      /\d+\s*px\s*;/    // CSS 像素值
    ];

    const issues = [];
    hardcodedPatterns.forEach(pattern => {
      const matches = code.match(pattern);
      if (matches) {
        issues.push(...matches);
      }
    });

    return issues;
  }
}
```

### 3. 创建使用检查清单

```javascript
// checklist.js
const PRECISION_CHECKLIST = {
  beforeReading: [
    '确认使用 FigmaPrecisionReader',
    '确认节点 ID 和文件 Key 正确',
    '确认设计令牌系统已加载'
  ],

  duringReading: [
    '读取位置信息（使用 absoluteBoundingBox）',
    '读取尺寸信息（精确到像素）',
    '读取颜色信息（RGB → Hex 转换）',
    '映射到设计令牌'
  ],

  afterReading: [
    '使用 DesignValidator 验证',
    '检查位置偏差（> 1px 报警）',
    '检查颜色匹配（大小写敏感）',
    '生成验证报告'
  ],

  codeGeneration: [
    '使用设计令牌而非硬编码值',
    '生成精确 CSS 代码',
    '生成 React 样式对象',
    '保存验证报告'
  ]
};
```

## 实际使用示例

### 示例 1：完整工作流程

```javascript
// 使用完整工作流程
const PrecisionWorkflow = require('./scripts/precision-workflow');
const workflow = new PrecisionWorkflow();

// 读取设计（强制使用精确工具）
const { design, validation } = await workflow.readDesign(
  '120-11727',  // 节点 ID
  'wSrmWpmZBoUGq8AwFYZiCz'  // 文件 Key
);

// 检查验证结果
if (validation.valid) {
  console.log('✅ 设计验证通过');
  // 生成代码
  const css = workflow.reader.generateCSS(design);
  console.log(css);
} else {
  console.log('❌ 设计验证失败');
  workflow.validator.printResults(validation);
}
```

### 示例 2：自动化检查

```javascript
// 检查代码是否符合要求
const AutoCheck = require('./scripts/auto-check');

const code = `
  const style = {
    backgroundColor: '#0D53FF',  // ❌ 硬编码颜色
    borderRadius: '6px'          // ❌ 硬编码圆角
  };
`;

// 检查硬编码值
const issues = AutoCheck.checkHardcodedValues(code);
if (issues.length > 0) {
  console.log('发现硬编码值:', issues);
  // 建议替换为设计令牌
}
```

### 示例 3：使用检查清单

```javascript
// 每次读取设计时检查
const checklist = require('./scripts/checklist');

function readDesignWithChecklist(nodeId, fileKey) {
  // 检查清单
  console.log('=== 读取前检查 ===');
  checklist.beforeReading.forEach(item => {
    console.log(`□ ${item}`);
  });

  // 执行读取
  const reader = new FigmaPrecisionReader();
  const design = reader.readPrecisionDesign(figmaNode);

  // 检查清单
  console.log('\n=== 读取后检查 ===');
  checklist.afterReading.forEach(item => {
    console.log(`□ ${item}`);
  });

  return design;
}
```

## 强制使用机制

### 1. 封装工具函数

```javascript
// 强制使用封装
function强制读取设计(nodeId, fileKey) {
  // 检查是否已初始化
  if (!window.figmaPrecisionReader) {
    window.figmaPrecisionReader = new FigmaPrecisionReader();
  }

  // 强制使用精确读取
  const reader = window.figmaPrecisionReader;
  const design = reader.readPrecisionDesign(figmaNode);

  // 强制验证
  const validator = new DesignValidator();
  const validation = validator.validateComponent(figmaNode, expectedDesign);

  if (!validation.valid) {
    validator.printResults(validation);
    throw new Error('设计验证失败');
  }

  return design;
}
```

### 2. 创建使用包装器

```javascript
// 包装器确保强制使用
class SafeDesignReader {
  constructor() {
    this.reader = new FigmaPrecisionReader();
    this.validator = new DesignValidator();
    this.enforced = true; // 强制模式
  }

  read(nodeId, fileKey) {
    if (!this.enforced) {
      throw new Error('必须使用精确读取工具');
    }

    const figmaNode = this.getFigmaNode(nodeId, fileKey);
    const design = this.reader.readPrecisionDesign(figmaNode);
    const validation = this.validator.validateComponent(figmaNode, this.getExpected(nodeId));

    if (!validation.valid) {
      this.validator.printResults(validation);
      throw new Error('设计验证失败');
    }

    return design;
  }
}
```

### 3. 自动化验证脚本

```bash
#!/bin/bash
# validate-design.sh

echo "=== 设计验证脚本 ==="

# 检查是否使用精确读取
echo "检查精确读取工具使用..."
grep -r "FigmaPrecisionReader" knowledge-base/components/ || echo "❌ 未找到精确读取工具"

# 检查设计令牌使用
echo "检查设计令牌使用..."
grep -r "var(--" knowledge-base/components/ || echo "❌ 未找到设计令牌"

# 检查硬编码值
echo "检查硬编码值..."
grep -r "#[0-9A-F]\{6\}" knowledge-base/components/ && echo "⚠️ 发现硬编码颜色"
grep -r "[0-9]\+px" knowledge-base/components/ && echo "⚠️ 发现硬编码像素值"

echo "=== 验证完成 ==="
```

## 使用检查清单

### 每次读取设计时

- [ ] 使用 `FigmaPrecisionReader.readPrecisionDesign()`
- [ ] 使用 `DesignValidator.validateComponent()`
- [ ] 检查位置偏差（> 1px 报警）
- [ ] 检查颜色匹配（大小写敏感）
- [ ] 生成验证报告
- [ ] 使用设计令牌而非硬编码值

### 代码审查时

- [ ] 检查是否使用精确读取工具
- [ ] 检查设计令牌使用
- [ ] 检查硬编码值
- [ ] 检查验证报告

## 自动化集成

### 1. Git Hook

```bash
# .git/hooks/pre-commit
#!/bin/bash

echo "运行设计验证..."
node knowledge-base/scripts/validate-design.js

if [ $? -ne 0 ]; then
  echo "设计验证失败，请检查"
  exit 1
fi
```

### 2. CI/CD 集成

```yaml
# .github/workflows/design-validation.yml
name: Design Validation

on: [push, pull_request]

jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Validate Design
        run: node knowledge-base/scripts/validate-design.js
```

### 3. VS Code 任务

```json
// .vscode/tasks.json
{
  "version": "2.0.0",
  "tasks": [
    {
      "label": "Validate Design",
      "type": "shell",
      "command": "node",
      "args": ["knowledge-base/scripts/validate-design.js"],
      "problemMatcher": []
    }
  ]
}
```

## 总结

通过以下机制保证使用精确读取工具：

1. ✅ **强制工作流程**：封装工具确保强制使用
2. ✅ **自动化检查**：脚本检查代码是否符合要求
3. ✅ **使用检查清单**：每次读取时检查
4. ✅ **验证报告**：生成详细验证结果
5. ✅ **自动化集成**：Git Hook、CI/CD、VS Code 任务

这样可以确保每次读取设计时都使用精确工具，保证位置、大小、颜色的准确性。
