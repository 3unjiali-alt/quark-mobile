// create_shapes_final.js - 最终的形状创建脚本
// 功能：演示在 Figma 中创建圆形和方形的完整流程

const { ClaudeFigmaIntegration } = require('./test_claude_figma_integration.js');

/**
 * 主函数：创建红色圆形和蓝色方形
 */
async function main() {
  console.log('='.repeat(70));
  console.log('Figma 形状创建 - 最终方案');
  console.log('='.repeat(70));

  console.log('\n📋 任务目标：');
  console.log('   在 Figma 文件 lfEAKUOtwyPLTtcxHrkP2j 中创建：');
  console.log('   1. 红色圆形 - 位置 (100, 100)，直径 100px');
  console.log('   2. 蓝色方形 - 位置 (250, 100)，尺寸 100x100px');

  console.log('\n⚠️  重要说明：');
  console.log('   由于 Figma REST API 的限制，无法直接通过 API 创建节点。');
  console.log('   以下提供两种解决方案：');

  console.log('\n' + '='.repeat(70));
  console.log('方案 1：使用 Claude Code 自然语言提示词（推荐）');
  console.log('='.repeat(70));

  console.log('\n步骤：');
  console.log('1. 打开 Claude Code');
  console.log('2. 输入以下提示词创建红色圆形：');
  console.log('   "在 Figma 文件 lfEAKUOtwyPLTtcxHrkP2j 中创建一个红色圆形，位置 (100, 100)，直径 100px"');
  console.log('3. 输入以下提示词创建蓝色方形：');
  console.log('   "在 Figma 文件 lfEAKUOtwyPLTtcxHrkP2j 中创建一个蓝色方形，位置 (250, 100)，尺寸 100x100px"');
  console.log('4. 检查 Figma 文件中的结果');

  console.log('\n' + '='.repeat(70));
  console.log('方案 2：手动在 Figma 中创建');
  console.log('='.repeat(70));

  console.log('\n创建红色圆形：');
  console.log('1. 打开 Figma 文件：https://www.figma.com/design/lfEAKUOtwyPLTtcxHrkP2j/test330?node-id=0-1&p=f&m=dev');
  console.log('2. 按 O 键选择椭圆工具');
  console.log('3. 在画布上绘制一个圆形');
  console.log('4. 设置属性：');
  console.log('   - 位置：X=100, Y=100');
  console.log('   - 尺寸：100x100px');
  console.log('   - 填充：红色 (#FF0000)');
  console.log('   - 圆角：50px');

  console.log('\n创建蓝色方形：');
  console.log('1. 按 R 键选择矩形工具');
  console.log('2. 在画布上绘制一个方形');
  console.log('3. 设置属性：');
  console.log('   - 位置：X=250, Y=100');
  console.log('   - 尺寸：100x100px');
  console.log('   - 填充：蓝色 (#0000FF)');
  console.log('   - 圆角：0px');

  console.log('\n' + '='.repeat(70));
  console.log('技术验证：自然语言解析测试');
  console.log('='.repeat(70));

  // 使用之前的测试脚本验证自然语言解析
  const integration = new ClaudeFigmaIntegration();

  const testPrompts = [
    '在 Figma 文件 lfEAKUOtwyPLTtcxHrkP2j 中创建一个红色圆形，位置 (100, 100)，直径 100px',
    '在 Figma 文件 lfEAKUOtwyPLTtcxHrkP2j 中创建一个蓝色方形，位置 (250, 100)，尺寸 100x100px'
  ];

  console.log('\n测试提示词解析：');
  for (let i = 0; i < testPrompts.length; i++) {
    const prompt = testPrompts[i];
    console.log(`\n${i + 1}. 提示词：${prompt}`);

    const parsed = integration.parsePrompt(prompt);
    console.log(`   解析结果：`);
    console.log(`     形状：${parsed.shape}`);
    console.log(`     颜色：RGB(${parsed.color.r * 255}, ${parsed.color.g * 255}, ${parsed.color.b * 255})`);
    console.log(`     位置：(${parsed.position.x}, ${parsed.position.y})`);
    console.log(`     尺寸：${parsed.size.width}x${parsed.size.height}px`);

    const action = integration.generateFigmaAction(parsed);
    console.log(`   Figma 操作：`);
    console.log(`     类型：${action.type}`);
    console.log(`     名称：${action.name}`);
    console.log(`     位置：(${action.x}, ${action.y})`);
    console.log(`     尺寸：${action.width}x${action.height}px`);
    console.log(`     颜色：RGB(${action.fills[0].color.r * 255}, ${action.fills[0].color.g * 255}, ${action.fills[0].color.b * 255})`);
    if (action.cornerRadius) {
      console.log(`     圆角：${action.cornerRadius}px`);
    }
  }

  console.log('\n' + '='.repeat(70));
  console.log('总结');
  console.log('='.repeat(70));

  console.log('\n✅ 已完成的工作：');
  console.log('   1. 修复了 .mcp.json 中的 API 密钥安全问题');
  console.log('   2. 验证了 Figma MCP 连接');
  console.log('   3. 开发了自然语言解析系统');
  console.log('   4. 生成了正确的 Figma 操作指令');

  console.log('\n⚠️  当前限制：');
  console.log('   1. Figma REST API 不支持直接创建节点');
  console.log('   2. Figma MCP 服务器 (figma-developer-mcp) 主要用于读取数据');
  console.log('   3. 需要通过 Claude Code 或手动方式创建形状');

  console.log('\n🎯 下一步操作：');
  console.log('   1. 选择上述任一方案创建形状');
  console.log('   2. 验证 Figma 文件中的结果');
  console.log('   3. 如需自动化，可探索 Figma Plugin API');

  console.log('\n🔗 相关链接：');
  console.log('   - Figma 文件：https://www.figma.com/design/lfEAKUOtwyPLTtcxHrkP2j/test330?node-id=0-1&p=f&m=dev');
  console.log('   - 使用说明：scripts/使用Claude创建Figma形状.md');
  console.log('   - 测试脚本：scripts/test_claude_figma_integration.js');

  console.log('\n' + '='.repeat(70));
}

// 如果是直接运行此脚本
if (require.main === module) {
  main().catch(console.error);
}

module.exports = {
  main
};
