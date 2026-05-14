/**
 * Component to JSON Converter
 * 将组件代码转换为JSON规范格式
 */

const fs = require('fs');
const path = require('path');

class ComponentToJsonConverter {
  constructor() {
    this.componentSpecsPath = path.join(__dirname, '../quark-component-specs.json');
    this.componentSpecs = this.loadComponentSpecs();
  }

  loadComponentSpecs() {
    try {
      const data = fs.readFileSync(this.componentSpecsPath, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      console.error('Error loading component specs:', error);
      return {};
    }
  }

  saveComponentSpecs() {
    try {
      fs.writeFileSync(
        this.componentSpecsPath,
        JSON.stringify(this.componentSpecs, null, 2),
        'utf8'
      );
      console.log('✅ Component specs saved successfully');
    } catch (error) {
      console.error('Error saving component specs:', error);
    }
  }

  /**
   * 从组件代码提取规范信息
   * @param {string} componentName - 组件名称 (小写, 如: 'button')
   * @param {object} componentData - 组件数据
   */
  addComponent(componentName, componentData) {
    // 验证组件数据结构
    const requiredFields = ['component', 'description', 'variants', 'properties', 'autoLayout'];
    const missingFields = requiredFields.filter(field => !componentData[field]);

    if (missingFields.length > 0) {
      console.error(`❌ Missing required fields: ${missingFields.join(', ')}`);
      return false;
    }

    // 添加组件到规范中
    this.componentSpecs[componentName] = componentData;
    console.log(`✅ Added component: ${componentName}`);
    return true;
  }

  /**
   * 从React组件代码提取规范
   * @param {string} code - React组件代码
   * @returns {object} 提取的组件规范
   */
  extractFromReactCode(code, componentName) {
    const spec = {
      component: componentName,
      description: `Auto-generated ${componentName} component specification`,
      variants: {},
      properties: {},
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
        propsMapping: {}
      }
    };

    // 提取props
    const propMatches = code.match(/(\w+):\s*(\w+)\s*\??/g) || [];
    propMatches.forEach(match => {
      const [propName, propType] = match.split(':').map(s => s.trim().replace('?', ''));
      if (propName && propType) {
        spec.properties[propName] = {
          type: this.mapPropType(propType),
          default: this.getDefaultValue(propType),
          description: `${propName} property`
        };
        spec.figmaMapping.propsMapping[propName] = propName;
      }
    });

    // 提取变体（从类名或条件语句）
    const variantMatches = code.match(/variant|size|style|type/gi) || [];
    if (variantMatches.length > 0) {
      spec.variants = {
        variant: {
          type: 'enum',
          values: ['Default', 'Primary', 'Secondary'],
          default: 'Default'
        }
      };
    }

    return spec;
  }

  mapPropType(tsType) {
    const typeMap = {
      'string': 'string',
      'number': 'number',
      'boolean': 'boolean',
      'function': 'function',
      'ReactNode': 'element',
      'JSX.Element': 'element',
      'any': 'any'
    };
    return typeMap[tsType] || 'string';
  }

  getDefaultValue(type) {
    const defaults = {
      'string': '',
      'number': 0,
      'boolean': false,
      'function': null,
      'element': null,
      'any': null
    };
    return defaults[type] || null;
  }

  /**
   * 生成示例组件JSON
   */
  generateExampleComponent() {
    const exampleComponent = {
      component: 'ExampleComponent',
      description: 'Example component for demonstration',
      variants: {
        size: {
          type: 'enum',
          values: ['S', 'M', 'L'],
          default: 'M'
        },
        variant: {
          type: 'enum',
          values: ['Default', 'Primary', 'Secondary'],
          default: 'Default'
        }
      },
      properties: {
        text: {
          type: 'string',
          default: '',
          description: 'Text content'
        },
        disabled: {
          type: 'boolean',
          default: false,
          description: 'Whether the component is disabled'
        },
        onClick: {
          type: 'function',
          description: 'Click handler function'
        }
      },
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
        },
        hover: {
          styleOverrides: {
            backgroundColor: 'color/brand/primary-hover'
          }
        },
        disabled: {
          styleOverrides: {
            opacity: 0.5,
            cursor: 'not-allowed'
          }
        }
      },
      figmaMapping: {
        nodeType: 'COMPONENT',
        componentName: 'ExampleComponent',
        propsMapping: {
          size: 'size',
          variant: 'variant',
          text: 'text',
          disabled: 'disabled'
        }
      }
    };

    return exampleComponent;
  }

  /**
   * 验证组件规范
   * @param {string} componentName - 组件名称
   * @returns {boolean} 是否有效
   */
  validateComponent(componentName) {
    const component = this.componentSpecs[componentName];
    if (!component) {
      console.error(`❌ Component '${componentName}' not found`);
      return false;
    }

    const requiredFields = ['component', 'description', 'variants', 'properties', 'autoLayout'];
    const missingFields = requiredFields.filter(field => !component[field]);

    if (missingFields.length > 0) {
      console.error(`❌ Component '${componentName}' missing fields: ${missingFields.join(', ')}`);
      return false;
    }

    console.log(`✅ Component '${componentName}' is valid`);
    return true;
  }

  /**
   * 列出所有组件
   */
  listComponents() {
    const components = Object.keys(this.componentSpecs);
    console.log(`\n📋 Available components (${components.length}):`);
    components.forEach(name => {
      const comp = this.componentSpecs[name];
      console.log(`  - ${name}: ${comp.component} (${comp.description.substring(0, 50)}...)`);
    });
    return components;
  }

  /**
   * 获取组件详情
   * @param {string} componentName - 组件名称
   */
  getComponentDetails(componentName) {
    const component = this.componentSpecs[componentName];
    if (!component) {
      console.error(`❌ Component '${componentName}' not found`);
      return null;
    }

    console.log(`\n🔍 Component: ${componentName}`);
    console.log(`   Name: ${component.component}`);
    console.log(`   Description: ${component.description}`);
    console.log(`   Variants: ${Object.keys(component.variants).join(', ')}`);
    console.log(`   Properties: ${Object.keys(component.properties).join(', ')}`);
    console.log(`   States: ${Object.keys(component.states).join(', ')}`);

    return component;
  }
}

// 命令行接口
if (require.main === module) {
  const converter = new ComponentToJsonConverter();
  const args = process.argv.slice(2);
  const command = args[0];

  switch (command) {
    case 'list':
      converter.listComponents();
      break;

    case 'get':
      if (args[1]) {
        converter.getComponentDetails(args[1]);
      } else {
        console.log('Usage: node component-to-json.js get <componentName>');
      }
      break;

    case 'validate':
      if (args[1]) {
        converter.validateComponent(args[1]);
      } else {
        console.log('Usage: node component-to-json.js validate <componentName>');
      }
      break;

    case 'example':
      const example = converter.generateExampleComponent();
      console.log(JSON.stringify(example, null, 2));
      break;

    case 'add':
      if (args[1] && args[2]) {
        try {
          const componentData = JSON.parse(args[2]);
          converter.addComponent(args[1], componentData);
          converter.saveComponentSpecs();
        } catch (error) {
          console.error('❌ Invalid JSON data:', error.message);
        }
      } else {
        console.log('Usage: node component-to-json.js add <componentName> <jsonData>');
      }
      break;

    default:
      console.log(`
Component to JSON Converter

Usage:
  node component-to-json.js <command> [options]

Commands:
  list                    List all components
  get <name>              Get component details
  validate <name>         Validate component specification
  example                 Show example component JSON
  add <name> <json>       Add new component to specs

Examples:
  node component-to-json.js list
  node component-to-json.js get button
  node component-to-json.js validate input
  node component-to-json.js example
      `);
      break;
  }
}

module.exports = ComponentToJsonConverter;
