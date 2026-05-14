/**
 * 精确读取工具使用示例
 * 直接运行此文件查看效果
 */

const PrecisionWrapper = require('./knowledge-base/scripts/precision-wrapper');

async function main() {
  console.log('🚀 精确读取工具使用示例\n');

  const wrapper = new PrecisionWrapper();

  try {
    // 读取设计（替换为你的节点ID和文件Key）
    console.log('步骤 1: 读取设计...');
    const { design, validation } = await wrapper.readDesign(
      '120-11727',  // 你的 Figma 节点 ID
      'wSrmWpmZBoUGq8AwFYZiCz'  // 你的 Figma 文件 Key
    );

    console.log('\n✅ 设计读取成功');
    console.log('  位置:', design.position);
    console.log('  尺寸:', design.size);
    console.log('  颜色:', design.colors.fills[0]?.color);

    // 生成 CSS
    console.log('\n步骤 2: 生成 CSS...');
    const css = wrapper.generateCode(design, 'css');
    console.log('\n✅ CSS 生成成功');
    console.log(css);

    // 生成 React 样式
    console.log('\n步骤 3: 生成 React 样式...');
    const reactStyle = wrapper.generateCode(design, 'react');
    console.log('\n✅ React 样式生成成功');
    console.log(JSON.stringify(reactStyle, null, 2));

    console.log('\n🎉 完成！设计已精确读取并生成代码。');

  } catch (error) {
    console.error('❌ 错误:', error.message);
  }
}

// 运行
main();
