#!/usr/bin/env node

// create_red_circle_figma.js - Create a red circle in Figma using REST API

const https = require('https');

const FIGMA_API_KEY = process.env.FIGMA_API_KEY;
const FIGMA_FILE_KEY = 'lfEAKUOtwyPLTtcxHrkP2j'; // test330 file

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

// Get file data to find the page
async function getFileData(fileKey) {
  try {
    const data = await makeFigmaRequest(`/v1/files/${fileKey}`);
    return data;
  } catch (error) {
    console.error('Error getting file data:', error.message);
    throw error;
  }
}

// Create a red circle in Figma
async function createRedCircle() {
  console.log('Creating red circle in Figma...');
  console.log('='.repeat(60));

  try {
    // Get file data to find the page ID
    const fileData = await getFileData(FIGMA_FILE_KEY);
    console.log(`✅ File retrieved: ${fileData.name}`);

    if (!fileData.document || !fileData.document.children || fileData.document.children.length === 0) {
      console.error('❌ No pages found in file');
      process.exit(1);
    }

    // Get the first page
    const firstPage = fileData.document.children[0];
    console.log(`✅ Using page: ${firstPage.name} (ID: ${firstPage.id})`);

    // Create the red circle node structure
    const circleNode = {
      id: 'circle_1',
      name: 'Red Circle',
      type: 'ELLIPSE',
      x: 100,
      y: 100,
      width: 100,
      height: 100,
      fills: [
        {
          type: 'SOLID',
          color: { r: 1, g: 0, b: 0 } // Red color
        }
      ],
      strokes: [],
      effects: []
    };

    // Note: The Figma REST API doesn't support creating nodes directly
    // We need to use the Plugin API or the MCP server

    console.log('\n📋 Circle node structure:');
    console.log(JSON.stringify(circleNode, null, 2));

    console.log('\n⚠️  Note: Figma REST API does not support creating nodes directly.');
    console.log('To create this circle, you need to:');
    console.log('1. Use the Figma Plugin API (run a plugin in Figma)');
    console.log('2. Or use the MCP server with write capabilities');

    // Alternative: Create a comment instead (if API allows)
    console.log('\n🔄 Alternative: Creating a comment at the circle position...');

    const commentBody = {
      message: '🔴 Red Circle: Position (100, 100), Size 100x100px',
      client_meta: {
        x: 100,
        y: 100
      }
    };

    try {
      const commentResult = await makeFigmaRequest(
        `/v1/files/${FIGMA_FILE_KEY}/comments`,
        'POST',
        commentBody
      );
      console.log('✅ Comment created successfully');
      console.log('Comment ID:', commentResult.id);
    } catch (commentError) {
      console.log('❌ Could not create comment:', commentError.message);
    }

    return {
      success: true,
      node: circleNode,
      message: 'Circle structure created. Use Figma Plugin API to actually draw it.'
    };

  } catch (error) {
    console.error('\n❌ Error:', error.message);
    process.exit(1);
  }
}

// Main function
async function main() {
  await createRedCircle();
}

// Run if called directly
if (require.main === module) {
  main();
}

module.exports = {
  createRedCircle
};
