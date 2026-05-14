# 资讯结果页面设计规范

## 页面概述
- **页面名称**: 资讯列表 (Information List)
- **分辨率**: 375px (移动设备标准)
- **组件库**: Quark Mobile Design System
- **文件位置**: `knowledge-base/examples/information-result.html`

## 设计规格

### 1. 页面结构
```
┌─────────────────────────────┐
│  Header (48px)              │
│  - Back Button              │
│  - Title "资讯列表"         │
├─────────────────────────────┤
│  Content Area               │
│  - Info Card 1              │
│  - Info Card 2              │
│  - ...                      │
├─────────────────────────────┤
│  Footer                     │
└─────────────────────────────┘
```

### 2. 组件规范

#### 2.1 Header 组件
- **高度**: 48px
- **背景色**: #FFFFFF
- **边框**: 1px solid #E5E5E5 (底部)
- **内边距**: 12px 16px
- **标题**: 18px, 600字重, 居中对齐
- **返回按钮**: 24x24px, 圆形, 背景色 #F0F0F0

#### 2.2 Info Card 组件
- **背景色**: #FFFFFF
- **圆角**: 12px
- **内边距**: 12px
- **外边距底部**: 12px
- **阴影**: 0 1px 3px rgba(0, 0, 0, 0.05)
- **布局**: Flexbox, 横向排列
- **间距**: 12px (图片与内容之间)

**子组件**:
- **图片区域**: 105x66px (3:2比例, size-m), 圆角 8px, object-fit: cover
- **标题**: 16px, 500字重, 行高24px, 2行限制, 省略号
- **元信息**: 12px, 行高16px, #62697A, 包含时间和阅读量
- **标签区域**: Flexbox, 间距 4px, 自动换行

#### 2.3 Tag 组件 (Quark 规范)
- **高度**: 18px (小尺寸)
- **内边距**: 0 6px
- **圆角**: 4px
- **字体**: PingFang SC, 10px, 600字重
- **行高**: 14px

**颜色变体**:
- **Weak Primary**: 背景 rgba(13, 83, 255, 0.1), 文字 #0D53FF
- **Weak Orange**: 背景 rgba(255, 111, 61, 0.1), 文字 #FF6F3D
- **Weak Green**: 背景 rgba(0, 195, 171, 0.1), 文字 #00C3AB

### 3. 颜色系统
| 用途 | 颜色值 | CSS 变量 |
|------|--------|----------|
| 主色 | #0D53FF | --color-primary |
| 橙色 | #FF6F3D | --color-orange |
| 绿色 | #00C3AB | --color-green |
| 背景 | #F5F5F5 | --color-bg |
| 文字主色 | #0F101E | --color-text-primary |
| 文字次色 | #999999 | --color-text-secondary |

### 4. 间距系统 (Quark Tokens)
| 名称 | 值 | 用途 |
|------|----|------|
| spacing/gap-xs | 2px | 最小间距 |
| spacing/gap-s | 4px | 标签间距 |
| spacing/gap-m | 8px | 小间距 |
| spacing/gap-l | 12px | 卡片内边距 |
| spacing/gap-xl-s | 16px | 页面边距 |
| spacing/gap-xl | 20px | 大间距 |

### 5. 字体系统 (Quark Tokens)
| 类型 | Token | 字号 | 行高 | 用途 |
|------|-------|------|------|------|
| Title Card | typography/title-card | 18px | 26px | 页面标题 |
| Title List | typography/title-list | 16px | 24px | 卡片标题 |
| Body S | typography/body-s | 12px | 16px | 元信息 |
| Title Tag | typography/title-tag | 10px | 14px | 标签文字 |

## 交互规范

### 1. 点击反馈
- 卡片点击时背景色变为 #F8F8FA
- 150ms 后恢复原色
- 显示 Toast 提示

### 2. Toast 提示
- 位置: 底部 80px, 居中
- 背景: rgba(0, 0, 0, 0.8)
- 圆角: 20px
- 动画: 2s 淡入淡出

## 实现示例

### HTML 结构
```html
<article class="info-card">
    <div class="card-image">
        <img src="image-url" alt="描述">
    </div>
    <div class="card-content">
        <h2 class="card-title">标题文字</h2>
        <div class="card-meta">
            <span>2小时前</span>
            <span>1.2万阅读</span>
        </div>
        <div class="card-tags">
            <span class="tag tag-weak-primary">标签</span>
        </div>
    </div>
</article>
```

### CSS 样式
```css
.info-card {
    background: #FFFFFF;
    border-radius: 12px;
    padding: 12px;
    margin-bottom: 12px;
    display: flex;
    gap: 12px;
}
```

## 浏览器兼容性
- Chrome 90+
- Safari 14+
- Firefox 88+
- Edge 90+

## 响应式说明
本页面固定宽度为 375px，模拟移动设备显示效果。在实际项目中，可使用媒体查询适配不同屏幕尺寸。

## 文件清单
- `information-result.html` - 主页面文件 (纯 Quark 组件实现)
- `information-result-spec.md` - 设计规范文档
