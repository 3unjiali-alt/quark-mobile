/**
 * 还原设计组件工具
 * 当你说"还原设计组件"时，自动触发精确读取流程
 */

const PrecisionWrapper = require('./knowledge-base/scripts/precision-wrapper');

class DesignComponent还原器 {
  constructor() {
    this.wrapper = new PrecisionWrapper();
  }

  /**
   * 还原设计组件（主函数）
   * @param {string} nodeId - Figma 节点 ID
   * @param {string} fileKey - Figma 文件 Key
   * @param {string} componentName - 组件名称（可选）
   */
  async 还原设计组件(nodeId, fileKey, componentName = 'Component') {
    console.log(`🎯 还原设计组件: ${componentName}`);
    console.log(`   节点 ID: ${nodeId}`);
    console.log(`   文件 Key: ${fileKey}`);
    console.log('');

    try {
      // 步骤 1: 读取设计
      console.log('步骤 1: 读取设计...');
      const { design, validation } = await this.wrapper.readDesign(nodeId, fileKey);

      // 步骤 2: 生成代码
      console.log('\n步骤 2: 生成代码...');
      const css = this.wrapper.generateCode(design, 'css');
      const reactStyle = this.wrapper.generateCode(design, 'react');

      // 步骤 3: 显示结果
      console.log('\n步骤 3: 显示结果...');
      this.displayResults(componentName, design, css, reactStyle, validation);

      return {
        success: true,
        component: componentName,
        design,
        css,
        reactStyle,
        validation
      };

    } catch (error) {
      console.error('\n❌ 还原失败:', error.message);
      return {
        success: false,
        error: error.message
      };
    }
  }

  /**
   * 显示还原结果
   */
  displayResults(componentName, design, css, reactStyle, validation) {
    console.log('\n' + '='.repeat(60));
    console.log(`✅ ${componentName} 还原完成`);
    console.log('='.repeat(60));

    console.log('\n📍 设计信息:');
    console.log(`   位置: (${design.position.x}, ${design.position.y})`);
    console.log(`   尺寸: ${design.size.width} × ${design.size.height}`);
    console.log(`   颜色: ${design.colors.fills[0]?.color || 'N/A'}`);

    console.log('\n📝 生成的 CSS:');
    console.log('```css');
    console.log(css);
    console.log('```\n');

    console.log('⚛️ 生成的 React 样式:');
    console.log('```javascript');
    console.log(JSON.stringify(reactStyle, null, 2));
    console.log('```\n');

    console.log('✅ 验证结果:');
    console.log(`   状态: ${validation.valid ? '通过' : '失败'}`);
    console.log(`   问题数: ${validation.summary.total}`);

    console.log('\n' + '='.repeat(60));
  }

  /**
   * 批量还原多个组件
   */
  async 批量还原(组件列表) {
    console.log(`🎯 批量还原 ${组件列表.length} 个组件\n`);

    const results = [];

    for (const 组件 of 组件列表) {
      console.log(`处理: ${组件.name}`);
      const result = await this.还原设计组件(组件.nodeId, 组件.fileKey, 组件.name);
      results.push(result);
      console.log('');
    }

    // 统计结果
    const successCount = results.filter(r => r.success).length;
    const failCount = results.filter(r => !r.success).length;

    console.log('📊 批量还原完成');
    console.log(`   成功: ${successCount}`);
    console.log(`   失败: ${failCount}`);

    return results;
  }
}

// 导出工具
module.exports = DesignComponent还原器;

// 如果直接运行此文件
if (require.main === module) {
  const 还原器 = new DesignComponent还原器();

  // 示例：还原 Tabs 组件
  还原器.还原设计组件(
    '120-11727',  // 节点 ID
    'wSrmWpmZBoUGq8AwFYZiCz',  // 文件 Key
    'Tabs'  // 组件名称
  );
}
