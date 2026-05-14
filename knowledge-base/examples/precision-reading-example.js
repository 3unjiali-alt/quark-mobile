/**
 * 精确读取示例
 * 展示如何解决位置、大小、颜色不准确的问题
 */

const FigmaPrecisionReader = require('../scripts/figma-precision-reader');
const DesignValidator = require('../scripts/design-validator');

// 模拟 Figma 节点数据（来自 get_design_context）
const mockFigmaNode = {
  id: '120-11727',
  name: 'Button',
  type: 'COMPONENT',
  x: 100,
  y: 200,
  width: 120,
  height: 44,
  absoluteBoundingBox: {
    x: 100,
    y: 200,
    width: 120,
    height: 44
  },
  fills: [
    {
      type: 'SOLID',
      color: {
        r: 0.051,  // #0D53FF 的 R 值
        g: 0.325,  // #0D53FF 的 G 值
        b: 1.0,    // #0D53FF 的 B 值
        a: 1
      },
      opacity: 1,
      visible: true
    }
  ],
  strokes: [],
  cornerRadius: 6,
  padding: {
    top: 12,
    right: 24,
    bottom: 12,
    left: 24
  },
  style: {
    fontFamily: 'PingFang SC',
    fontSize: 14,
    fontWeight: 600,
    lineHeightPx: 22,
    textAlignHorizontal: 'CENTER'
  },
  layoutMode: 'HORIZONTAL',
  primaryAxisAlignItems: 'CENTER',
  counterAxisAlignItems: 'CENTER',
  itemSpacing: 0
};

// 预期设计（来自设计规范）
const expectedDesign = {
  position: { x: 100, y: 200 },
  size: { width: 120, height: 44 },
  colors: {
    fills: [{ color: '#0D53FF' }]
  },
  radius: 6,
  padding: {
    top: 12,
    right: 24,
    bottom: 12,
    left: 24
  }
};

/**
 * 示例 1：精确读取设计信息
 */
function example1_PrecisionReading() {
  console.log('=== 示例 1: 精确读取设计信息 ===\n');

  const reader = new FigmaPrecisionReader();
  const design = reader.readPrecisionDesign(mockFigmaNode);

  console.log('📍 位置信息:');
  console.log(`  X: ${design.position.x}px`);
  console.log(`  Y: ${design.position.y}px`);

  console.log('\n📐 尺寸信息:');
  console.log(`  宽度: ${design.size.width}px`);
  console.log(`  高度: ${design.size.height}px`);

  console.log('\n🎨 颜色信息:');
  design.colors.fills.forEach((fill, index) => {
    console.log(`  填充 ${index + 1}: ${fill.color}`);
  });

  console.log('\n🎯 设计令牌映射:');
  console.log(`  颜色: ${Object.keys(design.tokens.colors).join(', ') || '未映射'}`);
  console.log(`  圆角: ${Object.keys(design.tokens.radius).join(', ') || '未映射'}`);

  return design;
}

/**
 * 示例 2：验证设计准确性
 */
function example2_ValidateDesign() {
  console.log('\n=== 示例 2: 验证设计准确性 ===\n');

  const validator = new DesignValidator();
  const result = validator.validateComponent(mockFigmaNode, expectedDesign);

  validator.printResults(result);

  return result;
}

/**
 * 示例 3：生成精确代码
 */
function example3_GenerateCode() {
  console.log('\n=== 示例 3: 生成精确代码 ===\n');

  const reader = new FigmaPrecisionReader();
  const design = reader.readPrecisionDesign(mockFigmaNode);

  console.log('📄 生成的 CSS:');
  console.log('```css');
  console.log(reader.generateCSS(design));
  console.log('```\n');

  console.log('⚛️ 生成的 React 样式:');
  console.log('```javascript');
  console.log(JSON.stringify(reader.generateReactStyle(design), null, 2));
  console.log('```\n');
}

/**
 * 示例 4：解决常见问题
 */
function example4_SolveProblems() {
  console.log('=== 示例 4: 解决常见问题 ===\n');

  // 问题 1：位置偏差
  console.log('问题 1: 位置偏差');
  console.log('原因: Figma 使用绝对坐标，CSS 使用相对定位');
  console.log('解决方案: 使用 absoluteBoundingBox 而非 x/y 属性\n');

  // 问题 2：颜色不匹配
  console.log('问题 2: 颜色不匹配');
  console.log('原因: RGB 转 Hex 精度损失');
  console.log('解决方案: 精确转换并映射到设计令牌\n');

  // 问题 3：设计令牌缺失
  console.log('问题 3: 设计令牌缺失');
  console.log('原因: 硬编码值未标准化');
  console.log('解决方案: 自动查找并映射到设计令牌\n');
}

/**
 * 示例 5：完整工作流程
 */
async function example5_CompleteWorkflow() {
  console.log('=== 示例 5: 完整工作流程 ===\n');

  // 步骤 1: 获取 Figma 节点数据
  console.log('步骤 1: 获取 Figma 节点数据');
  console.log('  使用: mcp__figma__get_design_context()');
  console.log('  参数: nodeId, fileKey\n');

  // 步骤 2: 精确读取设计
  console.log('步骤 2: 精确读取设计');
  const reader = new FigmaPrecisionReader();
  const design = reader.readPrecisionDesign(mockFigmaNode);
  console.log('  ✅ 位置、尺寸、颜色已精确读取\n');

  // 步骤 3: 验证设计
  console.log('步骤 3: 验证设计');
  const validator = new DesignValidator();
  const result = validator.validateComponent(mockFigmaNode, expectedDesign);
  console.log(`  ${result.valid ? '✅' : '❌'} 验证完成: ${result.summary.total} 个问题\n`);

  // 步骤 4: 生成代码
  console.log('步骤 4: 生成代码');
  const css = reader.generateCSS(design);
  console.log('  ✅ CSS 代码已生成\n');

  // 步骤 5: 保存报告
  console.log('步骤 5: 保存验证报告');
  validator.generateReport(result, 'Button');
  console.log('  ✅ 报告已保存\n');
}

/**
 * 运行所有示例
 */
function runAllExamples() {
  console.log('🚀 Figma 精确读取示例\n');

  // 运行示例
  example1_PrecisionReading();
  example2_ValidateDesign();
  example3_GenerateCode();
  example4_SolveProblems();
  example5_CompleteWorkflow();

  console.log('=== 所有示例完成 ===\n');
}

// 导出函数
module.exports = {
  example1_PrecisionReading,
  example2_ValidateDesign,
  example3_GenerateCode,
  example4_SolveProblems,
  example5_CompleteWorkflow,
  runAllExamples
};

// 如果直接运行此文件
if (require.main === module) {
  runAllExamples();
}
