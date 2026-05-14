# Figma 设计读取优化指南

## 问题：为什么需要反复读取设计细节？

### 根本原因

1. **Figma API 限制**
   - Figma API 返回原始设计数据，不是最终视觉呈现
   - 复杂嵌套、变体、自动布局需要多次解析

2. **设计上下文复杂性**
   - 单个节点依赖多个父级容器样式
   - 设计系统组件有多个变体状态
   - 需要理解设计意图而不仅仅是像素值

3. **信息过载 vs 精确性**
   - 一次性返回所有细节可能导致信息过载
   - 分步读取允许聚焦特定部分

## 解决方案：一次性读取策略

### 1. 使用 `get_design_context` 主工具

**优势**：
- ✅ 一次性返回代码参考、截图、设计令牌、组件上下文
- ✅ 避免多次 API 调用
- ✅ 提供完整的设计上下文

**使用方法**：
```javascript
// 调用 get_design_context 获取完整信息
const designContext = await mcp__figma__get_design_context({
  nodeId: '120-11727',
  fileKey: 'wSrmWpmZBoUGq8AwFYZiCz',
  clientLanguages: 'typescript,react',
  clientFrameworks: 'react'
});
```

### 2. 建立设计系统映射

你的项目已有完整映射系统：
- `knowledge-base/design-system/quark-code-mappings.json` - Figma → React 映射
- `knowledge-base/design-system/quark-component-specs.json` - 组件规格
- `knowledge-base/design-system/quark-design-tokens.json` - 设计令牌

### 3. 使用预读取脚本

创建的 `figma-preloader.js` 可以：
- 一次性获取组件所有设计细节
- 缓存结果避免重复读取
- 提取设计令牌和组件规格

**使用示例**：
```javascript
const FigmaPreloader = require('./scripts/figma-preloader');
const preloader = new FigmaPreloader();

// 预读取组件设计
const designInfo = await preloader.preloadNodeDesign(
  '120-11727',  // 节点 ID
  'wSrmWpmZBoUGq8AwFYZiCz'  // 文件 Key
);

// 后续使用缓存信息
const cachedInfo = preloader.getComponentInfo('Tabs');
```

## 最佳实践

### 1. 首次读取时获取完整信息

```javascript
// ✅ 推荐：一次性获取所有信息
const design = await getDesignContext(nodeId, fileKey);

// ❌ 避免：分多次获取
const code = await getCode(nodeId);
const screenshot = await getScreenshot(nodeId);
const metadata = await getMetadata(nodeId);
```

### 2. 利用现有映射系统

```javascript
// 使用预定义的映射规则
const mappings = require('./design-system/quark-code-mappings.json');

// 自动转换 Figma 属性到 React/CSS
const reactProps = convertFigmaToProps(figmaNode, mappings);
```

### 3. 缓存设计信息

```javascript
// 检查缓存
if (cache.has(nodeId)) {
  return cache.get(nodeId);
}

// 获取并缓存
const design = await getDesignContext(nodeId);
cache.set(nodeId, design);
```

## 工作流程优化

### 传统流程（多次读取）
```
1. 获取代码 → 2. 获取截图 → 3. 获取元数据 → 4. 解析设计
```

### 优化流程（一次性读取）
```
1. get_design_context → 2. 提取所需信息 → 3. 使用映射系统转换
```

## 组件开发优化

### 1. 预读取组件设计

```javascript
// 开发新组件时
const preloader = new FigmaPreloader();
const design = await preloader.preloadNodeDesign(nodeId, fileKey);

// 使用缓存信息开发
const tokens = design.tokens;
const specs = design.specs;
const layout = design.layout;
```

### 2. 自动映射到代码

```javascript
// 使用映射系统自动转换
const componentCode = generateComponentCode({
  figmaNode: design.metadata,
  mappings: require('./quark-code-mappings.json'),
  tokens: design.tokens
});
```

## 缓存管理

### 查看缓存
```bash
ls knowledge-base/.figma-cache/
```

### 清除缓存
```javascript
preloader.clearCache();
```

## 性能优化

### 1. 减少 API 调用
- 使用 `get_design_context` 代替多个单独调用
- 利用缓存避免重复读取

### 2. 批量处理
```javascript
// 批量预读取多个组件
const components = ['Button', 'Input', 'Tag'];
for (const component of components) {
  await preloader.preloadNodeDesign(nodeId, fileKey);
}
```

### 3. 增量更新
- 只在设计变更时重新读取
- 使用版本控制跟踪设计变化

## 故障排除

### 问题：缓存未命中
**解决方案**：
1. 检查节点 ID 和文件 Key 是否正确
2. 确认 Figma 文件可访问
3. 清除缓存后重试

### 问题：设计信息不完整
**解决方案**：
1. 使用 `get_design_context` 获取完整上下文
2. 检查映射系统是否包含该组件
3. 手动补充缺失的设计令牌

## 总结

通过以下优化，可以显著减少反复读取的需求：

1. ✅ 使用 `get_design_context` 一次性获取完整信息
2. ✅ 利用现有映射系统自动转换设计属性
3. ✅ 使用预读取脚本缓存设计信息
4. ✅ 遵循最佳实践减少 API 调用

这样可以将多次读取优化为单次读取 + 缓存复用。
