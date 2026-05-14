# 组件预览指南

## 🚀 快速访问

服务器正在运行，可以通过以下地址访问：

### Tag 组件预览页面
- **所有变体平铺预览** (推荐): http://localhost:3001/
- **完整预览页面**: http://localhost:3001/tag-preview.html
- **Figma 对比页面**: http://localhost:3001/figma-tag-comparison.html

### Picture 组件预览页面
- **所有变体平铺预览**: http://localhost:3001/picture-all-variations.html

## 📋 页面说明

### 1. tag-all-variations.html (默认首页)
- **功能**: 平铺展示所有标签变体
- **包含**:
  - Weak 类型 (8种颜色 × 2种尺寸 = 16种)
  - Strong 类型 (8种颜色 × 2种尺寸 = 16种)
  - Number 类型 (3种颜色 = 3种)
  - 尺寸对比 (2种)
- **总计**: 37种变体

### 2. tag-preview.html
- **功能**: 完整的组件预览和代码示例
- **包含**:
  - Weak/Strong 类型对比
  - 带图标标签
  - 设计令牌参考
  - HTML 代码示例

### 3. figma-tag-comparison.html
- **功能**: Figma 设计与项目实现对比
- **包含**:
  - 精确的样式对比
  - 设计规范详情
  - 令牌映射参考

## 🎨 设计规范

基于 Figma 节点 `79:523` 的设计规范：

### 颜色系统
- **Weak 金色**: 背景 `rgba(255,183,0,0.1)` + 文字 `#c4823e`
- **Strong 金色**: 背景 `#DCB470` + 文字 `#FFFFFF`

### 尺寸系统
- **Small (s)**: 高16px, 字号10px, 内边距6px
- **Medium (m)**: 高20px, 字号12px, 内边距8px

### 其他规范
- 字体: PingFang SC Semibold
- 圆角: 4px
- 间距: gap-xs (2px), gap-s (4px)

## 🔧 启动/停止服务器

### 启动服务器
```bash
cd "/Users/3un/Desktop/vs code(quark)/knowledge-base/examples"
node serve-preview.js
```

### 使用启动脚本
```bash
cd "/Users/3un/Desktop/vs code(quark)/knowledge-base/examples"
./start-preview.sh
```

### 停止服务器
按 `Ctrl+C` 或:
```bash
# 查找并停止进程
lsof -i :3001
kill <PID>
```

## 📁 文件结构

```
knowledge-base/examples/
├── tag-all-variations.html    # 所有变体平铺预览 (默认首页)
├── tag-preview.html           # Tag 完整预览页面
├── figma-tag-comparison.html  # Tag Figma 对比页面
├── picture-all-variations.html # Picture 所有变体平铺预览
├── serve-preview.js           # Node.js 服务器
├── start-preview.sh           # 启动脚本
└── PREVIEW_GUIDE.md           # 本指南
```

## 🐛 常见问题

### 端口被占用
如果端口 3001 被占用，可以修改 `serve-preview.js` 中的 `PORT` 变量。

### 页面无法访问
1. 确认服务器正在运行
2. 检查防火墙设置
3. 尝试使用 `http://127.0.0.1:3001` 而非 `localhost`

### 样式不显示
1. 清除浏览器缓存
2. 检查浏览器控制台是否有错误
3. 确认 CSS 文件正确加载
