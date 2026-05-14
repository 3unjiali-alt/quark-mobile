// figma_to_react_mapper.js - Figma 到 React 映射器
// 功能：定义 Figma 节点到 React 组件的映射规则

/**
 * Figma 到 React 组件映射规则
 */
const figmaToReactMap = {
  // 布局组件
  'FRAME': {
    react: 'View',
    props: {
      'width': 'style.width',
      'height': 'style.height',
      'backgroundColor': 'style.backgroundColor',
      'borderRadius': 'style.borderRadius',
      'layoutMode': 'style.flexDirection',
      'itemSpacing': 'style.gap'
    }
  },

  // 文本组件
  'TEXT': {
    react: 'Text',
    props: {
      'characters': 'children',
      'fontSize': 'style.fontSize',
      'fontWeight': 'style.fontWeight',
      'fill': 'style.color',
      'lineHeight': 'style.lineHeight'
    }
  },

  // 图标组件（实例）
  'INSTANCE': {
    react: 'Icon',
    props: {
      'name': 'iconName',
      'size': 'size',
      'color': 'color'
    }
  },

  // 矩形（用于背景）
  'RECTANGLE': {
    react: 'View',
    props: {
      'width': 'style.width',
      'height': 'style.height',
      'backgroundColor': 'style.backgroundColor',
      'borderRadius': 'style.borderRadius'
    }
  },

  // 组（容器）
  'GROUP': {
    react: 'View',
    props: {
      'width': 'style.width',
      'height': 'style.height'
    }
  }
};

/**
 * 映射 Figma 节点到 React 组件
 * @param {Object} figmaNode - Figma 节点
 * @returns {Object} React 组件映射
 */
function mapFigmaToReact(figmaNode) {
  const mapping = figmaToReactMap[figmaNode.type];

  if (!mapping) {
    return {
      react: 'View',
      props: {},
      warning: `未找到 ${figmaNode.type} 的映射规则`
    };
  }

  const reactProps = {};

  // 映射属性
  Object.entries(mapping.props).forEach(([figmaProp, reactProp]) => {
    if (figmaNode[figmaProp] !== undefined) {
      if (reactProp.startsWith('style.')) {
        const styleProp = reactProp.replace('style.', '');
        reactProps.style = reactProps.style || {};
        reactProps.style[styleProp] = convertFigmaValue(figmaProp, figmaNode[figmaProp]);
      } else {
        reactProps[reactProp] = convertFigmaValue(figmaProp, figmaNode[figmaProp]);
      }
    }
  });

  return {
    react: mapping.react,
    props: reactProps
  };
}

/**
 * 转换 Figma 值到 React 值
 * @param {string} prop - 属性名称
 * @param {*} value - Figma 值
 * @returns {*} React 值
 */
function convertFigmaValue(prop, value) {
  switch (prop) {
    case 'layoutMode':
      return value === 'HORIZONTAL' ? 'row' : 'column';

    case 'fill':
    case 'backgroundColor':
      if (typeof value === 'object' && value.r !== undefined) {
        return `rgb(${Math.round(value.r * 255)}, ${Math.round(value.g * 255)}, ${Math.round(value.b * 255)})`;
      }
      return value;

    case 'fontSize':
    case 'width':
    case 'height':
      return typeof value === 'number' ? `${value}px` : value;

    default:
      return value;
  }
}

/**
 * 生成 React 样式对象
 * @param {Object} figmaNode - Figma 节点
 * @returns {string} 样式对象字符串
 */
function generateReactStyle(figmaNode) {
  const styles = {};

  // 背景颜色
  if (figmaNode.fills && figmaNode.fills.length > 0) {
    const fill = figmaNode.fills[0];
    if (fill.type === 'SOLID') {
      styles.backgroundColor = `rgb(${Math.round(fill.color.r * 255)}, ${Math.round(fill.color.g * 255)}, ${Math.round(fill.color.b * 255)})`;
    }
  }

  // 尺寸
  if (figmaNode.width) styles.width = `${figmaNode.width}px`;
  if (figmaNode.height) styles.height = `${figmaNode.height}px`;

  // 圆角
  if (figmaNode.cornerRadius) styles.borderRadius = `${figmaNode.cornerRadius}px`;

  // 布局
  if (figmaNode.layoutMode) {
    styles.flexDirection = figmaNode.layoutMode === 'HORIZONTAL' ? 'row' : 'column';
  }

  // 间距
  if (figmaNode.itemSpacing) styles.gap = `${figmaNode.itemSpacing}px`;

  // 内边距
  if (figmaNode.paddingLeft || figmaNode.paddingRight || figmaNode.paddingTop || figmaNode.paddingBottom) {
    styles.padding = `${figmaNode.paddingTop || 0}px ${figmaNode.paddingRight || 0}px ${figmaNode.paddingBottom || 0}px ${figmaNode.paddingLeft || 0}px`;
  }

  return styles;
}

/**
 * 生成 React 组件代码
 * @param {Object} componentData - 组件数据
 * @returns {string} React 组件代码
 */
function generateReactComponentCode(componentData) {
  const componentName = componentData.name || 'Component';
  const styles = generateReactStyle(componentData);

  let code = `import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ${componentName} = ({
  children,
  style,
  ...props
}) => {
  return (
    <View style={[styles.container, style]} {...props}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: ${JSON.stringify(styles, null, 4)}
});

export default ${componentName};`;

  return code;
}

// 导出函数供外部调用
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    figmaToReactMap,
    mapFigmaToReact,
    convertFigmaValue,
    generateReactStyle,
    generateReactComponentCode
  };
}