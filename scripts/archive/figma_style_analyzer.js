#!/usr/bin/env node

// figma_style_analyzer.js - Analyze Figma styles and design tokens

const https = require('https');
const fs = require('fs');
const path = require('path');

const FIGMA_API_KEY = process.env.FIGMA_API_KEY;
const FIGMA_FILE_KEY = 'lfEAKUOtwyPLTtcxHrkP2j';

if (!FIGMA_API_KEY) {
  console.error('FIGMA_API_KEY environment variable is required');
  process.exit(1);
}

// Helper function to make HTTPS requests
function makeFigmaRequest(path, method = 'GET', body = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'api.figma.com',
      port: 443,
      path: path,
      method: method,
      headers: {
        'X-Figma-Token': FIGMA_API_KEY,
        'Content-Type': 'application/json',
      },
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          resolve(data);
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    if (body) {
      req.write(JSON.stringify(body));
    }

    req.end();
  });
}

// Get file data
async function getFileData(fileKey) {
  try {
    const data = await makeFigmaRequest(`/v1/files/${fileKey}`);
    return data;
  } catch (error) {
    console.error('Error getting file data:', error.message);
    throw error;
  }
}

// Get file styles
async function getFileStyles(fileKey) {
  try {
    const data = await makeFigmaRequest(`/v1/files/${fileKey}/styles`);
    return data;
  } catch (error) {
    console.error('Error getting file styles:', error.message);
    throw error;
  }
}

// Extract colors from nodes
function extractColors(node, colors = new Map()) {
  if (node.fills) {
    node.fills.forEach(fill => {
      if (fill.type === 'SOLID' && fill.color) {
        const hex = rgbToHex(fill.color.r, fill.color.g, fill.color.b);
        if (!colors.has(hex)) {
          colors.set(hex, {
            hex: hex,
            rgb: fill.color,
            alpha: fill.opacity || 1,
            usage: 1
          });
        } else {
          colors.get(hex).usage++;
        }
      }
    });
  }

  if (node.children) {
    node.children.forEach(child => extractColors(child, colors));
  }

  return colors;
}

// Extract text styles from nodes
function extractTextStyles(node, textStyles = []) {
  if (node.type === 'TEXT' && node.style) {
    const styleKey = `${node.style.fontFamily}-${node.style.fontSize}-${node.style.fontWeight}`;
    const existing = textStyles.find(s => s.key === styleKey);

    if (existing) {
      existing.usage++;
    } else {
      textStyles.push({
        key: styleKey,
        fontFamily: node.style.fontFamily,
        fontSize: node.style.fontSize,
        fontWeight: node.style.fontWeight,
        lineHeight: node.style.lineHeight,
        letterSpacing: node.style.letterSpacing,
        textAlignHorizontal: node.style.textAlignHorizontal,
        textAlignVertical: node.style.textAlignVertical,
        usage: 1
      });
    }
  }

  if (node.children) {
    node.children.forEach(child => extractTextStyles(child, textStyles));
  }

  return textStyles;
}

// Extract spacing patterns from frames
function extractSpacingPatterns(node, spacings = new Map()) {
  if (node.type === 'FRAME' || node.type === 'GROUP') {
    // Check item spacing
    if (node.itemSpacing) {
      const spacing = node.itemSpacing;
      if (!spacings.has(spacing)) {
        spacings.set(spacing, { value: spacing, usage: 1, type: 'itemSpacing' });
      } else {
        spacings.get(spacing).usage++;
      }
    }

    // Check padding
    if (node.padding) {
      ['paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft'].forEach(prop => {
        if (node[prop]) {
          const padding = node[prop];
          if (!spacings.has(padding)) {
            spacings.set(padding, { value: padding, usage: 1, type: 'padding' });
          } else {
            spacings.get(padding).usage++;
          }
        }
      });
    }
  }

  if (node.children) {
    node.children.forEach(child => extractSpacingPatterns(child, spacings));
  }

  return spacings;
}

// Convert RGB to Hex
function rgbToHex(r, g, b) {
  const toHex = (c) => {
    const hex = Math.round(c * 255).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

// Main function
async function main() {
  const fileKey = process.argv[2] || FIGMA_FILE_KEY;

  console.log(`Analyzing styles from Figma file: ${fileKey}`);
  console.log('='.repeat(60));

  try {
    const fileData = await getFileData(fileKey);
    console.log(`\n✅ File retrieved: ${fileData.name}`);

    if (!fileData.document) {
      console.error('❌ No document data found');
      process.exit(1);
    }

    // Extract design tokens
    const colorsMap = extractColors(fileData.document);
    const textStyles = extractTextStyles(fileData.document);
    const spacingMap = extractSpacingPatterns(fileData.document);

    // Convert maps to arrays and sort by usage
    const colors = Array.from(colorsMap.values()).sort((a, b) => b.usage - a.usage);
    const spacings = Array.from(spacingMap.values()).sort((a, b) => b.usage - a.usage);

    console.log(`\n✅ Style Analysis Complete:`);
    console.log(`   Colors: ${colors.length}`);
    console.log(`   Text Styles: ${textStyles.length}`);
    console.log(`   Spacing Values: ${spacings.length}`);

    // Display top colors
    if (colors.length > 0) {
      console.log('\n🎨 Top Colors:');
      console.log('-'.repeat(40));
      colors.slice(0, 10).forEach((color, index) => {
        console.log(`${index + 1}. ${color.hex} (used ${color.usage} times)`);
      });
    }

    // Display text styles
    if (textStyles.length > 0) {
      console.log('\n📝 Text Styles:');
      console.log('-'.repeat(40));
      textStyles.slice(0, 10).forEach((style, index) => {
        console.log(`${index + 1}. ${style.fontFamily} ${style.fontSize}px (used ${style.usage} times)`);
      });
    }

    // Save analysis data
    const outputDir = path.join(__dirname, '..', 'knowledge_base', 'design_system');
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    const outputData = {
      fileKey: fileKey,
      fileName: fileData.name,
      analysisDate: new Date().toISOString(),
      colors: colors,
      textStyles: textStyles,
      spacings: spacings
    };

    const outputPath = path.join(outputDir, 'design_tokens.json');
    fs.writeFileSync(outputPath, JSON.stringify(outputData, null, 2));
    console.log(`\n✅ Design tokens saved to: ${outputPath}`);

  } catch (error) {
    console.error('\n❌ Error:', error.message);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  main().catch(console.error);
}

module.exports = {
  extractColors,
  extractTextStyles,
  extractSpacingPatterns
};
