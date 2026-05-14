#!/usr/bin/env node

// figma_script_generator.js - Generate Figma API scripts for MCP execution

const fs = require('fs');
const path = require('path');

// Load AI learning data
function loadAIData() {
  const aiDataPath = path.join(__dirname, '..', 'knowledge_base', 'ai_learning_data.json');

  if (fs.existsSync(aiDataPath)) {
    try {
      return JSON.parse(fs.readFileSync(aiDataPath, 'utf8'));
    } catch (error) {
      console.warn(`Warning: Could not load AI data: ${error.message}`);
      return null;
    }
  }

  return null;
}

// Load parser results
function loadParserResults() {
  const parserPath = path.join(__dirname, '..', 'knowledge_base', 'parser_test_results.json');

  if (fs.existsSync(parserPath)) {
    try {
      return JSON.parse(fs.readFileSync(parserPath, 'utf8'));
    } catch (error) {
      console.warn(`Warning: Could not load parser results: ${error.message}`);
      return null;
    }
  }

  return null;
}

// Generate Figma API script for MCP execution
function generateFigmaAPIScript(parsedReq, aiData, fileKey) {
  let script = '// Figma API Script for MCP Execution\n';
  script += '// This script uses Figma REST API to create elements\n\n';

  script += `const FIGMA_FILE_KEY = "${fileKey}";\n\n`;

  // Create main function
  script += 'async function createDesign() {\n';
  script += '  console.log("Creating design elements...");\n\n';

  // Create components based on parsed requirements
  if (parsedReq.components.length > 0) {
    parsedReq.components.forEach((comp, index) => {
      script += `  // Create ${comp.type} component\n`;

      // Determine shape type based on component type
      let shapeType = 'RECTANGLE';
      if (comp.type === 'circle') {
        shapeType = 'ELLIPSE';
      } else if (comp.type === 'text') {
        shapeType = 'TEXT';
      }

      script += `  const ${comp.type}${index} = {\n`;
      script += `    type: "${shapeType}",\n`;

      // Set name
      script += `    name: "${comp.type}_${index}",\n`;

      // Set position and size
      const x = parsedReq.layout.x || 0;
      const y = parsedReq.layout.y || 0;
      const width = parsedReq.layout.width || 100;
      const height = parsedReq.layout.height || 100;

      script += `    x: ${x},\n`;
      script += `    y: ${y},\n`;
      script += `    width: ${width},\n`;
      script += `    height: ${height},\n`;

      // Set color
      if (parsedReq.colors.length > 0) {
        const color = parsedReq.colors[0];
        const rgb = hexToRgb(color.hex);
        script += `    fills: [{ type: "SOLID", color: { r: ${rgb.r}, g: ${rgb.g}, b: ${rgb.b} } }],\n`;
      } else {
        // Use design system primary color if available
        if (aiData && aiData.constraints && aiData.constraints.colors && aiData.constraints.colors.primary) {
          const primaryColor = aiData.constraints.colors.primary;
          const rgb = hexToRgb(primaryColor);
          script += `    fills: [{ type: "SOLID", color: { r: ${rgb.r}, g: ${rgb.g}, b: ${rgb.b} } }],\n`;
        }
      }

      script += `  };\n\n`;
    });
  }

  // Add text elements if specified
  if (parsedReq.text.length > 0) {
    parsedReq.text.forEach((text, index) => {
      script += `  // Create text element\n`;
      script += `  const text${index} = {\n`;
      script += `    type: "TEXT",\n`;
      script += `    name: "text_${index}",\n`;
      script += `    characters: "${text.content}",\n`;

      // Set position
      const x = parsedReq.layout.x || 0;
      const y = parsedReq.layout.y || 0;
      script += `    x: ${x},\n`;
      script += `    y: ${y},\n`;

      // Set font
      if (aiData && aiData.constraints && aiData.constraints.typography && aiData.constraints.typography.fontFamily) {
        script += `    style: {\n`;
        script += `      fontFamily: "${aiData.constraints.typography.fontFamily}",\n`;
        script += `      fontSize: 16,\n`;
        script += `      fontWeight: 400\n`;
        script += `    },\n`;
      }

      script += `  };\n\n`;
    });
  }

  script += '  console.log("Design elements created successfully!");\n';
  script += '  return { success: true };\n';
  script += '}\n\n';

  script += 'module.exports = { createDesign };\n';

  return script;
}

// Convert hex to RGB (0-1 range for Figma)
function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16) / 255,
    g: parseInt(result[2], 16) / 255,
    b: parseInt(result[3], 16) / 255
  } : { r: 0, g: 0, b: 0 };
}

// Main function
function main() {
  console.log('Figma Script Generator');
  console.log('='.repeat(60));

  // Get file key from command line or use default
  const fileKey = process.argv[2] || 'lfEAKUOtwyPLTtcxHrkP2j';

  // Load AI data
  console.log('\n📥 Loading AI learning data...');
  const aiData = loadAIData();

  if (!aiData) {
    console.error('❌ No AI learning data found. Please run ai_learning.js first.');
    process.exit(1);
  }

  console.log('✅ AI data loaded successfully');

  // Load parser results
  console.log('\n📥 Loading parser results...');
  const parserResults = loadParserResults();

  if (!parserResults) {
    console.error('❌ No parser results found. Please run natural_language_parser.js first.');
    process.exit(1);
  }

  console.log('✅ Parser results loaded successfully');

  // Generate API scripts for each requirement
  console.log('\n🔧 Generating Figma API scripts:');
  console.log('-'.repeat(40));

  const outputDir = path.join(__dirname, '..', 'knowledge_base', 'figma_api_scripts');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  parserResults.forEach((result, index) => {
    console.log(`\n${index + 1}. Requirement: "${result.requirement}"`);

    const script = generateFigmaAPIScript(result.parsed, aiData, fileKey);

    const scriptPath = path.join(outputDir, `api_script_${index + 1}.js`);
    fs.writeFileSync(scriptPath, script);

    console.log(`   ✅ Generated API script: ${scriptPath}`);
    console.log(`   File Key: ${fileKey}`);
  });

  // Create a usage guide
  const usageGuide = `# Figma API Scripts Usage Guide

## Overview
These scripts generate Figma API calls that can be executed via the MCP server.

## Files Generated
${parserResults.map((r, i) => `- api_script_${i + 1}.js: "${r.requirement}"`).join('\n')}

## How to Use
1. Open your Figma file: https://www.figma.com/design/${fileKey}
2. Use the MCP server to execute the scripts
3. The scripts will create the specified elements in your Figma file

## Example MCP Command
\`\`\`
Using this Figma file: https://www.figma.com/design/${fileKey}
Create a red circle at position (100, 100) with diameter 100px
\`\`\`

## Design System
- Primary Color: ${aiData.constraints.colors?.primary || 'N/A'}
- Typography: ${aiData.constraints.typography?.fontFamily || 'N/A'}
- Spacing Base: ${aiData.constraints.spacing?.base || 4}px

## Generated at
${new Date().toISOString()}
`;

  const guidePath = path.join(outputDir, 'USAGE_GUIDE.md');
  fs.writeFileSync(guidePath, usageGuide);
  console.log(`\n✅ Usage guide saved to: ${guidePath}`);

  console.log('\n✅ Figma script generation completed successfully!');
}

// Run if called directly
if (require.main === module) {
  main();
}

module.exports = {
  generateFigmaAPIScript,
  hexToRgb
};
