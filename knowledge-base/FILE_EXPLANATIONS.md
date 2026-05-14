# knowledge-base 文件夹说明

## 根目录文件

### 文档文件
- **README.md** - 项目说明文档，介绍 knowledge-base 的结构和使用方法
- **QUICKSTART.md** - 快速开始指南，帮助用户快速上手
- **CHECKLIST.md** - 检查清单，确保所有步骤正确完成
- **PHASE2_SUMMARY.md** - 第二阶段总结文档

### 配置文件
- **package.json** - Node.js 项目配置文件，定义依赖和脚本
- **package-lock.json** - 锁定依赖版本

### 数据文件
- **design-tokens.json** - Quark Mobile 设计系统令牌集合（结构化版本）
- **layout-patterns.json** - 布局模式定义
- **validation-rules.json** - 验证规则配置

### Quark Mobile 设计规范核心文件

#### 📋 设计系统文档
- **quark-mobile-design-system.md** - **主要设计规范文档** (推荐阅读)
  - 包含完整的颜色、字体、间距、圆角、阴影系统
  - 组件规范（按钮、输入框、卡片、导航栏）
  - 布局模式和交互规范
  - Figma 到代码的映射关系
  - 使用示例和设计原则

#### 🗄️ 设计令牌数据
- **quark-mobile-design-tokens.json** - **结构化设计令牌数据**
  - 颜色系统（主色调、中性色、功能色）
  - 字体系统（字体家族、大小、权重、行高）
  - 间距系统（0-12级间距）
  - 圆角系统（sm-xl级别）
  - 阴影系统
  - 组件变体定义
  - 布局模式
  - 交互规范

#### 📦 组件规范
- **quark-mobile-components.md** - 组件详细规范文档
  - 按钮组件（变体、尺寸、状态）
  - 输入框组件（默认、聚焦、错误状态）
  - 卡片组件
  - 导航栏组件

#### 🔗 Figma 映射
- **quark-mobile-figma-mapping.md** - Figma 到代码的映射关系
  - 颜色映射表
  - 字体映射表
  - 组件映射表

#### 📊 向量化数据
- **quark-mobile-vectorization-guide.md** - 向量化指南
- **quark-mobile-vectors.json** - 向量化数据文件

## 子目录

### components/
组件规范和定义文件

### examples/
示例代码和用例

### mappings/
映射关系文件（Figma 到代码）

### node_modules/
Node.js 依赖包（自动生成）

### prompts/
AI 提示词模板

### schemas/
数据结构定义（JSON Schema）

### scripts/
工具脚本和自动化任务
