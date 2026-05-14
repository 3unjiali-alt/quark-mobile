// validation_pipeline.js - 验证管道
// 功能：协调设计和代码的完整验证流程

const { validateDesignAgainstSystem } = require('./design_validator.js');
const { validateGeneratedCode } = require('./code_validator.js');

/**
 * 执行完整的验证流程
 * @param {Object} design - 设计数据
 * @param {string} generatedCode - 生成的代码
 * @param {Object} designSystem - 设计系统规范
 * @returns {Object} 验证结果
 */
async function runValidationPipeline(design, generatedCode, designSystem) {
  try {
    // 1. 验证设计规范
    const designValidation = validateDesignAgainstSystem(design, designSystem);

    // 2. 验证代码质量
    const codeValidation = validateGeneratedCode(generatedCode, design);

    // 3. 综合评估
    const overallValidation = evaluateOverallValidation(designValidation, codeValidation);

    return {
      success: true,
      data: {
        designValidation,
        codeValidation,
        overallValidation
      },
      message: '验证流程完成'
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
      message: '验证流程失败'
    };
  }
}

/**
 * 评估综合验证结果
 * @param {Object} designValidation - 设计验证结果
 * @param {Object} codeValidation - 代码验证结果
 * @returns {Object} 综合评估结果
 */
function evaluateOverallValidation(designValidation, codeValidation) {
  const overallScore = (designValidation.score + codeValidation.score) / 2;
  const isValid = designValidation.valid && codeValidation.valid;

  return {
    score: overallScore,
    valid: isValid,
    status: isValid ? '通过' : '失败',
    recommendations: generateRecommendations(designValidation, codeValidation)
  };
}

/**
 * 生成改进建议
 * @param {Object} designValidation - 设计验证结果
 * @param {Object} codeValidation - 代码验证结果
 * @returns {Array} 改进建议列表
 */
function generateRecommendations(designValidation, codeValidation) {
  const recommendations = [];

  // 设计改进建议
  if (designValidation.issues.length > 0) {
    recommendations.push({
      type: 'design',
      priority: 'high',
      message: '修复设计规范问题',
      details: designValidation.issues.map(i => i.message)
    });
  }

  if (designValidation.warnings.length > 0) {
    recommendations.push({
      type: 'design',
      priority: 'medium',
      message: '优化设计规范',
      details: designValidation.warnings.map(w => w.message)
    });
  }

  // 代码改进建议
  if (codeValidation.issues.length > 0) {
    recommendations.push({
      type: 'code',
      priority: 'high',
      message: '修复代码质量问题',
      details: codeValidation.issues.map(i => i.message)
    });
  }

  if (codeValidation.warnings.length > 0) {
    recommendations.push({
      type: 'code',
      priority: 'medium',
      message: '优化代码质量',
      details: codeValidation.warnings.map(w => w.message)
    });
  }

  return recommendations;
}

/**
 * 生成验证报告
 * @param {Object} validationResult - 验证结果
 * @returns {string} 验证报告
 */
function generateValidationReport(validationResult) {
  if (!validationResult.success) {
    return `验证失败: ${validationResult.message}`;
  }

  const { designValidation, codeValidation, overallValidation } = validationResult.data;

  let report = '验证报告\n';
  report += '========\n\n';

  report += `总体状态: ${overallValidation.status}\n`;
  report += `综合评分: ${overallValidation.score.toFixed(1)}/100\n\n`;

  report += '设计验证:\n';
  report += `  状态: ${designValidation.valid ? '通过' : '失败'}\n`;
  report += `  评分: ${designValidation.score}/100\n`;
  report += `  问题: ${designValidation.issues.length} 个\n`;
  report += `  警告: ${designValidation.warnings.length} 个\n\n`;

  report += '代码验证:\n';
  report += `  状态: ${codeValidation.valid ? '通过' : '失败'}\n`;
  report += `  评分: ${codeValidation.score}/100\n`;
  report += `  问题: ${codeValidation.issues.length} 个\n`;
  report += `  警告: ${codeValidation.warnings.length} 个\n\n`;

  if (overallValidation.recommendations.length > 0) {
    report += '改进建议:\n';
    overallValidation.recommendations.forEach((rec, index) => {
      report += `${index + 1}. [${rec.priority}] ${rec.message}\n`;
      rec.details.forEach(detail => {
        report += `   - ${detail}\n`;
      });
    });
  }

  return report;
}

// 导出函数供外部调用
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    runValidationPipeline,
    evaluateOverallValidation,
    generateRecommendations,
    generateValidationReport
  };
}
