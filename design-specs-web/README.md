# Quark Mobile 设计规范实时展示系统

这是一个实时展示 Quark Mobile 设计规范的 Web 应用，支持自动更新和实时同步。

## 功能特性

- **实时监控**: 自动监控 `knowledge-base` 目录下的设计规范文件变化
- **自动刷新**: 当组件规范更新时，页面自动刷新显示最新内容
- **WebSocket 连接**: 实时推送更新到所有连接的客户端
- **组件规范展示**: 展示所有组件的变体、属性和状态

## 启动服务器

### 方法 1: 使用 Node.js 直接启动

```bash
cd design-specs-web
node start-server.js
```

### 方法 2: 使用 npm 脚本

```bash
cd design-specs-web
npm start
```

### 方法 3: 使用开发模式

```bash
cd design-specs-web
npm run dev
```

## 访问地址

- **Web 界面**: http://localhost:3000
- **API 接口**: http://localhost:3000/api/specs
- **WebSocket**: ws://localhost:8080

## 文件结构

```
design-specs-web/
├── client/                 # 前端代码
│   ├── index.html         # 主页面
│   ├── styles.css         # 样式文件
│   └── app.js            # 前端逻辑
├── server/                # 后端代码
│   ├── http-server.js    # HTTP 服务器
│   ├── spec-watcher.js   # 设计规范监控器
│   └── file-watcher.js   # 文件变化监控器
├── start-server.js       # 启动脚本
└── package.json          # 依赖配置
```

## 监控的文件

系统自动监控以下设计规范文件：

- `quark-design-tokens.json` - 设计令牌
- `quark-component-specs.json` - 组件规范
- `quark-layout-patterns.json` - 布局模式
- `quark-code-mappings.json` - 代码映射

## 组件规范更新流程

1. 修改 `knowledge-base/quark-component-specs.json` 文件
2. 系统自动检测文件变化
3. WebSocket 推送更新到所有客户端
4. 前端页面自动刷新显示最新内容

## Image 组件规范

最新的 Image 组件支持以下变体：

- **宽高比**: 1:1, 3:2, 3:4, 16:9, max, app
- **尺寸**: xxs, xs, s, s2, m, m2, l, xl, xxl
- **布局**: single, slide-image, two-image, three-image, six-image, nine-image, three-nowrap-image
- **形状**: rectangle, rounded, circle
- **填充**: cover, contain, stretch

## API 接口

### 获取所有规范

```
GET /api/specs
```

### 获取特定规范

```
GET /api/specs/:fileName
```

例如：
```
GET /api/specs/quark-component-specs.json
```

### 健康检查

```
GET /health
```

## 开发说明

### 安装依赖

```bash
cd design-specs-web
npm install
```

### 添加新组件

1. 在 `knowledge-base/quark-component-specs.json` 中添加新组件
2. 系统自动检测并更新页面
3. 无需重启服务器

### 调试

查看服务器日志：
```bash
tail -f /tmp/claude-*/tasks/*.output
```

## 注意事项

- 服务器默认监听端口：3000 (HTTP) 和 8080 (WebSocket)
- 文件监控使用防抖机制，避免频繁触发更新
- 支持热重载，修改文件后无需重启服务器
