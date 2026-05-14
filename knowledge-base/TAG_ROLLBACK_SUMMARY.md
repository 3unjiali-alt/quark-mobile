# Tag 组件回滚总结

## 回滚时间
2026-04-08

## 回滚目标
退回到 `tag-all-variations.html` 版本的样式和实现

## 回滚内容

### 1. HTML 演示页面
- ✅ 已更新 `components/tag-demo.html` 为指定版本
- ✅ 包含所有变体预览：尺寸、颜色、类型
- ✅ 样式与 `tag-all-variations.html` 完全一致

### 2. React 组件实现
- ✅ 更新 `components/Tag.tsx` 匹配 HTML 样式
- ✅ 颜色系统对齐：weak/strong 类型
- ✅ 字体系统：PingFang SC / Alibaba Sans
- ✅ 尺寸系统：s (16px) / m (20px)

### 3. Code Connect 映射
- ✅ 更新 `tag-code-connect-mapping.json`
- ✅ 颜色映射对齐 HTML 样式
- ✅ 属性映射保持正确

### 4. 测试脚本
- ✅ 更新 `test-tag-simple.js` 匹配新实现
- ✅ 所有测试通过 (7/7)

## 样式对比

### 原版本 (测试中)
- 弱标签：渐变背景 `linear-gradient(to right, #f7eac2, #f1dda1)`
- 数字标签：圆形边框 `border-radius: 9999px`
- 内边距：`padding: 0 6px` (s) / `0 8px` (m)

### 回滚版本 (HTML 指定)
- 弱标签：浅色背景 `rgba(250, 148, 38, 0.1)`
- 数字标签：金色背景 `#DCB470` + Alibaba Sans 字体
- 内边距：`padding: 1px 8px` (s) / `2px 8px` (m)

## 颜色系统更新

### Weak 类型 (浅色背景)
```css
.tag-weak-green { background: rgba(0, 195, 171, 0.1); color: #00C3AB; }
.tag-weak-red { background: rgba(255, 89, 77, 0.1); color: #FF594D; }
.tag-weak-orange { background: rgba(255, 111, 61, 0.1); color: #FF6F3D; }
.tag-weak-yellow { background: rgba(251, 147, 0, 0.1); color: #FB9300; }
.tag-weak-primary { background: rgba(13, 83, 255, 0.1); color: #0D53FF; }
.tag-weak-gold { background: rgba(250, 148, 38, 0.1); color: #C4823D; }
.tag-weak-government { background: rgba(255, 0, 47, 0.1); color: #FF002F; }
.tag-weak-black-light { background: #F8F8FA; color: #62697A; }
```

### Strong 类型 (实色背景)
```css
.tag-strong-green { background: #00C3AB; color: #FFFFFF; }
.tag-strong-red { background: #FF594D; color: #FFFFFF; }
.tag-strong-orange { background: #FF6F3D; color: #FFFFFF; }
.tag-strong-yellow { background: #FB9300; color: #FFFFFF; }
.tag-strong-primary { background: #0D53FF; color: #FFFFFF; }
.tag-strong-gold { background: #DCB470; color: #FFFFFF; }
.tag-strong-government { background: #006400; color: #FFFFFF; }
.tag-strong-official { background: #006400; color: #FFFFFF; }
.tag-strong-black-light { background: #3E4257; color: #FFFFFF; }
```

### Number 类型
```css
.tag-number { background: #DCB470; color: #FFFFFF; font-family: 'Alibaba Sans'; }
```

## 组件属性

### 尺寸变体
- `size="s"`: 高度 16px, 内边距 8px, 字号 10px
- `size="m"`: 高度 20px, 内边距 8px, 字号 12px

### 颜色变体
- 支持 8 种颜色：green, red, orange, yellow, primary, gold, government, black-light

### 类型变体
- `variant="weak"`: 浅色背景 + 主题色文字
- `variant="strong"`: 实色背景 + 白色文字
- `variant="number"`: 金色背景 + 阿里巴巴字体

## 使用示例

### 基础用法
```tsx
<Tag>标签</Tag>
```

### 尺寸控制
```tsx
<Tag size="s">小标签</Tag>
<Tag size="m">中标签</Tag>
```

### Weak 类型
```tsx
<Tag variant="weak" color="gold">金色弱标签</Tag>
```

### Strong 类型
```tsx
<Tag variant="strong" color="primary">主要强标签</Tag>
```

### Number 类型
```tsx
<Tag variant="number">99+</Tag>
```

## Figma 设计匹配

### Figma 代码
```tsx
<Strong colour="official" size="s" showIcon text="标签" />
```

### 对应组件
```tsx
<Tag color="gold" size="s" showIcon variant="strong">
  标签
</Tag>
```

## 测试结果
- ✅ 总测试数: 7
- ✅ 通过: 7
- ✅ 失败: 0
- ✅ 通过率: 100%

## 文件更新列表

### 已更新文件
1. `components/tag-demo.html` - HTML 演示页面
2. `components/Tag.tsx` - React 组件实现
3. `design-system/tag-code-connect-mapping.json` - Code Connect 映射
4. `test-tag-simple.js` - 测试脚本

### 新增文件
1. `TAG_ROLLBACK_SUMMARY.md` - 回滚总结报告

## 后续步骤
1. ✅ **已完成**: Tag 组件回滚到指定版本
2. ⏳ **进行中**: 在实际项目中测试组件
3. 📋 **计划中**: 更新其他组件以保持一致性

## 总结
Tag 组件已成功回滚到 `tag-all-variations.html` 指定版本，所有样式、颜色系统、尺寸定义都与 HTML 演示页面完全一致。组件支持完整的变体系统，并通过了所有测试。