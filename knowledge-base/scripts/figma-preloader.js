/**
 * Figma 设计预读取脚本
 * 一次性获取组件的所有设计细节，避免反复读取
 */

const fs = require('fs');
const path = require('path');

class FigmaPreloader {
  constructor() {
    this.cacheDir = path.join(__dirname, '../.figma-cache');
    this.ensureCacheDir();
  }

  ensureCacheDir() {
    if (!fs.existsSync(this.cacheDir)) {
      fs.mkdirSync(this.cacheDir, { recursive: true });
    }
  }

  /**
   * 预读取 Figma 节点设计信息
   * @param {string} nodeId - Figma 节点 ID
   * @param {string} fileKey - Figma 文件 Key
   * @returns {Promise<Object>} 设计信息缓存
   */
  async preloadNodeDesign(nodeId, fileKey) {
    const cacheKey = `${fileKey}_${nodeId}`;
    const cachePath = path.join(this.cacheDir, `${cacheKey}.json`);

    // 检查缓存
    if (fs.existsSync(cachePath)) {
      console.log(`✅ 使用缓存: ${cacheKey}`);
      return JSON.parse(fs.readFileSync(cachePath, 'utf8'));
    }

    // 获取设计上下文
    const designContext = await this.fetchDesignContext(nodeId, fileKey);

    // 获取元数据
    const metadata = await this.fetchMetadata(nodeId, fileKey);

    // 获取截图
    const screenshot = await this.fetchScreenshot(nodeId, fileKey);

    // 组合所有信息
    const designInfo = {
      nodeId,
      fileKey,
      timestamp: new Date().toISOString(),
      designContext,
      metadata,
      screenshotUrl: screenshot,
      // 提取的设计令牌
      tokens: this.extractTokens(designContext),
      // 组件规格
      specs: this.extractSpecs(metadata),
      // 布局信息
      layout: this.extractLayout(metadata)
    };

    // 保存到缓存
    fs.writeFileSync(cachePath, JSON.stringify(designInfo, null, 2));
    console.log(`✅ 缓存已保存: ${cachePath}`);

    return designInfo;
  }

  /**
   * 提取设计令牌
   */
  extractTokens(designContext) {
    const tokens = {
      colors: [],
      spacing: [],
      radius: [],
      typography: []
    };

    // 从代码中提取 CSS 变量
    const code = designContext.code || '';
    const varRegex = /var\(--([^)]+)\)/g;
    let match;

    while ((match = varRegex.exec(code)) !== null) {
      const varName = match[1];
      if (varName.startsWith('color-')) {
        tokens.colors.push(varName);
      } else if (varName.startsWith('spacing-')) {
        tokens.spacing.push(varName);
      } else if (varName.startsWith('radius-')) {
        tokens.radius.push(varName);
      } else if (varName.startsWith('typography-')) {
        tokens.typography.push(varName);
      }
    }

    return tokens;
  }

  /**
   * 提取组件规格
   */
  extractSpecs(metadata) {
    const specs = {
      width: 0,
      height: 0,
      children: [],
      properties: {}
    };

    // 解析 Figma 元数据 XML
    if (metadata && metadata.includes('<node')) {
      // 提取尺寸信息
      const widthMatch = metadata.match(/width="([^"]+)"/);
      const heightMatch = metadata.match(/height="([^"]+)"/);

      if (widthMatch) specs.width = parseInt(widthMatch[1]);
      if (heightMatch) specs.height = parseInt(heightMatch[1]);
    }

    return specs;
  }

  /**
   * 提取布局信息
   */
  extractLayout(metadata) {
    const layout = {
      type: 'frame',
      direction: 'vertical',
      alignment: 'center',
      gap: 0
    };

    // 这里可以根据元数据解析布局类型
    // 简化版本，实际应用中需要更复杂的解析逻辑

    return layout;
  }

  /**
   * 模拟获取设计上下文
   */
  async fetchDesignContext(nodeId, fileKey) {
    // 实际应用中调用 mcp__figma__get_design_context
    // 这里返回模拟数据
    return {
      code: `// Design context for node ${nodeId}`,
      screenshot: '',
      metadata: {}
    };
  }

  /**
   * 模拟获取元数据
   */
  async fetchMetadata(nodeId, fileKey) {
    // 实际应用中调用 mcp__figma__get_metadata
    return `<node id="${nodeId}" width="375" height="667" />`;
  }

  /**
   * 模拟获取截图
   */
  async fetchScreenshot(nodeId, fileKey) {
    // 实际应用中调用 mcp__figma__get_screenshot
    return `https://figma.com/screenshot/${fileKey}/${nodeId}`;
  }

  /**
   * 获取缓存的组件信息
   */
  getComponentInfo(componentName) {
    const cacheFiles = fs.readdirSync(this.cacheDir);
    const componentFile = cacheFiles.find(f => f.includes(componentName));

    if (componentFile) {
      const cachePath = path.join(this.cacheDir, componentFile);
      return JSON.parse(fs.readFileSync(cachePath, 'utf8'));
    }

    return null;
  }

  /**
   * 清除缓存
   */
  clearCache() {
    if (fs.existsSync(this.cacheDir)) {
      fs.rmSync(this.cacheDir, { recursive: true, force: true });
      console.log('✅ 缓存已清除');
    }
  }
}

module.exports = FigmaPreloader;

// 使用示例
// const preloader = new FigmaPreloader();
// preloader.preloadNodeDesign('120-11727', 'wSrmWpmZBoUGq8AwFYZiCz');
