// create_red_circle.js - 创建红色圆形的脚本
// 功能：处理用户的自然语言请求并生成 Figma 插件脚本

const { ClaudeFigmaIntegration } = require('./test_claude_figma_integration.js');

/**
 * 处理创建红色圆形的请求
 * @param {string} prompt - 用户的自然语言请求
 * @returns {Object} 处理结果
 */
async function handleCreateRedCircle(prompt) {
  console.log('='.repeat(60));
  console.log('处理创建红色圆形的请求');
  console.log('='.repeat(60));

  console.log(`\n用户请求：${prompt}`);

  // 1. 解析提示词
  const integration = new ClaudeFigmaIntegration();
  const parsed = integration.parsePrompt(prompt);

  console.log('\n解析结果：');
  console.log(`  形状：${parsed.shape}`);
  console.log(`  颜色：RGB(${parsed.color.r * 255}, ${parsed.color.g * 255}, ${parsed.color.b * 255})`);
  console.log(`  位置：(${parsed.position.x}, ${parsed.position.y})`);
  console.log(`  尺寸：${parsed.size.width}x${parsed.size.height}px`);

  // 2. 生成 Figma 操作
  const action = integration.generateFigmaAction(parsed);

  console.log('\nFigma 操作：');
  console.log(`  类型：${action.type}`);
  console.log(`  名称：${action.name}`);
  console.log(`  位置：(${action.x}, ${action.y})`);
  console.log(`  尺寸：${action.width}x${action.height}px`);
  console.log(`  颜色：RGB(${action.fills[0].color.r * 255}, ${action.fills[0].color.g * 255}, ${action.fills[0].color.b * 255})`);
  console.log(`  圆角：${action.cornerRadius}px`);

  // 3. 生成 Figma 插件脚本
  const pluginScript = generatePluginScript(action);

  console.log('\n' + '='.repeat(60));
  console.log('Figma 插件脚本');
  console.log('='.repeat(60));
  console.log(pluginScript);

  // 4. 提供使用指导
  console.log('\n' + '='.repeat(60));
  console.log('使用指导');
  console.log('='.repeat(60));
  console.log(`
1. 打开 Figma 文件：
   https://www.figma.com/design/lfEAKUOtwyPLTtcxHrkP2j/test330

2. 打开插件开发工具：
   - 按 Ctrl + Shift + P (Windows) 或 Cmd + Shift + P (Mac)
   - 输入 "Plugins" 或 "插件"
   - 选择 "Development" → "Run plugin..."

3. 创建新插件：
   - 点击 "Create new plugin"
   - 选择 "Code" 模式

4. 粘贴脚本：
   - 将上面的插件脚本复制
   - 粘贴到代码编辑器中

5. 运行插件：
   - 点击 "Run" 按钮
   - 或按 Ctrl + Enter (Windows) / Cmd + Enter (Mac)

6. 验证结果：
   - 检查画布上是否出现红色圆形
   - 位置：(${action.x}, ${action.y})
   - 尺寸：${action.width}x${action.height}px
  `);

  return {
    success: true,
    parsed: parsed,
    action: action,
    pluginScript: pluginScript,
    message: '红色圆形创建脚本已生成'
  };
}

/**
 * 生成 Figma 插件脚本
 * @param {Object} action - Figma 操作
 * @returns {string} 插件脚本
 */
function generatePluginScript(action) {
  return `// 自动生成的 Figma 插件脚本
// 功能：创建 ${action.name}
// 生成时间：${new Date().toISOString()}

try {
  // 获取当前页面
  const page = figma.currentPage;

  // 创建 ${action.name}
  const shape = figma.${action.type === 'ELLIPSE' ? 'createEllipse()' : 'createRectangle()'};

  // 设置名称
  shape.name = "${action.name}";

  // 设置填充颜色
  shape.fills = [{ type: 'SOLID', color: { r: ${action.fills[0].color.r}, g: ${action.fills[0].color.g}, b: ${action.fills[0].color.b} } }];

  // 设置尺寸
  shape.resize(${action.width}, ${action.height});

  // 设置位置
  shape.x = ${action.x};
  shape.y = ${action.y};

  // 设置圆角（如果是圆形）
  ${action.cornerRadius ? `shape.cornerRadius = ${action.cornerRadius};` : ''}

  // 添加到页面
  page.appendChild(shape);

  return {
    success: true,
    nodeId: shape.id,
    name: shape.name,
    position: { x: shape.x, y: shape.y },
    size: { width: shape.width, height: shape.height },
    message: "${action.name} 创建成功"
  };
} catch (error) {
  return {
    success: false,
    error: error.message,
    message: "创建 ${action.name} 时出错"
  };
}`;
}

/**
 * 主函数
 */
async function main() {
  const prompt = '在 Figma 文件 lfEAKUOtwyPLTtcxHrkP2j 中创建一个红色圆形，位置 (100, 100)，直径 100px';
  await handleCreateRedCircle(prompt);
}

// 如果是直接运行此脚本
if (require.main === module) {
  main().catch(console.error);
}

module.exports = {
  handleCreateRedCircle,
  generatePluginScript
};
