// test_figma_use_skill.js - 测试 figma-use 技能
// 功能：检查是否可以使用 figma-use 技能写入 Figma

const http = require('http');

/**
 * 测试 figma-use 技能
 */
async function testFigmaUseSkill() {
  console.log('='.repeat(60));
  console.log('测试 figma-use 技能');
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
        resolve(data);
      });
    });

    req.on('error', (error) => {
      console.error('\n连接错误：');
      console.error(error.message);
      reject(error);
    });

    // 发送调用 figma-use 技能的请求
    const callToolRequest = {
      jsonrpc: '2.0',
      id: 3,
      method: 'tools/call',
      params: {
        name: 'get_figma_data',
        arguments: {
          fileKey: 'lfEAKUOtwyPLTtcxHrkP2j',
        },
      },
    };

    req.write(JSON.stringify(callToolRequest));
    req.end();
  });
}

/**
 * 主函数
 */
async function main() {
  try {
    await testFigmaUseSkill();
  } catch (error) {
    console.error('测试失败：', error.message);
  }
}

// 如果是直接运行此脚本
if (require.main === module) {
  main().catch(console.error);
}

module.exports = {
  testFigmaUseSkill
};
