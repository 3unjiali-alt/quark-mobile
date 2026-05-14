#!/usr/bin/env node

// design_generator.js - Generate Figma designs from natural language requirements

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

// Generate Figma script from parsed requirement
function generateFigmaScript(parsedReq, aiData) {
  let script = '// Generated Figma script\n';
  script += '// This script creates elements based on natural language requirements\n\n';

  // Add imports if needed
  script += '// Note: Run this in Figma Plugins > Development > New Plugin\n\n';

  // Create main function
  script += 'function createDesign() {\n';
  script += '  const figma = require("figma");\n\n';

  // Create components based on parsed requirements
  if (parsedReq.components.length > 0) {
    parsedReq.components.forEach((comp, index) => {
      const varName = comp.type + index;

      script += `  // Create ${comp.type} component\n`;
      script += `  const ${varName} = figma.createRectangle();\n`;

      // Set size
      if (parsedReq.layout.width) {
        script += `  ${varName}.width = ${parsedReq.layout.width};\n`;
      } else {
        script += `  ${varName}.width = 100;\n`; // Default width
      }

      if (parsedReq.layout.height) {
        script += `  ${varName}.height = ${parsedReq.layout.height};\n`;
      } else {
        script += `  ${varName}.height = 100;\n`; // Default height
      }

      // Set position
      if (parsedReq.layout.x !== undefined) {
        script += `  ${varName}.x = ${parsedReq.layout.x};\n`;
      } else {
        script += `  ${varName}.x = 0;\n`; // Default x
      }

      if (parsedReq.layout.y !== undefined) {
        script += `  ${varName}.y = ${parsedReq.layout.y};\n`;
      } else {
        script += `  ${varName}.y = 0;\n`; // Default y
      }

      // Set color
      if (parsedReq.colors.length > 0) {
        const color = parsedReq.colors[0];
        const rgb = hexToRgb(color.hex);
        script += `  ${varName}.fills = [{ type: 'SOLID', color: { r: ${rgb.r}, g: ${rgb.g}, b: ${rgb.b} } }];\n`;
      } else {
        // Use design system primary color if available
        if (aiData && aiData.constraints && aiData.constraints.colors && aiData.constraints.colors.primary) {
          const primaryColor = aiData.constraints.colors.primary;
          const rgb = hexToRgb(primaryColor);
          script += `  ${varName}.fills = [{ type: 'SOLID', color: { r: ${rgb.r}, g: ${rgb.g}, b: ${rgb.b} } }];\n`;
        }
      }

      // Add to document
      script += `  figma.currentPage.appendChild(${varName});\n\n`;
    });
  }

  // Add text elements if specified
  if (parsedReq.text.length > 0) {
    parsedReq.text.forEach((text, index) => {
      const varName = 'text' + index;

      script += `  // Create text element\n`;
      script += `  const ${varName} = figma.createText();\n`;
      script += `  ${varName}.characters = "${text.content}";\n`;

      // Set position
      if (parsedReq.layout.x !== undefined) {
        script += `  ${varName}.x = ${parsedReq.layout.x};\n`;
      }
      if (parsedReq.layout.y !== undefined) {
        script += `  ${varName}.y = ${parsedReq.layout.y};\n`;
      }

      // Set font (use design system typography if available)
      if (aiData && aiData.constraints && aiData.constraints.typography && aiData.constraints.typography.fontFamily) {
        script += `  ${varName}.fontName = { family: "${aiData.constraints.typography.fontFamily}", style: "Regular" };\n`;
      } else {
        script += `  ${varName}.fontName = { family: "Arial", style: "Regular" };\n`;
      }

      script += `  figma.currentPage.appendChild(${varName});\n\n`;
    });
  }

  script += '}\n\n';
  script += 'createDesign();\n';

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
  console.log('Design Generator');
  console.log('='.repeat(60));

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

  // Generate scripts for each requirement
  console.log('\n🎨 Generating Figma scripts:');
  console.log('-'.repeat(40));

  const outputDir = path.join(__dirname, '..', 'knowledge_base', 'generated_designs');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  parserResults.forEach((result, index) => {
    console.log(`\n${index + 1}. Requirement: "${result.requirement}"`);

    const script = generateFigmaScript(result.parsed, aiData);

    const scriptPath = path.join(outputDir, `design_${index + 1}.js`);
    fs.writeFileSync(scriptPath, script);

    console.log(`   ✅ Generated script: ${scriptPath}`);
    console.log(`   Components: ${result.parsed.components.map(c => c.type).join(', ')}`);
    console.log(`   Colors: ${result.parsed.colors.map(c => c.hex).join(', ')}`);
    console.log(`   Position: (${result.parsed.layout.x}, ${result.parsed.layout.y})`);
    console.log(`   Size: ${result.parsed.layout.width}x${result.parsed.layout.height}`);
  });

  // Create a summary file
  const summary = {
    generatedAt: new Date().toISOString(),
    totalScripts: parserResults.length,
    requirements: parserResults.map(r => r.requirement),
    designSystem: {
      name: aiData.designSystem.name,
      colors: aiData.constraints.colors,
      typography: aiData.constraints.typography
    }
  };

  const summaryPath = path.join(outputDir, 'summary.json');
  fs.writeFileSync(summaryPath, JSON.stringify(summary, null, 2));
  console.log(`\n✅ Summary saved to: ${summaryPath}`);

  console.log('\n✅ Design generation completed successfully!');
  console.log('\n📋 Next steps:');
  console.log('1. Open Figma and create a new file');
  console.log('2. Run the generated scripts in Figma Plugins > Development');
  console.log('3. Verify the designs match the requirements');
}

// Run if called directly
if (require.main === module) {
  main();
}

module.exports = {
  generateFigmaScript,
  hexToRgb
};
