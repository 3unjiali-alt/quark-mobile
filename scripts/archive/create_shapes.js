// create_shapes.js - 在 Figma 中创建圆形和方形
// 功能：使用 Figma API 在指定文件中创建圆形和方形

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
 * 创建圆形
 * @param {Object} options - 圆形选项
 * @returns {Promise<Object>} 创建结果
 */
async function createCircle(options = {}) {
  const {
    name = '圆形',
    x = 100,
    y = 100,
    diameter = 100,
    color = { r: 1, g: 0, b: 0 }, // 红色
    strokeWidth = 0
  } = options;

  console.log(`🎨 创建圆形: ${name}`);
  console.log(`   位置: (${x}, ${y})`);
  console.log(`   直径: ${diameter}`);
  console.log(`   颜色: RGB(${color.r * 255}, ${color.g * 255}, ${color.b * 255})`);

  try {
    // 创建椭圆（圆形是特殊的椭圆）
    const circleData = {
      type: 'ELLIPSE',
      name: name,
      x: x,
      y: y,
      width: diameter,
      height: diameter,
      fills: [{
        type: 'SOLID',
        color: color
      }],
      strokes: strokeWidth > 0 ? [{
        type: 'SOLID',
        color: { r: 0, g: 0, b: 0 },
        weight: strokeWidth
      }] : [],
      cornerRadius: diameter / 2 // 确保是圆形
    };

    // 使用 Figma API 创建节点
    const response = await sendFigmaRequest(
      'POST',
      `/v1/files/${config.fileId}/nodes`,
      { nodes: [{ node: circleData }] }
    );

    console.log('✅ 圆形创建成功');
    return {
      success: true,
      data: response,
      node: circleData
    };

  } catch (error) {
    console.log('❌ 圆形创建失败:', error.message);
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * 创建方形
 * @param {Object} options - 方形选项
 * @returns {Promise<Object>} 创建结果
 */
async function createRectangle(options = {}) {
  const {
    name = '方形',
    x = 250,
    y = 100,
    width = 100,
    height = 100,
    color = { r: 0, g: 0, b: 1 }, // 蓝色
    cornerRadius = 0,
    strokeWidth = 0
  } = options;

  console.log(`🎨 创建方形: ${name}`);
  console.log(`   位置: (${x}, ${y})`);
  console.log(`   尺寸: ${width}x${height}`);
  console.log(`   颜色: RGB(${color.r * 255}, ${color.g * 255}, ${color.b * 255})`);

  try {
    const rectangleData = {
      type: 'RECTANGLE',
      name: name,
      x: x,
      y: y,
      width: width,
      height: height,
      fills: [{
        type: 'SOLID',
        color: color
      }],
      strokes: strokeWidth > 0 ? [{
        type: 'SOLID',
        color: { r: 0, g: 0, b: 0 },
        weight: strokeWidth
      }] : [],
      cornerRadius: cornerRadius
    };

    // 使用 Figma API 创建节点
    const response = await sendFigmaRequest(
      'POST',
      `/v1/files/${config.fileId}/nodes`,
      { nodes: [{ node: rectangleData }] }
    );

    console.log('✅ 方形创建成功');
    return {
      success: true,
      data: response,
      node: rectangleData
    };

  } catch (error) {
    console.log('❌ 方形创建失败:', error.message);
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * 主函数：创建圆形和方形
 */
async function main() {
  console.log('='.repeat(60));
  console.log('在 Figma 中创建圆形和方形');
  console.log('='.repeat(60));
  console.log(`文件ID: ${config.fileId}`);
  console.log(`页面ID: ${config.pageId}`);
  console.log('');

  // 创建红色圆形
  const circleResult = await createCircle({
    name: '红色圆形',
    x: 100,
    y: 100,
    diameter: 100,
    color: { r: 1, g: 0, b: 0 } // 红色
  });

  console.log('');

  // 创建蓝色方形
  const rectangleResult = await createRectangle({
    name: '蓝色方形',
    x: 250,
    y: 100,
    width: 100,
    height: 100,
    color: { r: 0, g: 0, b: 1 }, // 蓝色
    cornerRadius: 0
  });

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
