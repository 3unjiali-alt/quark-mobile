// create_shapes_v2.js - 在 Figma 中创建圆形和方形（改进版）
// 功能：使用 Figma REST API 直接创建形状

const https = require('https');

/**
 * Figma API 配置
 */
const config = {
  apiKey: process.env.FIGMA_API_KEY,
  fileId: 'lfEAKUOtwyPLTtcxHrkP2j',
  pageId: '0:1' // Page 1
};

/**
 * 发送 Figma API 请求
 * @param {string} method - HTTP 方法
 * @param {string} path - API 路径
 * @param {Object} data - 请求数据
 * @returns {Promise<Object>} 响应数据
 */
function sendFigmaRequest(method, path, data = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'api.figma.com',
      port: 443,
      path: path,
      method: method,
      headers: {
        'X-Figma-Token': config.apiKey,
        'Content-Type': 'application/json'
      }
    };

    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => body += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(body);
          resolve(parsed);
        } catch (e) {
          resolve(body);
        }
      });
    });

    req.on('error', reject);

    if (data) {
      req.write(JSON.stringify(data));
    }

    req.end();
  });
}

/**
 * 创建圆形（使用椭圆）
 */
async function createCircle() {
  console.log('🎨 创建红色圆形...');

  try {
    // 创建椭圆节点
    const ellipseNode = {
      id: 'circle_' + Date.now(),
      name: '红色圆形',
      type: 'ELLIPSE',
      x: 100,
      y: 100,
      width: 100,
      height: 100,
      fills: [{ type: 'SOLID', color: { r: 1, g: 0, b: 0 } }],
      cornerRadius: 50
    };

    // 使用 Figma 的 POST /v1/files/{file_id}/nodes 接口
    const response = await sendFigmaRequest(
      'POST',
      `/v1/files/${config.fileId}/nodes`,
      {
        nodes: [{
          id: config.pageId,
          children: [ellipseNode]
        }]
      }
    );

    console.log('✅ 圆形创建响应:', response);
    return { success: true, data: response };

  } catch (error) {
    console.log('❌ 圆形创建失败:', error.message);
    return { success: false, error: error.message };
  }
}

/**
 * 创建方形
 */
async function createRectangle() {
  console.log('🎨 创建蓝色方形...');

  try {
    // 创建矩形节点
    const rectangleNode = {
      id: 'rect_' + Date.now(),
      name: '蓝色方形',
      type: 'RECTANGLE',
      x: 250,
      y: 100,
      width: 100,
      height: 100,
      fills: [{ type: 'SOLID', color: { r: 0, g: 0, b: 1 } }],
      cornerRadius: 0
    };

    // 使用 Figma 的 POST /v1/files/{file_id}/nodes 接口
    const response = await sendFigmaRequest(
      'POST',
      `/v1/files/${config.fileId}/nodes`,
      {
        nodes: [{
          id: config.pageId,
          children: [rectangleNode]
        }]
      }
    );

    console.log('✅ 方形创建响应:', response);
    return { success: true, data: response };

  } catch (error) {
    console.log('❌ 方形创建失败:', error.message);
    return { success: false, error: error.message };
  }
}

/**
 * 主函数
 */
async function main() {
  console.log('='.repeat(60));
  console.log('在 Figma 中创建圆形和方形（改进版）');
  console.log('='.repeat(60));
  console.log(`文件ID: ${config.fileId}`);
  console.log(`页面ID: ${config.pageId}`);
  console.log('');

  // 尝试创建圆形
  const circleResult = await createCircle();
  console.log('');

  // 尝试创建方形
  const rectangleResult = await createRectangle();

  console.log('');
  console.log('='.repeat(60));
  console.log('创建结果:');
  console.log('='.repeat(60));

  if (circleResult.success) {
    console.log('✅ 圆形: 创建成功');
  } else {
    console.log('❌ 圆形: 创建失败 -', circleResult.error);
  }

  if (rectangleResult.success) {
    console.log('✅ 方形: 创建成功');
  } else {
    console.log('❌ 方形: 创建失败 -', rectangleResult.error);
  }

  console.log('');
  console.log('🎉 请检查 Figma 文件中的结果！');
  console.log('🔗 https://www.figma.com/design/lfEAKUOtwyPLTtcxHrkP2j/test330?node-id=0-1&p=f&m=dev');
}

// 如果是直接运行此脚本
if (require.main === module) {
  main().catch(console.error);
}

module.exports = {
  createCircle,
  createRectangle,
  main
};
