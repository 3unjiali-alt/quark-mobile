// test_mcp_write.js - 测试 Figma MCP 服务器的写入能力
// 功能：检查 MCP 服务器是否支持写入操作

const http = require('http');

/**
 * 测试 Figma MCP 服务器连接
 */
async function testMCPConnection() {
  console.log('='.repeat(60));
  console.log('测试 Figma MCP 服务器连接');
  console.log('='.repeat(60));

  const options = {
    hostname: '127.0.0.1',
    port: 3333,
    path: '/mcp',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json, text/event-stream',
    },
  };

  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        console.log('\nMCP 服务器响应：');
        console.log(`状态码：${res.statusCode}`);
        console.log(`响应数据：${data}`);
        resolve({ statusCode: res.statusCode, data });
      });
    });

    req.on('error', (error) => {
      console.error('\n连接错误：');
      console.error(error.message);
      reject(error);
    });

    // 发送 MCP 初始化请求
    const initRequest = {
      jsonrpc: '2.0',
      id: 1,
      method: 'initialize',
      params: {
        protocolVersion: '2024-11-05',
        capabilities: {},
        clientInfo: {
          name: 'test-client',
          version: '1.0.0',
        },
      },
    };

    req.write(JSON.stringify(initRequest));
    req.end();
  });
}

/**
 * 主函数
 */
async function main() {
  try {
    await testMCPConnection();
  } catch (error) {
    console.error('测试失败：', error.message);
  }
}

// 如果是直接运行此脚本
if (require.main === module) {
  main().catch(console.error);
}

module.exports = {
  testMCPConnection
};
