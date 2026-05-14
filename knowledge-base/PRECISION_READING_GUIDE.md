# Figma 精确读取指南

## 问题分析：为什么位置、大小、颜色会不准确？

### 根本原因

1. **坐标系统差异**
   - Figma 使用绝对坐标系统
   - CSS 使用相对定位系统
   - 转换时容易产生偏差

2. **颜色格式转换**
   - Figma 使用 RGB (0-1 范围)
   - CSS 使用 Hex (#RRGGBB)
   - 转换时精度损失

3. **设计令牌映射缺失**
   - 硬编码值未映射到设计令牌
   - 颜色、间距、圆角未标准化

4. **单位换算问题**
   - Figma 使用像素
   - 响应式设计需要相对单位
   - 换算时产生偏差

## 解决方案：精确读取工具

### 1. 精确读取工具 (`figma-precision-reader.js`)

**功能**：
- ✅ 精确读取位置（像素级）
- ✅ 精确读取尺寸（像素级）
- ✅ 精确颜色转换（RGB → Hex）
- ✅ 自动映射到设计令牌
- ✅ 生成精确 CSS/React 代码

**使用方法**：
```javascript
const FigmaPrecisionReader = require('./scripts/figma-precision-reader');
const reader = new FigmaPrecisionReader();

// 读取精确设计信息
const design = reader.readPrecisionDesign(figmaNode);

// 生成精确 CSS
const css = reader.generateCSS(design);

// 生成 React 样式
const reactStyle = reader.generateReactStyle(design);
```

### 2. 设计验证工具 (`design-validator.js`)

**功能**：
- ✅ 验证位置准确性
- ✅ 验证尺寸准确性
- ✅ 验证颜色准确性
- ✅ 验证设计令牌使用
- ✅ 生成验证报告

**使用方法**：
```javascript
const DesignValidator = require('./scripts/design-validator');
const validator = new DesignValidator();

// 验证组件设计
const result = validator.validateComponent(figmaNode, expectedDesign);

// 打印结果
validator.printResults(result);

// 生成报告
validator.generateReport(result, 'Button');
```

## 精确读取工作流程

### 步骤 1：获取 Figma 节点数据

```javascript
// 使用 get_design_context 获取完整节点数据
const designContext = await mcp__figma__get_design_context({
  nodeId: '120-11727',
  fileKey: 'wSrmWpmZBoUGq8AwFYZiCz'
});

// 提取节点数据
const figmaNode = designContext.metadata;
```

### 步骤 2：精确读取设计信息

```javascript
const reader = new FigmaPrecisionReader();
const design = reader.readPrecisionDesign(figmaNode);

console.log('位置:', design.position);
console.log('尺寸:', design.size);
console.log('颜色:', design.colors);
console.log('设计令牌:', design.tokens);
```

### 步骤 3：验证设计准确性

```javascript
const validator = new DesignValidator();

// 定义预期设计
const expectedDesign = {
  position: { x: 100, y: 200 },
  size: { width: 375, height: 667 },
  colors: {
    fills: [{ color: '#FFFFFF' }]
  }
};

// 验证
const result = validator.validateComponent(figmaNode, expectedDesign);
validator.printResults(result);
```

### 步骤 4：生成精确代码

```javascript
// 生成 CSS
const css = reader.generateCSS(design);
console.log(css);

// 生成 React 样式
const reactStyle = reader.generateReactStyle(design);
console.log(reactStyle);
```

## 设计令牌映射规则

### 颜色映射

```javascript
// Figma RGB → Hex 转换
// Figma: { r: 0.051, g: 0.325, b: 1.0 }
// Hex: #0D53FF

// 自动映射到设计令牌
// #0D53FF → color/brand/primary
```

### 间距映射

```javascript
// 精确匹配设计令牌
// 8px → spacing/gap-s
// 12px → spacing/gap-l
```

### 圆角映射

```javascript
// 精确匹配设计令牌
// 6px → radius/xs
// 8px → radius/s
```

## 常见问题和解决方案

### 问题 1：位置偏差

**现象**：元素位置与 Figma 设计不一致

**解决方案**：
```javascript
// 使用绝对坐标而非相对坐标
const position = {
  x: node.absoluteBoundingBox.x,
  y: node.absoluteBoundingBox.y
};

// 验证位置合理性
if (position.x < 0 || position.y < 0) {
  console.warn('位置异常');
}
```

### 问题 2：颜色不匹配

**现象**：颜色与 Figma 设计不一致

**解决方案**：
```javascript
// 精确 RGB 转 Hex
function rgbToHex(color) {
  const r = Math.round(color.r * 255);
  const g = Math.round(color.g * 255);
  const b = Math.round(color.b * 255);
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

// 自动映射到设计令牌
const tokenName = findColorToken(hexColor);
```

### 问题 3：尺寸偏差

**现象**：元素尺寸与 Figma 设计不一致

**解决方案**：
```javascript
// 使用精确尺寸
const size = {
  width: Math.round(node.width),
  height: Math.round(node.height)
};

// 验证尺寸合理性
if (size.width <= 0 || size.height <= 0) {
  console.warn('尺寸异常');
}
```

### 问题 4：设计令牌缺失

**现象**：硬编码值未映射到设计令牌

**解决方案**：
```javascript
// 自动查找设计令牌
const tokenName = findColorToken(hexColor);

if (!tokenName) {
  console.warn(`颜色未映射到设计令牌: ${hexColor}`);
  // 可以添加到设计令牌系统
}
```

## 验证报告示例

### 成功验证
```
=== 设计验证结果 ===
组件: Button
状态: ✅ 通过
问题总数: 0

=== 验证完成 ===
```

### 失败验证
```
=== 设计验证结果 ===
组件: Button
状态: ❌ 失败
问题总数: 3

问题详情:

1. POSITION_X
   预期: 100
   实际: 102
   说明: X 位置偏差 2px

2. COLOR_FILL
   预期: #0D53FF
   实际: #0D54FF
   说明: 填充颜色不匹配

3. TOKEN_COLOR
   颜色: #0D54FF
   说明: 颜色未映射到设计令牌

=== 验证完成 ===
```

## 最佳实践

### 1. 始终使用精确读取

```javascript
// ✅ 推荐：使用精确读取工具
const reader = new FigmaPrecisionReader();
const design = reader.readPrecisionDesign(figmaNode);

// ❌ 避免：手动解析 Figma 数据
const position = { x: figmaNode.x, y: figmaNode.y }; // 可能不准确
```

### 2. 始终验证设计

```javascript
// ✅ 推荐：验证后再生成代码
const validator = new DesignValidator();
const result = validator.validateComponent(figmaNode, expectedDesign);

if (result.valid) {
  // 生成代码
} else {
  // 修复问题
}
```

### 3. 始终使用设计令牌

```javascript
// ✅ 推荐：使用设计令牌
const style = {
  backgroundColor: 'var(--color-brand-primary)',
  borderRadius: 'var(--radius-xs)'
};

// ❌ 避免：硬编码值
const style = {
  backgroundColor: '#0D53FF',
  borderRadius: '6px'
};
```

### 4. 保存验证报告

```javascript
// 保存验证报告以便追踪
validator.generateReport(result, 'Button');
```

## 性能优化

### 1. 缓存设计信息

```javascript
// 检查缓存
if (cache.has(nodeId)) {
  return cache.get(nodeId);
}

// 精确读取并缓存
const design = reader.readPrecisionDesign(figmaNode);
cache.set(nodeId, design);
```

### 2. 批量验证

```javascript
// 批量验证多个组件
const components = ['Button', 'Input', 'Tag'];
const results = components.map(name => {
  const node = getFigmaNode(name);
  return validator.validateComponent(node, getExpectedDesign(name));
});
```

## 总结

通过使用精确读取工具，可以解决位置、大小、颜色不准确的问题：

1. ✅ **精确读取**：像素级位置和尺寸
2. ✅ **精确转换**：RGB → Hex 无精度损失
3. ✅ **自动映射**：设计令牌自动匹配
4. ✅ **验证机制**：确保设计一致性
5. ✅ **报告生成**：追踪和修复问题

这样可以确保生成的代码与 Figma 设计 1:1 一致。
