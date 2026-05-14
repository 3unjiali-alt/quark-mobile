const DesignSpecServer = require('./server/http-server');

// 启动服务器
const server = new DesignSpecServer(3000, 8080);
server.start();
