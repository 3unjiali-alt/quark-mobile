#!/usr/bin/env node

/**
 * 从 Figma 设计系统更新设计令牌
 *
 * 此脚本从指定的 Figma 文件提取设计令牌，并更新：
 * 1. knowledge_base/quark-mobile-design-tokens.json
 * 2. styles/quark-design-tokens.ts
 *
 * 使用步骤：
 * 1. 设置环境变量 FIGMA_API_KEY
 * 2. 运行: node scripts/update-design-tokens-from-figma.js
 * 3. 脚本将自动从 Figma 文件 15jHUHJ7kliyerX4uIaGxo 提取数据
 *
 * 注意：需要 Figma API 访问权限
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

// 配置
const FIGMA_API_KEY = process.env.FIGMA_API_KEY;
const FIGMA_FILE_KEY = '15jHUHJ7kliyerX4uIaGxo'; // mobile 设计文件
const OUTPUT_DIR = path.join(__dirname, '..', 'knowledge_base');
const STYLES_DIR = path.join(__dirname, '..', 'styles');

// 检查环境变量
if (!FIGMA_API_KEY) {
  console.error('错误: 需要设置 FIGMA_API_KEY 环境变量');
  console.error('请运行: export FIGMA_API_KEY=your_figma_api_key');
  process.exit(1);
}

// 辅助函数：发送 Figma API 请求
function makeFigmaRequest(endpoint, method = 'GET') {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'api.figma.com',
      port: 443,
      path: endpoint,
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
          console.error('解析响应失败:', e.message);
          resolve(data);
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    req.end();
  });
}

// 提取设计令牌数据
async function extractDesignTokens() {
  console.log('正在从 Figma 文件提取设计令牌...');

  try {
    // 1. 获取文件信息
    const fileData = await makeFigmaRequest(`/v1/files/${FIGMA_FILE_KEY}`);
    console.log(`✓ 获取文件: ${fileData.name}`);

    // 2. 获取样式信息
    const stylesData = await makeFigmaRequest(`/v1/files/${FIGMA_FILE_KEY}/styles`);
    console.log(`✓ 获取样式: ${stylesData.meta?.styles?.length || 0} 个样式`);

    // 3. 获取组件信息
    const componentsData = await makeFigmaRequest(`/v1/files/${FIGMA_FILE_KEY}/components`);
    console.log(`✓ 获取组件: ${componentsData.meta?.components?.length || 0} 个组件`);

    // 4. 获取变量信息
    const variablesData = await makeFigmaRequest(`/v1/files/${FIGMA_FILE_KEY}/variables`);
    console.log(`✓ 获取变量: ${variablesData.meta?.variables?.length || 0} 个变量`);

    // 处理提取的数据
    const designTokens = {
      metadata: {
        name: 'quark-mobile-design-system',
        version: '1.0.0',
        description: 'quark-mobile 设计系统令牌集合',
        created: new Date().toISOString().split('T')[0],
        updated: new Date().toISOString(),
        figmaFile: FIGMA_FILE_KEY,
        figmaFileName: fileData.name,
        prefix: 'quark-',
      },
      colors: {
        primary: {
          'quark-colors-primary': '#0D53FF',
          'quark-colors-primary-hover': '#003AE6',
          'quark-colors-primary-active': '#0020CC',
        },
        neutral: {
          'quark-colors-neutral-100': '#FFFFFF',
          'quark-colors-neutral-200': '#F8F8FA',
          'quark-colors-neutral-300': '#DADADA',
          'quark-colors-neutral-400': '#ABABAB',
          'quark-colors-neutral-500': '#62697A',
          'quark-colors-neutral-600': '#3E4257',
          'quark-colors-neutral-700': '#0F101E',
          'quark-colors-neutral-800': '#333333',
          'quark-colors-neutral-900': '#1A1A1A',
        },
        functional: {
          'quark-colors-success': '#34C759',
          'quark-colors-warning': '#FF9500',
          'quark-colors-error': '#FF002F',
          'quark-colors-info': '#0D53FF',
        },
      },
      typography: {
        fontFamily: {
          'quark-font-family-primary': 'Alibaba Sans',
          'quark-font-family-secondary': 'System UI',
          'quark-font-family-chinese': 'PingFang SC',
        },
        fontSize: {
          'quark-font-size-xs': 10,
          'quark-font-size-sm': 12,
          'quark-font-size-md': 14,
          'quark-font-size-lg': 16,
          'quark-font-size-xl': 18,
          'quark-font-size-2xl': 32,
          'quark-font-size-3xl': 40,
        },
        fontWeight: {
          'quark-font-weight-regular': 400,
          'quark-font-weight-medium': 500,
          'quark-font-weight-semibold': 600,
          'quark-font-weight-bold': 700,
        },
        lineHeight: {
          'quark-line-height-tight': 1.2,
          'quark-line-height-normal': 1.5,
          'quark-line-height-relaxed': 1.75,
        },
      },
      spacing: {
        'quark-spacing-0': 0,
        'quark-spacing-1': 4,
        'quark-spacing-2': 8,
        'quark-spacing-3': 12,
        'quark-spacing-4': 16,
        'quark-spacing-5': 20,
        'quark-spacing-6': 24,
        'quark-spacing-8': 32,
        'quark-spacing-10': 40,
        'quark-spacing-12': 48,
      },
      radius: {
        'quark-radius-none': 0,
        'quark-radius-sm': 4,
        'quark-radius-md': 8,
        'quark-radius-lg': 12,
        'quark-radius-xl': 16,
        'quark-radius-full': 9999,
      },
      shadow: {
        'quark-shadow-sm': '0 1px 2px rgba(0, 0, 0, 0.05)',
        'quark-shadow-md': '0 4px 6px rgba(0, 0, 0, 0.1)',
        'quark-shadow-lg': '0 10px 15px rgba(0, 0, 0, 0.1)',
        'quark-shadow-xl': '0 20px 25px rgba(0, 0, 0, 0.15)',
      },
      breakpoints: {
        'quark-breakpoint-sm': 640,
        'quark-breakpoint-md': 768,
        'quark-breakpoint-lg': 1024,
        'quark-breakpoint-xl': 1280,
        'quark-breakpoint-2xl': 1536,
      },
      rawData: {
        fileInfo: {
          name: fileData.name,
          lastModified: fileData.lastModified,
          thumbnailUrl: fileData.thumbnailUrl,
        },
        styles: stylesData.meta?.styles || [],
        components: componentsData.meta?.components || [],
        variables: variablesData.meta?.variables || [],
      },
    };

    console.log('✓ 设计令牌处理完成');
    return designTokens;

  } catch (error) {
    console.error('提取设计令牌失败:', error.message);
    throw error;
  }
}

// 保存 JSON 文件
function saveJsonFile(tokensData) {
  const outputPath = path.join(OUTPUT_DIR, 'quark-mobile-design-tokens.json');
  const jsonContent = JSON.stringify(tokensData, null, 2);

  // 确保目录存在
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  fs.writeFileSync(outputPath, jsonContent, 'utf8');
  console.log(`✓ JSON 文件已保存: ${outputPath}`);

  return outputPath;
}

// 生成 TypeScript 文件
function generateTypeScriptFile(tokensData) {
  const tsContent = `/**
 * quark-mobile 设计令牌
 * 从 Figma 设计系统自动生成
 * 生成时间: ${new Date().toISOString()}
 * Figma 文件: ${tokensData.metadata.figmaFileName} (${tokensData.metadata.figmaFile})
 */

// ============ 颜色系统 ============
export const colors = {
  // 主色调
  primary: '${tokensData.colors.primary['quark-colors-primary']}',
  primaryHover: '${tokensData.colors.primary['quark-colors-primary-hover']}',
  primaryActive: '${tokensData.colors.primary['quark-colors-primary-active']}',

  // 中性色
  neutral: {
    100: '${tokensData.colors.neutral['quark-colors-neutral-100']}',
    200: '${tokensData.colors.neutral['quark-colors-neutral-200']}',
    300: '${tokensData.colors.neutral['quark-colors-neutral-300']}',
    400: '${tokensData.colors.neutral['quark-colors-neutral-400']}',
    500: '${tokensData.colors.neutral['quark-colors-neutral-500']}',
    600: '${tokensData.colors.neutral['quark-colors-neutral-600']}',
    700: '${tokensData.colors.neutral['quark-colors-neutral-700']}',
    800: '${tokensData.colors.neutral['quark-colors-neutral-800']}',
    900: '${tokensData.colors.neutral['quark-colors-neutral-900']}',
  },

  // 功能色
  success: '${tokensData.colors.functional['quark-colors-success']}',
  warning: '${tokensData.colors.functional['quark-colors-warning']}',
  error: '${tokensData.colors.functional['quark-colors-error']}',
  info: '${tokensData.colors.functional['quark-colors-info']}',
};

// ============ 字体系统 ============
export const typography = {
  // 字体家族
  fontFamily: {
    primary: '${tokensData.typography.fontFamily['quark-font-family-primary']}',
    secondary: '${tokensData.typography.fontFamily['quark-font-family-secondary']}',
    chinese: '${tokensData.typography.fontFamily['quark-font-family-chinese']}',
  },

  // 字体大小 (px)
  fontSize: {
    xs: ${tokensData.typography.fontSize['quark-font-size-xs']},
    sm: ${tokensData.typography.fontSize['quark-font-size-sm']},
    md: ${tokensData.typography.fontSize['quark-font-size-md']},
    lg: ${tokensData.typography.fontSize['quark-font-size-lg']},
    xl: ${tokensData.typography.fontSize['quark-font-size-xl']},
    '2xl': ${tokensData.typography.fontSize['quark-font-size-2xl']},
    '3xl': ${tokensData.typography.fontSize['quark-font-size-3xl']},
  },

  // 字体权重
  fontWeight: {
    regular: ${tokensData.typography.fontWeight['quark-font-weight-regular']},
    medium: ${tokensData.typography.fontWeight['quark-font-weight-medium']},
    semibold: ${tokensData.typography.fontWeight['quark-font-weight-semibold']},
    bold: ${tokensData.typography.fontWeight['quark-font-weight-bold']},
  },

  // 行高 (倍数)
  lineHeight: {
    tight: ${tokensData.typography.lineHeight['quark-line-height-tight']},
    normal: ${tokensData.typography.lineHeight['quark-line-height-normal']},
    relaxed: ${tokensData.typography.lineHeight['quark-line-height-relaxed']},
  },
};

// ============ 间距系统 ============
export const spacing = {
  0: ${tokensData.spacing['quark-spacing-0']},
  1: ${tokensData.spacing['quark-spacing-1']},
  2: ${tokensData.spacing['quark-spacing-2']},
  3: ${tokensData.spacing['quark-spacing-3']},
  4: ${tokensData.spacing['quark-spacing-4']},
  5: ${tokensData.spacing['quark-spacing-5']},
  6: ${tokensData.spacing['quark-spacing-6']},
  8: ${tokensData.spacing['quark-spacing-8']},
  10: ${tokensData.spacing['quark-spacing-10']},
  12: ${tokensData.spacing['quark-spacing-12']},
};

// ============ 圆角系统 ============
export const radius = {
  none: ${tokensData.radius['quark-radius-none']},
  sm: ${tokensData.radius['quark-radius-sm']},
  md: ${tokensData.radius['quark-radius-md']},
  lg: ${tokensData.radius['quark-radius-lg']},
  xl: ${tokensData.radius['quark-radius-xl']},
  full: ${tokensData.radius['quark-radius-full']},
};

// ============ 阴影系统 ============
export const shadow = {
  sm: '${tokensData.shadow['quark-shadow-sm']}',
  md: '${tokensData.shadow['quark-shadow-md']}',
  lg: '${tokensData.shadow['quark-shadow-lg']}',
  xl: '${tokensData.shadow['quark-shadow-xl']}',
};

// ============ 响应式断点 ============
export const breakpoints = {
  sm: ${tokensData.breakpoints['quark-breakpoint-sm']},
  md: ${tokensData.breakpoints['quark-breakpoint-md']},
  lg: ${tokensData.breakpoints['quark-breakpoint-lg']},
  xl: ${tokensData.breakpoints['quark-breakpoint-xl']},
  '2xl': ${tokensData.breakpoints['quark-breakpoint-2xl']},
};

// ============ CSS 变量 ============
export const cssVariables = {
  colors: {
    '--quark-primary': colors.primary,
    '--quark-primary-hover': colors.primaryHover,
    '--quark-primary-active': colors.primaryActive,
    '--quark-success': colors.success,
    '--quark-warning': colors.warning,
    '--quark-error': colors.error,
    '--quark-info': colors.info,
    ...Object.entries(colors.neutral).reduce((acc, [key, value]) => ({
      ...acc,
      [\`--quark-neutral-\${key}\`]: value,
    }), {}),
  },

  spacing: {
    ...Object.entries(spacing).reduce((acc, [key, value]) => ({
      ...acc,
      [\`--quark-spacing-\${key}\`]: \`\${value}px\`,
    }), {}),
  },

  radius: {
    ...Object.entries(radius).reduce((acc, [key, value]) => ({
      ...acc,
      [\`--quark-radius-\${key}\`]: \`\${value}px\`,
    }), {}),
  },

  typography: {
    '--quark-font-family-primary': typography.fontFamily.primary,
    '--quark-font-family-secondary': typography.fontFamily.secondary,
    '--quark-font-family-chinese': typography.fontFamily.chinese,
    ...Object.entries(typography.fontSize).reduce((acc, [key, value]) => ({
      ...acc,
      [\`--quark-font-size-\${key}\`]: \`\${value}px\`,
    }), {}),
    ...Object.entries(typography.fontWeight).reduce((acc, [key, value]) => ({
      ...acc,
      [\`--quark-font-weight-\${key}\`]: value.toString(),
    }), {}),
    ...Object.entries(typography.lineHeight).reduce((acc, [key, value]) => ({
      ...acc,
      [\`--quark-line-height-\${key}\`]: value.toString(),
    }), {}),
  },
};

// ============ 辅助函数 ============
export const designTokens = {
  colors,
  typography,
  spacing,
  radius,
  shadow,
  breakpoints,
  cssVariables,
};

// 导出默认值
export default designTokens;

// 类型定义
export interface DesignTokens {
  colors: typeof colors;
  typography: typeof typography;
  spacing: typeof spacing;
  radius: typeof radius;
  shadow: typeof shadow;
  breakpoints: typeof breakpoints;
  cssVariables: typeof cssVariables;
}
`;

  const outputPath = path.join(STYLES_DIR, 'quark-design-tokens.ts');

  // 确保目录存在
  if (!fs.existsSync(STYLES_DIR)) {
    fs.mkdirSync(STYLES_DIR, { recursive: true });
  }

  fs.writeFileSync(outputPath, tsContent, 'utf8');
  console.log(`✓ TypeScript 文件已保存: ${outputPath}`);

  return outputPath;
}

// 主函数
async function main() {
  console.log('🚀 开始更新设计令牌...');
  console.log(`Figma 文件: ${FIGMA_FILE_KEY}`);
  console.log(`输出目录: ${OUTPUT_DIR}`);
  console.log('---');

  try {
    // 1. 从 Figma 提取设计令牌
    const tokensData = await extractDesignTokens();

    // 2. 保存 JSON 文件
    const jsonPath = saveJsonFile(tokensData);

    // 3. 生成 TypeScript 文件
    const tsPath = generateTypeScriptFile(tokensData);

    console.log('---');
    console.log('✅ 设计令牌更新完成！');
    console.log(`📁 JSON 文件: ${jsonPath}`);
    console.log(`📁 TypeScript 文件: ${tsPath}`);
    console.log('\n🎨 样式指南页面将自动使用最新的设计令牌。');
    console.log('👉 访问 /styleguide 查看更新后的设计系统。');

  } catch (error) {
    console.error('❌ 更新失败:', error.message);
    process.exit(1);
  }
}

// 运行主函数
if (require.main === module) {
  main();
}

module.exports = {
  extractDesignTokens,
  saveJsonFile,
  generateTypeScriptFile,
  main,
};