# quark-mobile 设计规范向量化指南

## 概述
本文档说明如何将 quark-mobile 设计规范向量化，以便 AI 能够通过向量搜索和语义理解来生成符合规范的设计。

**版本**: 1.0.0
**向量化目标**: 支持语义搜索、相似度匹配、智能推荐

---

## 1. 向量化策略

### 1.1 向量化层次

```
设计规范
├── 颜色系统 (Color System)
│   ├── 主色调 (Primary Colors)
│   ├── 中性色 (Neutral Colors)
│   └── 功能色 (Functional Colors)
├── 字体系统 (Typography System)
│   ├── 字体家族 (Font Family)
│   ├── 字体大小 (Font Size)
│   └── 字体权重 (Font Weight)
├── 间距系统 (Spacing System)
│   ├── 紧凑间距 (Compact)
│   ├── 默认间距 (Default)
│   └── 宽松间距 (Loose)
├── 组件系统 (Component System)
│   ├── 按钮组件 (Button)
│   ├── 输入框组件 (Input)
│   └── 卡片组件 (Card)
└── 布局系统 (Layout System)
    ├── 网格系统 (Grid)
    └── 布局模式 (Layout Patterns)
```

### 1.2 向量化方法

#### 方法 1: 关键词向量化
- 提取设计规范中的关键词
- 建立关键词到设计令牌的映射
- 支持精确匹配和模糊匹配

#### 方法 2: 语义向量化
- 使用嵌入模型 (Embedding Model) 将文本转换为向量
- 支持语义相似度计算
- 支持自然语言查询

#### 方法 3: 结构化向量化
- 将 JSON 结构转换为向量表示
- 支持属性级匹配
- 支持组合查询

---

## 2. 颜色系统向量化

### 2.1 颜色关键词映射

```json
{
  "color/brand/primary": {
    "keywords": ["主要", "主色", "primary", "蓝色", "blue", "按钮", "强调"],
    "description": "主要品牌颜色，用于按钮、链接等重要元素",
    "usage": ["按钮背景", "链接颜色", "强调文本"],
    "vector": [0.1, 0.2, 0.3, ...] // 嵌入向量
  },
  "color/status/error": {
    "keywords": ["错误", "危险", "失败", "error", "red", "删除"],
    "description": "错误状态颜色，用于错误提示、删除操作",
    "usage": ["错误提示", "删除按钮", "警告"],
    "vector": [0.4, 0.5, 0.6, ...]
  }
}
```

### 2.2 颜色语义向量

```javascript
// 颜色语义描述
const colorSemanticDescriptions = {
  primary: "主要品牌颜色，用于重要的交互元素，如按钮、链接等",
  neutral: "中性颜色，用于背景、边框、文字等基础元素",
  success: "成功状态颜色，用于成功提示、确认操作",
  warning: "警告状态颜色，用于警告提示、需要注意的操作",
  error: "错误状态颜色，用于错误提示、删除操作"
};

// 生成语义向量
function generateColorVector(colorToken, description) {
  // 使用嵌入模型生成向量
  const embedding = await getEmbedding(description);
  return {
    token: colorToken,
    vector: embedding,
    description: description
  };
}
```

---

## 3. 字体系统向量化

### 3.1 字体关键词映射

```json
{
  "typography/number-max": {
    "keywords": ["标题", "大标题", "heading", "h1", "32px", "主要标题"],
    "description": "最大字体大小，用于页面主标题",
    "usage": ["页面标题", "大标题"],
    "vector": [0.7, 0.8, 0.9, ...]
  },
  "typography/body-m": {
    "keywords": ["正文", "默认", "body", "14px", "普通文字"],
    "description": "默认字体大小，用于正文内容",
    "usage": ["正文内容", "描述文字"],
    "vector": [1.0, 1.1, 1.2, ...]
  }
}
```

### 3.2 字体语义向量

```javascript
// 字体语义描述
const typographySemanticDescriptions = {
  heading: "用于标题文字，需要突出显示，通常使用较大字体和较粗字重",
  body: "用于正文内容，需要良好的可读性，通常使用中等字体大小",
  caption: "用于辅助文字，如标签、说明等，通常使用较小字体"
};

// 生成字体向量
function generateTypographyVector(fontToken, description) {
  const embedding = await getEmbedding(description);
  return {
    token: fontToken,
    vector: embedding,
    description: description
  };
}
```

---

## 4. 间距系统向量化

### 4.1 间距关键词映射

```json
{
  "spacing/gap-m": {
    "keywords": ["小间距", "紧凑", "8px", "small", "tight"],
    "description": "小间距，用于紧密排列的元素",
    "usage": ["图标间距", "标签间距"],
    "vector": [1.3, 1.4, 1.5, ...]
  },
  "spacing/gap-xl-s": {
    "keywords": ["默认间距", "标准", "16px", "default", "normal"],
    "description": "默认间距，用于标准排列的元素",
    "usage": ["卡片内边距", "按钮间距"],
    "vector": [1.6, 1.7, 1.8, ...]
  }
}
```

### 4.2 间距语义向量

```javascript
// 间距语义描述
const spacingSemanticDescriptions = {
  compact: "紧凑间距，用于密集排列的元素，如图标、标签等",
  default: "默认间距，用于标准排列的元素，如卡片、按钮等",
  loose: "宽松间距，用于需要呼吸空间的元素，如大标题、段落等"
};

// 生成间距向量
function generateSpacingVector(spacingToken, description) {
  const embedding = await getEmbedding(description);
  return {
    token: spacingToken,
    vector: embedding,
    description: description
  };
}
```

---

## 5. 组件系统向量化

### 5.1 组件关键词映射

```json
{
  "button/primary": {
    "keywords": ["主要按钮", "primary button", "确认", "提交", "主要操作"],
    "description": "主要按钮，用于重要的确认操作，如提交表单、确认删除等",
    "usage": ["表单提交", "确认操作", "主要交互"],
    "variants": ["Primary", "Weak", "Default"],
    "sizes": ["XS", "S", "M", "L"],
    "vector": [1.9, 2.0, 2.1, ...]
  },
  "input/default": {
    "keywords": ["输入框", "文本框", "input", "field", "表单"],
    "description": "默认输入框，用于用户输入文本内容",
    "usage": ["表单输入", "搜索框", "文本编辑"],
    "variants": ["Line", "Gray-bg"],
    "sizes": ["S", "M", "L"],
    "vector": [2.2, 2.3, 2.4, ...]
  }
}
```

### 5.2 组件语义向量

```javascript
// 组件语义描述
const componentSemanticDescriptions = {
  button: "用于触发操作的交互元素，支持多种样式变体和尺寸",
  input: "用于用户输入文本内容的表单元素，支持多种状态",
  card: "用于承载内容的容器元素，支持阴影和圆角"
};

// 生成组件向量
function generateComponentVector(componentToken, description) {
  const embedding = await getEmbedding(description);
  return {
    token: componentToken,
    vector: embedding,
    description: description
  };
}
```

---

## 6. 布局系统向量化

### 6.1 布局关键词映射

```json
{
  "horizontal-layout": {
    "keywords": ["水平布局", "横向排列", "flex row", "水平对齐"],
    "description": "水平布局，元素横向排列，适用于导航栏、工具栏等",
    "usage": ["导航栏", "工具栏", "按钮组"],
    "css": {
      "display": "flex",
      "flexDirection": "row",
      "alignItems": "center"
    },
    "vector": [2.5, 2.6, 2.7, ...]
  },
  "vertical-layout": {
    "keywords": ["垂直布局", "纵向排列", "flex column", "垂直对齐"],
    "description": "垂直布局，元素纵向排列，适用于表单、列表等",
    "usage": ["表单", "列表", "卡片堆叠"],
    "css": {
      "display": "flex",
      "flexDirection": "column",
      "alignItems": "flex-start"
    },
    "vector": [2.8, 2.9, 3.0, ...]
  }
}
```

### 6.2 布局语义向量

```javascript
// 布局语义描述
const layoutSemanticDescriptions = {
  horizontal: "水平布局，元素横向排列，适用于需要并排显示的场景",
  vertical: "垂直布局，元素纵向排列，适用于需要堆叠显示的场景",
  grid: "网格布局，元素按网格排列，适用于列表、图库等"
};

// 生成布局向量
function generateLayoutVector(layoutType, description) {
  const embedding = await getEmbedding(description);
  return {
    type: layoutType,
    vector: embedding,
    description: description
  };
}
```

---

## 7. 向量化存储结构

### 7.1 向量数据库结构

```json
{
  "vectors": {
    "colors": [
      {
        "id": "color-primary",
        "token": "color/brand/primary",
        "vector": [0.1, 0.2, 0.3, ...],
        "metadata": {
          "type": "color",
          "category": "primary",
          "hex": "#0D53FF",
          "keywords": ["主要", "主色", "primary"]
        }
      }
    ],
    "typography": [
      {
        "id": "typography-heading",
        "token": "typography/number-max",
        "vector": [0.7, 0.8, 0.9, ...],
        "metadata": {
          "type": "typography",
          "category": "heading",
          "size": 32,
          "keywords": ["标题", "大标题", "heading"]
        }
      }
    ],
    "components": [
      {
        "id": "component-button",
        "token": "button/primary",
        "vector": [1.9, 2.0, 2.1, ...],
        "metadata": {
          "type": "component",
          "category": "button",
          "variant": "primary",
          "keywords": ["主要按钮", "primary button"]
        }
      }
    ]
  }
}
```

### 7.2 向量索引结构

```javascript
// 向量索引配置
const vectorIndexConfig = {
  indexName: "quark-mobile-design-system",
  dimensions: 768, // 嵌入向量维度
  metric: "cosine", // 相似度度量
  metadataFields: [
    "type",      // 类型: color, typography, component, layout
    "category",  // 类别: primary, heading, button, etc.
    "token",     // 设计令牌
    "keywords"   // 关键词列表
  ]
};
```

---

## 8. 语义搜索实现

### 8.1 搜索查询处理

```javascript
// 自然语言查询处理
async function processSearchQuery(query) {
  // 1. 生成查询向量
  const queryVector = await getEmbedding(query);
  
  // 2. 向量相似度搜索
  const results = await vectorSearch(queryVector, {
    topK: 10,
    filter: {
      type: "component" // 可选过滤条件
    }
  });
  
  // 3. 结果排序和过滤
  const rankedResults = rankResults(results, query);
  
  return rankedResults;
}

// 示例查询
const queries = [
  "主要按钮样式",
  "蓝色的按钮",
  "大标题字体",
  "水平布局的导航栏",
  "错误状态的输入框"
];
```

### 8.2 相似度匹配算法

```javascript
// 余弦相似度计算
function cosineSimilarity(vectorA, vectorB) {
  const dotProduct = vectorA.reduce((sum, a, i) => sum + a * vectorB[i], 0);
  const magnitudeA = Math.sqrt(vectorA.reduce((sum, a) => sum + a * a, 0));
  const magnitudeB = Math.sqrt(vectorB.reduce((sum, b) => sum + b * b, 0));
  return dotProduct / (magnitudeA * magnitudeB);
}

// 结果排序
function rankResults(results, query) {
  return results
    .map(result => ({
      ...result,
      score: cosineSimilarity(queryVector, result.vector)
    }))
    .sort((a, b) => b.score - a.score)
    .filter(result => result.score > 0.7); // 相似度阈值
}
```

---

## 9. AI 提示词集成

### 9.1 设计规范注入

```markdown
# 系统提示词

你是一个专业的 UI 设计师，精通 quark-mobile 设计系统。

## 设计规范
{{design_tokens}}

## 组件库
{{component_specs}}

## 布局模式
{{layout_patterns}}

## 用户需求
{{user_request}}

## 输出要求
1. 使用 quark-mobile 设计令牌
2. 遵循组件规范和变体
3. 应用正确的间距和对齐规则
4. 生成符合规范的 Figma 设计或代码
```

### 9.2 向量搜索集成

```javascript
// 设计规范注入函数
async function injectDesignSpecs(userQuery) {
  // 1. 向量搜索相关设计规范
  const relevantSpecs = await vectorSearch(userQuery);
  
  // 2. 提取设计令牌
  const designTokens = extractTokens(relevantSpecs);
  
  // 3. 提取组件规范
  const componentSpecs = extractComponentSpecs(relevantSpecs);
  
  // 4. 提取布局模式
  const layoutPatterns = extractLayoutPatterns(relevantSpecs);
  
  return {
    designTokens,
    componentSpecs,
    layoutPatterns
  };
}
```

---

## 10. 向量化验证

### 10.1 验证指标

| 指标 | 说明 | 目标值 |
|------|------|--------|
| 搜索准确率 | 正确结果在前3名的比例 | > 90% |
| 搜索召回率 | 相关结果被检索到的比例 | > 85% |
| 响应时间 | 搜索查询的平均响应时间 | < 100ms |
| 向量质量 | 向量表示的语义准确性 | > 0.8 |

### 10.2 验证测试

```javascript
// 测试用例
const testCases = [
  {
    query: "主要按钮",
    expected: "button/primary",
    category: "component"
  },
  {
    query: "蓝色的颜色",
    expected: "color/brand/primary",
    category: "color"
  },
  {
    query: "大标题字体",
    expected: "typography/number-max",
    category: "typography"
  }
];

// 验证函数
async function validateVectorization(testCases) {
  const results = [];
  
  for (const testCase of testCases) {
    const searchResults = await processSearchQuery(testCase.query);
    const isCorrect = searchResults[0].token === testCase.expected;
    
    results.push({
      query: testCase.query,
      expected: testCase.expected,
      actual: searchResults[0].token,
      correct: isCorrect,
      score: searchResults[0].score
    });
  }
  
  return results;
}
```

---

## 11. 维护和更新

### 11.1 向量更新策略

```javascript
// 设计规范变更检测
function detectDesignChanges(oldSpecs, newSpecs) {
  const changes = {
    added: [],
    modified: [],
    removed: []
  };
  
  // 比较新旧规范
  // ...
  
  return changes;
}

// 向量更新函数
async function updateVectors(changes) {
  for (const added of changes.added) {
    const vector = await generateVector(added);
    await storeVector(vector);
  }
  
  for (const modified of changes.modified) {
    const vector = await generateVector(modified);
    await updateVector(modified.token, vector);
  }
  
  for (const removed of changes.removed) {
    await deleteVector(removed.token);
  }
}
```

### 11.2 版本控制

```json
{
  "version": "1.0.0",
  "vectors": {
    "count": 150,
    "lastUpdated": "2026-04-01T00:00:00Z"
  },
  "changes": [
    {
      "version": "1.0.0",
      "date": "2026-04-01",
      "description": "初始向量化版本"
    }
  ]
}
```

---

## 12. 版本历史

| 版本 | 日期 | 说明 |
|------|------|------|
| 1.0.0 | 2026-04-01 | 初始向量化指南 |

---

**文档维护**: quark-mobile 团队
**最后更新**: 2026-04-01