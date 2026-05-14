# 如何保证四个关键点的实现

本文档详细说明如何确保结构化数据、语义化映射、动态提示词和验证机制这四个关键点的实现。

## 1. 结构化数据：确保Token和组件规范的结构清晰

### 实施方法

#### 1.1 建立JSON Schema验证系统

**文件**: `design-system/schemas/design-tokens-schema.json` 和 `design-system/schemas/component-specs-schema.json`

**作用**:
- 定义严格的数据结构规范
- 自动验证数据完整性
- 确保所有数据符合预期格式

**验证流程**:
```javascript
// 1. 定义Schema
const schema = {
  "type": "object",
  "required": ["colors", "spacing", "typography"],
  "properties": { ... }
};

// 2. 使用Ajv验证器
const ajv = new Ajv();
const validate = ajv.compile(schema);
const valid = validate(data);

// 3. 处理验证结果
if (!valid) {
  console.log(validate.errors);
}
```

#### 1.2 创建验证脚本

**文件**: `design-system/scripts/validate-schemas.js`

**功能**:
- 自动加载所有Schema
- 验证设计Token文件
- 验证组件规范文件
- 生成详细验证报告

**使用方法**:
```bash
# 验证设计Token
node design-system/scripts/validate-schemas.js validate-tokens

# 验证组件规范
node design-system/scripts/validate-schemas.js validate-components
```

#### 1.3 设计Token结构规范

**分层结构**:
```json
{
  "colors": {
    "primitives": { /* 基础颜色 */ },
    "semantic": { /* 语义颜色 */ }
  },
  "spacing": { /* 间距系统 */ },
  "typography": { /* 字体系统 */ },
  "radius": { /* 圆角系统 */ }
}
```

**命名规范**:
- 原子Token: `category/name` (如 `blue/500`)
- 语义Token: `color/type/name` (如 `color/brand/primary`)
- 统一使用小写和斜杠分隔

#### 1.4 组件规范结构规范

**必需字段**:
- `component`: 组件名称
- `variants`: 变体定义
- `properties`: 组件属性
- `autoLayout`: 布局配置

**变体定义规范**:
```json
{
  "size": {
    "type": "enum",
    "values": ["XS", "S", "M", "L"],
    "default": "M"
  }
}
```

### 验证机制

1. **预提交验证**: 在添加新数据前验证Schema
2. **CI/CD集成**: 在流水线中运行验证脚本
3. **定期检查**: 定期验证现有数据的完整性

## 2. 语义化映射：建立准确的Figma到代码映射关系

### 实施方法

#### 2.1 建立映射字典

**文件**: `mappings/figma-to-code-mappings.json`

**映射类别**:
1. **节点类型映射**: Figma节点类型 → 代码元素
2. **Auto Layout映射**: Figma布局属性 → CSS属性
3. **属性映射**: Figma属性 → React/CSS属性
4. **组件映射**: Figma组件 → React组件
5. **样式Token映射**: Figma样式 → CSS变量

#### 2.2 创建映射解析器

**文件**: `scripts/mapping-parser.js`

**功能**:
- 解析Figma节点结构
- 应用映射规则
- 生成代码表示

**核心方法**:
```javascript
// 节点类型映射
mapNodeType(figmaNodeType, framework) {
  return this.mappings.nodeTypeMappings[figmaNodeType][framework];
}

// Auto Layout映射
mapAutoLayout(figmaAutoLayout) {
  const css = {};
  // 转换方向、对齐、间距等
  return css;
}

// 属性映射
mapProperties(figmaProperties, framework) {
  // 转换Figma属性到代码属性
}
```

#### 2.3 映射规则定义

**节点类型映射**:
```json
{
  "FRAME": {
    "react": { "component": "div", "props": { "className": "styles.container" } }
  }
}
```

**Auto Layout映射**:
```json
{
  "direction": {
    "HORIZONTAL": "flex-direction: row",
    "VERTICAL": "flex-direction: column"
  }
}
```

**属性映射**:
```json
{
  "figmaToReact": {
    "fill": "backgroundColor",
    "stroke": "borderColor"
  }
}
```

### 验证机制

1. **映射完整性检查**: 确保所有Figma类型都有映射
2. **双向验证**: Figma→代码和代码→Figma映射一致性
3. **测试用例**: 为每个映射创建测试用例

## 3. 动态提示词：根据用户需求动态注入相关规范

### 实施方法

#### 3.1 建立提示词引擎

**文件**: `scripts/prompt-engine.js`

**功能**:
- 分析用户需求
- 提取相关组件和模式
- 动态生成提示词
- 注入设计规范

#### 3.2 组件和模式提取

**提取逻辑**:
```javascript
extractRelevantComponents(userRequest) {
  const request = userRequest.toLowerCase();
  const relevantComponents = [];

  for (const [name, spec] of Object.entries(this.componentSpecs)) {
    const keywords = [name, ...this.getComponentKeywords(spec)];
    const matches = keywords.some(keyword => 
      request.includes(keyword.toLowerCase())
    );

    if (matches) {
      relevantComponents.push({ name, spec });
    }
  }

  return relevantComponents;
}
```

#### 3.3 提示词模板系统

**模板结构**:
```markdown
# 系统提示词

## 设计规范
{{designTokens}}

## 相关组件
{{components}}

## 用户需求
{{userRequest}}

## 输出要求
1. 使用Auto Layout构建布局
2. 应用正确的样式和组件变体
...
```

#### 3.4 动态上下文注入

**注入流程**:
1. **分析需求**: 提取关键词和意图
2. **选择组件**: 匹配相关组件规范
3. **选择模式**: 匹配相关布局模式
4. **生成提示**: 组合模板和上下文

### 验证机制

1. **提示词质量检查**: 确保提示词包含必要信息
2. **上下文完整性**: 验证所有相关规范都已注入
3. **用户反馈循环**: 根据生成结果优化提示词

## 4. 验证机制：确保生成的设计符合规范

### 实施方法

#### 4.1 建立验证器

**文件**: `scripts/design-validator.js`

**验证类别**:
1. **颜色验证**: 检查颜色使用是否符合规范
2. **间距验证**: 检查间距是否符合系统
3. **组件验证**: 检查组件变体和状态
4. **布局验证**: 检查Auto Layout属性

#### 4.2 验证规则定义

**颜色验证规则**:
```javascript
validateColor(colorValue) {
  // 检查是否为token引用
  if (colorValue.startsWith('color/')) {
    const tokenExists = this.designTokens.colors[colorValue];
    if (!tokenExists) {
      return { valid: false, error: "Token not found" };
    }
  }
  // 检查hex格式
  else if (colorValue.startsWith('#')) {
    const hexPattern = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
    if (!hexPattern.test(colorValue)) {
      return { valid: false, error: "Invalid hex format" };
    }
  }
  return { valid: true };
}
```

#### 4.3 完整验证工作流

**文件**: `scripts/validation-workflow.js`

**验证步骤**:
1. **Schema验证**: 检查数据结构
2. **设计验证**: 检查设计规范符合性
3. **组件验证**: 检查组件使用正确性
4. **整体评估**: 生成综合评分和报告

#### 4.4 验证报告生成

**报告内容**:
- 验证结果摘要
- 详细错误列表
- 修复建议
- 质量评分

### 验证机制

1. **实时验证**: 在设计生成过程中实时检查
2. **批量验证**: 对多个设计进行批量检查
3. **CI/CD集成**: 在流水线中自动验证
4. **人工审核**: 关键设计的人工审核环节

## 整体工作流程

### 完整的AI设计生成流程

```
1. 用户输入需求
   ↓
2. 提示词引擎分析需求
   ↓
3. 提取相关组件和规范
   ↓
4. 生成动态提示词
   ↓
5. AI生成设计草稿
   ↓
6. 验证器检查设计
   ↓
7. 如果验证失败，返回步骤5
   ↓
8. 映射器转换为代码
   ↓
9. 输出最终设计和代码
```

### 质量保证措施

1. **多层验证**: Schema → 设计 → 组件 → 整体
2. **反馈循环**: 根据验证结果优化生成过程
3. **持续学习**: 从验证结果中学习改进
4. **人工审核**: 关键节点的人工确认

## 实施检查清单

### 结构化数据
- [ ] 建立JSON Schema验证系统
- [ ] 创建验证脚本
- [ ] 定义数据结构规范
- [ ] 集成到CI/CD流程

### 语义化映射
- [ ] 建立映射字典
- [ ] 创建映射解析器
- [ ] 定义映射规则
- [ ] 测试映射准确性

### 动态提示词
- [ ] 建立提示词引擎
- [ ] 创建提取逻辑
- [ ] 定义提示词模板
- [ ] 测试提示词质量

### 验证机制
- [ ] 建立验证器
- [ ] 定义验证规则
- [ ] 创建验证工作流
- [ ] 集成验证到生成流程

## 总结

通过以上四个方面的系统化实施，可以确保：

1. **结构化数据**: 通过Schema验证保证数据清晰完整
2. **语义化映射**: 通过映射系统保证Figma到代码的准确转换
3. **动态提示词**: 通过提示词引擎保证规范的准确注入
4. **验证机制**: 通过多层验证保证生成设计符合规范

这套系统可以有效保证AI生成的设计符合设计规范，提高设计到代码的转换质量。
