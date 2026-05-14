/**
 * Dynamic Prompt Engine
 * Generates context-aware prompts based on user requirements and design system
 */

const fs = require('fs');
const path = require('path');

class PromptEngine {
  constructor() {
    this.designTokens = this.loadDesignTokens();
    this.componentSpecs = this.loadComponentSpecs();
    this.layoutPatterns = this.loadLayoutPatterns();
    this.templates = this.loadTemplates();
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

  loadLayoutPatterns() {
    const patternsPath = path.join(__dirname, '../layout-patterns.json');
    if (fs.existsSync(patternsPath)) {
      return JSON.parse(fs.readFileSync(patternsPath, 'utf8'));
    }
    return {};
  }

  loadTemplates() {
    const templatesDir = path.join(__dirname, '../prompts');
    const templates = {};

    if (fs.existsSync(templatesDir)) {
      const files = fs.readdirSync(templatesDir);
      files.forEach(file => {
        const name = path.basename(file, '.md');
        templates[name] = fs.readFileSync(path.join(templatesDir, file), 'utf8');
      });
    }

    return templates;
  }

  /**
   * Extract relevant components from user request
   */
  extractRelevantComponents(userRequest) {
    const request = userRequest.toLowerCase();
    const relevantComponents = [];

    for (const [name, spec] of Object.entries(this.componentSpecs)) {
      const keywords = [name, ...this.getComponentKeywords(spec)];
      const matches = keywords.some(keyword => request.includes(keyword.toLowerCase()));

      if (matches) {
        relevantComponents.push({ name, spec });
      }
    }

    return relevantComponents;
  }

  getComponentKeywords(spec) {
    const keywords = [];
    if (spec.description) keywords.push(...spec.description.split(' '));
    if (spec.variants) {
      Object.keys(spec.variants).forEach(v => keywords.push(v));
    }
    return keywords;
  }

  /**
   * Extract relevant layout patterns from user request
   */
  extractRelevantPatterns(userRequest) {
    const request = userRequest.toLowerCase();
    const relevantPatterns = [];

    for (const [name, pattern] of Object.entries(this.layoutPatterns)) {
      const keywords = pattern.keywords || [];
      const matches = keywords.some(keyword => request.includes(keyword.toLowerCase()));

      if (matches) {
        relevantPatterns.push({ name, pattern });
      }
    }

    return relevantPatterns;
  }

  /**
   * Generate system prompt with relevant context
   */
  generateSystemPrompt(userRequest, options = {}) {
    const relevantComponents = this.extractRelevantComponents(userRequest);
    const relevantPatterns = this.extractRelevantPatterns(userRequest);

    const context = {
      designTokens: this.designTokens,
      components: relevantComponents,
      patterns: relevantPatterns,
      options
    };

    return this.renderTemplate('system-prompt', context);
  }

  /**
   * Generate component-specific prompt
   */
  generateComponentPrompt(componentName, variant = {}, state = 'default') {
    const spec = this.componentSpecs[componentName];
    if (!spec) {
      return `Component "${componentName}" not found in design system.`;
    }

    const context = {
      component: spec,
      variant,
      state,
      designTokens: this.designTokens
    };

    return this.renderTemplate('component-prompt', context);
  }

  /**
   * Generate layout prompt
   */
  generateLayoutPrompt(layoutType, requirements = {}) {
    const pattern = this.layoutPatterns[layoutType];
    if (!pattern) {
      return `Layout pattern "${layoutType}" not found.`;
    }

    const context = {
      pattern,
      requirements,
      designTokens: this.designTokens
    };

    return this.renderTemplate('layout-prompt', context);
  }

  /**
   * Render template with context
   */
  renderTemplate(templateName, context) {
    let template = this.templates[templateName] || this.templates['default'];

    // Simple template rendering (replace {{variable}} with context value)
    return template.replace(/\{\{(\w+)\}\}/g, (match, key) => {
      if (context[key] !== undefined) {
        if (typeof context[key] === 'object') {
          return JSON.stringify(context[key], null, 2);
        }
        return context[key];
      }
      return match;
    });
  }

  /**
   * Generate complete prompt for user request
   */
  generateCompletePrompt(userRequest, options = {}) {
    const systemPrompt = this.generateSystemPrompt(userRequest, options);

    return `
# System Prompt

${systemPrompt}

# User Request

${userRequest}

# Output Requirements

1. Analyze the user request and identify required components
2. Select appropriate component variants based on the design system
3. Apply correct styling using design tokens
4. Follow layout patterns from the design system
5. Generate Figma-compatible structure
6. Ensure accessibility and responsiveness

# Validation Checklist

- [ ] All colors use design token references
- [ ] Spacing follows the spacing system
- [ ] Typography uses defined text styles
- [ ] Components use correct variants
- [ ] Layout follows Auto Layout best practices
    `;
  }
}

// CLI Interface
if (require.main === module) {
  const engine = new PromptEngine();

  const command = process.argv[2];
  const input = process.argv.slice(3).join(' ');

  switch (command) {
    case 'generate':
      const prompt = engine.generateCompletePrompt(input);
      console.log(prompt);
      break;

    case 'components':
      const components = engine.extractRelevantComponents(input);
      console.log(JSON.stringify(components.map(c => c.name), null, 2));
      break;

    case 'patterns':
      const patterns = engine.extractRelevantPatterns(input);
      console.log(JSON.stringify(patterns.map(p => p.name), null, 2));
      break;

    default:
      console.log('Usage:');
      console.log('  node prompt-engine.js generate "Create a login page with form"');
      console.log('  node prompt-engine.js components "Create a button and input"');
      console.log('  node prompt-engine.js patterns "Create a card layout"');
  }
}

module.exports = PromptEngine;
