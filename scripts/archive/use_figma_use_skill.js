// use_figma_use_skill.js - 使用 figma-use 技能写入 Figma
// 功能：通过 figma-use 技能直接在 Figma 画布上创建红色圆形

const http = require('http');

/**
 * 使用 figma-use 技能写入 Figma
 */
async function useFigmaUseSkill() {
  console.log('='.repeat(60));
  console.log('使用 figma-use 技能写入 Figma');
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

        // 检查是否有 use_figma 工具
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

    // 首先列出所有工具，检查是否有 use_figma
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
 * 调用 use_figma 工具
 */
async function callUseFigmaTool() {
  console.log('\n' + '='.repeat(60));
  console.log('调用 use_figma 工具');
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

    // 调用 use_figma 工具
    const callToolRequest = {
      jsonrpc: '2.0',
      id: 2,
      method: 'tools/call',
      params: {
        name: 'use_figma',
        arguments: {
          fileKey: 'lfEAKUOtwyPLTtcxHrkP2j',
          code: `
// 创建红色圆形
const ellipse = figma.createEllipse();
ellipse.name = "红色圆形";
ellipse.fills = [{ type: 'SOLID', color: { r: 1, g: 0, b: 0 } }];
ellipse.resize(100, 100);
ellipse.x = 100;
ellipse.y = 100;
ellipse.cornerRadius = 50;
figma.currentPage.appendChild(ellipse);

// 返回结果
return {
  success: true,
  nodeId: ellipse.id,
  name: ellipse.name,
  position: { x: ellipse.x, y: ellipse.y },
  size: { width: ellipse.width, height: ellipse.height },
  message: "红色圆形创建成功"
};
          `.trim(),
          skillNames: 'figma-use',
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
    await useFigmaUseSkill();
    await callUseFigmaTool();
  } catch (error) {
    console.error('执行失败：', error.message);
  }
}

// 如果是直接运行此脚本
if (require.main === module) {
  main().catch(console.error);
}

module.exports = {
  useFigmaUseSkill,
  callUseFigmaTool
};
