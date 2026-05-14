# Figma 自动化同步指南

## 概述

本指南介绍如何使用 Figma MCP 工具实现设计到代码的自动化同步。

## 系统架构

```
┌─────────────────┐      ┌─────────────────┐      ┌─────────────────┐
│   Figma 设计稿   │ ──>  │  自动化同步脚本  │ ──>  │  代码组件库     │
└─────────────────┘      └─────────────────┘      └─────────────────┘
       ↑                        │                        │
       │                        │                        │
       └────────────────────────┴────────────────────────┘
                    双向同步机制
```

## 快速开始

### 1. 安装依赖

```bash
cd knowledge-base
npm install
```

### 2. 配置 Figma 文件

编辑 `scripts/auto-sync-figma.js` 中的配置：

```javascript
const config = {
  figma: {
    fileKey: '15jHUHJ7kliyerX4uIaGxo', // 你的 Figma 文件 Key
    components: {
      Tag: {
        nodeId: '95-497', // Tag 组件的节点 ID
        name: 'Tag'
      }
      // 可以添加更多组件
    }
  }
};
```

### 3. 运行同步

#### 同步单个组件

```bash
# 同步 Tag 组件
npm run sync:tag

# 或直接使用脚本
node scripts/auto-sync-figma.js Tag
```

#### 同步所有组件

```bash
# 创建同步脚本
node scripts/auto-sync-figma.js Tag
# 可以扩展为批量同步
```

## 工作流程

### 1. 设计变更

设计师在 Figma 中修改组件样式（如颜色、间距、圆角等）。

### 2. 自动同步

运行同步脚本，系统会：

1. **获取设计信息**：从 Figma API 获取组件的最新设计属性
2. **提取设计属性**：解析颜色、间距、字体、布局等信息
3. **更新设计令牌**：自动更新 `quark-design-tokens.json`
4. **更新组件规范**：自动更新 `quark-component-specs.json`
5. **生成组件代码**：根据新规范生成/更新组件代码
6. **验证同步结果**：检查文件是否正确更新

### 3. 代码审查

开发人员审查自动生成的代码变更，确保符合项目规范。

## 配置说明

### Figma 配置

```javascript
figma: {
  fileKey: 'your-figma-file-key',  // Figma 文件 Key
  components: {
    ComponentName: {
      nodeId: 'node-id',           // 组件节点 ID
      name: 'ComponentName'        // 组件名称
    }
  }
}
```

**如何获取 Figma 文件 Key 和节点 ID：**

1. 打开 Figma 设计文件
2. 从 URL 中提取文件 Key：`https://www.figma.com/design/{fileKey}/...`
3. 选中组件，从右侧面板获取节点 ID

### 同步配置

```javascript
sync: {
  autoCommit: false,  // 是否自动提交到 Git
  backup: true        // 是否备份原文件
}
```

## 文件结构

```
knowledge-base/
├── scripts/
│   ├── auto-sync-figma.js      # 主同步脚本
│   └── mcp-tools.js            # MCP 工具封装
├── templates/
│   └── component-template.tsx  # 组件模板
├── design-system/
│   ├── quark-design-tokens.json    # 设计令牌
│   └── quark-component-specs.json  # 组件规范
├── components/
│   └── Tag.tsx                # 组件代码
└── backups/                   # 备份文件目录
```

## 使用示例

### 示例 1：同步 Tag 组件

```bash
# 运行同步
npm run sync:tag

# 输出示例
🔄 开始同步组件: Tag
📋 获取 Figma 设计信息...
🔧 提取设计属性...
📦 备份文件已创建: backups/Tag-2024-01-01T12-00-00-000Z*
🎨 更新设计令牌...
✅ 设计令牌已更新: design-system/quark-design-tokens.json
📐 更新组件规范...
✅ 组件规范已更新: design-system/quark-component-specs.json
💻 生成组件代码...
✅ 组件代码已生成: components/Tag.tsx
✅ 验证通过: 3/3 检查项
🎉 组件 Tag 同步完成！
```

### 示例 2：批量同步多个组件

```javascript
// 创建批量同步脚本
const { syncMultipleComponents } = require('./scripts/mcp-tools');

const components = [
  { name: 'Tag', nodeId: '95-497', fileKey: '15jHUHJ7kliyerX4uIaGxo' },
  { name: 'Button', nodeId: '100-500', fileKey: '15jHUHJ7kliyerX4uIaGxo' }
];

syncMultipleComponents(components).then(results => {
  console.log('同步结果:', results);
});
```

## 高级功能

### 1. 监听 Figma 变更

```javascript
const { startPolling } = require('./scripts/mcp-tools');

// 开始轮询监听
startPolling('15jHUHJ7kliyerX4uIaGxo', 60000); // 每分钟检查一次
```

### 2. 自定义组件模板

编辑 `templates/component-template.tsx` 来定制生成的组件代码结构。

### 3. 备份和恢复

系统会自动备份变更前的文件到 `backups/` 目录。

恢复备份：
```bash
# 查看备份文件
ls backups/

# 恢复特定备份
cp backups/Tag-2024-01-01T12-00-00-000Z-Tokens.json design-system/quark-design-tokens.json
```

## 故障排除

### 常见问题

1. **MCP 工具调用失败**
   - 检查 Figma API Token 是否有效
   - 确认 Figma MCP 服务器是否运行

2. **文件权限错误**
   - 检查文件读写权限
   - 确认备份目录可写

3. **同步结果不正确**
   - 检查 Figma 节点 ID 是否正确
   - 确认设计属性提取逻辑

### 调试模式

在脚本中添加调试日志：
```javascript
// 在 auto-sync-figma.js 中
console.log('设计属性:', JSON.stringify(designProps, null, 2));
```

## 最佳实践

1. **定期同步**：建议每天或每次设计变更后运行同步
2. **代码审查**：自动生成的代码需要人工审查
3. **版本控制**：使用 Git 跟踪设计令牌和组件代码的变更
4. **备份策略**：重要变更前手动备份

## 扩展功能

### 1. 集成到 CI/CD

在 GitHub Actions 或 GitLab CI 中添加同步步骤：

```yaml
# .github/workflows/sync-figma.yml
name: Sync Figma Design
on:
  schedule:
    - cron: '0 9 * * 1-5'  # 工作日每天上午9点
  workflow_dispatch:  # 手动触发

jobs:
  sync:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Sync Figma Design
        run: |
          cd knowledge-base
          npm run sync:tag
      - name: Commit Changes
        run: |
          git add .
          git commit -m "chore: sync Figma design updates" || exit 0
          git push
```

### 2. 通知机制

添加 Slack/邮件通知：

```javascript
// 在同步完成后发送通知
function sendNotification(result) {
  const webhookUrl = process.env.SLACK_WEBHOOK_URL;
  
  if (result.success) {
    // 发送成功通知
  } else {
    // 发送失败通知
  }
}
```

## 总结

通过 Figma MCP 工具的自动化同步方案，可以实现：

- ✅ 设计到代码的自动同步
- ✅ 设计令牌的自动更新
- ✅ 组件规范的自动维护
- ✅ 备份和恢复机制
- ✅ 可扩展的架构

这样可以大大减少手动操作，提高设计和开发的协作效率。