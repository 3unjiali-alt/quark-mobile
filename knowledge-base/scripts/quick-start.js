/**
 * 快速开始脚本
 * 一键运行精确读取工具
 */

const PrecisionWrapper = require('./precision-wrapper');
const { quickCheck } = require('./checklist');

// 🎯 主函数：一键读取设计
async function quickReadDesign() {
  console.log('🚀 快速读取设计\n');

  // 创建包装器
  const wrapper = new PrecisionWrapper();

  // 示例：读取 Tabs 组件设计
  try {
    console.log('步骤 1: 读取设计...');
    const { design, validation } = await wrapper.readDesign(
      '120-11727',  // 替换为你的节点 ID
      'wSrmWpmZBoUGq8AwFYZiCz'  // 替换为你的文件 Key
    );

    console.log('✅ 设计读取成功');
    console.log('  位置:', design.position);
    console.log('  尺寸:', design.size);
    console.log('  颜色:', design.colors.fills[0]?.color);

    // 步骤 2: 生成 CSS
    console.log('\n步骤 2: 生成 CSS...');
    const css = wrapper.generateCode(design, 'css');
    console.log('✅ CSS 生成成功');
    console.log('\n生成的 CSS:');
    console.log(css);

    // 步骤 3: 生成 React 样式
    console.log('\n步骤 3: 生成 React 样式...');
    const reactStyle = wrapper.generateCode(design, 'react');
    console.log('✅ React 样式生成成功');
    console.log('\n生成的 React 样式:');
    console.log(JSON.stringify(reactStyle, null, 2));

    console.log('\n🎉 完成！设计已精确读取并生成代码。');

  } catch (error) {
    console.error('❌ 错误:', error.message);
  }
}

// 🎯 检查代码是否符合要求
function quickCheckCode() {
  console.log('🔍 检查代码是否符合要求\n');

  // 示例代码
  const exampleCode = `
    const reader = new FigmaPrecisionReader();
    const design = reader.readPrecisionDesign(figmaNode);
    const validator = new DesignValidator();
    const result = validator.validateComponent(figmaNode, expectedDesign);
  `;

  const report = quickCheck(exampleCode);

  console.log('\n检查结果:');
  console.log(`通过率: ${report.summary.passRate}%`);
  console.log(`问题数量: ${report.summary.failed}`);

  if (report.summary.failed > 0) {
    console.log('\n需要修复的问题:');
    report.failedItems.forEach(item => {
      console.log(`- ${item.item}`);
      console.log(`  建议: ${item.fix}`);
    });
  }
}

// 🎯 运行所有示例
async function runAllExamples() {
  console.log('🎯 运行所有示例\n');

  // 读取设计
  await quickReadDesign();

  console.log('\n' + '='.repeat(50) + '\n');

  // 检查代码
  quickCheckCode();
}

// 🎯 显示使用帮助
function showHelp() {
  console.log('📚 使用帮助\n');
  console.log('1. 读取设计:');
  console.log('   node knowledge-base/scripts/quick-start.js --read\n');
  console.log('2. 检查代码:');
  console.log('   node knowledge-base/scripts/quick-start.js --check\n');
  console.log('3. 运行所有示例:');
  console.log('   node knowledge-base/scripts/quick-start.js --all\n');
  console.log('4. 查看完整指南:');
  console.log('   open knowledge-base/USAGE_GUIDE_SIMPLE.md\n');
}

// 主程序
async function main() {
  const args = process.argv.slice(2);
  const command = args[0];

  switch (command) {
    case '--read':
      await quickReadDesign();
      break;
    case '--check':
      quickCheckCode();
      break;
    case '--all':
      await runAllExamples();
      break;
    case '--help':
    case '-h':
      showHelp();
      break;
    default:
      showHelp();
  }
}

// 如果直接运行此文件
if (require.main === module) {
  main().catch(console.error);
}

module.exports = {
  quickReadDesign,
  quickCheckCode,
  runAllExamples,
  showHelp
};
