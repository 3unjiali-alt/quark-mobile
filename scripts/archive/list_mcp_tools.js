// list_mcp_tools.js - 列出 Figma MCP 服务器的可用工具
// 功能：检查 MCP 服务器支持哪些工具

const http = require('http');

/**
 * 列出 MCP 服务器的可用工具
 */
async function listMCPTools() {
  console.log('='.repeat(60));
  console.log('列出 Figma MCP 服务器的可用工具');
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
        console.log('\nMCP 服务器工具列表：');
        console.log(data);
        resolve(data);
      });
    });

    req.on('error', (error) => {
      console.error('\n连接错误：');
      console.error(error.message);
      reject(error);
    });

    // 发送列出工具的请求
    const listToolsRequest = {
      jsonrpc: '2.0',
      id: 2,
      method: 'tools/list',
      params: {},
    };

    req.write(JSON.stringify(listToolsRequest));
    req.end();
  });
}

/**
 * 主函数
 */
async function main() {
  try {
    await listMCPTools();
  } catch (error) {
    console.error('列出工具失败：', error.message);
  }
}

// 如果是直接运行此脚本
if (require.main === module) {
  main().catch(console.error);
}

module.exports = {
  listMCPTools
};
