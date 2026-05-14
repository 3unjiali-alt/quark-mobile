/**
 * Design Validator
 * Validates generated designs against design system specifications
 */

const fs = require('fs');
const path = require('path');

class DesignValidator {
  constructor() {
    this.designTokens = this.loadDesignTokens();
    this.componentSpecs = this.loadComponentSpecs();
    this.validationRules = this.loadValidationRules();
  }

  loadDesignTokens() {
    const tokensPath = path.join(__dirname, '../design-tokens.json');
    return JSON.parse(fs.readFileSync(tokensPath, 'utf8'));
  }

  loadComponentSpecs() {
    const specsDir = path.join(__dirname, '../components');
    const specs = {};

    if (fs.existsSync(specsDir)) {
      const files = fs.readdirSync(specsDir).filter(f => f.endsWith('.json'));
      files.forEach(file => {
        const name = path.basename(file, '.json');
        specs[name] = JSON.parse(fs.readFileSync(path.join(specsDir, file), 'utf8'));
      });
    }

    return specs;
  }

  loadValidationRules() {
    const rulesPath = path.join(__dirname, '../validation-rules.json');
    if (fs.existsSync(rulesPath)) {
      return JSON.parse(fs.readFileSync(rulesPath, 'utf8'));
    }
    return this.getDefaultRules();
  }

  getDefaultRules() {
    return {
      color: {
        allowedPatterns: ['^color/', '^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$'],
        forbiddenValues: []
      },
      spacing: {
        allowedPatterns: ['^spacing/', '^[0-9]+px$', '^[0-9]+rem$'],
        forbiddenValues: []
      },
      typography: {
        allowedPatterns: ['^typography/', '^[0-9]+px$'],
        forbiddenValues: []
      },
      component: {
        requiredVariants: true,
        allowedStates: ['default', 'hover', 'disabled', 'active', 'focus']
      }
    };
  }

  /**
   * Validate color usage
   */
  validateColor(colorValue, context = {}) {
    const errors = [];

    // Check if it's a token reference
    if (colorValue.startsWith('color/')) {
      const tokenExists = this.designTokens.colors.semantic[colorValue] ||
                         this.designTokens.colors.primitives[colorValue.replace('color/', '')];

      if (!tokenExists) {
        errors.push(`Color token "${colorValue}" not found in design system`);
      }
    }
    // Check if it's a hex color
    else if (colorValue.startsWith('#')) {
      const hexPattern = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
      if (!hexPattern.test(colorValue)) {
        errors.push(`Invalid hex color format: ${colorValue}`);
      }
    }
    // Check against allowed patterns
    else {
      const allowed = this.validationRules.color.allowedPatterns.some(pattern => {
        const regex = new RegExp(pattern);
        return regex.test(colorValue);
      });

      if (!allowed) {
        errors.push(`Color value "${colorValue}" doesn't match allowed patterns`);
      }
    }

    return {
      valid: errors.length === 0,
      errors,
      value: colorValue,
      context
    };
  }

  /**
   * Validate spacing usage
   */
  validateSpacing(spacingValue, context = {}) {
    const errors = [];

    // Check if it's a token reference
    if (spacingValue.startsWith('spacing/')) {
      const tokenExists = this.designTokens.spacing[spacingValue];
      if (!tokenExists) {
        errors.push(`Spacing token "${spacingValue}" not found in design system`);
      }
    }
    // Check if it's a numeric value
    else if (typeof spacingValue === 'number') {
      // Valid numeric spacing
    }
    // Check against allowed patterns
    else {
      const allowed = this.validationRules.spacing.allowedPatterns.some(pattern => {
        const regex = new RegExp(pattern);
        return regex.test(spacingValue);
      });

      if (!allowed) {
        errors.push(`Spacing value "${spacingValue}" doesn't match allowed patterns`);
      }
    }

    return {
      valid: errors.length === 0,
      errors,
      value: spacingValue,
      context
    };
  }

  /**
   * Validate component usage
   */
  validateComponent(componentName, variant = {}, state = 'default') {
    const errors = [];
    // 尝试大小写不敏感的查找
    const spec = this.componentSpecs[componentName] ||
                 this.componentSpecs[componentName.toLowerCase()] ||
                 this.componentSpecs[componentName.charAt(0).toLowerCase() + componentName.slice(1)];

    if (!spec) {
      return {
        valid: false,
        errors: [`Component "${componentName}" not found in design system`],
        componentName,
        variant,
        state
      };
    }

    // Validate variant properties
    if (spec.variants) {
      for (const [variantName, variantSpec] of Object.entries(spec.variants)) {
        if (variant[variantName] !== undefined) {
          const allowedValues = variantSpec.values || [];
          if (allowedValues.length > 0 && !allowedValues.includes(variant[variantName])) {
            errors.push(
              `Invalid value "${variant[variantName]}" for variant "${variantName}". ` +
              `Allowed values: ${allowedValues.join(', ')}`
            );
          }
        }
      }
    }

    // Validate state
    if (state && !this.validationRules.component.allowedStates.includes(state)) {
      errors.push(`Invalid state "${state}". Allowed states: ${this.validationRules.component.allowedStates.join(', ')}`);
    }

    return {
      valid: errors.length === 0,
      errors,
      componentName,
      variant,
      state
    };
  }

  /**
   * Validate layout structure
   */
  validateLayout(layoutNode, context = {}) {
    const errors = [];

    // Check Auto Layout properties
    if (layoutNode.autoLayout) {
      const { direction, padding, gap, alignment } = layoutNode.autoLayout;

      if (direction && !['HORIZONTAL', 'VERTICAL'].includes(direction)) {
        errors.push(`Invalid direction "${direction}". Must be HORIZONTAL or VERTICAL`);
      }

      if (padding && !this.designTokens.spacing[padding]) {
        errors.push(`Padding token "${padding}" not found in spacing system`);
      }

      if (gap && !this.designTokens.spacing[gap]) {
        errors.push(`Gap token "${gap}" not found in spacing system`);
      }
    }

    // Validate children recursively
    if (layoutNode.children) {
      layoutNode.children.forEach((child, index) => {
        const childValidation = this.validateNode(child, { ...context, parentIndex: index });
        if (!childValidation.valid) {
          errors.push(...childValidation.errors.map(e => `Child ${index}: ${e}`));
        }
      });
    }

    return {
      valid: errors.length === 0,
      errors,
      node: layoutNode,
      context
    };
  }

  /**
   * Validate any node
   */
  validateNode(node, context = {}) {
    switch (node.type) {
      case 'FRAME':
      case 'COMPONENT':
      case 'INSTANCE':
        return this.validateLayout(node, context);

      case 'TEXT':
        return this.validateText(node, context);

      case 'RECTANGLE':
        return this.validateRectangle(node, context);

      default:
        return { valid: true, errors: [], node, context };
    }
  }

  /**
   * Validate text node
   */
  validateText(node, context = {}) {
    const errors = [];

    // Check font style
    if (node.fontStyle && !this.designTokens.typography[node.fontStyle]) {
      errors.push(`Font style "${node.fontStyle}" not found in typography system`);
    }

    return {
      valid: errors.length === 0,
      errors,
      node,
      context
    };
  }

  /**
   * Validate rectangle node
   */
  validateRectangle(node, context = {}) {
    const errors = [];

    // Check fill color
    if (node.fill) {
      const colorValidation = this.validateColor(node.fill, { ...context, property: 'fill' });
      if (!colorValidation.valid) {
        errors.push(...colorValidation.errors);
      }
    }

    // Check corner radius
    if (node.cornerRadius) {
      const radiusValidation = this.validateSpacing(node.cornerRadius, { ...context, property: 'cornerRadius' });
      if (!radiusValidation.valid) {
        errors.push(...radiusValidation.errors);
      }
    }

    return {
      valid: errors.length === 0,
      errors,
      node,
      context
    };
  }

  /**
   * Generate validation report
   */
  generateReport(validations) {
    const report = {
      summary: {
        total: validations.length,
        valid: validations.filter(v => v.valid).length,
        invalid: validations.filter(v => !v.valid).length
      },
      details: validations,
      recommendations: this.generateRecommendations(validations)
    };

    return report;
  }

  /**
   * Generate recommendations based on validation results
   */
  generateRecommendations(validations) {
    const recommendations = [];

    validations.forEach(validation => {
      if (!validation.valid) {
        validation.errors.forEach(error => {
          if (error.includes('not found in design system')) {
            recommendations.push({
              type: 'token_missing',
              message: error,
              suggestion: 'Use existing design tokens or add new ones to the system'
            });
          } else if (error.includes('Invalid')) {
            recommendations.push({
              type: 'invalid_value',
              message: error,
              suggestion: 'Check design system documentation for allowed values'
            });
          }
        });
      }
    });

    return recommendations;
  }
}

// CLI Interface
if (require.main === module) {
  const validator = new DesignValidator();

  const command = process.argv[2];
  const input = process.argv.slice(3).join(' ');

  switch (command) {
    case 'validate-node':
      try {
        const node = JSON.parse(input);
        const result = validator.validateNode(node);
        console.log(JSON.stringify(result, null, 2));
      } catch (e) {
        console.error('Invalid JSON input');
      }
      break;

    case 'validate-component':
      const [componentName, variantStr, state] = input.split('|');
      const variant = variantStr ? JSON.parse(variantStr) : {};
      const compResult = validator.validateComponent(componentName, variant, state);
      console.log(JSON.stringify(compResult, null, 2));
      break;

    case 'validate-color':
      const colorResult = validator.validateColor(input);
      console.log(JSON.stringify(colorResult, null, 2));
      break;

    default:
      console.log('Usage:');
      console.log('  node design-validator.js validate-node \'{"type": "FRAME", ...}\'');
      console.log('  node design-validator.js validate-component "Button|{"size": "M"}|default"');
      console.log('  node design-validator.js validate-color "color/brand/primary"');
  }
}

module.exports = DesignValidator;
