# Scripts 文件夹说明

本文件夹包含 Quark Mobile 项目的各种脚本工具，已按功能分类整理。

## 文件夹结构

```
scripts/
├── core/                    # 核心功能脚本
│   ├── update-design-tokens-from-figma.js  # 从 Figma 更新设计令牌
│   ├── figma_exporter.js    # 设计系统数据导出工具
│   ├── component_matcher.js # 组件匹配工具
│   ├── figma_to_react_mapper.js # Figma 到 React 映射
│   ├── style_converter.js   # 样式转换器
│   ├── react_component_generator.js # React 组件生成器
│   └── design_to_code_pipeline.js # 设计转代码流程
│
├── validation/              # 验证工具
│   ├── design_validator.js  # 设计验证器
│   ├── code_validator.js    # 代码验证器
│   └── validation_pipeline.js # 验证流程
│
├── figma-integration/       # Figma 集成相关
│   ├── official_figma_workflow.js # 官方 Figma 工作流
│   ├── official_figma_write.js    # 官方 Figma 写入
│   └── FIGMA_SETUP_README.md      # Figma 设置指南
│
├── docs/                    # 文档和说明
│   ├── UPDATE_DESIGN_TOKENS.md    # 设计令牌更新指南
│   ├── 官方Figma写入解决方案.md    # Figma 写入方案
│   └── 其他文档...
│
├── archive/                 # 归档文件（测试/废弃）
│   └── 测试文件和过时脚本...
│
└── README.md               # 本文件
```

## 使用说明

### 1. 更新设计令牌
```bash
# 设置 Figma API 密钥
export FIGMA_API_KEY=your_figma_api_key

# 运行更新脚本
node scripts/core/update-design-tokens-from-figma.js
```

### 2. Figma 集成
参考 `figma-integration/FIGMA_SETUP_README.md` 设置 Figma MCP 环境。

### 3. 验证工具
```bash
# 验证设计
node scripts/validation/design_validator.js

# 验证代码
node scripts/validation/code_validator.js
```

## 注意事项

- **核心脚本**：日常开发中使用的主要工具
- **验证工具**：确保设计和代码质量
- **Figma 集成**：Figma 相关的工作流和工具
- **归档文件**：测试代码和过时脚本，仅供参考

## 环境要求

- Node.js 16+
- Figma API 密钥（用于 Figma 相关脚本）
- 访问 Quark Mobile 项目权限