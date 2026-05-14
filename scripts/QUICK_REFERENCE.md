# Scripts 快速参考指南

## 常用命令

### 1. 更新设计令牌
```bash
export FIGMA_API_KEY=your_api_key
node scripts/core/update-design-tokens-from-figma.js
```

### 2. 导出设计系统数据
```bash
node scripts/core/figma_exporter.js
```

### 3. 组件匹配
```bash
node scripts/core/component_matcher.js
```

### 4. 验证设计和代码
```bash
node scripts/validation/design_validator.js
node scripts/validation/code_validator.js
```

## 文件夹说明

| 文件夹 | 用途 | 示例脚本 |
|--------|------|----------|
| `core/` | 日常开发核心工具 | 更新令牌、导出数据、组件生成 |
| `validation/` | 质量验证 | 设计验证、代码验证 |
| `figma-integration/` | Figma 集成 | Figma 工作流、写入操作 |
| `docs/` | 文档和指南 | 设置说明、使用教程 |
| `archive/` | 归档文件 | 测试代码、过时脚本 |

## 环境变量

- `FIGMA_API_KEY`: Figma API 密钥（用于 Figma 相关操作）

## 故障排除

### 问题：FIGMA_API_KEY 未设置
```bash
export FIGMA_API_KEY=your_figma_api_key_here
```

### 问题：脚本执行失败
1. 检查 Node.js 版本（需要 16+）
2. 检查依赖是否安装
3. 查看脚本文档获取详细说明

## 相关文档

- [完整脚本说明](README.md)
- [Figma 设置指南](figma-integration/FIGMA_SETUP_README.md)
- [设计令牌更新指南](docs/UPDATE_DESIGN_TOKENS.md)