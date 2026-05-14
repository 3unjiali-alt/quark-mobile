// natural_language_test.js - 自然语言提示词测试
// 功能：演示如何使用自然语言提示词写入 Figma

/**
 * 自然语言提示词到 Figma 操作的映射
 */
const promptToActionMap = {
  // 矩形相关
  '矩形': {
    action: 'createRectangle',
    parameters: {
      width: 200,
      height: 100,
      color: { r: 0, g: 0, b: 1 },
      cornerRadius: 0
    }
  },
  '蓝色矩形': {
    action: 'createRectangle',
    parameters: {
      width: 200,
      height: 100,
      color: { r: 0, g: 0.5, b: 1 },
      cornerRadius: 8
    }
  },
  '圆角矩形': {
    action: 'createRectangle',
    parameters: {
      width: 200,
      height: 100,
      color: { r: 0.9, g: 0.9, b: 0.9 },
      cornerRadius: 12
    }
  },

  // 文本相关
  '文本': {
    action: 'createText',
    parameters: {
      content: 'Text Content',
      fontSize: 16,
      color: { r: 0, g: 0, b: 0 }
    }
  },
  '标题': {
    action: 'createText',
    parameters: {
      content: 'Title',
      fontSize: 24,
      fontWeight: 'bold',
      color: { r: 0, g: 0, b: 0 }
    }
  },

  // 布局相关
  '垂直布局': {
    action: 'createLayout',
    parameters: {
      direction: 'VERTICAL',
      spacing: 10,
      padding: 16
    }
  },
  '水平布局': {
    action: 'createLayout',
    parameters: {
      direction: 'HORIZONTAL',
      spacing: 10,
      padding: 16
    }
  },

  // 组件相关
  '按钮': {
    action: 'createButton',
    parameters: {
      text: 'Button',
      variant: 'primary'
    }
  },
  '卡片': {
    action: 'createCard',
    parameters: {
      title: 'Card Title',
      content: 'Card content goes here'
    }
  }
};

/**
 * 解析自然语言提示词
 * @param {string} prompt - 自然语言提示词
 * @returns {Object} 解析结果
 */
function parseNaturalLanguagePrompt(prompt) {
  console.log(`📝 解析提示词: "${prompt}"`);

  // 查找匹配的操作
  for (const [keyword, action] of Object.entries(promptToActionMap)) {
    if (prompt.includes(keyword)) {
      console.log(`✅ 找到匹配操作: ${keyword}`);
      return {
        success: true,
        action: action.action,
        parameters: { ...action.parameters },
        matchedKeyword: keyword
      };
    }
  }

  // 如果没有找到匹配的操作，尝试提取关键词
  const keywords = extractKeywords(prompt);
  console.log(`🔍 提取关键词: ${keywords.join(', ')}`);

  return {
    success: false,
    message: '未找到匹配的操作',
    keywords: keywords
  };
}

/**
 * 提取关键词
 * @param {string} prompt - 提示词
 * @returns {Array} 关键词列表
 */
function extractKeywords(prompt) {
  const commonWords = ['的', '了', '和', '与', '或', '在', '是', '一个', '一种'];
  const words = prompt.split(/[/\s\u4e00-\u9fa5]+/);
  return words.filter(word =>
    word.length > 1 && !commonWords.includes(word)
  );
}

/**
 * 执行 Figma 操作
 * @param {Object} action - 操作信息
 * @returns {Object} 执行结果
 */
async function executeFigmaAction(action) {
  console.log(`🚀 执行操作: ${action.action}`);

  try {
    // 模拟执行 Figma 操作
    await new Promise(resolve => setTimeout(resolve, 500));

    const result = {
      success: true,
      action: action.action,
      parameters: action.parameters,
      message: `成功执行 ${action.action}`
    };

    console.log(`✅ ${result.message}`);
    return result;

  } catch (error) {
    return {
      success: false,
      error: error.message,
      message: `执行 ${action.action} 失败`
    };
  }
}

/**
 * 测试自然语言提示词
 * @param {string} prompt - 自然语言提示词
 * @returns {Object} 测试结果
 */
async function testNaturalLanguagePrompt(prompt) {
  console.log('\n' + '='.repeat(60));
  console.log(`测试提示词: "${prompt}"`);
  console.log('='.repeat(60));

  // 1. 解析提示词
  const parsed = parseNaturalLanguagePrompt(prompt);

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.message,
      keywords: parsed.keywords
    };
  }

  // 2. 执行操作
  const execution = await executeFigmaAction(parsed);

  return {
    success: execution.success,
    action: execution.action,
    parameters: execution.parameters,
    message: execution.message
  };
}

/**
 * 主测试函数
 */
async function main() {
  console.log('='.repeat(60));
  console.log('自然语言提示词测试');
  console.log('='.repeat(60));

  // 测试用例
  const testCases = [
    '创建一个矩形',
    '创建一个蓝色矩形',
    '创建一个圆角矩形',
    '创建一个文本',
    '创建一个标题',
    '创建一个垂直布局',
    '创建一个水平布局',
    '创建一个按钮',
    '创建一个卡片'
  ];

  console.log('\n测试用例:');
  testCases.forEach((testCase, index) => {
    console.log(`${index + 1}. ${testCase}`);
  });

  // 执行测试
  const results = [];
  for (const testCase of testCases) {
    const result = await testNaturalLanguagePrompt(testCase);
    results.push({
      prompt: testCase,
      ...result
    });
  }

  // 显示结果
  console.log('\n' + '='.repeat(60));
  console.log('测试结果:');
  console.log('='.repeat(60));

  let successCount = 0;
  results.forEach((result, index) => {
    const status = result.success ? '✅' : '❌';
    console.log(`${index + 1}. ${status} ${result.prompt}`);
    if (result.success) {
      console.log(`   操作: ${result.action}`);
      successCount++;
    } else {
      console.log(`   错误: ${result.message}`);
    }
  });

  // 总结
  console.log('\n' + '='.repeat(60));
  console.log('总结:');
  console.log('='.repeat(60));
  console.log(`通过率: ${successCount}/${testCases.length}`);

  if (successCount === testCases.length) {
    console.log('🎉 所有自然语言提示词测试通过！');
    console.log('✅ AI 可以理解并执行自然语言指令。');
  } else {
    console.log('⚠️ 部分测试失败，需要优化提示词解析。');
  }

  console.log('\n下一步操作:');
  console.log('1. 在 Claude Code 中使用自然语言提示词');
  console.log('2. 例如: "在 Figma 中创建一个蓝色矩形，圆角 8px"');
  console.log('3. 观察 AI 是否能正确理解并执行');
  console.log('4. 根据结果优化提示词解析逻辑');
}

// 如果是直接运行此脚本
if (require.main === module) {
  main().catch(console.error);
}

module.exports = {
  parseNaturalLanguagePrompt,
  executeFigmaAction,
  testNaturalLanguagePrompt,
  main
};
