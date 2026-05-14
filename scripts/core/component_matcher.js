// component_matcher.js - 组件匹配器
// 功能：将设计需求映射到现有的Figma组件库

/**
 * 匹配组件到需求
 * @param {Array} requirements - 需求列表
 * @param {Object} componentLibrary - 组件库
 * @returns {Array} 匹配结果
 */
function matchComponents(requirements, componentLibrary) {
  const matches = [];

  requirements.forEach(req => {
    const bestMatch = findBestMatch(req, componentLibrary);
    matches.push({
      requirement: req,
      component: bestMatch.component,
      confidence: bestMatch.confidence,
      alternatives: bestMatch.alternatives
    });
  });

  return matches;
}

/**
 * 查找最佳匹配
 * @param {Object} requirement - 需求对象
 * @param {Object} componentLibrary - 组件库
 * @returns {Object} 最佳匹配结果
 */
function findBestMatch(requirement, componentLibrary) {
  const requirementName = requirement.name.toLowerCase();
  let bestMatch = null;
  let bestScore = 0;
  const alternatives = [];

  // 遍历组件库查找匹配
  if (componentLibrary.components) {
    componentLibrary.components.forEach(comp => {
      const score = calculateMatchScore(requirementName, comp.name.toLowerCase());

      if (score > bestScore) {
        bestScore = score;
        bestMatch = comp;
      }

      if (score > 0.5) {
        alternatives.push({
          component: comp,
          score: score
        });
      }
    });
  }

  return {
    component: bestMatch,
    confidence: bestScore,
    alternatives: alternatives.sort((a, b) => b.score - a.score).slice(0, 3)
  };
}

/**
 * 计算匹配分数
 * @param {string} requirement - 需求名称
 * @param {string} componentName - 组件名称
 * @returns {number} 匹配分数 (0-1)
 */
function calculateMatchScore(requirement, componentName) {
  let score = 0;

  // 完全匹配
  if (requirement === componentName) {
    return 1;
  }

  // 包含关系
  if (componentName.includes(requirement) || requirement.includes(componentName)) {
    score += 0.7;
  }

  // 关键词匹配
  const keywords = extractKeywords(requirement);
  const componentKeywords = extractKeywords(componentName);

  keywords.forEach(keyword => {
    if (componentKeywords.includes(keyword)) {
      score += 0.1;
    }
  });

  return Math.min(score, 1);
}

/**
 * 提取关键词
 * @param {string} text - 输入文本
 * @returns {Array} 关键词列表
 */
function extractKeywords(text) {
  const keywords = [];
  const commonWords = ['的', '了', '和', '与', '或', '在', '是'];

  // 简单的分词（按中文字符和常见分隔符）
  const words = text.split(/[/\s\u4e00-\u9fa5]+/);

  words.forEach(word => {
    if (word.length > 1 && !commonWords.includes(word)) {
      keywords.push(word);
    }
  });

  return keywords;
}

/**
 * 生成组件使用建议
 * @param {Array} matches - 匹配结果
 * @returns {Object} 使用建议
 */
function generateUsageSuggestions(matches) {
  const suggestions = {
    primaryComponents: [],
    secondaryComponents: [],
    warnings: []
  };

  matches.forEach(match => {
    if (match.confidence > 0.8) {
      suggestions.primaryComponents.push({
        requirement: match.requirement.name,
        component: match.component.name,
        confidence: match.confidence
      });
    } else if (match.confidence > 0.5) {
      suggestions.secondaryComponents.push({
        requirement: match.requirement.name,
        component: match.component.name,
        confidence: match.confidence,
        alternatives: match.alternatives
      });
    } else {
      suggestions.warnings.push({
        requirement: match.requirement.name,
        message: '未找到合适的组件匹配',
        alternatives: match.alternatives
      });
    }
  });

  return suggestions;
}

/**
 * 验证组件匹配
 * @param {Array} matches - 匹配结果
 * @returns {Object} 验证结果
 */
function validateComponentMatches(matches) {
  const validation = {
    valid: true,
    issues: [],
    recommendations: []
  };

  matches.forEach(match => {
    if (!match.component) {
      validation.valid = false;
      validation.issues.push({
        requirement: match.requirement.name,
        issue: '未找到匹配组件'
      });
    } else if (match.confidence < 0.5) {
      validation.recommendations.push({
        requirement: match.requirement.name,
        message: '匹配度较低，建议检查组件库',
        confidence: match.confidence
      });
    }
  });

  return validation;
}

// 导出函数供外部调用
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    matchComponents,
    findBestMatch,
    calculateMatchScore,
    extractKeywords,
    generateUsageSuggestions,
    validateComponentMatches
  };
}