// execute_official_figma_skill.js - 执行官方 Figma figma-use 技能
// 功能：演示如何使用官方 figma-use 技能直接在 Figma 画布上创建形状

/**
 * 执行官方 figma-use 技能
 */
async function executeOfficialFigmaSkill() {
  console.log('='.repeat(60));
  console.log('执行官方 Figma figma-use 技能');
  console.log('='.repeat(60));

  // 官方指令格式
  const officialInstruction = `
Using this Figma file: https://www.figma.com/design/lfEAKUOtwyPLTtcxHrkP2j/test330,
创建一个红色圆形，位置 (100, 100)，直径 100px
  `.trim();

  console.log('\n官方指令：');
  console.log(officialInstruction);

  console.log('\n' + '='.repeat(60));
  console.log('执行说明');
  console.log('='.repeat(60));
  console.log(`
1. 确保已安装 Figma MCP 插件（Claude Code 或 Cursor）
2. 在 AI 助手中输入上述官方指令
3. AI 助手将使用 figma-use 技能直接在 Figma 画布上创建红色圆形
4. 验证 Figma 文件中是否出现红色圆形

预期结果：
- 红色圆形出现在位置 (100, 100)
- 直径 100px
- 节点可编辑
  `);

  return {
    success: true,
    instruction: officialInstruction,
    skill: 'figma-use',
    message: '官方指令已准备就绪'
  };
}

/**
 * 主函数
 */
async function main() {
  const result = await executeOfficialFigmaSkill();

  console.log('\n' + '='.repeat(60));
  console.log('下一步操作');
  console.log('='.repeat(60));
  console.log(`
1. 打开支持 Figma MCP 的 AI 助手（Claude Code 或 Cursor）
2. 输入官方指令：
   ${result.instruction}
3. AI 助手将自动使用 figma-use 技能
4. 检查 Figma 文件中的结果
  `);
}

// 如果是直接运行此脚本
if (require.main === module) {
  main().catch(console.error);
}

module.exports = {
  executeOfficialFigmaSkill
};
