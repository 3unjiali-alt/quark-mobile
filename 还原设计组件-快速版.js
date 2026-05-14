/**
 * 还原设计组件 - 快速版
 * 一句话触发：还原设计组件
 */

const PrecisionWrapper = require('./knowledge-base/scripts/precision-wrapper');

async function 还原设计组件(nodeId, fileKey, componentName = 'Component') {
  console.log(`🎯 还原设计组件: ${componentName}\n`);

  const wrapper = new PrecisionWrapper();

  try {
    // 读取设计
    const { design, validation } = await wrapper.readDesign(nodeId, fileKey);

    // 生成代码
    const css = wrapper.generateCode(design, 'css');
    const reactStyle = wrapper.generateCode(design, 'react');

    // 显示结果
    console.log('\n' + '='.repeat(50));
    console.log(`✅ ${componentName} 还原完成`);
    console.log('='.repeat(50));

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

    return { success: true, design, css, reactStyle, validation };

  } catch (error) {
    console.error('\n❌ 还原失败:', error.message);
    return { success: false, error: error.message };
  }
}

// 导出函数
module.exports = 还原设计组件;

// 如果直接运行此文件
if (require.main === module) {
  // 示例：还原 Tabs 组件
  还原设计组件(
    '120-11727',  // 节点 ID
    'wSrmWpmZBoUGq8AwFYZiCz',  // 文件 Key
    'Tabs'  // 组件名称
  );
}
