// code_validator.js - 代码质量验证器
// 功能：验证生成的代码是否符合项目规范和最佳实践

/**
 * 验证生成的代码
 * @param {string} code - 生成的代码
 * @param {Object} design - 原始设计
 * @returns {Object} 验证结果
 */
function validateGeneratedCode(code, design) {
  const validation = {
    valid: true,
    issues: [],
    warnings: [],
    score: 100
  };

  // 1. 基本语法检查
  const syntaxValidation = validateSyntax(code);
  if (!syntaxValidation.valid) {
    validation.valid = false;
    validation.issues.push(...syntaxValidation.issues);
    validation.score -= syntaxValidation.score;
  }

  // 2. React 规范检查
  const reactValidation = validateReact规范(code);
  if (!reactValidation.valid) {
    validation.warnings.push(...reactValidation.warnings);
    validation.score -= reactValidation.score;
  }

  // 3. 样式规范检查
  const styleValidation = validateStyle规范(code);
  if (!styleValidation.valid) {
    validation.warnings.push(...styleValidation.warnings);
    validation.score -= styleValidation.score;
  }

  // 4. 设计一致性检查
  const consistencyValidation = validateDesignConsistency(code, design);
  if (!consistencyValidation.valid) {
    validation.warnings.push(...consistencyValidation.warnings);
    validation.score -= consistencyValidation.score;
  }

  // 确保分数不低于0
  validation.score = Math.max(0, validation.score);

  return validation;
}

/**
 * 验证基本语法
 * @param {string} code - 代码
 * @returns {Object} 验证结果
 */
function validateSyntax(code) {
  const validation = {
    valid: true,
    issues: [],
    score: 0
  };

  // 检查导入语句
  if (!code.includes('import React')) {
    validation.issues.push({
      type: 'syntax',
      message: '缺少 React 导入',
      suggestion: '添加 import React from "react"'
    });
    validation.score -= 30;
  }

  // 检查导出语句
  if (!code.includes('export default')) {
    validation.issues.push({
      type: 'syntax',
      message: '缺少默认导出',
      suggestion: '添加 export default ComponentName'
    });
    validation.score -= 30;
  }

  // 检查括号匹配
  const openBraces = (code.match(/{/g) || []).length;
  const closeBraces = (code.match(/}/g) || []).length;
  if (openBraces !== closeBraces) {
    validation.issues.push({
      type: 'syntax',
      message: '括号不匹配',
      suggestion: '检查代码中的括号'
    });
    validation.score -= 20;
  }

  if (validation.issues.length === 0) {
    validation.score = 100;
  }

  return validation;
}

/**
 * 验证 React 规范
 * @param {string} code - 代码
 * @returns {Object} 验证结果
 */
function validateReact规范(code) {
  const validation = {
    valid: true,
    warnings: [],
    score: 0
  };

  // 检查组件命名（大驼峰）
  const componentMatch = code.match(/const (\w+) = /);
  if (componentMatch) {
    const componentName = componentMatch[1];
    if (!/^[A-Z]/.test(componentName)) {
      validation.warnings.push({
        type: 'react',
        message: `组件名 ${componentName} 应以大写字母开头`,
        suggestion: '使用大驼峰命名法 (PascalCase)'
      });
      validation.score -= 15;
    }
  }

  // 检查 JSX 使用
  if (!code.includes('<View') && !code.includes('<Text')) {
    validation.warnings.push({
      type: 'react',
      message: '未检测到 JSX 元素',
      suggestion: '确保使用 JSX 语法'
    });
    validation.score -= 20;
  }

  // 检查样式表使用
  if (!code.includes('StyleSheet.create')) {
    validation.warnings.push({
      type: 'react',
      message: '未使用 StyleSheet.create',
      suggestion: '建议使用 StyleSheet 创建样式'
    });
    validation.score -= 15;
  }

  if (validation.warnings.length === 0) {
    validation.score = 100;
  }

  return validation;
}

/**
 * 验证样式规范
 * @param {string} code - 代码
 * @returns {Object} 验证结果
 */
function validateStyle规范(code) {
  const validation = {
    valid: true,
    warnings: [],
    score: 0
  };

  // 检查样式属性命名（小驼峰）
  const stylePattern = /(\w+):\s*["']?[^"'\n]+["']?/g;
  const matches = code.match(stylePattern) || [];

  matches.forEach(match => {
    const prop = match.split(':')[0].trim();
    // React Native 样式属性应为小驼峰
    if (prop.includes('-')) {
      validation.warnings.push({
        type: 'style',
        message: `样式属性 ${prop} 应使用小驼峰命名`,
        suggestion: `将 ${prop} 改为 ${prop.replace(/-([a-z])/g, (g) => g[1].toUpperCase())}`
      });
      validation.score -= 5;
    }
  });

  if (validation.warnings.length === 0) {
    validation.score = 100;
  }

  return validation;
}

/**
 * 验证设计一致性
 * @param {string} code - 代码
 * @param {Object} design - 原始设计
 * @returns {Object} 验证结果
 */
function validateDesignConsistency(code, design) {
  const validation = {
    valid: true,
    warnings: [],
    score: 0
  };

  // 检查设计属性是否在代码中体现
  if (design && design.properties) {
    Object.entries(design.properties).forEach(([key, value]) => {
      if (value !== undefined && !code.includes(String(value))) {
        validation.warnings.push({
          type: 'consistency',
          message: `设计属性 ${key}: ${value} 未在代码中体现`,
          suggestion: '确保代码反映设计规范'
        });
        validation.score -= 10;
      }
    });
  }

  if (validation.warnings.length === 0) {
    validation.score = 100;
  }

  return validation;
}

/**
 * 生成代码质量报告
 * @param {Object} validation - 验证结果
 * @returns {string} 报告文本
 */
function generateCodeReport(validation) {
  let report = '代码质量验证报告\n';
  report += '================\n\n';

  report += `总体评分: ${validation.score}/100\n`;
  report += `状态: ${validation.valid ? '通过' : '失败'}\n\n`;

  if (validation.issues.length > 0) {
    report += '严重问题:\n';
    validation.issues.forEach((issue, index) => {
      report += `${index + 1}. ${issue.message}\n`;
      report += `   建议: ${issue.suggestion}\n`;
    });
    report += '\n';
  }

  if (validation.warnings.length > 0) {
    report += '警告:\n';
    validation.warnings.forEach((warning, index) => {
      report += `${index + 1}. ${warning.message}\n`;
      report += `   建议: ${warning.suggestion}\n`;
    });
  }

  if (validation.issues.length === 0 && validation.warnings.length === 0) {
    report += '未发现问题。\n';
  }

  return report;
}

// 导出函数供外部调用
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    validateGeneratedCode,
    validateSyntax,
    validateReact规范,
    validateStyle规范,
    validateDesignConsistency,
    generateCodeReport
  };
}
