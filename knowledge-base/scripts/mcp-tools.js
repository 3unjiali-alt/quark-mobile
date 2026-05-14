/**
 * Figma MCP 工具封装
 * 封装 Figma MCP 服务器的工具调用
 */

const { execSync } = require('child_process');

/**
 * 调用 Figma MCP 工具获取设计上下文
 */
async function getFigmaDesignContext(params) {
  const { nodeId, fileKey, clientLanguages = 'typescript,tsx', clientFrameworks = 'react' } = params;

  try {
    // 构建 MCP 工具调用命令
    const command = `
      npx -y @modelcontextprotocol/inspector \
        --tool mcp__figma__get_design_context \
        --nodeId ${nodeId} \
        --fileKey ${fileKey} \
        --clientLanguages ${clientLanguages} \
        --clientFrameworks ${clientFrameworks}
    `;

    // 执行命令并获取输出
    const output = execSync(command, { encoding: 'utf8' });

    // 解析 JSON 输出
    const result = JSON.parse(output);

    return result;

  } catch (error) {
    console.error('MCP 工具调用失败:', error.message);
    throw error;
  }
}

/**
 * 调用 Figma MCP 工具获取截图
 */
async function getFigmaScreenshot(params) {
  const { nodeId, fileKey } = params;

  try {
    const command = `
      npx -y @modelcontextprotocol/inspector \
        --tool mcp__figma__get_screenshot \
        --nodeId ${nodeId} \
        --fileKey ${fileKey}
    `;

    const output = execSync(command, { encoding: 'utf8' });
    return JSON.parse(output);

  } catch (error) {
    console.error('获取截图失败:', error.message);
    throw error;
  }
}

/**
 * 调用 Figma MCP 工具执行 JavaScript 代码
 */
async function useFigma(params) {
  const { fileKey, code, description } = params;

  try {
    // 转义代码中的特殊字符
    const escapedCode = code.replace(/"/g, '\\"').replace(/\n/g, '\\n');

    const command = `
      npx -y @modelcontextprotocol/inspector \
        --tool mcp__figma__use_figma \
        --fileKey ${fileKey} \
        --code "${escapedCode}" \
        --description "${description}"
    `;

    const output = execSync(command, { encoding: 'utf8' });
    return JSON.parse(output);

  } catch (error) {
    console.error('执行 Figma 代码失败:', error.message);
    throw error;
  }
}

/**
 * 获取 Figma 组件的 Code Connect 映射
 */
async function getCodeConnectMap(params) {
  const { nodeId, fileKey, codeConnectLabel = 'React' } = params;

  try {
    const command = `
      npx -y @modelcontextprotocol/inspector \
        --tool mcp__figma__get_code_connect_map \
        --nodeId ${nodeId} \
        --fileKey ${fileKey} \
        --codeConnectLabel ${codeConnectLabel}
    `;

    const output = execSync(command, { encoding: 'utf8' });
    return JSON.parse(output);

  } catch (error) {
    console.error('获取 Code Connect 映射失败:', error.message);
    throw error;
  }
}

/**
 * 批量同步多个组件
 */
async function syncMultipleComponents(components) {
  const results = [];

  for (const component of components) {
    try {
      console.log(`🔄 同步组件: ${component.name}`);
      const result = await getFigmaDesignContext({
        nodeId: component.nodeId,
        fileKey: component.fileKey
      });

      results.push({
        component: component.name,
        success: true,
        data: result
      });

    } catch (error) {
      results.push({
        component: component.name,
        success: false,
        error: error.message
      });
    }
  }

  return results;
}

/**
 * 监听 Figma 文件变更（轮询方式）
 */
function startPolling(fileKey, interval = 30000) {
  console.log(`开始监听 Figma 文件: ${fileKey}`);
  console.log(`轮询间隔: ${interval}ms`);

  setInterval(async () => {
    try {
      // 这里可以实现文件变更检测逻辑
      // 例如：比较文件的 lastModified 时间戳
      console.log('检查 Figma 文件变更...');
    } catch (error) {
      console.error('轮询错误:', error.message);
    }
  }, interval);
}

module.exports = {
  getFigmaDesignContext,
  getFigmaScreenshot,
  useFigma,
  getCodeConnectMap,
  syncMultipleComponents,
  startPolling
};