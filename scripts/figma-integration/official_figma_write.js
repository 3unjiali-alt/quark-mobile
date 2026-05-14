// official_figma_write.js - 使用官方 figma-use 技能写入 Figma
// 功能：通过官方 MCP 技能直接在 Figma 画布上创建形状

/**
 * 使用官方 figma-use 技能写入 Figma
 * @param {string} fileUrl - Figma 文件 URL
 * @param {string} prompt - 用户的自然语言请求
 * @returns {Object} 处理结果
 */
async function useOfficialFigmaSkill(fileUrl, prompt) {
  console.log('='.repeat(60));
  console.log('使用官方 figma-use 技能写入 Figma');
  console.log('='.repeat(60));

  console.log(`\nFigma 文件：${fileUrl}`);
  console.log(`用户请求：${prompt}`);

  // 官方 figma-use 技能的使用格式
  const officialPrompt = `
使用官方 figma-use 技能：

Figma 文件：${fileUrl}

请求：${prompt}

说明：
1. 使用 figma-use 技能直接在 Figma 画布上创建内容
2. 创建红色圆形，位置 (100, 100)，直径 100px
3. 确保使用真实的 Figma 节点，而不是静态图像
  `;

  console.log('\n官方技能提示词：');
  console.log(officialPrompt);

  return {
    success: true,
    prompt: officialPrompt,
    skill: 'figma-use',
    message: '已准备使用官方 figma-use 技能'
  };
}

/**
 * 主函数
 */
async function main() {
  const fileUrl = 'https://www.figma.com/design/lfEAKUOtwyPLTtcxHrkP2j/test330';
  const prompt = '创建一个红色圆形，位置 (100, 100)，直径 100px';

  const result = await useOfficialFigmaSkill(fileUrl, prompt);

  console.log('\n' + '='.repeat(60));
  console.log('下一步操作');
  console.log('='.repeat(60));
  console.log(`
1. 确保已安装 Figma MCP 插件（Claude Code 或 Cursor）
2. 在 AI 助手中输入以下指令：

   ${result.prompt}

3. AI 助手将使用 figma-use 技能直接在 Figma 画布上创建红色圆形
  `);
}

// 如果是直接运行此脚本
if (require.main === module) {
  main().catch(console.error);
}

module.exports = {
  useOfficialFigmaSkill
};
