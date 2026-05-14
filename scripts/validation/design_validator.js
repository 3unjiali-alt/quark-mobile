// design_validator.js - 设计规范验证器
// 功能：验证生成的设计是否符合设计系统规范

/**
 * 验证设计是否符合设计系统规范
 * @param {Object} designStructure - 设计结构
 * @param {Object} designSystem - 设计系统规范
 * @returns {Object} 验证结果
 */
function validateDesignAgainstSystem(designStructure, designSystem) {
  const validation = {
    valid: true,
    issues: [],
    warnings: [],
    score: 100
  };

  // 验证颜色规范
  const colorValidation = validateColors(designStructure, designSystem.colors);
  if (!colorValidation.valid) {
    validation.valid = false;
    validation.issues.push(...colorValidation.issues);
    validation.score -= colorValidation.score;
  }

  // 验证排版规范
  const typographyValidation = validateTypography(designStructure, designSystem.typography);
  if (!typographyValidation.valid) {
    validation.warnings.push(...typographyValidation.warnings);
    validation.score -= typographyValidation.score;
  }

  // 验证间距规范
  const spacingValidation = validateSpacing(designStructure, designSystem.spacing);
  if (!spacingValidation.valid) {
    validation.warnings.push(...spacingValidation.warnings);
    validation.score -= spacingValidation.score;
  }

  // 验证布局规范
  const layoutValidation = validateLayout(designStructure, designSystem.layout);
  if (!layoutValidation.valid) {
    validation.warnings.push(...layoutValidation.warnings);
    validation.score -= layoutValidation.score;
  }

  // 确保分数不低于0
  validation.score = Math.max(0, validation.score);

  return validation;
}

/**
 * 验证颜色规范
 * @param {Object} designStructure - 设计结构
 * @param {Object} colorSystem - 颜色系统
 * @returns {Object} 验证结果
 */
function validateColors(designStructure, colorSystem) {
  const validation = {
    valid: true,
    issues: [],
    score: 0
  };

  // 检查背景颜色
  if (designStructure.style && designStructure.style.backgroundColor) {
    const bgColor = designStructure.style.backgroundColor;
    if (!isColorInSystem(bgColor, colorSystem)) {
      validation.issues.push({
        type: 'color',
        message: `背景颜色 ${bgColor} 不在设计系统颜色规范中`,
        suggestion: `建议使用 ${colorSystem.background} 或其他系统颜色`
      });
      validation.score -= 20;
    }
  }

  // 检查文本颜色
  if (designStructure.children) {
    designStructure.children.forEach(child => {
      if (child.style && child.style.color) {
        const textColor = child.style.color;
        if (!isColorInSystem(textColor, colorSystem)) {
          validation.issues.push({
            type: 'color',
            message: `文本颜色 ${textColor} 不在设计系统颜色规范中`,
            suggestion: `建议使用 ${colorSystem.text} 或其他系统颜色`
          });
          validation.score -= 10;
        }
      }
    });
  }

  if (validation.issues.length === 0) {
    validation.score = 100;
  }

  return validation;
}

/**
 * 检查颜色是否在系统中
 * @param {string} color - 颜色值
 * @param {Object} colorSystem - 颜色系统
 * @returns {boolean} 是否在系统中
 */
function isColorInSystem(color, colorSystem) {
  if (!color || !colorSystem) return false;

  // 检查是否匹配系统颜色
  const systemColors = Object.values(colorSystem);
  return systemColors.includes(color) || color.startsWith('#');
}

/**
 * 验证排版规范
 * @param {Object} designStructure - 设计结构
 * @param {Object} typographySystem - 排版系统
 * @returns {Object} 验证结果
 */
function validateTypography(designStructure, typographySystem) {
  const validation = {
    valid: true,
    warnings: [],
    score: 0
  };

  // 检查字体族
  if (designStructure.style && designStructure.style.fontFamily) {
    const fontFamily = designStructure.style.fontFamily;
    if (fontFamily !== typographySystem.fontFamily) {
      validation.warnings.push({
        type: 'typography',
        message: `字体族 ${fontFamily} 与系统规范 ${typographySystem.fontFamily} 不一致`,
        suggestion: `建议使用 ${typographySystem.fontFamily}`
      });
      validation.score -= 15;
    }
  }

  // 检查字体大小
  if (designStructure.children) {
    designStructure.children.forEach(child => {
      if (child.style && child.style.fontSize) {
        const fontSize = child.style.fontSize;
        if (fontSize < 12 || fontSize > 18) {
          validation.warnings.push({
            type: 'typography',
            message: `字体大小 ${fontSize}px 超出推荐范围 (12-18px)`,
            suggestion: '建议调整字体大小'
          });
          validation.score -= 10;
        }
      }
    });
  }

  if (validation.warnings.length === 0) {
    validation.score = 100;
  }

  return validation;
}

/**
 * 验证间距规范
 * @param {Object} designStructure - 设计结构
 * @param {Object} spacingSystem - 间距系统
 * @returns {Object} 验证结果
 */
function validateSpacing(designStructure, spacingSystem) {
  const validation = {
    valid: true,
    warnings: [],
    score: 0
  };

  // 检查内边距
  if (designStructure.style && designStructure.style.padding) {
    const padding = designStructure.style.padding;
    const validSpacings = Object.values(spacingSystem);

    if (typeof padding === 'number' && !validSpacings.includes(padding)) {
      validation.warnings.push({
        type: 'spacing',
        message: `内边距 ${padding}px 不在间距系统中`,
        suggestion: `建议使用 ${validSpacings.join(', ')}px`
      });
      validation.score -= 15;
    }
  }

  // 检查间距
  if (designStructure.style && designStructure.style.gap) {
    const gap = designStructure.style.gap;
    const validSpacings = Object.values(spacingSystem);

    if (!validSpacings.includes(gap)) {
      validation.warnings.push({
        type: 'spacing',
        message: `间距 ${gap}px 不在间距系统中`,
        suggestion: `建议使用 ${validSpacings.join(', ')}px`
      });
      validation.score -= 10;
    }
  }

  if (validation.warnings.length === 0) {
    validation.score = 100;
  }

  return validation;
}

/**
 * 验证布局规范
 * @param {Object} designStructure - 设计结构
 * @param {Object} layoutSystem - 布局系统
 * @returns {Object} 验证结果
 */
function validateLayout(designStructure, layoutSystem) {
  const validation = {
    valid: true,
    warnings: [],
    score: 0
  };

  // 检查布局方向
  if (designStructure.style && designStructure.style.flexDirection) {
    const direction = designStructure.style.flexDirection;
    if (layoutSystem && layoutSystem.direction && direction !== layoutSystem.direction) {
      validation.warnings.push({
        type: 'layout',
        message: `布局方向 ${direction} 与系统规范 ${layoutSystem.direction} 不一致`,
        suggestion: `建议使用 ${layoutSystem.direction} 布局`
      });
      validation.score -= 20;
    }
  }

  if (validation.warnings.length === 0) {
    validation.score = 100;
  }

  return validation;
}

// 导出函数供外部调用
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    validateDesignAgainstSystem,
    validateColors,
    validateTypography,
    validateSpacing,
    validateLayout
  };
}
