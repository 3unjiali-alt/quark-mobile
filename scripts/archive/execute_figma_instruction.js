// execute_figma_instruction.js - 执行官方 Figma 指令
// 功能：通过 MCP 服务器执行 Figma 操作

const http = require('http');

/**
 * 执行 Figma 指令
 */
async function executeFigmaInstruction() {
  console.log('='.repeat(60));
  console.log('执行官方 Figma 指令');
  console.log('='.repeat(60));

  const instruction = `
Using this Figma file: https://www.figma.com/design/lfEAKUOtwyPLTtcxHrkP2j/test330,
创建一个红色圆形，位置 (100, 100)，直径 100px
  `.trim();

  console.log('\n官方指令：');
  console.log(instruction);

  // 解析指令
  const fileKey = 'lfEAKUOtwyPLTtcxHrkP2j';
  const shape = '红色圆形';
  const position = { x: 100, y: 100 };
  const diameter = 100;

  console.log('\n指令解析：');
  console.log(`  文件：${fileKey}`);
  console.log(`  形状：${shape}`);
  console.log(`  位置：(${position.x}, ${position.y})`);
  console.log(`  直径：${diameter}px`);

  // 尝试通过 MCP 服务器执行
  console.log('\n尝试通过 MCP 服务器执行...');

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

        // 检查是否有写入工具
        if (data.includes('tools') && data.includes('get_figma_data')) {
          console.log('\n⚠️  当前 MCP 服务器只提供读取工具：');
          console.log('  - get_figma_data (只读)');
          console.log('  - download_figma_images (只读)');
          console.log('\n❌ 无法直接写入 Figma 画布');
          console.log('\n💡 解决方案：');
          console.log('  1. 在 Claude Code 或 Cursor 中安装 Figma MCP 插件');
          console.log('  2. 使用官方指令格式执行');
          console.log('  3. AI 助手将自动使用 figma-use 技能');
        }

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
    await executeFigmaInstruction();
  } catch (error) {
    console.error('执行失败：', error.message);
  }
}

// 如果是直接运行此脚本
if (require.main === module) {
  main().catch(console.error);
}

module.exports = {
  executeFigmaInstruction
};
