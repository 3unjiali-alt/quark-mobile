#!/usr/bin/env node

// ai_learning.js - AI learning mechanism for Figma design system

const fs = require('fs');
const path = require('path');

// Load design system data
function loadDesignSystemData() {
  const designSystemDir = path.join(__dirname, '..', 'knowledge_base', 'design_system');

  const files = {
    figmaData: path.join(designSystemDir, 'figma_data.json'),
    components: path.join(designSystemDir, 'components.json'),
    designTokens: path.join(designSystemDir, 'design_tokens.json')
  };

  const data = {};

  for (const [key, filePath] of Object.entries(files)) {
    if (fs.existsSync(filePath)) {
      try {
        data[key] = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      } catch (error) {
        console.warn(`Warning: Could not load ${key}: ${error.message}`);
      }
    }
  }

  return data;
}

// Extract design patterns from the document structure
function extractDesignPatterns(document) {
  const patterns = {
    layout: [],
    components: [],
    text: []
  };

  function traverse(node, depth = 0) {
    if (node.type === 'FRAME') {
      patterns.layout.push({
        name: node.name,
        depth: depth,
        width: node.width,
        height: node.height,
        layoutMode: node.layoutMode,
        itemSpacing: node.itemSpacing
      });
    }

    if (node.type === 'TEXT') {
      patterns.text.push({
        name: node.name,
        content: node.characters ? node.characters.substring(0, 50) : '',
        style: node.style
      });
    }

    if (node.children) {
      node.children.forEach(child => traverse(child, depth + 1));
    }
  }

  if (document) {
    traverse(document);
  }

  return patterns;
}

// Create component usage patterns
function createComponentPatterns(components) {
  const patterns = {
    commonComponents: [],
    layoutComponents: [],
    textComponents: []
  };

  if (components && components.components) {
    components.components.forEach(comp => {
      const pattern = {
        name: comp.name,
        path: comp.path,
        size: `${comp.width}x${comp.height}`,
        layoutMode: comp.layoutMode
      };

      if (comp.name.toLowerCase().includes('button') || comp.name.toLowerCase().includes('btn')) {
        patterns.commonComponents.push(pattern);
      } else if (comp.layoutMode) {
        patterns.layoutComponents.push(pattern);
      } else if (comp.name.toLowerCase().includes('text') || comp.name.toLowerCase().includes('label')) {
        patterns.textComponents.push(pattern);
      }
    });
  }

  return patterns;
}

// Create design constraints from tokens
function createDesignConstraints(designTokens) {
  const constraints = {
    colors: {},
    typography: {},
    spacing: {}
  };

  if (designTokens && designTokens.colors) {
    // Extract primary and secondary colors
    const colors = designTokens.colors;
    if (colors.length > 0) {
      constraints.colors.primary = colors[0].hex;
      constraints.colors.secondary = colors.length > 1 ? colors[1].hex : colors[0].hex;
      constraints.colors.palette = colors.slice(0, 10).map(c => c.hex);
    }
  }

  if (designTokens && designTokens.textStyles) {
    // Extract typography rules
    const styles = designTokens.textStyles;
    if (styles.length > 0) {
      constraints.typography.fontFamily = styles[0].fontFamily;
      constraints.typography.sizes = styles.map(s => s.fontSize).filter((v, i, a) => a.indexOf(v) === i);
      constraints.typography.weights = styles.map(s => s.fontWeight).filter((v, i, a) => a.indexOf(v) === i);
    }
  }

  if (designTokens && designTokens.spacings) {
    // Extract spacing rules
    const spacings = designTokens.spacings;
    if (spacings.length > 0) {
      constraints.spacing.values = spacings.map(s => s.value).filter((v, i, a) => a.indexOf(v) === i);
      constraints.spacing.base = 4; // Base spacing unit
    }
  }

  return constraints;
}

// Create AI learning data structure
function createAIData(data) {
  const aiData = {
    metadata: {
      generatedAt: new Date().toISOString(),
      fileKey: data.figmaData?.fileKey,
      fileName: data.figmaData?.fileName
    },
    designSystem: {
      name: data.figmaData?.fileName || 'Unknown Design System',
      version: '1.0.0',
      description: 'Mobile design system extracted from Figma'
    },
    patterns: extractDesignPatterns(data.figmaData?.document),
    components: createComponentPatterns(data.components),
    constraints: createDesignConstraints(data.designTokens),
    usage: {
      colors: data.designTokens?.colors || [],
      typography: data.designTokens?.textStyles || [],
      spacing: data.designTokens?.spacings || []
    }
  };

  return aiData;
}

// Generate prompt templates for AI
function generatePromptTemplates(aiData) {
  const templates = {
    createComponent: `# Role
You are a senior mobile UI designer, expert in Figma design systems.

# Context
Design System: ${aiData.designSystem.name}
Colors: ${aiData.constraints.colors.primary ? aiData.constraints.colors.primary : 'N/A'}
Typography: ${aiData.constraints.typography.fontFamily || 'N/A'}
Spacing: ${aiData.constraints.spacing.base || 4}px base unit

# Task
Create a Figma component based on the following requirements:

{user_requirement}

# Output Requirements
1. Use existing component library patterns
2. Follow design system specifications
3. Provide detailed Figma node structure
4. Explain color, font, and spacing usage

# Design Constraints
${JSON.stringify(aiData.constraints, null, 2)}
`,
    analyzeDesign: `# Role
You are a design system analyst.

# Context
Design System: ${aiData.designSystem.name}

# Task
Analyze the following design and check if it follows the design system:

{design_data}

# Output Requirements
1. Check color usage
2. Check typography consistency
3. Check spacing patterns
4. Provide improvement suggestions
`,
    convertToCode: `# Role
You are a frontend developer expert in React and Figma.

# Context
Design System: ${aiData.designSystem.name}
Project: Mobile application

# Task
Convert the following Figma design to React component code:

{figma_design}

# Output Requirements
1. Use React Native components
2. Apply design system tokens
3. Follow project coding conventions
4. Provide complete component code
`
  };

  return templates;
}

// Main function
function main() {
  console.log('AI Learning Mechanism');
  console.log('='.repeat(60));

  // Load design system data
  console.log('\n📥 Loading design system data...');
  const data = loadDesignSystemData();

  if (!data.figmaData && !data.components && !data.designTokens) {
    console.error('❌ No design system data found. Please run figma_data_reader.js first.');
    process.exit(1);
  }

  console.log('✅ Data loaded successfully');

  // Create AI learning data
  console.log('\n🧠 Creating AI learning data...');
  const aiData = createAIData(data);

  // Generate prompt templates
  console.log('📝 Generating prompt templates...');
  const templates = generatePromptTemplates(aiData);

  // Save AI learning data
  const outputDir = path.join(__dirname, '..', 'knowledge_base');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const aiDataPath = path.join(outputDir, 'ai_learning_data.json');
  fs.writeFileSync(aiDataPath, JSON.stringify(aiData, null, 2));
  console.log(`✅ AI learning data saved to: ${aiDataPath}`);

  const templatesPath = path.join(outputDir, 'prompt_templates.json');
  fs.writeFileSync(templatesPath, JSON.stringify(templates, null, 2));
  console.log(`✅ Prompt templates saved to: ${templatesPath}`);

  // Display summary
  console.log('\n📊 Learning Summary:');
  console.log('-'.repeat(40));
  console.log(`Design System: ${aiData.designSystem.name}`);
  console.log(`Patterns Found: ${Object.keys(aiData.patterns).length}`);
  console.log(`Components: ${aiData.components.commonComponents.length + aiData.components.layoutComponents.length + aiData.components.textComponents.length}`);
  console.log(`Colors: ${aiData.constraints.colors.palette?.length || 0}`);
  console.log(`Typography Sizes: ${aiData.constraints.typography.sizes?.length || 0}`);
  console.log(`Spacing Values: ${aiData.constraints.spacing.values?.length || 0}`);

  console.log('\n✅ AI learning mechanism completed successfully!');
}

// Run if called directly
if (require.main === module) {
  main();
}

module.exports = {
  loadDesignSystemData,
  extractDesignPatterns,
  createComponentPatterns,
  createDesignConstraints,
  createAIData,
  generatePromptTemplates
};
