# MCP 组件识别工作流示例

本文档展示如何使用 MCP 工具链精准提取 Figma 组件规范。

## 示例 1: 提取 Tag 组件

### 步骤 1: 启动提取脚本

```bash
cd "/Users/3un/Desktop/vs code(quark)/knowledge-base"
./workflow/extract-component.sh 79:523 abc123 Tag
```

### 步骤 2: 分析提取结果

查看提取的文件：

```bash
# 查看设计上下文
cat ./component-extracts/Tag/design-context.json | jq '.code'

# 查看组件元数据
cat ./component-extracts/Tag/component-metadata.json | jq '.properties'

# 查看设计令牌
cat ./component-extracts/Tag/design-tokens.json
```

### 步骤 3: 更新组件规范

根据提取结果更新 `quark-component-specs.json`：

1. **变体维度**:
   - size: s, m
   - color: green, red, orange, yellow, primary, gold, government, black-light
   - type: weak, strong, number

2. **尺寸定义**:
   - Small (s): 高16px, 字号10px, 内边距6px
   - Medium (m): 高20px, 字号12px, 内边距8px

3. **颜色映射**:
   - Weak 金色: 背景 `rgba(255,183,0,0.1)` + 文字 `#c4823e`
   - Strong 金色: 背景 `#DCB470` + 文字 `#FFFFFF`

### 步骤 4: 验证组件规范

```bash
node workflow/validate-component.js Tag
```

### 步骤 5: 生成预览页面

```bash
# 启动预览服务器
cd "/Users/3un/Desktop/vs code(quark)/knowledge-base/examples"
node serve-preview.js

# 访问预览页面
# http://localhost:3001/tag-all-variations.html
```

## 示例 2: 提取 Picture 组件

### 步骤 1: 启动提取脚本

```bash
cd "/Users/3un/Desktop/vs code(quark)/knowledge-base"
./workflow/extract-component.sh 71:3617 abc123 Picture
```

### 步骤 2: 分析 Atlas 布局组件

查看提取的 React 代码：

```bash
cat ./component-extracts/Picture/design-context.json | jq '.code'
```

重点关注 Atlas 布局的实现：

```javascript
// 三图横向布局 (three-nowrap-image)
// 容器: 328px × 72px
// 图片1: left: 0, width: 108px, height: 72px
// 图片2: left: 110px, width: 108px, height: 72px
// 图片3: right: 0, width: 108px, height: 72px

// 九宫格布局 (nine-image)
// 容器: 328px × 328px
// 3×3 网格，每个格子 109.33px × 109.33px
```

### 步骤 3: 更新组件规范

根据提取结果更新 `quark-component-specs.json`：

1. **变体维度**:
   - aspectRatio: 1:1, 3:2, 3:4, 16:9, max, app, profile
   - size: xxs, xs, s, s2, m, m2, l, xl, xxl
   - layout: single, slide-image, two-image, three-image, six-image, nine-image, three-nowrap-image

2. **布局实现**:
   - 精确的 CSS 定位
   - 图片尺寸和位置
   - 阴影效果

### 步骤 4: 验证组件规范

```bash
node workflow/validate-component.js Image
```

### 步骤 5: 生成预览页面

```bash
# 访问预览页面
# http://localhost:3001/picture-all-variations.html
```

## 工作流检查清单

### 提取前准备
- [ ] 确定目标 Figma 节点 ID
- [ ] 确定 Figma 文件 Key
- [ ] 确定组件名称
- [ ] 备份现有组件规范

### 提取过程
- [ ] 运行提取脚本
- [ ] 等待所有步骤完成
- [ ] 检查提取文件完整性
- [ ] 分析设计上下文代码
- [ ] 提取变体定义
- [ ] 提取尺寸信息
- [ ] 提取布局实现

### 验证过程
- [ ] 运行验证脚本
- [ ] 检查变体组合数
- [ ] 验证尺寸精确性
- [ ] 检查设计令牌映射
- [ ] 修复验证错误

### 预览验证
- [ ] 生成预览页面
- [ ] 检查所有变体显示
- [ ] 验证布局实现
- [ ] 检查尺寸精确性
- [ ] 确认视觉效果

## 常见问题解决

### 问题 1: 提取脚本执行失败

**原因**: MCP 服务未启动或权限不足

**解决**:
```bash
# 检查 MCP 服务状态
# 重新启动 Claude Code
# 确认 Figma 连接正常
```

### 问题 2: 变体提取不完整

**原因**: 未分析所有组合或后代树

**解决**:
```bash
# 查看 component-metadata.json
cat ./component-extracts/[Component]/component-metadata.json | jq '.properties'

# 检查后代树结构
cat ./component-extracts/[Component]/component-metadata.json | jq '.children'
```

### 问题 3: 尺寸信息不精确

**原因**: 未读取元数据中的精确尺寸

**解决**:
```bash
# 查看设计上下文中的尺寸信息
cat ./component-extracts/[Component]/design-context.json | jq '.code' | grep -i "width\|height"
```

### 问题 4: 预览页面显示错误

**原因**: CSS 实现与 Figma 设计不一致

**解决**:
1. 对比 Figma 截图和预览页面
2. 检查 CSS 定位和尺寸
3. 验证设计令牌映射
4. 调整实现代码

## 自动化脚本

### 批量提取脚本

创建 `extract-all-components.sh`:

```bash
#!/bin/bash

# 批量提取所有组件

components=(
    "79:523:Tag"
    "71:3617:Picture"
    "node-id:Button"
    "node-id:Input"
    # 添加更多组件
)

for component in "${components[@]}"; do
    IFS=':' read -r node_id file_key component_name <<< "$component"
    echo "提取组件: $component_name"
    ./extract-component.sh "$node_id" "$file_key" "$component_name"
done
```

### 验证所有组件

创建 `validate-all-components.sh`:

```bash
#!/bin/bash

# 验证所有组件规范

components=("Tag" "Image" "Button" "Input" "Icon")

for component in "${components[@]}"; do
    echo "验证组件: $component"
    node validate-component.js "$component"
    echo ""
done
```

## 参考资源

- [MCP 工作流文档](../workflow/mcp-workflow.md)
- [组件规范示例](../design-system/quark-component-specs.json)
- [设计令牌](../design-system/quark-design-tokens.json)
- [预览指南](./PREVIEW_GUIDE.md)

---

**工作流版本**: v1.0
**最后更新**: 2026-04-02
