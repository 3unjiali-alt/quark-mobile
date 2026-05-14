const fs = require('fs');
const path = require('path');
const chokidar = require('chokidar');
const WebSocket = require('ws');

// 设计规范文件路径
const KNOWLEDGE_BASE_PATH = path.join(__dirname, '../../knowledge-base');
const SPEC_FILES = [
  'quark-design-tokens.json',
  'quark-component-specs.json',
  'quark-layout-patterns.json',
  'quark-code-mappings.json'
];

class DesignSpecWatcher {
  constructor(port = 8080) {
    this.port = port;
    this.wss = null;
    this.clients = new Set();
    this.watcher = null;
    this.cache = new Map();
    this.lastUpdate = new Map(); // 防抖机制

    // 初始化缓存
    this.loadAllSpecs();
  }

  loadAllSpecs() {
    console.log('加载设计规范文件...');
    for (const file of SPEC_FILES) {
      const filePath = path.join(KNOWLEDGE_BASE_PATH, file);
      if (fs.existsSync(filePath)) {
        try {
          const content = fs.readFileSync(filePath, 'utf8');
          const data = JSON.parse(content);
          this.cache.set(file, data);
          console.log(`✓ 已加载: ${file}`);
        } catch (error) {
          console.error(`✗ 加载失败 ${file}:`, error.message);
        }
      } else {
        console.warn(`⚠️ 文件不存在: ${file}`);
      }
    }
  }

  getSpecFile(fileName) {
    return this.cache.get(fileName) || null;
  }

  getAllSpecs() {
    const specs = {};
    for (const [fileName, data] of this.cache) {
      const baseName = fileName.replace('.json', '');
      specs[baseName] = data;
    }
    return specs;
  }

  updateSpecFile(fileName, data) {
    this.cache.set(fileName, data);
    this.broadcastUpdate({
      type: 'SPEC_UPDATED',
      payload: {
        fileName,
        data,
        timestamp: new Date().toISOString()
      }
    });
  }

  startWatching() {
    console.log('开始监控设计规范文件变化...');

    this.watcher = chokidar.watch(KNOWLEDGE_BASE_PATH, {
      ignored: /(^|[\/\\])\../, // 忽略隐藏文件
      persistent: true,
      ignoreInitial: true
    });

    // 监听文件变化
    this.watcher.on('change', (filePath) => {
      const fileName = path.basename(filePath);
      if (SPEC_FILES.includes(fileName)) {
        console.log(`🔄 检测到文件变化: ${fileName}`);
        this.reloadFile(fileName);
      }
    });

    // 监听新增文件
    this.watcher.on('add', (filePath) => {
      const fileName = path.basename(filePath);
      if (SPEC_FILES.includes(fileName)) {
        console.log(`📄 检测到新增文件: ${fileName}`);
        this.reloadFile(fileName);
      }
    });

    console.log(`监控目录: ${KNOWLEDGE_BASE_PATH}`);
  }

  reloadFile(fileName) {
    const now = new Date();
    const lastTime = this.lastUpdate.get(fileName);

    // 防抖：如果 1 秒内多次变化，只处理最后一次
    if (lastTime && (now - lastTime) <= 1000) {
      return;
    }

    this.lastUpdate.set(fileName, now);
    const filePath = path.join(KNOWLEDGE_BASE_PATH, fileName);
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      const data = JSON.parse(content);
      this.updateSpecFile(fileName, data);
      console.log(`✅ 重新加载: ${fileName}`);
    } catch (error) {
      console.error(`❌ 重新加载失败 ${fileName}:`, error.message);
    }
  }

  startWebSocketServer() {
    this.wss = new WebSocket.Server({ port: this.port });
    console.log(`WebSocket 服务器启动在端口: ${this.port}`);

    this.wss.on('connection', (ws) => {
      console.log('🔗 新的客户端连接');
      this.clients.add(ws);

      // 发送当前所有规范
      ws.send(JSON.stringify({
        type: 'INITIAL_DATA',
        payload: this.getAllSpecs()
      }));

      ws.on('close', () => {
        console.log('❌ 客户端断开连接');
        this.clients.delete(ws);
      });

      ws.on('error', (error) => {
        console.error('WebSocket 错误:', error);
      });
    });
  }

  broadcastUpdate(update) {
    const message = JSON.stringify(update);
    for (const client of this.clients) {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    }
  }

  start() {
    this.startWebSocketServer();
    this.startWatching();

    console.log('\n🎯 设计规范实时监控系统已启动');
    console.log('📁 监控的文件:');
    SPEC_FILES.forEach(file => console.log(`  - ${file}`));
    console.log(`🌐 实时更新地址: ws://localhost:${this.port}`);
    console.log('📊 已连接的客户端:', this.clients.size);

    // 保持进程运行
    process.on('SIGINT', () => {
      console.log('\n👋 关闭监控系统...');
      if (this.watcher) this.watcher.close();
      if (this.wss) this.wss.close();
      process.exit(0);
    });
  }
}

// 如果直接运行此文件
if (require.main === module) {
  const watcher = new DesignSpecWatcher();
  watcher.start();
}

module.exports = DesignSpecWatcher;