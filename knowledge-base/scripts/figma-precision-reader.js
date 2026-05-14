/**
 * Figma 精确读取工具
 * 解决位置、大小、颜色不准确的问题
 */

const fs = require('fs');
const path = require('path');

class FigmaPrecisionReader {
  constructor() {
    this.designTokens = this.loadDesignTokens();
    this.mappings = this.loadMappings();
  }

  /**
   * 加载设计令牌系统
   */
  loadDesignTokens() {
    const tokensPath = path.join(__dirname, '../design-system/quark-design-tokens.json');
    if (fs.existsSync(tokensPath)) {
      return JSON.parse(fs.readFileSync(tokensPath, 'utf8'));
    }
    return {};
  }

  /**
   * 加载映射系统
   */
  loadMappings() {
    const mappingsPath = path.join(__dirname, '../design-system/quark-code-mappings.json');
    if (fs.existsSync(mappingsPath)) {
      return JSON.parse(fs.readFileSync(mappingsPath, 'utf8'));
    }
    return {};
  }

  /**
   * 精确读取 Figma 节点设计信息
   * @param {Object} figmaNode - Figma 节点数据
   * @returns {Object} 精确的设计信息
   */
  readPrecisionDesign(figmaNode) {
    const design = {
      position: this.readPosition(figmaNode),
      size: this.readSize(figmaNode),
      colors: this.readColors(figmaNode),
      spacing: this.readSpacing(figmaNode),
      radius: this.readRadius(figmaNode),
      typography: this.readTypography(figmaNode),
      layout: this.readLayout(figmaNode)
    };

    // 验证设计令牌映射
    design.tokens = this.mapToDesignTokens(design);

    return design;
  }

  /**
   * 读取位置信息（精确到像素）
   */
  readPosition(node) {
    const position = {
      x: node.x || 0,
      y: node.y || 0,
      absolute: node.absoluteBoundingBox ? {
        x: node.absoluteBoundingBox.x,
        y: node.absoluteBoundingBox.y
      } : null,
      relative: node.relativeTransform ? this.parseTransform(node.relativeTransform) : null
    };

    // 验证位置是否在画布范围内
    if (position.x < 0 || position.y < 0) {
      console.warn(`⚠️ 位置异常: x=${position.x}, y=${position.y}`);
    }

    return position;
  }

  /**
   * 读取尺寸信息（精确到像素）
   */
  readSize(node) {
    const size = {
      width: node.width || 0,
      height: node.height || 0,
      absolute: node.absoluteBoundingBox ? {
        width: node.absoluteBoundingBox.width,
        height: node.absoluteBoundingBox.height
      } : null,
      constraints: node.constraints ? {
        horizontal: node.constraints.horizontal,
        vertical: node.constraints.vertical
      } : null
    };

    // 验证尺寸合理性
    if (size.width <= 0 || size.height <= 0) {
      console.warn(`⚠️ 尺寸异常: width=${size.width}, height=${size.height}`);
    }

    return size;
  }

  /**
   * 读取颜色信息（精确到十六进制）
   */
  readColors(node) {
    const colors = {
      fills: [],
      strokes: [],
      effects: []
    };

    // 读取填充颜色
    if (node.fills && Array.isArray(node.fills)) {
      colors.fills = node.fills.map(fill => {
        if (fill.color) {
          return {
            type: fill.type,
            color: this.rgbToHex(fill.color),
            opacity: fill.opacity || 1,
            visible: fill.visible !== false
          };
        }
        return null;
      }).filter(Boolean);
    }

    // 读取描边颜色
    if (node.strokes && Array.isArray(node.strokes)) {
      colors.strokes = node.strokes.map(stroke => {
        if (stroke.color) {
          return {
            type: stroke.type,
            color: this.rgbToHex(stroke.color),
            weight: stroke.weight || 1,
            visible: stroke.visible !== false
          };
        }
        return null;
      }).filter(Boolean);
    }

    // 读取效果（阴影等）
    if (node.effects && Array.isArray(node.effects)) {
      colors.effects = node.effects.map(effect => {
        if (effect.color) {
          return {
            type: effect.type,
            color: this.rgbToHex(effect.color),
            opacity: effect.color.a || 1,
            offsetX: effect.offset?.x || 0,
            offsetY: effect.offset?.y || 0,
            blur: effect.radius || 0
          };
        }
        return null;
      }).filter(Boolean);
    }

    return colors;
  }

  /**
   * RGB 转 Hex（精确转换）
   */
  rgbToHex(color) {
    if (!color) return '#000000';

    const r = Math.round((color.r || 0) * 255);
    const g = Math.round((color.g || 0) * 255);
    const b = Math.round((color.b || 0) * 255);
    const a = color.a !== undefined ? Math.round(color.a * 255) : 255;

    const toHex = (n) => n.toString(16).padStart(2, '0');

    if (a < 255) {
      return `#${toHex(r)}${toHex(g)}${toHex(b)}${toHex(a)}`;
    }

    return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
  }

  /**
   * 读取间距信息
   */
  readSpacing(node) {
    const spacing = {
      padding: node.padding || { top: 0, right: 0, bottom: 0, left: 0 },
      margin: node.margin || { top: 0, right: 0, bottom: 0, left: 0 },
      gap: node.itemSpacing || 0
    };

    return spacing;
  }

  /**
   * 读取圆角信息
   */
  readRadius(node) {
    const radius = {
      cornerRadius: node.cornerRadius || 0,
      topLeftRadius: node.topLeftRadius || node.cornerRadius || 0,
      topRightRadius: node.topRightRadius || node.cornerRadius || 0,
      bottomRightRadius: node.bottomRightRadius || node.cornerRadius || 0,
      bottomLeftRadius: node.bottomLeftRadius || node.cornerRadius || 0
    };

    return radius;
  }

  /**
   * 读取排版信息
   */
  readTypography(node) {
    const typography = {
      fontFamily: node.style?.fontFamily || 'PingFang SC',
      fontSize: node.style?.fontSize || 14,
      fontWeight: node.style?.fontWeight || '400',
      lineHeight: node.style?.lineHeightPx || 22,
      textAlign: node.style?.textAlignHorizontal || 'LEFT',
      letterSpacing: node.style?.letterSpacing || 0
    };

    return typography;
  }

  /**
   * 读取布局信息
   */
  readLayout(node) {
    const layout = {
      layoutMode: node.layoutMode || 'NONE',
      primaryAxisAlignItems: node.primaryAxisAlignItems || 'MIN',
      counterAxisAlignItems: node.counterAxisAlignItems || 'MIN',
      padding: node.padding || { top: 0, right: 0, bottom: 0, left: 0 },
      itemSpacing: node.itemSpacing || 0
    };

    return layout;
  }

  /**
   * 解析变换矩阵
   */
  parseTransform(transform) {
    if (!transform || !Array.isArray(transform)) return null;

    // Figma 变换矩阵: [a, b, c, d, tx, ty]
    // a: scaleX, b: skewY, c: skewX, d: scaleY, tx: translateX, ty: translateY
    return {
      scaleX: transform[0][0] || 1,
      skewY: transform[0][1] || 0,
      skewX: transform[1][0] || 0,
      scaleY: transform[1][1] || 1,
      translateX: transform[2][0] || 0,
      translateY: transform[2][1] || 0
    };
  }

  /**
   * 映射到设计令牌
   */
  mapToDesignTokens(design) {
    const tokens = {
      colors: {},
      spacing: {},
      radius: {},
      typography: {}
    };

    // 颜色映射
    design.colors.fills.forEach(fill => {
      const tokenName = this.findColorToken(fill.color);
      if (tokenName) {
        tokens.colors[tokenName] = fill.color;
      }
    });

    // 间距映射
    if (design.spacing.gap > 0) {
      const tokenName = this.findSpacingToken(design.spacing.gap);
      if (tokenName) {
        tokens.spacing[tokenName] = design.spacing.gap;
      }
    }

    // 圆角映射
    if (design.radius.cornerRadius > 0) {
      const tokenName = this.findRadiusToken(design.radius.cornerRadius);
      if (tokenName) {
        tokens.radius[tokenName] = design.radius.cornerRadius;
      }
    }

    // 排版映射
    const typoTokenName = this.findTypographyToken(design.typography);
    if (typoTokenName) {
      tokens.typography[typoTokenName] = design.typography;
    }

    return tokens;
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
   * 颜色匹配（忽略大小写）
   */
  colorsMatch(color1, color2) {
    return color1.toUpperCase() === color2.toUpperCase();
  }

  /**
   * 查找间距令牌
   */
  findSpacingToken(value) {
    if (!this.designTokens.spacing) return null;

    for (const [name, val] of Object.entries(this.designTokens.spacing)) {
      if (val === value) {
        return name;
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
   * 查找排版令牌
   */
  findTypographyToken(typography) {
    if (!this.designTokens.typography) return null;

    for (const [name, val] of Object.entries(this.designTokens.typography)) {
      if (
        val.fontSize === typography.fontSize &&
        val.lineHeight === typography.lineHeight
      ) {
        return name;
      }
    }

    return null;
  }

  /**
   * 验证设计一致性
   */
  validateDesign(design, expected) {
    const issues = [];

    // 验证位置
    if (expected.position) {
      if (Math.abs(design.position.x - expected.position.x) > 1) {
        issues.push(`位置 X 不匹配: 期望 ${expected.position.x}, 实际 ${design.position.x}`);
      }
      if (Math.abs(design.position.y - expected.position.y) > 1) {
        issues.push(`位置 Y 不匹配: 期望 ${expected.position.y}, 实际 ${design.position.y}`);
      }
    }

    // 验证尺寸
    if (expected.size) {
      if (Math.abs(design.size.width - expected.size.width) > 1) {
        issues.push(`宽度不匹配: 期望 ${expected.size.width}, 实际 ${design.size.width}`);
      }
      if (Math.abs(design.size.height - expected.size.height) > 1) {
        issues.push(`高度不匹配: 期望 ${expected.size.height}, 实际 ${design.size.height}`);
      }
    }

    // 验证颜色
    if (expected.colors) {
      design.colors.fills.forEach((fill, index) => {
        if (expected.colors.fills[index]) {
          if (fill.color !== expected.colors.fills[index].color) {
            issues.push(`颜色不匹配: 期望 ${expected.colors.fills[index].color}, 实际 ${fill.color}`);
          }
        }
      });
    }

    return {
      valid: issues.length === 0,
      issues
    };
  }

  /**
   * 生成精确的 CSS 代码
   */
  generateCSS(design) {
    const css = [];

    // 位置和尺寸
    css.push(`position: absolute;`);
    css.push(`left: ${design.position.x}px;`);
    css.push(`top: ${design.position.y}px;`);
    css.push(`width: ${design.size.width}px;`);
    css.push(`height: ${design.size.height}px;`);

    // 颜色
    if (design.colors.fills.length > 0) {
      css.push(`background-color: ${design.colors.fills[0].color};`);
    }

    // 圆角
    if (design.radius.cornerRadius > 0) {
      css.push(`border-radius: ${design.radius.cornerRadius}px;`);
    }

    // 间距
    if (design.spacing.padding.top > 0) {
      css.push(`padding-top: ${design.spacing.padding.top}px;`);
    }

    return css.join('\n  ');
  }

  /**
   * 生成精确的 React 样式
   */
  generateReactStyle(design) {
    return {
      position: 'absolute',
      left: design.position.x,
      top: design.position.y,
      width: design.size.width,
      height: design.size.height,
      backgroundColor: design.colors.fills[0]?.color || 'transparent',
      borderRadius: design.radius.cornerRadius,
      paddingTop: design.spacing.padding.top,
      paddingRight: design.spacing.padding.right,
      paddingBottom: design.spacing.padding.bottom,
      paddingLeft: design.spacing.padding.left
    };
  }
}

module.exports = FigmaPrecisionReader;

// 使用示例
// const reader = new FigmaPrecisionReader();
// const design = reader.readPrecisionDesign(figmaNode);
// const css = reader.generateCSS(design);
// const validation = reader.validateDesign(design, expectedDesign);
