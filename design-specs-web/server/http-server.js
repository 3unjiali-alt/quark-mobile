const express = require('express');
const path = require('path');
const cors = require('cors');
const WebSocket = require('ws');

const DesignSpecWatcher = require('./spec-watcher');

class DesignSpecServer {
  constructor(port = 3000, wsPort = 8080) {
    this.port = port;
    this.wsPort = wsPort;
    this.app = express();
    this.watcher = null;
    this.setupMiddleware();
    this.setupRoutes();
  }

  setupMiddleware() {
    this.app.use(cors());
    this.app.use(express.json());
    this.app.use(express.static(path.join(__dirname, '../client')));
  }

  setupRoutes() {
    // 健康检查
    this.app.get('/health', (req, res) => {
      res.json({ status: 'ok', timestamp: new Date().toISOString() });
    });

    // 获取所有设计规范
    this.app.get('/api/specs', (req, res) => {
      if (this.watcher) {
        res.json(this.watcher.getAllSpecs());
      } else {
        res.status(503).json({ error: '监控器未启动' });
      }
    });

    // 获取特定规范文件
    this.app.get('/api/specs/:fileName', (req, res) => {
      const { fileName } = req.params;
      if (!fileName.endsWith('.json')) {
        return res.status(400).json({ error: '文件名必须以 .json 结尾' });
      }

      if (this.watcher) {
        const data = this.watcher.getSpecFile(fileName);
        if (data) {
          res.json(data);
        } else {
          res.status(404).json({ error: '文件未找到' });
        }
      } else {
        res.status(503).json({ error: '监控器未启动' });
      }
    });

    // 提供设计规范文件
    this.app.get('/specs/:fileName', (req, res) => {
      const { fileName } = req.params;
      const filePath = path.join(__dirname, '../../knowledge-base', fileName);

      if (fs.existsSync(filePath)) {
        res.sendFile(filePath);
      } else {
        res.status(404).json({ error: '文件未找到' });
      }
    });

    // 首页
    this.app.get('/', (req, res) => {
      res.sendFile(path.join(__dirname, '../client/index.html'));
    });

    // WebSocket 端点信息
    this.app.get('/ws-info', (req, res) => {
      res.json({
        wsUrl: `ws://localhost:${this.wsPort}`,
        endpoints: {
          specs: '/api/specs',
          health: '/health',
          ws: `/ws`
        }
      });
    });
  }

  start() {
    // 启动设计规范监控器
    this.watcher = new DesignSpecWatcher(this.wsPort);
    this.watcher.start();

    // 启动 HTTP 服务器
    this.server = this.app.listen(this.port, () => {
      console.log(`🚀 HTTP 服务器启动在 http://localhost:${this.port}`);
      console.log(`📊 设计规范 API: http://localhost:${this.port}/api/specs`);
      console.log(`🔗 WebSocket: ws://localhost:${this.wsPort}`);
      console.log(`🖥️  实时预览: http://localhost:${this.port}`);
    });

    // 优雅关闭
    process.on('SIGINT', () => {
      console.log('\n👋 关闭服务器...');
      if (this.watcher && this.watcher.wss) {
        this.watcher.wss.close();
      }
      if (this.server) {
        this.server.close();
      }
      process.exit(0);
    });
  }
}

// 如果直接运行此文件
if (require.main === module) {
  const server = new DesignSpecServer();
  server.start();
}

module.exports = DesignSpecServer;