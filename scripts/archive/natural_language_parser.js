#!/usr/bin/env node

// natural_language_parser.js - Parse natural language requirements into structured data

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

// Parse natural language requirement
function parseRequirement(requirement) {
  const parsed = {
    original: requirement,
    components: [],
    layout: {},
    colors: [],
    text: [],
    spacing: {},
    metadata: {
      timestamp: new Date().toISOString(),
      confidence: 0
    }
  };

  // Convert to lowercase for easier matching
  const lowerReq = requirement.toLowerCase();

  // Extract components
  const componentPatterns = [
    { pattern: /button|btn|点击|按钮/g, type: 'button' },
    { pattern: /input|search|搜索|输入/g, type: 'input' },
    { pattern: /text|label|文字|文本/g, type: 'text' },
    { pattern: /card|卡片|item|项目/g, type: 'card' },
    { pattern: /list|列表/g, type: 'list' },
    { pattern: /image|图片|img|photo/g, type: 'image' },
    { pattern: /icon|图标/g, type: 'icon' },
    { pattern: /header|nav|导航|头部/g, type: 'header' },
    { pattern: /footer|底部/g, type: 'footer' },
    { pattern: /circle|圆形|圆/g, type: 'circle' },
    { pattern: /rectangle|rect|矩形|方块/g, type: 'rectangle' }
  ];

  componentPatterns.forEach(({ pattern, type }) => {
    if (pattern.test(lowerReq)) {
      parsed.components.push({ type, confidence: 1.0 });
    }
  });

  // Extract colors
  const colorPatterns = [
    { pattern: /red|红色|红/g, color: '#FF0000' },
    { pattern: /blue|蓝色|蓝/g, color: '#0000FF' },
    { pattern: /green|绿色|绿/g, color: '#00FF00' },
    { pattern: /black|黑色|黑/g, color: '#000000' },
    { pattern: /white|白色|白/g, color: '#FFFFFF' },
    { pattern: /yellow|黄色|黄/g, color: '#FFFF00' },
    { pattern: /orange|橙色|橙/g, color: '#FFA500' },
    { pattern: /purple|紫色|紫/g, color: '#800080' },
    { pattern: /pink|粉色|粉/g, color: '#FFC0CB' },
    { pattern: /gray|grey|灰色|灰/g, color: '#808080' }
  ];

  colorPatterns.forEach(({ pattern, color }) => {
    if (pattern.test(lowerReq)) {
      parsed.colors.push({ hex: color, confidence: 1.0 });
    }
  });

  // Extract positions
  const positionMatch = requirement.match(/位置\s*\(?\s*(\d+)\s*,\s*(\d+)\s*\)?|position\s*\(?\s*(\d+)\s*,\s*(\d+)\s*\)?|at\s*\(?\s*(\d+)\s*,\s*(\d+)\s*\)?/i);
  if (positionMatch) {
    const x = positionMatch[1] || positionMatch[3] || positionMatch[5];
    const y = positionMatch[2] || positionMatch[4] || positionMatch[6];
    parsed.layout.x = parseInt(x);
    parsed.layout.y = parseInt(y);
  }

  // Extract sizes
  const sizeMatch = requirement.match(/大小\s*(\d+)|尺寸\s*(\d+)|直径\s*(\d+)|width\s*(\d+)|height\s*(\d+)|size\s*(\d+)/i);
  if (sizeMatch) {
    const size = sizeMatch[1] || sizeMatch[2] || sizeMatch[3] || sizeMatch[4] || sizeMatch[5] || sizeMatch[6];
    parsed.layout.width = parseInt(size);
    parsed.layout.height = parseInt(size);
  }

  // Extract width and height separately
  const widthMatch = requirement.match(/宽度\s*(\d+)|width\s*(\d+)/i);
  if (widthMatch) {
    parsed.layout.width = parseInt(widthMatch[1] || widthMatch[2]);
  }

  const heightMatch = requirement.match(/高度\s*(\d+)|height\s*(\d+)/i);
  if (heightMatch) {
    parsed.layout.height = parseInt(heightMatch[1] || heightMatch[2]);
  }

  // Extract text content
  const textMatch = requirement.match(/文本\s*["']([^"']+)["']|text\s*["']([^"']+)["']|文字\s*["']([^"']+)["']/i);
  if (textMatch) {
    parsed.text.push({
      content: textMatch[1] || textMatch[2] || textMatch[3],
      confidence: 1.0
    });
  }

  // Calculate confidence based on matches
  const matches = parsed.components.length + parsed.colors.length + (parsed.layout.x !== undefined ? 1 : 0);
  parsed.metadata.confidence = Math.min(matches / 3, 1.0);

  return parsed;
}

// Match components from parsed requirement
function matchComponents(parsedReq, aiData) {
  if (!aiData || !aiData.components) {
    return [];
  }

  const matchedComponents = [];

  // Match by type
  parsedReq.components.forEach(reqComp => {
    // Check common components
    const commonMatch = aiData.components.commonComponents.find(c =>
      c.name.toLowerCase().includes(reqComp.type)
    );

    if (commonMatch) {
      matchedComponents.push({
        ...commonMatch,
        matchType: 'common',
        confidence: reqComp.confidence
      });
    }

    // Check text components
    const textMatch = aiData.components.textComponents.find(c =>
      c.name.toLowerCase().includes(reqComp.type)
    );

    if (textMatch) {
      matchedComponents.push({
        ...textMatch,
        matchType: 'text',
        confidence: reqComp.confidence
      });
    }
  });

  return matchedComponents;
}

// Generate Figma script from parsed requirement
function generateFigmaScript(parsedReq, matchedComponents) {
  let script = '// Generated Figma script\n';
  script += 'const figma = require("figma");\n\n';

  // Add component creation logic
  if (parsedReq.components.length > 0) {
    parsedReq.components.forEach(comp => {
      script += `// Create ${comp.type} component\n`;
      script += `const ${comp.type} = figma.createRectangle();\n`;

      if (parsedReq.layout.width) {
        script += `${comp.type}.width = ${parsedReq.layout.width};\n`;
      }
      if (parsedReq.layout.height) {
        script += `${comp.type}.height = ${parsedReq.layout.height};\n`;
      }
      if (parsedReq.layout.x !== undefined) {
        script += `${comp.type}.x = ${parsedReq.layout.x};\n`;
      }
      if (parsedReq.layout.y !== undefined) {
        script += `${comp.type}.y = ${parsedReq.layout.y};\n`;
      }

      // Add color
      if (parsedReq.colors.length > 0) {
        const color = parsedReq.colors[0];
        script += `${comp.type}.fills = [{ type: 'SOLID', color: { r: ${hexToRgb(color.hex).r}, g: ${hexToRgb(color.hex).g}, b: ${hexToRgb(color.hex).b} } }];\n`;
      }

      script += '\n';
    });
  }

  return script;
}

// Convert hex to RGB (0-1 range for Figma)
function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16) / 255,
    g: parseInt(result[2], 16) / 255,
    b: parseInt(result[3], 16) / 255
  } : null;
}

// Main function
function main() {
  console.log('Natural Language Parser');
  console.log('='.repeat(60));

  // Load AI data
  console.log('\n📥 Loading AI learning data...');
  const aiData = loadAIData();

  if (!aiData) {
    console.error('❌ No AI learning data found. Please run ai_learning.js first.');
    process.exit(1);
  }

  console.log('✅ AI data loaded successfully');

  // Test parsing
  const testRequirements = [
    '创建一个红色圆形，位置 (100, 100)，直径 100px',
    '创建一个蓝色按钮，位置 (50, 50)，宽度 200，高度 50',
    '创建一个文本框，位置 (10, 10)，文本 "Hello World"'
  ];

  console.log('\n🧪 Testing natural language parsing:');
  console.log('-'.repeat(40));

  testRequirements.forEach((req, index) => {
    console.log(`\n${index + 1}. Requirement: "${req}"`);

    const parsed = parseRequirement(req);
    console.log(`   Parsed components: ${JSON.stringify(parsed.components.map(c => c.type))}`);
    console.log(`   Parsed colors: ${JSON.stringify(parsed.colors.map(c => c.hex))}`);
    console.log(`   Layout: x=${parsed.layout.x}, y=${parsed.layout.y}, width=${parsed.layout.width}, height=${parsed.layout.height}`);
    console.log(`   Confidence: ${(parsed.metadata.confidence * 100).toFixed(1)}%`);

    const matched = matchComponents(parsed, aiData);
    console.log(`   Matched components: ${matched.length}`);
  });

  // Save parser results
  const outputDir = path.join(__dirname, '..', 'knowledge_base');
  const outputPath = path.join(outputDir, 'parser_test_results.json');

  const testResults = testRequirements.map(req => {
    const parsed = parseRequirement(req);
    const matched = matchComponents(parsed, aiData);
    return {
      requirement: req,
      parsed: parsed,
      matchedComponents: matched
    };
  });

  fs.writeFileSync(outputPath, JSON.stringify(testResults, null, 2));
  console.log(`\n✅ Test results saved to: ${outputPath}`);

  console.log('\n✅ Natural language parser completed successfully!');
}

// Run if called directly
if (require.main === module) {
  main();
}

module.exports = {
  parseRequirement,
  matchComponents,
  generateFigmaScript
};
