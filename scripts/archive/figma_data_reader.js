#!/usr/bin/env node

// figma_data_reader.js - Read Figma design system data

const https = require('https');
const fs = require('fs');
const path = require('path');

const FIGMA_API_KEY = process.env.FIGMA_API_KEY;
const FIGMA_FILE_KEY = 'lfEAKUOtwyPLTtcxHrkP2j'; // Default file key from previous context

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

// Get file images
async function getFileImages(fileKey, ids) {
  try {
    const data = await makeFigmaRequest(`/v1/images/${fileKey}?ids=${ids}`);
    return data;
  } catch (error) {
    console.error('Error getting file images:', error.message);
    throw error;
  }
}

// Main function
async function main() {
  const fileKey = process.argv[2] || FIGMA_FILE_KEY;

  console.log(`Reading Figma file: ${fileKey}`);
  console.log('='.repeat(60));

  try {
    // Get file data
    const fileData = await getFileData(fileKey);
    console.log('\n✅ File data retrieved successfully');
    console.log(`Document name: ${fileData.name}`);
    console.log(`Document role: ${fileData.role}`);
    console.log(`Last modified: ${fileData.lastModified}`);

    // Get styles
    const styles = await getFileStyles(fileKey);
    console.log('\n✅ Styles retrieved successfully');
    console.log(`Number of styles: ${Object.keys(styles.meta || {}).length}`);

    // Extract design system information
    if (fileData.document) {
      console.log('\n🎨 Design System Analysis:');
      console.log('-'.repeat(40));

      // Analyze document structure
      const analyzeNode = (node, depth = 0) => {
        const indent = '  '.repeat(depth);
        if (node.type === 'CANVAS') {
          console.log(`${indent}📄 Canvas: ${node.name}`);
        } else if (node.type === 'FRAME') {
          console.log(`${indent}📁 Frame: ${node.name}`);
        } else if (node.type === 'COMPONENT') {
          console.log(`${indent}🧩 Component: ${node.name}`);
        } else if (node.type === 'TEXT') {
          console.log(`${indent}📝 Text: ${node.name}`);
        }

        if (node.children) {
          node.children.forEach(child => analyzeNode(child, depth + 1));
        }
      };

      // Analyze top-level children
      if (fileData.document.children) {
        fileData.document.children.forEach(child => analyzeNode(child));
      }
    }

    // Save data to file
    const outputDir = path.join(__dirname, '..', 'knowledge_base', 'design_system');

    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    const outputData = {
      fileKey: fileKey,
      fileName: fileData.name,
      lastModified: fileData.lastModified,
      document: fileData.document,
      styles: styles.meta || {},
      timestamp: new Date().toISOString()
    };

    const outputPath = path.join(outputDir, 'figma_data.json');
    fs.writeFileSync(outputPath, JSON.stringify(outputData, null, 2));
    console.log(`\n✅ Data saved to: ${outputPath}`);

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
  getFileData,
  getFileStyles,
  getFileImages
};
