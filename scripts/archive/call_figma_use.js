// call_figma_use.js - 尝试调用 figma-use 技能
// 功能：通过 MCP 服务器调用 figma-use 技能

const http = require('http');

/**
 * 调用 figma-use 技能
 */
async function callFigmaUseSkill() {
  console.log('='.repeat(60));
  console.log('尝试调用 figma-use 技能');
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

        // 检查是否有 figma-use 技能
        if (data.includes('Tool figma-use not found')) {
          console.log('\n❌ 未找到 figma-use 技能');
          console.log('当前 MCP 服务器只提供读取功能');
        } else if (data.includes('figma-use')) {
          console.log('\n✅ 找到 figma-use 技能！');
          console.log('可以尝试调用该技能写入 Figma');
        } else {
          console.log('\n⚠️  检查响应内容...');
        }

        resolve(data);
      });
    });

    req.on('error', (error) => {
      console.error('\n连接错误：');
      console.error(error.message);
      reject(error);
    });

    // 尝试调用 figma-use 技能
    const callToolRequest = {
      jsonrpc: '2.0',
      id: 1,
      method: 'tools/call',
      params: {
        name: 'figma-use',
        arguments: {
          fileKey: 'lfEAKUOtwyPLTtcxHrkP2j',
          instruction: '创建一个红色圆形，位置 (100, 100)，直径 100px',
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
    await callFigmaUseSkill();
  } catch (error) {
    console.error('调用失败：', error.message);
  }
}

// 如果是直接运行此脚本
if (require.main === module) {
  main().catch(console.error);
}

module.exports = {
  callFigmaUseSkill
};
