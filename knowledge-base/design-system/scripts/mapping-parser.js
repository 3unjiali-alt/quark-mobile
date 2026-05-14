/**
 * Figma to Code Mapping Parser
 * Translates Figma node properties to code representations
 */

const fs = require('fs');
const path = require('path');

class MappingParser {
  constructor() {
    this.mappings = this.loadMappings();
  }

  loadMappings() {
    const mappingsPath = path.join(__dirname, '../quark-code-mappings.json');
    return JSON.parse(fs.readFileSync(mappingsPath, 'utf8'));
  }

  /**
   * Map Figma node type to code element
   */
  mapNodeType(figmaNodeType, framework = 'react') {
    const mapping = this.mappings.nodeTypeMappings[figmaNodeType];
    if (!mapping) {
      return { component: 'div', props: {} }; // Default fallback
    }
    return mapping[framework] || mapping.react;
  }

  /**
   * Map Auto Layout properties to CSS
   */
  mapAutoLayout(figmaAutoLayout) {
    const css = {};

    // Direction
    if (figmaAutoLayout.direction) {
      const directionMap = this.mappings.autoLayoutMappings.direction;
      css.flexDirection = directionMap[figmaAutoLayout.direction] || 'row';
    }

    // Alignment
    if (figmaAutoLayout.alignment) {
      const alignmentMap = this.mappings.autoLayoutMappings.alignment;
      css.alignItems = alignmentMap[figmaAutoLayout.alignment] || 'stretch';
      css.justifyContent = alignmentMap[figmaAutoLayout.alignment] || 'stretch';
    }

    // Padding
    if (figmaAutoLayout.padding) {
      css.padding = figmaAutoLayout.padding;
    }

    // Gap
    if (figmaAutoLayout.gap) {
      css.gap = figmaAutoLayout.gap;
    }

    return css;
  }

  /**
   * Map Figma properties to React/CSS properties
   */
  mapProperties(figmaProperties, framework = 'react') {
    const propertyMap = this.mappings.propertyMappings;
    const result = {};

    for (const [figmaProp, value] of Object.entries(figmaProperties)) {
      const mappedProp = propertyMap[`${framework}ToReact`][figmaProp] ||
                        propertyMap[`${framework}ToCSS`][figmaProp];

      if (mappedProp) {
        result[mappedProp] = value;
      }
    }

    return result;
  }

  /**
   * Map Figma component to React component
   */
  mapComponent(figmaComponentName, variant = {}) {
    const componentMap = this.mappings.componentMappings[figmaComponentName];

    if (!componentMap) {
      return {
        component: figmaComponentName,
        props: variant
      };
    }

    const props = {};
    for (const [figmaProp, reactProp] of Object.entries(componentMap.propsMapping)) {
      if (variant[figmaProp] !== undefined) {
        props[reactProp] = variant[figmaProp];
      }
    }

    return {
      component: componentMap.reactComponent,
      props
    };
  }

  /**
   * Map Figma style token to CSS variable
   */
  mapStyleToken(tokenName) {
    const tokenMappings = this.mappings.styleTokenMappings;

    for (const [category, mapping] of Object.entries(tokenMappings)) {
      const pattern = new RegExp(mapping.figmaPattern);
      if (pattern.test(tokenName)) {
        const name = tokenName.replace(pattern, '');
        return {
          css: mapping.cssPattern.replace('{name}', name),
          react: mapping.reactPattern.replace('{name}', name)
        };
      }
    }

    return null;
  }

  /**
   * Generate complete code representation from Figma node
   */
  generateCodeRepresentation(figmaNode, framework = 'react') {
    const representation = {
      element: this.mapNodeType(figmaNode.type, framework),
      styles: {},
      children: []
    };

    // Map Auto Layout to CSS
    if (figmaNode.autoLayout) {
      representation.styles = {
        ...representation.styles,
        ...this.mapAutoLayout(figmaNode.autoLayout)
      };
    }

    // Map properties
    if (figmaNode.properties) {
      const mappedProps = this.mapProperties(figmaNode.properties, framework);
      representation.styles = { ...representation.styles, ...mappedProps };
    }

    // Map component if applicable
    if (figmaNode.componentName) {
      const componentMapping = this.mapComponent(figmaNode.componentName, figmaNode.variant);
      representation.element = componentMapping.element;
      representation.props = componentMapping.props;
    }

    // Process children recursively
    if (figmaNode.children) {
      representation.children = figmaNode.children.map(child =>
        this.generateCodeRepresentation(child, framework)
      );
    }

    return representation;
  }
}

// CLI Interface
if (require.main === module) {
  const parser = new MappingParser();

  const command = process.argv[2];
  const input = process.argv[3];

  switch (command) {
    case 'map-node':
      const node = JSON.parse(input);
      const result = parser.generateCodeRepresentation(node);
      console.log(JSON.stringify(result, null, 2));
      break;

    case 'map-token':
      const tokenResult = parser.mapStyleToken(input);
      console.log(JSON.stringify(tokenResult, null, 2));
      break;

    default:
      console.log('Usage:');
      console.log('  node mapping-parser.js map-node \'{"type": "FRAME", ...}\'');
      console.log('  node mapping-parser.js map-token "color/brand/primary"');
  }
}

module.exports = MappingParser;
