# 更新设计令牌指南

此文档说明如何从 Figma 设计系统更新设计令牌。

## 前提条件

1. **Figma API 密钥**
   - 访问 Figma 个人设置 → Account → Personal access tokens
   - 创建新的访问令牌
   - 设置环境变量：
     ```bash
     export FIGMA_API_KEY="your_figma_api_key_here"
     ```

2. **Figma 文件访问权限**
   - 确保对文件 `15jHUHJ7kliyerX4uIaGxo` (mobile) 有读取权限
   - 文件 URL: https://www.figma.com/design/15jHUHJ7kliyerX4uIaGxo/mobile

3. **Node.js 环境**
   - Node.js 16+ 版本
   - npm 或 yarn

## 更新步骤

### 方法一：使用更新脚本（推荐）

```bash
# 设置 API 密钥
export FIGMA_API_KEY="your_figma_api_key_here"

# 运行更新脚本
node scripts/update-design-tokens-from-figma.js
```

### 方法二：手动运行

```bash
# 1. 进入项目目录
cd /Users/3un/Desktop/vs\ code\(quark\)

# 2. 设置环境变量
export FIGMA_API_KEY="your_figma_api_key_here"

# 3. 运行脚本
node scripts/update-design-tokens-from-figma.js
```

### 方法三：创建快捷脚本

创建 `update-tokens.sh` 文件：

```bash
#!/bin/bash
# update-tokens.sh

export FIGMA_API_KEY="your_figma_api_key_here"
node scripts/update-design-tokens-from-figma.js
```

给予执行权限并运行：
```bash
chmod +x update-tokens.sh
./update-tokens.sh
```

## 脚本功能

更新脚本执行以下操作：

1. **连接 Figma API**
   - 验证 API 密钥
   - 访问指定 Figma 文件

2. **提取设计数据**
   - 获取文件信息
   - 提取样式（颜色、文本、效果）
   - 提取组件信息
   - 提取变量数据

3. **处理设计令牌**
   - 解析颜色系统
   - 解析字体系统
   - 解析间距系统
   - 解析圆角系统
   - 解析阴影系统
   - 解析响应式断点

4. **生成输出文件**
   - **JSON 文件**: `knowledge_base/quark-mobile-design-tokens.json`
   - **TypeScript 文件**: `styles/quark-design-tokens.ts`

5. **更新样式指南**
   - 样式指南页面自动使用新的设计令牌
   - 无需手动修改页面代码

## 输出文件说明

### 1. JSON 文件 (`quark-mobile-design-tokens.json`)
包含原始设计令牌数据，结构为：

```json
{
  "metadata": {
    "name": "quark-mobile-design-system",
    "version": "1.0.0",
    "description": "quark-mobile 设计系统令牌集合",
    "created": "2026-04-01",
    "updated": "2026-04-01T12:00:00.000Z",
    "figmaFile": "15jHUHJ7kliyerX4uIaGxo",
    "figmaFileName": "mobile",
    "prefix": "quark-"
  },
  "colors": {
    "primary": {
      "quark-colors-primary": "#0D53FF",
      "quark-colors-primary-hover": "#003AE6",
      "quark-colors-primary-active": "#0020CC"
    },
    // ... 更多颜色
  },
  "typography": {
    // 字体系统
  },
  "spacing": {
    // 间距系统
  },
  "radius": {
    // 圆角系统
  },
  "shadow": {
    // 阴影系统
  },
  "breakpoints": {
    // 响应式断点
  },
  "rawData": {
    // 原始 Figma 数据
  }
}
```

### 2. TypeScript 文件 (`quark-design-tokens.ts`)
包含类型安全的 TypeScript 模块，结构为：

```typescript
export const colors = {
  primary: '#0D53FF',
  primaryHover: '#003AE6',
  // ...
};

export const typography = {
  fontFamily: {
    primary: 'Alibaba Sans',
    // ...
  },
  // ...
};

export const spacing = {
  0: 0,
  1: 4,
  // ...
};

// 导出设计令牌集合
export const designTokens = {
  colors,
  typography,
  spacing,
  // ...
};

// 类型定义
export interface DesignTokens {
  colors: typeof colors;
  typography: typeof typography;
  // ...
}
```

## 自动更新配置

### 定期自动更新（Cron Job）

在 Linux/macOS 上设置定时任务：

```bash
# 编辑 crontab
crontab -e

# 添加每日凌晨更新任务
0 2 * * * export FIGMA_API_KEY="your_api_key" && cd /Users/3un/Desktop/vs\ code\(quark\) && node scripts/update-design-tokens-from-figma.js >> /tmp/design-tokens-update.log 2>&1
```

### Git Hook（提交前检查）

在 `.git/hooks/pre-commit` 中添加：

```bash
#!/bin/bash
# 检查设计令牌是否需要更新
LAST_UPDATE=$(stat -f%m knowledge_base/quark-mobile-design-tokens.json 2>/dev/null || echo 0)
NOW=$(date +%s)
DAYS_SINCE_UPDATE=$(( (NOW - LAST_UPDATE) / 86400 ))

if [ $DAYS_SINCE_UPDATE -gt 7 ]; then
  echo "⚠️  设计令牌已超过7天未更新"
  echo "建议运行: node scripts/update-design-tokens-from-figma.js"
  read -p "是否继续提交? (y/n): " -n 1 -r
  echo
  if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    exit 1
  fi
fi
```

## 故障排除

### 常见问题

1. **API 密钥无效**
   ```
   错误: 需要设置 FIGMA_API_KEY 环境变量
   ```
   解决方案：检查 API 密钥是否正确，确保有文件访问权限。

2. **网络连接问题**
   ```
   连接 Figma API 失败: ...
   ```
   解决方案：检查网络连接，确保可以访问 `api.figma.com`。

3. **文件权限不足**
   ```
   获取文件失败: ...
   ```
   解决方案：确保对 Figma 文件有读取权限。

4. **数据解析错误**
   ```
   解析响应失败: ...
   ```
   解决方案：检查 Figma API 响应格式，可能需要更新脚本。

### 调试模式

启用详细日志：

```bash
export DEBUG=true
node scripts/update-design-tokens-from-figma.js
```

### 手动验证

1. 验证 API 密钥：
   ```bash
   curl -H "X-Figma-Token: $FIGMA_API_KEY" "https://api.figma.com/v1/files/15jHUHJ7kliyerX4uIaGxo"
   ```

2. 检查输出文件：
   ```bash
   # 检查 JSON 文件
   ls -la knowledge_base/quark-mobile-design-tokens.json

   # 检查 TypeScript 文件
   ls -la styles/quark-design-tokens.ts
   ```

## 设计令牌版本管理

### 版本控制策略

1. **主版本号**：重大设计系统变更
2. **次版本号**：新增设计令牌
3. **修订号**：修复或优化

### 更新记录

每次更新应记录：

1. **更新时间**
2. **变更内容**
3. **影响范围**
4. **验证结果**

### 回滚操作

如果需要回滚到之前版本：

```bash
# 1. 恢复 JSON 文件
git checkout HEAD~1 -- knowledge_base/quark-mobile-design-tokens.json

# 2. 重新生成 TypeScript 文件
node scripts/generate-typescript-from-json.js
```

## 相关资源

- [Figma API 文档](https://www.figma.com/developers/api)
- [设计令牌规范](https://design-tokens.github.io/community-group/format/)
- [样式指南文档](./app/styleguide/README.md)

## 联系支持

如有问题，请联系：
- **设计系统团队**: quark-mobile@example.com
- **技术负责人**: tech@example.com
- **文档维护**: docs@example.com

---

**最后更新**: 2026-04-01  
**维护团队**: quark-mobile 设计系统团队