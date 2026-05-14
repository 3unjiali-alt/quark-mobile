const fs = require('fs');
const path = require('path');
const chokidar = require('chokidar');

// 监控 knowledge-base 目录下的所有 JSON 文件
const KNOWLEDGE_BASE_PATH = path.join(__dirname, '../../knowledge-base');

class AutoRefresh {
  constructor() {
    this.watcher = null;
    this.lastUpdate = new Map();
  }

  start() {
    console.log('🔄 启动自动刷新监控...');

    this.watcher = chokidar.watch(KNOWLEDGE_BASE_PATH, {
      ignored: /(^|[\/\\])\../,
      persistent: true,
      ignoreInitial: true
    });

    this.watcher.on('change', (filePath) => {
      const fileName = path.basename(filePath);
      if (fileName.endsWith('.json')) {
        const now = new Date();
        const lastTime = this.lastUpdate.get(fileName);

        // 防抖：如果 1 秒内多次变化，只处理最后一次
        if (!lastTime || (now - lastTime) > 1000) {
          this.lastUpdate.set(fileName, now);
          console.log(`🔄 检测到文件变化: ${fileName}`);
          this.notifyChange(fileName);
        }
      }
    });

    console.log(`✅ 监控目录: ${KNOWLEDGE_BASE_PATH}`);
  }

  notifyChange(fileName) {
    // 这里可以添加 WebSocket 通知或文件写入来触发浏览器刷新
    const timestamp = new Date().toISOString();
    const logEntry = {
      type: 'FILE_CHANGED',
      fileName,
      timestamp
    };

    // 写入到临时文件供前端读取
    const logPath = path.join(__dirname, '../client/last-update.json');
    try {
      fs.writeFileSync(logPath, JSON.stringify(logEntry, null, 2));
      console.log(`📝 更新日志已写入: ${fileName} at ${timestamp}`);
    } catch (error) {
      console.error('写入更新日志失败:', error.message);
    }
  }

  stop() {
    if (this.watcher) {
      this.watcher.close();
    }
  }
}

// 如果直接运行此文件
if (require.main === module) {
  const autoRefresh = new AutoRefresh();
  autoRefresh.start();

  process.on('SIGINT', () => {
    console.log('\n👋 停止自动刷新监控...');
    autoRefresh.stop();
    process.exit(0);
  });
}

module.exports = AutoRefresh;
