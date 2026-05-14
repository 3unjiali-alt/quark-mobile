// design_to_code_pipeline.js - 设计到代码转换管道
// 功能：协调从 Figma 设计到 React Native 代码的完整转换流程

const { convertFigmaStyles, convertTextStyles } = require('./style_converter.js');
const { mapFigmaToReact } = require('./figma_to_react_mapper.js');
const { generateReactComponent } = require('./react_component_generator.js');

/**
 * 执行设计到代码的完整转换流程
 * @param {Object} figmaData - Figma 设计数据
 * @returns {Object} 转换结果
 */
async function designToCodePipeline(figmaData) {
  try {
    // 1. 解析 Figma 数据
    const designStructure = parseFigmaData(figmaData);

    // 2. 转换样式
    const styles = convertDesignStyles(designStructure);

    // 3. 生成 React 组件代码
    const componentCode = generateReactComponent(designStructure, styles);

    return {
      success: true,
      data: {
        designStructure,
        styles,
        componentCode
      },
      message: '设计到代码转换成功'
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
      message: '设计到代码转换失败'
    };
  }
}

/**
 * 解析 Figma 数据为设计结构
 * @param {Object} figmaData - Figma 数据
 * @returns {Object} 设计结构
 */
function parseFigmaData(figmaData) {
  const structure = {
    name: figmaData.name || 'Component',
    type: figmaData.type,
    children: [],
    properties: {}
  };

  // 解析子节点
  if (figmaData.children) {
    structure.children = figmaData.children.map(child => {
      const mapped = mapFigmaToReact(child);
      return {
        name: child.name,
        type: child.type,
        reactComponent: mapped.react,
        props: mapped.props,
        style: convertFigmaStyles(child)
      };
    });
  }

  // 提取属性
  structure.properties = {
    width: figmaData.width,
    height: figmaData.height,
    layoutMode: figmaData.layoutMode,
    padding: figmaData.padding
  };

  return structure;
}

/**
 * 转换设计样式
 * @param {Object} designStructure - 设计结构
 * @returns {Object} 样式对象
 */
function convertDesignStyles(designStructure) {
  const styles = {
    container: {
      width: designStructure.properties.width || '100%',
      height: designStructure.properties.height || 'auto',
      backgroundColor: '#ffffff',
      padding: 16
    }
  };

  // 添加子元素样式
  designStructure.children.forEach((child, index) => {
    const styleKey = `child${index}`;
    styles[styleKey] = child.style || {};
  });

  return styles;
}

/**
 * 验证转换结果
 * @param {Object} conversionResult - 转换结果
 * @returns {Object} 验证结果
 */
function validateConversion(conversionResult) {
  const validation = {
    valid: true,
    issues: [],
    recommendations: []
  };

  if (!conversionResult.success) {
    validation.valid = false;
    validation.issues.push({
      type: 'conversion_error',
      message: conversionResult.message
    });
  }

  // 检查组件代码
  if (conversionResult.data && conversionResult.data.componentCode) {
    const code = conversionResult.data.componentCode;
    if (!code.includes('import React')) {
      validation.issues.push({
        type: 'missing_import',
        message: '组件代码缺少 React 导入'
      });
    }
    if (!code.includes('export default')) {
      validation.issues.push({
        type: 'missing_export',
        message: '组件代码缺少默认导出'
      });
    }
  }

  return validation;
}

// 导出函数供外部调用
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    designToCodePipeline,
    parseFigmaData,
    convertDesignStyles,
    validateConversion
  };
}
