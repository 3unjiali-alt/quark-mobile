/**
 * 设计验证工具
 * 检查位置、大小、颜色的准确性
 */

const fs = require('fs');
const path = require('path');

class DesignValidator {
  constructor() {
    this.designTokens = this.loadDesignTokens();
    this.validationResults = [];
  }

  /**
   * 加载设计令牌
   */
  loadDesignTokens() {
    const tokensPath = path.join(__dirname, '../design-system/quark-design-tokens.json');
    if (fs.existsSync(tokensPath)) {
      return JSON.parse(fs.readFileSync(tokensPath, 'utf8'));
    }
    return {};
  }

  /**
   * 验证位置准确性
   */
  validatePosition(figmaNode, expectedPosition) {
    const issues = [];

    // 检查绝对位置
    if (figmaNode.absoluteBoundingBox) {
      const actualX = Math.round(figmaNode.absoluteBoundingBox.x);
      const actualY = Math.round(figmaNode.absoluteBoundingBox.y);

      if (Math.abs(actualX - expectedPosition.x) > 1) {
        issues.push({
          type: 'POSITION_X',
          expected: expectedPosition.x,
          actual: actualX,
          message: `X 位置偏差 ${Math.abs(actualX - expectedPosition.x)}px`
        });
      }

      if (Math.abs(actualY - expectedPosition.y) > 1) {
        issues.push({
          type: 'POSITION_Y',
          expected: expectedPosition.y,
          actual: actualY,
          message: `Y 位置偏差 ${Math.abs(actualY - expectedPosition.y)}px`
        });
      }
    }

    return issues;
  }

  /**
   * 验证尺寸准确性
   */
  validateSize(figmaNode, expectedSize) {
    const issues = [];

    // 检查宽度
    if (figmaNode.width !== undefined) {
      const actualWidth = Math.round(figmaNode.width);

      if (Math.abs(actualWidth - expectedSize.width) > 1) {
        issues.push({
          type: 'SIZE_WIDTH',
          expected: expectedSize.width,
          actual: actualWidth,
          message: `宽度偏差 ${Math.abs(actualWidth - expectedSize.width)}px`
        });
      }
    }

    // 检查高度
    if (figmaNode.height !== undefined) {
      const actualHeight = Math.round(figmaNode.height);

      if (Math.abs(actualHeight - expectedSize.height) > 1) {
        issues.push({
          type: 'SIZE_HEIGHT',
          expected: expectedSize.height,
          actual: actualHeight,
          message: `高度偏差 ${Math.abs(actualHeight - expectedSize.height)}px`
        });
      }
    }

    return issues;
  }

  /**
   * 验证颜色准确性
   */
  validateColors(figmaNode, expectedColors) {
    const issues = [];

    // 检查填充颜色
    if (figmaNode.fills && Array.isArray(figmaNode.fills)) {
      figmaNode.fills.forEach((fill, index) => {
        if (fill.color) {
          const actualColor = this.rgbToHex(fill.color);
          const expectedColor = expectedColors.fills[index]?.color;

          if (expectedColor && actualColor.toUpperCase() !== expectedColor.toUpperCase()) {
            issues.push({
              type: 'COLOR_FILL',
              expected: expectedColor,
              actual: actualColor,
              message: `填充颜色不匹配: 期望 ${expectedColor}, 实际 ${actualColor}`
            });
          }
        }
      });
    }

    // 检查描边颜色
    if (figmaNode.strokes && Array.isArray(figmaNode.strokes)) {
      figmaNode.strokes.forEach((stroke, index) => {
        if (stroke.color) {
          const actualColor = this.rgbToHex(stroke.color);
          const expectedColor = expectedColors.strokes[index]?.color;

          if (expectedColor && actualColor.toUpperCase() !== expectedColor.toUpperCase()) {
            issues.push({
              type: 'COLOR_STROKE',
              expected: expectedColor,
              actual: actualColor,
              message: `描边颜色不匹配: 期望 ${expectedColor}, 实际 ${actualColor}`
            });
          }
        }
      });
    }

    return issues;
  }

  /**
   * 验证设计令牌使用
   */
  validateDesignTokens(figmaNode) {
    const issues = [];

    // 验证颜色令牌
    if (figmaNode.fills) {
      figmaNode.fills.forEach(fill => {
        if (fill.color) {
          const hexColor = this.rgbToHex(fill.color);
          const tokenName = this.findColorToken(hexColor);

          if (!tokenName) {
            issues.push({
              type: 'TOKEN_COLOR',
              color: hexColor,
              message: `颜色未映射到设计令牌: ${hexColor}`
            });
          }
        }
      });
    }

    // 验证圆角令牌
    if (figmaNode.cornerRadius) {
      const tokenName = this.findRadiusToken(figmaNode.cornerRadius);

      if (!tokenName && figmaNode.cornerRadius > 0) {
        issues.push({
          type: 'TOKEN_RADIUS',
          radius: figmaNode.cornerRadius,
          message: `圆角未映射到设计令牌: ${figmaNode.cornerRadius}px`
        });
      }
    }

    return issues;
  }

  /**
   * RGB 转 Hex
   */
  rgbToHex(color) {
    if (!color) return '#000000';

    const r = Math.round((color.r || 0) * 255);
    const g = Math.round((color.g || 0) * 255);
    const b = Math.round((color.b || 0) * 255);

    const toHex = (n) => n.toString(16).padStart(2, '0');

    return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
  }

  /**
   * 查找颜色令牌
   */
  findColorToken(hexColor) {
    if (!this.designTokens.colors) return null;

    // 查找语义颜色
    for (const [name, ref] of Object.entries(this.designTokens.colors.semantic || {})) {
      const primitiveName = ref.split('/').pop();
      const primitiveValue = this.designTokens.colors.primitives[primitiveName];
      if (primitiveValue && this.colorsMatch(hexColor, primitiveValue)) {
        return name;
      }
    }

    // 查找原始颜色
    for (const [name, value] of Object.entries(this.designTokens.colors.primitives || {})) {
      if (this.colorsMatch(hexColor, value)) {
        return `primitives/${name}`;
      }
    }

    return null;
  }

  /**
   * 查找圆角令牌
   */
  findRadiusToken(value) {
    if (!this.designTokens.radius) return null;

    for (const [name, val] of Object.entries(this.designTokens.radius)) {
      if (val === value) {
        return name;
      }
    }

    return null;
  }

  /**
   * 颜色匹配
   */
  colorsMatch(color1, color2) {
    return color1.toUpperCase() === color2.toUpperCase();
  }

  /**
   * 运行完整验证
   */
  validateComponent(figmaNode, expectedDesign) {
    const results = {
      position: this.validatePosition(figmaNode, expectedDesign.position),
      size: this.validateSize(figmaNode, expectedDesign.size),
      colors: this.validateColors(figmaNode, expectedDesign.colors),
      tokens: this.validateDesignTokens(figmaNode)
    };

    const allIssues = [
      ...results.position,
      ...results.size,
      ...results.colors,
      ...results.tokens
    ];

    return {
      valid: allIssues.length === 0,
      issues: allIssues,
      summary: {
        position: results.position.length,
        size: results.size.length,
        colors: results.colors.length,
        tokens: results.tokens.length,
        total: allIssues.length
      }
    };
  }

  /**
   * 生成验证报告
   */
  generateReport(validationResult, componentName) {
    const report = {
      component: componentName,
      timestamp: new Date().toISOString(),
      valid: validationResult.valid,
      summary: validationResult.summary,
      issues: validationResult.issues
    };

    // 保存报告
    const reportPath = path.join(__dirname, '../validation-reports');
    if (!fs.existsSync(reportPath)) {
      fs.mkdirSync(reportPath, { recursive: true });
    }

    const fileName = `${componentName}-${Date.now()}.json`;
    fs.writeFileSync(
      path.join(reportPath, fileName),
      JSON.stringify(report, null, 2)
    );

    return report;
  }

  /**
   * 打印验证结果
   */
  printResults(validationResult) {
    console.log('\n=== 设计验证结果 ===');
    console.log(`组件: ${validationResult.component || 'Unknown'}`);
    console.log(`状态: ${validationResult.valid ? '✅ 通过' : '❌ 失败'}`);
    console.log(`问题总数: ${validationResult.summary.total}`);

    if (!validationResult.valid) {
      console.log('\n问题详情:');

      validationResult.issues.forEach((issue, index) => {
        console.log(`\n${index + 1}. ${issue.type}`);
        console.log(`   预期: ${issue.expected}`);
        console.log(`   实际: ${issue.actual}`);
        console.log(`   说明: ${issue.message}`);
      });
    }

    console.log('\n=== 验证完成 ===\n');
  }
}

module.exports = DesignValidator;

// 使用示例
// const validator = new DesignValidator();
// const result = validator.validateComponent(figmaNode, expectedDesign);
// validator.printResults(result);
// validator.generateReport(result, 'Button');
