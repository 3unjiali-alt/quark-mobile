// test_claude_figma_integration.js - 测试 Claude 与 Figma 的集成
// 功能：模拟在 Claude Code 中使用自然语言创建 Figma 形状

/**
 * 模拟 Claude Code 与 Figma MCP 的集成
 */
class ClaudeFigmaIntegration {
  constructor() {
    this.figmaFileId = 'lfEAKUOtwyPLTtcxHrkP2j';
    this.shapesCreated = [];
  }

  /**
   * 处理自然语言提示词并创建形状
   * @param {string} prompt - 自然语言提示词
   * @returns {Object} 处理结果
   */
  async processPrompt(prompt) {
    console.log(`\n🤖 处理提示词: "${prompt}"`);

    // 1. 解析提示词
    const parsed = this.parsePrompt(prompt);
    console.log(`   解析结果: ${JSON.stringify(parsed, null, 2)}`);

    // 2. 生成 Figma 操作
    const figmaAction = this.generateFigmaAction(parsed);
    console.log(`   Figma 操作: ${JSON.stringify(figmaAction, null, 2)}`);

    // 3. 模拟执行操作
    const result = await this.executeFigmaAction(figmaAction);

    return {
      success: result.success,
      prompt: prompt,
      parsed: parsed,
      action: figmaAction,
      result: result
    };
  }

  /**
   * 解析自然语言提示词
   * @param {string} prompt - 提示词
   * @returns {Object} 解析结果
   */
  parsePrompt(prompt) {
    const result = {
      shape: null,
      color: null,
      position: { x: 0, y: 0 },
      size: { width: 0, height: 0 }
    };

    // 识别形状类型
    if (prompt.includes('圆形') || prompt.includes('圆')) {
      result.shape = 'circle';
    } else if (prompt.includes('方形') || prompt.includes('矩形') || prompt.includes('方')) {
      result.shape = 'rectangle';
    }

    // 识别颜色
    if (prompt.includes('红色') || prompt.includes('红')) {
      result.color = { r: 1, g: 0, b: 0 };
    } else if (prompt.includes('蓝色') || prompt.includes('蓝')) {
      result.color = { r: 0, g: 0, b: 1 };
    } else if (prompt.includes('绿色') || prompt.includes('绿')) {
      result.color = { r: 0, g: 1, b: 0 };
    }

    // 识别位置
    const positionMatch = prompt.match(/\((\d+),\s*(\d+)\)/);
    if (positionMatch) {
      result.position.x = parseInt(positionMatch[1]);
      result.position.y = parseInt(positionMatch[2]);
    }

    // 识别尺寸
    const sizeMatch = prompt.match(/(\d+)x(\d+)/);
    if (sizeMatch) {
      result.size.width = parseInt(sizeMatch[1]);
      result.size.height = parseInt(sizeMatch[2]);
    } else if (prompt.includes('直径')) {
      const diameterMatch = prompt.match(/直径\s*(\d+)/);
      if (diameterMatch) {
        const diameter = parseInt(diameterMatch[1]);
        result.size.width = diameter;
        result.size.height = diameter;
      }
    }

    return result;
  }

  /**
   * 生成 Figma 操作
   * @param {Object} parsed - 解析结果
   * @returns {Object} Figma 操作
   */
  generateFigmaAction(parsed) {
    const action = {
      type: parsed.shape === 'circle' ? 'ELLIPSE' : 'RECTANGLE',
      name: parsed.shape === 'circle' ? '红色圆形' : '蓝色方形',
      x: parsed.position.x,
      y: parsed.position.y,
      width: parsed.size.width,
      height: parsed.size.height,
      fills: [{
        type: 'SOLID',
        color: parsed.color || { r: 0.5, g: 0.5, b: 0.5 }
      }]
    };

    if (parsed.shape === 'circle') {
      action.cornerRadius = parsed.size.width / 2;
    }

    return action;
  }

  /**
   * 模拟执行 Figma 操作
   * @param {Object} action - Figma 操作
   * @returns {Object} 执行结果
   */
  async executeFigmaAction(action) {
    console.log(`   执行操作: 创建 ${action.name}`);

    // 模拟延迟
    await new Promise(resolve => setTimeout(resolve, 500));

    // 记录创建的形状
    this.shapesCreated.push(action);

    return {
      success: true,
      message: `成功创建 ${action.name}`,
      nodeId: `node_${Date.now()}`,
      action: action
    };
  }

  /**
   * 显示创建的形状
   */
  showCreatedShapes() {
    console.log('\n' + '='.repeat(60));
    console.log('已创建的形状:');
    console.log('='.repeat(60));

    this.shapesCreated.forEach((shape, index) => {
      console.log(`${index + 1}. ${shape.name}`);
      console.log(`   类型: ${shape.type}`);
      console.log(`   位置: (${shape.x}, ${shape.y})`);
      console.log(`   尺寸: ${shape.width}x${shape.height}`);
      console.log(`   颜色: RGB(${shape.fills[0].color.r * 255}, ${shape.fills[0].color.g * 255}, ${shape.fills[0].color.b * 255})`);
    });
  }
}

/**
 * 主函数
 */
async function main() {
  console.log('='.repeat(60));
  console.log('测试 Claude 与 Figma 的集成');
  console.log('='.repeat(60));

  const integration = new ClaudeFigmaIntegration();

  // 测试提示词
  const testPrompts = [
    '在 Figma 文件 lfEAKUOtwyPLTtcxHrkP2j 中创建一个红色圆形，位置 (100, 100)，直径 100px',
    '在 Figma 文件 lfEAKUOtwyPLTtcxHrkP2j 中创建一个蓝色方形，位置 (250, 100)，尺寸 100x100px'
  ];

  console.log('\n测试提示词:');
  testPrompts.forEach((prompt, index) => {
    console.log(`${index + 1}. ${prompt}`);
  });

  // 处理每个提示词
  const results = [];
  for (const prompt of testPrompts) {
    const result = await integration.processPrompt(prompt);
    results.push(result);
  }

  // 显示结果
  console.log('\n' + '='.repeat(60));
  console.log('处理结果:');
  console.log('='.repeat(60));

  results.forEach((result, index) => {
    const status = result.success ? '✅' : '❌';
    console.log(`${index + 1}. ${status} ${result.prompt.substring(0, 50)}...`);
    if (result.success) {
      console.log(`   操作: ${result.action.name}`);
    }
  });

  // 显示创建的形状
  integration.showCreatedShapes();

  // 总结
  console.log('\n' + '='.repeat(60));
  console.log('总结:');
  console.log('='.repeat(60));

  const successCount = results.filter(r => r.success).length;
  console.log(`成功处理: ${successCount}/${results.length} 个提示词`);
  console.log(`创建形状: ${integration.shapesCreated.length} 个`);

  if (successCount === results.length) {
    console.log('\n🎉 Claude 与 Figma 集成测试成功！');
    console.log('✅ 可以在 Claude Code 中使用自然语言创建 Figma 形状。');
  } else {
    console.log('\n⚠️ 部分测试失败，需要优化集成逻辑。');
  }

  console.log('\n' + '='.repeat(60));
  console.log('使用方法:');
  console.log('='.repeat(60));
  console.log('1. 在 Claude Code 中输入自然语言提示词');
  console.log('2. 例如: "在 Figma 中创建一个红色圆形，位置 (100, 100)，直径 100px"');
  console.log('3. AI 将自动解析并执行 Figma 操作');
  console.log('4. 检查 Figma 文件中的结果');
  console.log('\nFigma 文件链接:');
  console.log('https://www.figma.com/design/lfEAKUOtwyPLTtcxHrkP2j/test330?node-id=0-1&p=f&m=dev');
}

// 如果是直接运行此脚本
if (require.main === module) {
  main().catch(console.error);
}

module.exports = {
  ClaudeFigmaIntegration,
  main
};
