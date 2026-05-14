// test_use_figma_tool.js - Test if use_figma tool is available

const http = require('http');

async function testUseFigmaTool() {
  console.log('='.repeat(60));
  console.log('Testing use_figma tool availability');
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
        console.log(data);

        // Check if use_figma tool is available
        if (data.includes('use_figma')) {
          console.log('\n✅ 找到 use_figma 工具！');
          console.log('可以尝试调用该工具写入 Figma');
        } else {
          console.log('\n❌ 未找到 use_figma 工具');
          console.log('当前 MCP 服务器可能不支持 figma-use 技能');
        }

        resolve(data);
      });
    });

    req.on('error', (error) => {
      console.error('\n连接错误：');
      console.error(error.message);
      reject(error);
    });

    // List all tools
    const listToolsRequest = {
      jsonrpc: '2.0',
      id: 1,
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
    await testUseFigmaTool();
  } catch (error) {
    console.error('测试失败：', error.message);
  }
}

// 如果是直接运行此脚本
if (require.main === module) {
  main().catch(console.error);
}

module.exports = {
  testUseFigmaTool
};