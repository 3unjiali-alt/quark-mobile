const fs = require('fs');
const path = require('path');

// Read the icon registry file
const iconRegistryPath = path.join(__dirname, '../components/icon-registry.ts');
const iconRegistryContent = fs.readFileSync(iconRegistryPath, 'utf8');

// Extract icon definitions using regex
const iconPattern = /(\w+):\s*\{\s*viewBox:\s*'([^']+)',\s*path:\s*\(\s*<>\s*([\s\S]*?)\s*<\/>\s*\)\s*,/g;

const icons = [];
let match;

while ((match = iconPattern.exec(iconRegistryContent)) !== null) {
  const iconName = match[1];
  const viewBox = match[2];
  const svgContent = match[3].trim();

  // Clean up the SVG content - keep original SVG paths, just remove JSX fragments
  const cleanedSvgContent = svgContent
    .replace(/<\?xml[^>]*>/g, '')
    .replace(/<svg[^>]*>/g, '')
    .replace(/<\/svg>/g, '')
    // Keep original fill and stroke colors for accurate preview
    .trim();

  icons.push({
    name: iconName,
    viewBox,
    svgContent: cleanedSvgContent
  });
}

console.log(`Found ${icons.length} icons`);

// Generate HTML file
const htmlTemplate = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Icon Library Preview</title>
    <style>
        :root {
            --color-text-primary: #0F101E;
            --color-brand-primary: #0D53FF;
            --color-text-secondary: #62697A;
            --color-text-inverse: #FFFFFF;
            --color-bg-primary: #FFFFFF;
            --color-bg-secondary: #F8F8FA;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'PingFang SC', sans-serif;
            background-color: var(--color-bg-secondary);
            padding: 20px;
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
        }

        h1 {
            text-align: center;
            margin-bottom: 30px;
            color: var(--color-text-primary);
        }

        .stats {
            text-align: center;
            margin-bottom: 30px;
            color: var(--color-text-secondary);
        }

        .icon-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
            gap: 15px;
        }

        .icon-item {
            background: var(--color-bg-primary);
            border-radius: 8px;
            padding: 20px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            transition: all 0.2s ease;
            cursor: pointer;
        }

        .icon-item:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .icon-item svg {
            width: 24px;
            height: 24px;
            color: var(--color-text-primary);
            margin-bottom: 10px;
        }

        .icon-name {
            font-size: 12px;
            color: var(--color-text-secondary);
            text-align: center;
            word-break: break-all;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>🎨 Icon Library Preview</h1>
        <div class="stats">
            <p>Total: ${icons.length} icons</p>
            <p>Generated: ${new Date().toLocaleString()}</p>
        </div>

        <!-- All Icons -->
        <div class="icon-grid">
            ${icons.map(icon => `
            <div class="icon-item">
                <svg width="24" height="24" viewBox="${icon.viewBox}" fill="none" xmlns="http://www.w3.org/2000/svg">
                    ${icon.svgContent}
                </svg>
                <div class="icon-name">${icon.name}</div>
            </div>
            `).join('\n')}
        </div>
    </div>

    <script>
        // Copy icon name on click
        document.querySelectorAll('.icon-item').forEach(item => {
            item.addEventListener('click', () => {
                const iconName = item.querySelector('.icon-name').textContent;
                navigator.clipboard.writeText(iconName).then(() => {
                    const originalText = item.querySelector('.icon-name').textContent;
                    item.querySelector('.icon-name').textContent = 'Copied!';
                    setTimeout(() => {
                        item.querySelector('.icon-name').textContent = originalText;
                    }, 1000);
                });
            });
        });
    </script>
</body>
</html>`;

const outputPath = path.join(__dirname, '../components/icon-preview.html');
fs.writeFileSync(outputPath, htmlTemplate);
console.log(`HTML preview generated at: ${outputPath}`);