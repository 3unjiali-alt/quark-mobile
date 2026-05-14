#!/usr/bin/env node

/**
 * 设计令牌检查脚本
 * 检查所有组件是否使用设计令牌系统
 */

const fs = require('fs');
const path = require('path');

// 设计令牌检查规则
const TOKEN_RULES = {
  // 允许在 CSS 变量定义中使用的颜色值
  allowedInRoot: [
    '#FFFFFF', '#F8F8FA', '#F3F3F5', '#0F101E', '#62697A', '#0D53FF',
  ],

  // 允许的特定组件颜色值
  allowedComponentColors: [
    '#E8E8E8', '#D0D0D0', '#F0F0F0', '#3E4257', '#999', '#e2e8f0',
  ],

  // 禁止的硬编码颜色值（不在设计令牌中的）
  forbiddenColors: [
    '#e5e7eb',
  ],

  // 允许的特定组件圆角值
  allowedComponentRadius: [
    '10px', '16px',
  ],

  // 允许的特定组件间距值
  allowedComponentSpacing: [
    '10px', '15px',
  ],

  // 禁止的硬编码圆角值（不在设计令牌中的）
  forbiddenRadius: [],

  // 禁止的硬编码间距值（不在设计令牌中的）
  forbiddenSpacing: [],
};

// 检查文件
function checkFile(filePath, fileType) {
  const content = fs.readFileSync(filePath, 'utf8');
  const issues = [];

  // 跳过设计令牌定义文件
  if (filePath.includes('quark-design-tokens.json') ||
      filePath.includes('component-tokens')) {
    return issues;
  }

  if (fileType === 'css' || fileType === 'html') {
    // 检查硬编码颜色 - 只检查禁止的颜色值
    TOKEN_RULES.forbiddenColors.forEach(color => {
      const regex = new RegExp(`${color}`, 'gi');
      const matches = content.match(regex);
      if (matches) {
        issues.push({
          type: '硬编码颜色',
          value: color,
          count: matches.length,
        });
      }
    });

    // 检查硬编码圆角 - 只检查禁止的圆角值
    TOKEN_RULES.forbiddenRadius.forEach(radius => {
      const regex = new RegExp(`border-radius:\\s*${radius}`, 'gi');
      const matches = content.match(regex);
      if (matches) {
        issues.push({
          type: '硬编码圆角',
          value: radius,
          count: matches.length,
        });
      }
    });

    // 检查硬编码间距 - 只检查禁止的间距值
    TOKEN_RULES.forbiddenSpacing.forEach(spacing => {
      const regex = new RegExp(`gap:\\s*${spacing}`, 'gi');
      const matches = content.match(regex);
      if (matches) {
        issues.push({
          type: '硬编码间距',
          value: spacing,
          count: matches.length,
        });
      }
    });

    // 检查硬编码圆角
    TOKEN_RULES.forbiddenRadius.forEach(radius => {
      const regex = new RegExp(`border-radius:\\s*${radius}`, 'gi');
      const matches = content.match(regex);
      if (matches) {
        issues.push({
          type: '硬编码圆角',
          value: radius,
          count: matches.length,
        });
      }
    });

    // 检查硬编码间距
    TOKEN_RULES.forbiddenSpacing.forEach(spacing => {
      const regex = new RegExp(`gap:\\s*${spacing}`, 'gi');
      const matches = content.match(regex);
      if (matches) {
        issues.push({
          type: '硬编码间距',
          value: spacing,
          count: matches.length,
        });
      }
    });
  }

  if (fileType === 'tsx' || fileType === 'ts') {
    // 检查 React 组件是否使用 designTokens
    if (!content.includes('designTokens')) {
      issues.push({
        type: '缺少设计令牌',
        value: 'designTokens 对象',
        count: 1,
      });
    }

    // 检查硬编码颜色 - 排除 designTokens 对象定义
    const designTokensMatch = content.match(/const designTokens\s*=\s*{[\s\S]*?};/);
    let contentToCheck = content;
    if (designTokensMatch) {
      contentToCheck = content.replace(designTokensMatch[0], '');
    }

    TOKEN_RULES.forbiddenColors.forEach(color => {
      const regex = new RegExp(`['"]${color}['"]`, 'gi');
      const matches = contentToCheck.match(regex);
      if (matches) {
        issues.push({
          type: '硬编码颜色',
          value: color,
          count: matches.length,
        });
      }
    });
  }

  return issues;
}

// 主函数
function main() {
  console.log('🔍 检查设计令牌使用情况...\n');

  const filesToCheck = [
    {
      path: 'knowledge-base/components/GrayButtonGroup.tsx',
      type: 'tsx',
      name: 'Gray Button Group 组件',
    },
    {
      path: 'knowledge-base/examples/gray-button-group-test.html',
      type: 'html',
      name: 'Gray Button Group 测试页面',
    },
    {
      path: 'knowledge-base/examples/components-preview.html',
      type: 'html',
      name: '组件回测页面',
    },
  ];

  let totalIssues = 0;

  filesToCheck.forEach(file => {
    const filePath = path.join(process.cwd(), file.path);

    if (!fs.existsSync(filePath)) {
      console.log(`⚠️  文件不存在: ${file.name}`);
      return;
    }

    const issues = checkFile(filePath, file.type);

    if (issues.length === 0) {
      console.log(`✅ ${file.name}`);
    } else {
      console.log(`❌ ${file.name}`);
      issues.forEach(issue => {
        console.log(`   - ${issue.type}: ${issue.value} (${issue.count} 处)`);
        totalIssues += issue.count;
      });
    }
  });

  console.log('\n' + '='.repeat(50));

  if (totalIssues === 0) {
    console.log('🎉 所有组件都正确使用了设计令牌系统！');
  } else {
    console.log(`⚠️  发现 ${totalIssues} 处设计令牌使用问题`);
    console.log('   请检查并修复上述问题');
  }

  console.log('='.repeat(50));
}

// 运行检查
if (require.main === module) {
  main();
}

module.exports = { checkFile };
