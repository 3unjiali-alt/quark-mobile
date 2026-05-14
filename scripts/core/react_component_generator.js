// react_component_generator.js - React 组件代码生成器
// 功能：根据设计结构和样式生成 React Native 组件代码

/**
 * 生成 React Native 组件代码
 * @param {Object} designStructure - 设计结构
 * @param {Object} styles - 转换后的样式对象
 * @returns {string} React Native 组件代码
 */
function generateReactComponent(designStructure, styles) {
  const componentName = designStructure.name || 'Component';
  const children = designStructure.children || [];

  // 生成 JSX 子元素
  const jsxChildren = children.map(child => {
    if (child.type === 'text') {
      return `      <Text style={styles.${child.style}}>${child.content}</Text>`;
    } else if (child.type === 'view') {
      return `      <View style={styles.${child.style}} />`;
    } else {
      return `      {/* ${child.name} */}`;
    }
  }).join('\n');

  // 生成样式表
  const styleEntries = Object.entries(styles).map(([key, value]) => {
    const reactKey = key.replace(/([A-Z])/g, '_$1').toLowerCase();
    return `  ${reactKey}: ${JSON.stringify(value)},`;
  }).join('\n');

  const styleString = `const styles = StyleSheet.create({
${styleEntries}
});`;

  // 生成组件代码
  const componentCode = `import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ${componentName} = () => {
  return (
    <View style={styles.container}>
${jsxChildren}
    </View>
  );
};

${styleString}

export default ${componentName};`;

  return componentCode;
}

/**
 * 生成带 props 的 React 组件代码
 * @param {Object} componentData - 组件数据
 * @param {Object} styles - 样式对象
 * @returns {string} React 组件代码
 */
function generateComponentWithProps(componentData, styles) {
  const componentName = componentData.name || 'Component';
  const props = componentData.props || {};

  // 生成 props 解构
  const propsString = Object.keys(props).length > 0
    ? `const ${componentName} = ({ ${Object.keys(props).join(', ')} }) => {`
    : `const ${componentName} = () => {`;

  // 生成样式表
  const styleEntries = Object.entries(styles).map(([key, value]) => {
    const reactKey = key.replace(/([A-Z])/g, '_$1').toLowerCase();
    return `  ${reactKey}: ${JSON.stringify(value)},`;
  }).join('\n');

  const styleString = `const styles = StyleSheet.create({
${styleEntries}
});`;

  // 生成组件代码
  const componentCode = `import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

${propsString}
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Hello World</Text>
    </View>
  );
};

${styleString}

export default ${componentName};`;

  return componentCode;
}

/**
 * 生成组件模板
 * @param {string} componentType - 组件类型 (View, Text, etc.)
 * @param {Object} styles - 样式对象
 * @returns {string} 组件模板
 */
function generateComponentTemplate(componentType, styles) {
  const styleEntries = Object.entries(styles).map(([key, value]) => {
    const reactKey = key.replace(/([A-Z])/g, '_$1').toLowerCase();
    return `  ${reactKey}: ${JSON.stringify(value)},`;
  }).join('\n');

  const styleString = `const styles = StyleSheet.create({
${styleEntries}
});`;

  switch (componentType) {
    case 'View':
      return `import React from 'react';
import { View, StyleSheet } from 'react-native';

const Container = () => {
  return <View style={styles.container} />;
};

${styleString}

export default Container;`;

    case 'Text':
      return `import React from 'react';
import { Text, StyleSheet } from 'react-native';

const TextComponent = () => {
  return <Text style={styles.text}>Text Content</Text>;
};

${styleString}

export default TextComponent;`;

    default:
      return `import React from 'react';
import { View, StyleSheet } from 'react-native';

const Component = () => {
  return <View style={styles.container} />;
};

${styleString}

export default Component;`;
  }
}

// 导出函数供外部调用
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    generateReactComponent,
    generateComponentWithProps,
    generateComponentTemplate
  };
}
