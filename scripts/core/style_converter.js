// style_converter.js - 样式转换器
// 功能：将 Figma 样式转换为 React Native 样式

/**
 * 转换 Figma 节点样式到 React Native 样式
 * @param {Object} figmaNode - Figma 节点
 * @returns {Object} React Native 样式对象
 */
function convertFigmaStyles(figmaNode) {
  const styles = {};

  // 转换布局样式
  if (figmaNode.layoutMode) {
    styles.flexDirection = figmaNode.layoutMode === 'HORIZONTAL' ? 'row' : 'column';
  }

  // 转换尺寸
  if (figmaNode.width) {
    styles.width = typeof figmaNode.width === 'number' ? figmaNode.width : figmaNode.width;
  }
  if (figmaNode.height) {
    styles.height = typeof figmaNode.height === 'number' ? figmaNode.height : figmaNode.height;
  }

  // 转换背景颜色
  if (figmaNode.fills && figmaNode.fills.length > 0) {
    const fill = figmaNode.fills[0];
    if (fill.type === 'SOLID') {
      styles.backgroundColor = rgbToHex(fill.color.r, fill.color.g, fill.color.b);
    }
  }

  // 转换圆角
  if (figmaNode.cornerRadius) {
    styles.borderRadius = figmaNode.cornerRadius;
  }

  // 转换边框
  if (figmaNode.strokes && figmaNode.strokes.length > 0) {
    const stroke = figmaNode.strokes[0];
    if (stroke.type === 'SOLID') {
      styles.borderColor = rgbToHex(stroke.color.r, stroke.color.g, stroke.color.b);
      styles.borderWidth = stroke.weight || 1;
    }
  }

  // 转换阴影
  if (figmaNode.effects && figmaNode.effects.length > 0) {
    const shadow = figmaNode.effects.find(e => e.type === 'DROP_SHADOW');
    if (shadow) {
      styles.shadowColor = rgbToHex(shadow.color.r, shadow.color.g, shadow.color.b);
      styles.shadowOffset = { width: shadow.offset.x, height: shadow.offset.y };
      styles.shadowOpacity = shadow.color.a || 1;
      styles.shadowRadius = shadow.radius;
    }
  }

  // 转换间距
  if (figmaNode.itemSpacing) {
    styles.gap = figmaNode.itemSpacing;
  }

  // 转换内边距
  if (figmaNode.paddingLeft || figmaNode.paddingRight || figmaNode.paddingTop || figmaNode.paddingBottom) {
    styles.padding = {
      left: figmaNode.paddingLeft || 0,
      right: figmaNode.paddingRight || 0,
      top: figmaNode.paddingTop || 0,
      bottom: figmaNode.paddingBottom || 0
    };
  }

  // 转换对齐方式
  if (figmaNode.primaryAxisAlignItems) {
    styles.justifyContent = convertAlignment(figmaNode.primaryAxisAlignItems);
  }
  if (figmaNode.counterAxisAlignItems) {
    styles.alignItems = convertAlignment(figmaNode.counterAxisAlignItems);
  }

  return styles;
}

/**
 * 转换文本样式
 * @param {Object} textNode - 文本节点
 * @returns {Object} React Native 文本样式
 */
function convertTextStyles(textNode) {
  const styles = {};

  // 字体大小
  if (textNode.fontSize) {
    styles.fontSize = textNode.fontSize;
  }

  // 字体粗细
  if (textNode.fontWeight) {
    styles.fontWeight = textNode.fontWeight.toString();
  }

  // 字体族
  if (textNode.fontFamily) {
    styles.fontFamily = textNode.fontFamily;
  }

  // 颜色
  if (textNode.fills && textNode.fills.length > 0) {
    const fill = textNode.fills[0];
    if (fill.type === 'SOLID') {
      styles.color = rgbToHex(fill.color.r, fill.color.g, fill.color.b);
    }
  }

  // 行高
  if (textNode.lineHeight) {
    if (typeof textNode.lineHeight === 'number') {
      styles.lineHeight = textNode.lineHeight;
    } else if (textNode.lineHeight.unit === 'PIXELS') {
      styles.lineHeight = textNode.lineHeight.value;
    }
  }

  // 对齐方式
  if (textNode.textAlignHorizontal) {
    styles.textAlign = textNode.textAlignHorizontal.toLowerCase();
  }

  return styles;
}

/**
 * RGB 转 HEX
 * @param {number} r - 红色值 (0-1)
 * @param {number} g - 绿色值 (0-1)
 * @param {number} b - 蓝色值 (0-1)
 * @returns {string} HEX 颜色值
 */
function rgbToHex(r, g, b) {
  const toHex = (value) => {
    const hex = Math.round(value * 255).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };
  return '#' + toHex(r) + toHex(g) + toHex(b);
}

/**
 * 转换对齐方式
 * @param {string} figmaAlignment - Figma 对齐方式
 * @returns {string} React Native 对齐方式
 */
function convertAlignment(figmaAlignment) {
  const alignmentMap = {
    'MIN': 'flex-start',
    'CENTER': 'center',
    'MAX': 'flex-end',
    'SPACE_BETWEEN': 'space-between',
    'SPACE_AROUND': 'space-around',
    'SPACE_EVENLY': 'space-evenly'
  };

  return alignmentMap[figmaAlignment] || 'flex-start';
}

/**
 * 生成样式表字符串
 * @param {Object} styles - 样式对象
 * @param {string} componentName - 组件名称
 * @returns {string} 样式表字符串
 */
function generateStyleSheet(styles, componentName) {
  const styleEntries = Object.entries(styles).map(([key, value]) => {
    const reactKey = key.replace(/([A-Z])/g, '_$1').toLowerCase();
    return `  ${reactKey}: ${JSON.stringify(value)},`;
  }).join('\n');

  return `const styles = StyleSheet.create({
${styleEntries}
});`;
}

/**
 * 生成 React Native 组件代码
 * @param {Object} componentData - 组件数据
 * @param {Object} styles - 样式对象
 * @returns {string} React Native 组件代码
 */
function generateReactNativeComponent(componentData, styles) {
  const componentName = componentData.name || 'Component';
  const styleString = generateStyleSheet(styles, componentName);

  return `import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ${componentName} = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Hello World</Text>
    </View>
  );
};

${styleString}

export default ${componentName};`;
}

// 导出函数供外部调用
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    convertFigmaStyles,
    convertTextStyles,
    rgbToHex,
    convertAlignment,
    generateStyleSheet,
    generateReactNativeComponent
  };
}