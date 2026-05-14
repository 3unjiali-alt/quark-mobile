#!/usr/bin/env node

// figma_component_extractor.js - Extract component details from Figma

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

// Extract components recursively
function extractComponents(node, path = [], components = [], componentSets = []) {
  if (node.type === 'COMPONENT') {
    components.push({
      id: node.id,
      name: node.name,
      path: path.join('/'),
      type: node.type,
      width: node.width,
      height: node.height,
      absoluteBoundingBox: node.absoluteBoundingBox,
      fills: node.fills,
      strokes: node.strokes,
      effects: node.effects,
      layoutMode: node.layoutMode,
      primaryAxisAlignItems: node.primaryAxisAlignItems,
      counterAxisAlignItems: node.counterAxisAlignItems,
      padding: node.padding,
      itemSpacing: node.itemSpacing
    });
  } else if (node.type === 'COMPONENT_SET') {
    componentSets.push({
      id: node.id,
      name: node.name,
      path: path.join('/'),
      type: node.type,
      children: node.children ? node.children.length : 0
    });
  }

  if (node.children) {
    node.children.forEach(child => {
      extractComponents(child, [...path, node.name], components, componentSets);
    });
  }

  return { components, componentSets };
}

// Main function
async function main() {
  const fileKey = process.argv[2] || FIGMA_FILE_KEY;

  console.log(`Extracting components from Figma file: ${fileKey}`);
  console.log('='.repeat(60));

  try {
    const fileData = await getFileData(fileKey);
    console.log(`\n✅ File retrieved: ${fileData.name}`);

    if (!fileData.document) {
      console.error('❌ No document data found');
      process.exit(1);
    }

    const { components, componentSets } = extractComponents(fileData.document);

    console.log(`\n✅ Extraction complete:`);
    console.log(`   Components: ${components.length}`);
    console.log(`   Component Sets: ${componentSets.length}`);

    // Save extracted data
    const outputDir = path.join(__dirname, '..', 'knowledge_base', 'design_system');
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    const outputData = {
      fileKey: fileKey,
      fileName: fileData.name,
      extractionDate: new Date().toISOString(),
      components: components,
      componentSets: componentSets
    };

    const outputPath = path.join(outputDir, 'components.json');
    fs.writeFileSync(outputPath, JSON.stringify(outputData, null, 2));
    console.log(`\n✅ Data saved to: ${outputPath}`);

    // Display sample components
    if (components.length > 0) {
      console.log('\n📋 Sample Components:');
      console.log('-'.repeat(40));
      components.slice(0, 5).forEach((comp, index) => {
        console.log(`${index + 1}. ${comp.name} (${comp.width}x${comp.height})`);
        console.log(`   Path: ${comp.path}`);
      });
    }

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
  extractComponents
};
