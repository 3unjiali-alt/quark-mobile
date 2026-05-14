/**
 * React Component to JSON Converter
 * 从React组件代码提取规范并转换为JSON格式
 */

const fs = require('fs');
const path = require('path');

/**
 * 从React组件代码提取props
 * @param {string} code - React组件代码
 * @returns {object} 提取的props
 */
function extractPropsFromCode(code) {
  const props = {};

  // 匹配 props: { name: type } 格式
  const propsMatches = code.match(/(\w+)\s*:\s*([A-Z]\w+)/g) || [];

  propsMatches.forEach(match => {
    const [name, type] = match.split(':').map(s => s.trim());
    if (name && type) {
      props[name] = {
        type: mapPropType(type),
        default: getDefaultValue(type),
        description: `${name} property`
      };
    }
  });

  // 匹配 TypeScript 接口
  const interfaceMatches = code.match(/interface\s+\w+\s*{([^}]+)}/g) || [];
  interfaceMatches.forEach(interfaceCode => {
    const propMatches = interfaceCode.match(/(\w+)\??\s*:\s*([^;\n]+)/g) || [];
    propMatches.forEach(propMatch => {
      const [name, type] = propMatch.split(':').map(s => s.trim().replace('?', ''));
      if (name && type) {
        props[name] = {
          type: mapPropType(type),
          default: getDefaultValue(type),
          description: `${name} property`
        };
      }
    });
  });

  return props;
}

/**
 * 映射TypeScript类型到JSON类型
 */
function mapPropType(tsType) {
  const typeMap = {
    'string': 'string',
    'String': 'string',
    'number': 'number',
    'Number': 'number',
    'boolean': 'boolean',
    'Boolean': 'boolean',
    'function': 'function',
    'Function': 'function',
    'ReactNode': 'element',
    'JSX.Element': 'element',
    'Element': 'element',
    'any': 'any',
    'object': 'object',
    'array': 'array',
    'Array': 'array'
  };
  return typeMap[tsType] || 'string';
}

/**
 * 获取默认值
 */
function getDefaultValue(type) {
  const defaults = {
    'string': '',
    'number': 0,
    'boolean': false,
    'function': null,
    'element': null,
    'any': null,
    'object': {},
    'array': []
  };
  return defaults[type] || null;
}

/**
 * 从React组件生成JSON规范
 * @param {string} componentName - 组件名称
 * @param {string} code - React组件代码
 * @returns {object} JSON规范
 */
function generateComponentSpec(componentName, code) {
  const props = extractPropsFromCode(code);

  // 检测变体（从类名或条件语句）
  const hasSize = code.includes('size') || code.includes('Size');
  const hasVariant = code.includes('variant') || code.includes('Variant');
  const hasStyle = code.includes('style') || code.includes('Style');

  const variants = {};
  if (hasSize) {
    variants.size = {
      type: 'enum',
      values: ['XS', 'S', 'M', 'L'],
      default: 'M'
    };
  }
  if (hasVariant) {
    variants.variant = {
      type: 'enum',
      values: ['Default', 'Primary', 'Secondary'],
      default: 'Default'
    };
  }
  if (hasStyle) {
    variants.style = {
      type: 'enum',
      values: ['Default', 'Primary', 'Secondary'],
      default: 'Default'
    };
  }

  // 如果没有检测到变体，添加默认变体
  if (Object.keys(variants).length === 0) {
    variants.variant = {
      type: 'enum',
      values: ['Default'],
      default: 'Default'
    };
  }

  return {
    component: componentName,
    description: `${componentName} component specification`,
    variants: variants,
    properties: props,
    autoLayout: {
      direction: 'HORIZONTAL',
      padding: 'spacing/gap-m',
      gap: 'spacing/gap-s',
      alignment: 'CENTER',
      sizing: {
        width: 'fit-content',
        height: 'auto'
      }
    },
    states: {
      default: {
        styleOverrides: {}
      }
    },
    figmaMapping: {
      nodeType: 'COMPONENT',
      componentName: componentName,
      propsMapping: Object.keys(props).reduce((acc, key) => {
        acc[key] = key;
        return acc;
      }, {})
    }
  };
}

/**
 * 从文件读取React组件代码
 * @param {string} filePath - 文件路径
 * @returns {string} 组件代码
 */
function readComponentFile(filePath) {
  try {
    return fs.readFileSync(filePath, 'utf8');
  } catch (error) {
    console.error(`Error reading file ${filePath}:`, error.message);
    return null;
  }
}

// 命令行接口
if (require.main === module) {
  const args = process.argv.slice(2);

  if (args.length < 2) {
    console.log(`
React Component to JSON Converter

Usage:
  node convert-react-to-json.js <componentName> <filePath>

Example:
  node convert-react-to-json.js Button ./components/Button.tsx
  node convert-react-to-json.js Input ./src/components/Input.tsx

Output:
  Prints JSON specification to stdout
    `);
    process.exit(1);
  }

  const componentName = args[0];
  const filePath = args[1];

  const code = readComponentFile(filePath);
  if (!code) {
    process.exit(1);
  }

  const spec = generateComponentSpec(componentName, code);
  console.log(JSON.stringify(spec, null, 2));
}

module.exports = {
  extractPropsFromCode,
  generateComponentSpec,
  readComponentFile
};
