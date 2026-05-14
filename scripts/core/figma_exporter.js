// figma_exporter.js - Figma 数据导出脚本
// 功能：将设计系统数据导出为各种格式

/**
 * 导出设计系统数据为 JSON
 * @param {Object} data - 设计系统数据
 * @returns {Object} 导出结果
 */
function exportToJSON(data) {
  try {
    const jsonString = JSON.stringify(data, null, 2);
    return {
      success: true,
      format: 'json',
      data: jsonString,
      size: jsonString.length
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * 导出设计系统数据为 Markdown
 * @param {Object} data - 设计系统数据
 * @returns {Object} 导出结果
 */
function exportToMarkdown(data) {
  try {
    let markdown = `# 设计系统分析报告\n\n`;
    markdown += `**文件名称**: ${data.metadata?.name || '未知'}\n`;
    markdown += `**生成时间**: ${new Date().toISOString()}\n\n`;

    // 颜色系统
    if (data.colors) {
      markdown += `## 颜色系统\n\n`;
      markdown += `| 名称 | HEX值 | 使用次数 |\n`;
      markdown += `|------|--------|----------|\n`;
      data.colors.palette.forEach(color => {
        markdown += `| ${color.name} | ${color.hex} | ${color.usage} |\n`;
      });
      markdown += `\n`;
    }

    // 字体系统
    if (data.typography) {
      markdown += `## 字体系统\n\n`;
      markdown += `**字体族**: ${data.typography.fontFamilies.join(', ')}\n\n`;
      markdown += `| 样式名称 | 字体 | 字号 | 字重 |\n`;
      markdown += `|----------|------|------|------|\n`;
      data.typography.textStyles.forEach(style => {
        markdown += `| ${style.fontFamily} ${style.fontWeight} | ${style.fontFamily} | ${style.fontSize}px | ${style.fontWeight} |\n`;
      });
      markdown += `\n`;
    }

    // 组件统计
    if (data.components) {
      markdown += `## 组件统计\n\n`;
      markdown += `- 总组件数: ${data.components.totalComponents}\n`;
      markdown += `- 组件集数: ${data.components.totalComponentSets}\n`;
      markdown += `\n`;
    }

    return {
      success: true,
      format: 'markdown',
      data: markdown,
      size: markdown.length
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * 导出组件清单
 * @param {Array} components - 组件列表
 * @returns {Object} 导出结果
 */
function exportComponentList(components) {
  try {
    let markdown = `# 组件清单\n\n`;
    markdown += `| ID | 名称 | 类型 | 宽度 | 高度 | 使用次数 |\n`;
    markdown += `|----|------|------|------|------|----------|\n`;

    components.forEach(comp => {
      markdown += `| ${comp.id} | ${comp.name} | ${comp.type} | ${comp.width || '-'} | ${comp.height || '-'} | ${comp.usage || 0} |\n`;
    });

    return {
      success: true,
      format: 'markdown',
      data: markdown,
      size: markdown.length
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * 导出设计变量
 * @param {Object} variables - 变量数据
 * @returns {Object} 导出结果
 */
function exportVariables(variables) {
  try {
    let markdown = `# 设计变量\n\n`;

    if (variables.collections && variables.collections.length > 0) {
      markdown += `## 变量集合\n\n`;
      variables.collections.forEach(collection => {
        markdown += `- **${collection.name}**: ${collection.variableCount} 个变量\n`;
      });
      markdown += `\n`;
    }

    if (variables.variables && variables.variables.length > 0) {
      markdown += `## 变量详情\n\n`;
      markdown += `| 名称 | 类型 | Key |\n`;
      markdown += `|------|------|-----|\n`;
      variables.variables.forEach(variable => {
        markdown += `| ${variable.name} | ${variable.resolvedType} | ${variable.key} |\n`;
      });
    }

    return {
      success: true,
      format: 'markdown',
      data: markdown,
      size: markdown.length
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * 生成设计系统规范文档
 * @param {Object} data - 设计系统数据
 * @returns {Object} 导出结果
 */
function generateDesignSpecDocument(data) {
  try {
    let markdown = `# 设计系统规范文档\n\n`;
    markdown += `**生成时间**: ${new Date().toISOString()}\n`;
    markdown += `**文件**: ${data.metadata?.name || '未知'}\n\n`;

    // 颜色规范
    markdown += `## 颜色规范\n\n`;
    markdown += `### 品牌色\n\n`;
    if (data.colors && data.colors.palette) {
      const brandColors = data.colors.palette.filter(c =>
        c.name.toLowerCase().includes('brand') ||
        c.name.toLowerCase().includes('primary')
      );
      brandColors.forEach(color => {
        markdown += `- **${color.name}**: ${color.hex}\n`;
      });
    }
    markdown += `\n`;

    // 字体规范
    markdown += `## 字体规范\n\n`;
    if (data.typography) {
      markdown += `**主要字体**: ${data.typography.fontFamilies.join(', ')}\n\n`;
      markdown += `### 文本样式\n\n`;
      data.typography.textStyles.slice(0, 10).forEach(style => {
        markdown += `- **${style.name}**: ${style.fontFamily} ${style.fontSize}px, 字重 ${style.fontWeight}\n`;
      });
    }
    markdown += `\n`;

    // 间距规范
    markdown += `## 间距规范\n\n`;
    if (data.spacing) {
      markdown += `**间距系统**: ${data.spacing.values.join(', ')}px\n`;
      markdown += `- 最小间距: ${data.spacing.min}px\n`;
      markdown += `- 最大间距: ${data.spacing.max}px\n`;
    }

    return {
      success: true,
      format: 'markdown',
      data: markdown,
      size: markdown.length
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}

// 导出函数供外部调用
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    exportToJSON,
    exportToMarkdown,
    exportComponentList,
    exportVariables,
    generateDesignSpecDocument
  };
}