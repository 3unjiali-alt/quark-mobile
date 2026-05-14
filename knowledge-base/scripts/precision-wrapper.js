/**
 * 精确读取包装器
 * 强制使用精确读取工具，确保设计准确性
 */

const FigmaPrecisionReader = require('./figma-precision-reader');
const DesignValidator = require('./design-validator');

class PrecisionWrapper {
  constructor() {
    this.reader = new FigmaPrecisionReader();
    this.validator = new DesignValidator();
    this.enabled = true; // 强制启用模式
  }

  /**
   * 强制读取设计（必须使用精确工具）
   */
  async readDesign(nodeId, fileKey, options = {}) {
    if (!this.enabled) {
      throw new Error('精确读取模式已禁用');
    }

    console.log(`🔍 读取设计: ${nodeId} (${fileKey})`);

    // 步骤 1: 获取 Figma 节点数据
    const figmaNode = await this.getFigmaNode(nodeId, fileKey);

    // 步骤 2: 精确读取设计
    console.log('  📖 精确读取设计信息...');
    const design = this.reader.readPrecisionDesign(figmaNode);

    // 步骤 3: 验证设计
    console.log('  ✅ 验证设计准确性...');
    const expectedDesign = options.expected || this.getExpectedDesign(nodeId);
    const validation = this.validator.validateComponent(figmaNode, expectedDesign);

    // 步骤 4: 处理验证结果
    if (!validation.valid) {
      console.log('  ❌ 设计验证失败:');
      this.validator.printResults(validation);

      if (options.strict !== false) {
        throw new Error('设计验证失败，请检查设计准确性');
      }
    } else {
      console.log('  ✅ 设计验证通过');
    }

    // 步骤 5: 生成报告
    console.log('  📄 生成验证报告...');
    this.validator.generateReport(validation, nodeId);

    return {
      design,
      validation,
      figmaNode
    };
  }

  /**
   * 获取 Figma 节点数据
   */
  async getFigmaNode(nodeId, fileKey) {
    // 这里应该调用实际的 Figma API
    // 为了演示，返回模拟数据
    return {
      id: nodeId,
      name: 'Component',
      x: 0,
      y: 0,
      width: 375,
      height: 667,
      absoluteBoundingBox: { x: 0, y: 0, width: 375, height: 667 },
      fills: [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }],
      strokes: [],
      cornerRadius: 0,
      padding: { top: 0, right: 0, bottom: 0, left: 0 }
    };
  }

  /**
   * 获取预期设计（从设计规范）
   */
  getExpectedDesign(nodeId) {
    // 这里应该从设计规范文件读取
    // 为了演示，返回默认值
    return {
      position: { x: 0, y: 0 },
      size: { width: 375, height: 667 },
      colors: {
        fills: [{ color: '#FFFFFF' }]
      }
    };
  }

  /**
   * 生成精确代码
   */
  generateCode(design, format = 'css') {
    console.log('📝 生成精确代码...');

    if (format === 'css') {
      const css = this.reader.generateCSS(design);
      console.log('✅ CSS 代码已生成');
      return css;
    } else if (format === 'react') {
      const reactStyle = this.reader.generateReactStyle(design);
      console.log('✅ React 样式已生成');
      return reactStyle;
    } else {
      throw new Error('不支持的格式: ' + format);
    }
  }

  /**
   * 批量读取设计
   */
  async batchRead(designs) {
    console.log(`📊 批量读取 ${designs.length} 个设计`);

    const results = [];

    for (const design of designs) {
      try {
        const result = await this.readDesign(design.nodeId, design.fileKey, design.options);
        results.push({
          success: true,
          nodeId: design.nodeId,
          result
        });
      } catch (error) {
        results.push({
          success: false,
          nodeId: design.nodeId,
          error: error.message
        });
      }
    }

    // 统计结果
    const successCount = results.filter(r => r.success).length;
    const failCount = results.filter(r => !r.success).length;

    console.log(`\n📊 批量读取完成: ${successCount} 成功, ${failCount} 失败`);

    return results;
  }

  /**
   * 禁用精确读取（仅用于测试）
   */
  disable() {
    this.enabled = false;
    console.log('⚠️ 精确读取模式已禁用（仅用于测试）');
  }

  /**
   * 启用精确读取
   */
  enable() {
    this.enabled = true;
    console.log('✅ 精确读取模式已启用');
  }
}

module.exports = PrecisionWrapper;

// 使用示例
async function example() {
  const wrapper = new PrecisionWrapper();

  // 读取单个设计
  const { design, validation } = await wrapper.readDesign(
    '120-11727',
    'wSrmWpmZBoUGq8AwFYZiCz'
  );

  // 生成代码
  const css = wrapper.generateCode(design, 'css');
  console.log(css);
}

// 如果直接运行此文件
if (require.main === module) {
  example().catch(console.error);
}
