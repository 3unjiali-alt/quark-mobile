# 夸克移动端设计令牌系统 - 完整指南

## 🎯 核心原则

**所有组件必须使用设计令牌系统，禁止硬编码样式值！**

## 📋 设计令牌定义

### 1. 颜色令牌 (Colors)

#### 语义颜色
| Token | 值 | 用途 |
|-------|-----|------|
| `--color-bg-primary` | `#FFFFFF` | 主背景色 |
| `--color-bg-secondary` | `#F8F8FA` | 次要背景色 |
| `--color-bg-tertiary` | `#F3F3F5` | 第三背景色 |
| `--color-bg-button` | `#F8F8FA` | 按钮背景色 |
| `--color-text-primary` | `#0F101E` | 主文本色 |
| `--color-text-secondary` | `#62697A` | 次要文本色 |
| `--color-text-inverse` | `#FFFFFF` | 反色文本 |
| `--color-brand-primary` | `#0D53FF` | 品牌主色 |
| `--color-brand-primary-hover` | `#0D53FF` | 品牌悬停色 |

### 2. 间距令牌 (Spacing)
| Token | 值 |
|-------|-----|
| `--spacing-0` | 0 |
| `--spacing-gap-xs` | 2px |
| `--spacing-gap-s` | 8px |
| `--spacing-gap-m` | 8px |
| `--spacing-gap-l` | 12px |
| `--spacing-gap-xl-s` | 16px |
| `--spacing-gap-xl` | 20px |
| `--spacing-gap-xxl` | 24px |

### 3. 圆角令牌 (Radius)
| Token | 值 |
|-------|-----|
| `--radius-none` | 0 |
| `--radius-xxs` | 4px |
| `--radius-xs` | 6px |
| `--radius-s` | 8px |
| `--radius-m` | 10px |
| `--radius-l` | 16px |
| `--radius-full` | 9999px |

### 4. 字体令牌 (Typography)
| Token | 值 |
|-------|-----|
| `--typography-body-m-fontFamily` | PingFang SC |
| `--typography-body-m-fontSize` | 14px |
| `--typography-body-m-lineHeight` | 22px |
| `--typography-body-m-fontWeight` | 600 |

### 5. 边框令牌 (Borders)
| Token | 值 |
|-------|-----|
| `--border-width-default` | 1px |
| `--border-color-default` | `var(--color-bg-tertiary)` |

## 🎨 组件令牌使用

### Gray Button Group 组件

#### CSS 变量使用
```css
.gray-button-group {
  gap: var(--spacing-gap-m);
}

.gray-button {
  background-color: var(--color-bg-button);
  border-radius: var(--radius-xs);
}

.gray-button span {
  font-family: var(--typography-body-m-fontFamily);
  font-size: var(--typography-body-m-fontSize);
  line-height: var(--typography-body-m-lineHeight);
  font-weight: var(--typography-body-m-fontWeight);
  color: var(--color-text-primary);
}
```

#### React 使用
```typescript
const designTokens = {
  colors: {
    'color/bg/button': '#F8F8FA',
    'color/text/primary': '#0F101E',
  },
  spacing: {
    'spacing/gap-m': 8,
  },
  radius: {
    'radius/xs': 6,
  },
  typography: {
    'body-m': {
      fontFamily: 'PingFang SC',
      fontSize: 14,
      lineHeight: 22,
      fontWeight: 600,
    },
  },
};
```

### Tab 组件

#### CSS 变量使用
```css
.tab-component {
  gap: var(--spacing-0);
  border-bottom: var(--border-width-default) solid var(--color-bg-secondary);
}

.tab-item {
  font-family: var(--typography-body-m-fontFamily);
  font-size: var(--typography-body-m-fontSize);
  color: var(--color-text-secondary);
}

.tab-item.active {
  color: var(--color-brand-primary);
}

.tab-item.active::after {
  background-color: var(--color-brand-primary);
  border-radius: var(--radius-xxs);
}
```

## ✅ 检查清单

### 创建新组件时
- [ ] 检查设计令牌系统是否有对应的令牌
- [ ] 如果没有，先添加到 `quark-design-tokens.json`
- [ ] 在组件中使用设计令牌，禁止硬编码值
- [ ] 更新文档和回测页面

### 修改组件时
- [ ] 检查是否使用了硬编码值
- [ ] 如果有，替换为设计令牌
- [ ] 更新相关文档

### 验证方法
1. **运行检查脚本**
   ```bash
   node knowledge-base/scripts/check-design-tokens.js
   ```

2. **浏览器验证**
   - 打开回测页面
   - 按 F12 打开开发者工具
   - 检查元素是否使用 `var(--token-name)` 格式

3. **代码检查**
   ```bash
   # 检查 React 组件
   grep -n "designTokens\." knowledge-base/components/*.tsx
   
   # 检查 HTML 页面
   grep -n "var(--" knowledge-base/examples/*.html
   ```

## 📁 文件位置

- **设计令牌定义**: `knowledge-base/design-system/quark-design-tokens.json`
- **使用指南**: `knowledge-base/design-system/component-tokens-guide.md`
- **应用报告**: `knowledge-base/design-system/component-tokens-applied.md`
- **总结文档**: `knowledge-base/design-system/TOKENS_SUMMARY.md`
- **完整指南**: `knowledge-base/design-system/DESIGN_TOKENS_SYSTEM.md`
- **检查脚本**: `knowledge-base/scripts/check-design-tokens.js`
- **记忆文件**: `memory/design-tokens-memory.md`

## 🎉 验证结果

运行检查脚本确认所有组件都正确使用了设计令牌系统：

```
✅ Gray Button Group 组件
✅ Gray Button Group 测试页面
✅ 组件回测页面

🎉 所有组件都正确使用了设计令牌系统！
```

## ⚠️ 重要提醒

1. **禁止硬编码**: 所有样式必须通过设计令牌引用
2. **一致性**: 确保所有组件使用相同的令牌系统
3. **文档更新**: 修改组件时必须更新相关文档
4. **验证**: 每次修改后运行检查脚本验证

---

**设计令牌系统已完全实施并验证！** 🎉
