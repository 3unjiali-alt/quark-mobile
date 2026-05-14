// create_shapes_plugin.js - 使用 Figma 插件 API 创建形状
// 功能：在 Figma 中创建红色圆形和蓝色方形

/**
 * 创建红色圆形
 * @returns {Object} 创建结果
 */
function createRedCircle() {
  try {
    const page = figma.currentPage;

    // 创建椭圆（圆形）
    const ellipse = figma.createEllipse();
    ellipse.name = "红色圆形";

    // 设置红色填充
    ellipse.fills = [{ type: 'SOLID', color: { r: 1, g: 0, b: 0 } }];

    // 设置尺寸为 100x100px（圆形）
    const circleSize = 100;
    ellipse.resize(circleSize, circleSize);

    // 设置位置 (100, 100)
    ellipse.x = 100;
    ellipse.y = 100;

    // 添加到页面
    page.appendChild(ellipse);

    return {
      success: true,
      nodeId: ellipse.id,
      name: ellipse.name,
      position: { x: ellipse.x, y: ellipse.y },
      size: { width: ellipse.width, height: ellipse.height },
      color: { r: 1, g: 0, b: 0 },
      message: "红色圆形创建成功"
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
      message: "创建红色圆形时出错"
    };
  }
}

/**
 * 创建蓝色方形
 * @returns {Object} 创建结果
 */
function createBlueSquare() {
  try {
    const page = figma.currentPage;

    // 创建矩形（方形）
    const rectangle = figma.createRectangle();
    rectangle.name = "蓝色方形";

    // 设置蓝色填充
    rectangle.fills = [{ type: 'SOLID', color: { r: 0, g: 0, b: 1 } }];

    // 设置尺寸为 100x100px（方形）
    const squareSize = 100;
    rectangle.resize(squareSize, squareSize);

    // 设置位置 (250, 100)
    rectangle.x = 250;
    rectangle.y = 100;

    // 添加到页面
    page.appendChild(rectangle);

    return {
      success: true,
      nodeId: rectangle.id,
      name: rectangle.name,
      position: { x: rectangle.x, y: rectangle.y },
      size: { width: rectangle.width, height: rectangle.height },
      color: { r: 0, g: 0, b: 1 },
      message: "蓝色方形创建成功"
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
      message: "创建蓝色方形时出错"
    };
  }
}

/**
 * 主函数：创建红色圆形和蓝色方形
 * @returns {Object} 创建结果
 */
function main() {
  console.log('开始创建形状...');

  const circleResult = createRedCircle();
  const squareResult = createBlueSquare();

  return {
    circle: circleResult,
    square: squareResult,
    success: circleResult.success && squareResult.success,
    message: circleResult.success && squareResult.success
      ? "红色圆形和蓝色方形创建成功"
      : "部分形状创建失败"
  };
}

// 如果是直接运行此脚本
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    createRedCircle,
    createBlueSquare,
    main
  };
}
