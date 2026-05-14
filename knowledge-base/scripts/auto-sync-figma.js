/**
 * Figma 自动化同步脚本
 * 使用 Figma MCP 工具实现设计到代码的自动同步
 */

const fs = require('fs');
const path = require('path');

// 配置文件
const config = {
  figma: {
    fileKey: '15jHUHJ7kliyerX4uIaGxo', // 你的 Figma 文件 Key
    components: {
      Tag: {
        nodeId: '95-497',
        name: 'Tag'
      },
      TabPlay: {
        nodeId: '76-852',
        name: 'TabPlay'
      }
    }
  },
  paths: {
    tokens: path.join(__dirname, '../design-system/quark-design-tokens.json'),
    componentSpecs: path.join(__dirname, '../design-system/quark-component-specs.json'),
    components: path.join(__dirname, '../components')
  },
  sync: {
    autoCommit: false, // 是否自动提交到 Git
    backup: true // 是否备份原文件
  }
};

/**
 * 主同步函数
 */
async function syncComponentFromFigma(componentName) {
  console.log(`🔄 开始同步组件: ${componentName}`);

  try {
    // 1. 获取组件配置
    const componentConfig = config.figma.components[componentName];
    if (!componentConfig) {
      throw new Error(`组件 ${componentName} 未在配置中定义`);
    }

    // 2. 获取 Figma 设计信息
    console.log('📋 获取 Figma 设计信息...');
    const designContext = await getFigmaDesignContext(
      componentConfig.nodeId,
      config.figma.fileKey
    );

    // 3. 提取设计属性
    console.log('🔧 提取设计属性...');
    const designProps = extractDesignProperties(designContext, componentName);

    // 4. 备份原文件
    if (config.sync.backup) {
      backupFiles(componentName);
    }

    // 5. 更新设计令牌
    console.log('🎨 更新设计令牌...');
    await updateDesignTokens(designProps, componentName);

    // 6. 更新组件规范
    console.log('📐 更新组件规范...');
    await updateComponentSpecs(designProps, componentName);

    // 7. 生成/更新组件代码
    console.log('💻 生成组件代码...');
    await generateComponentCode(designProps, componentName);

    // 8. 验证同步结果
    console.log('✅ 验证同步结果...');
    await verifySync(componentName, designProps);

    console.log(`🎉 组件 ${componentName} 同步完成！`);

    return {
      success: true,
      component: componentName,
      timestamp: new Date().toISOString()
    };

  } catch (error) {
    console.error(`❌ 同步失败: ${error.message}`);
    return {
      success: false,
      component: componentName,
      error: error.message,
      timestamp: new Date().toISOString()
    };
  }
}

/**
 * 获取 Figma 设计上下文
 */
async function getFigmaDesignContext(nodeId, fileKey) {
  // 这里使用 Figma MCP 工具
  // 实际实现需要调用 MCP 服务器的 API
  // 这里模拟返回设计数据

  // 在实际使用中，你需要调用:
  // const { mcp__figma__get_design_context } = require('./mcp-tools');
  // return await mcp__figma__get_design_context({ nodeId, fileKey });

  // 模拟数据（实际应从 Figma API 获取）
  return {
    componentName: 'Tag',
    variants: {
      size: { values: ['s', 'm'], default: 'm' },
      color: { values: ['green', 'red', 'orange', 'yellow', 'primary', 'gold', 'government', 'black-light'], default: 'primary' },
      type: { values: ['weak', 'strong', 'number'], default: 'strong' }
    },
    styles: {
      backgroundColor: '#DCB470',
      borderRadius: 4,
      padding: 8,
      gap: 2
    },
    autoLayout: {
      direction: 'HORIZONTAL',
      padding: 'spacing/gap-s',
      gap: 'spacing/gap-xs',
      alignment: 'CENTER'
    }
  };
}

/**
 * 提取设计属性
 */
function extractDesignProperties(designContext, componentName) {
  return {
    name: componentName,
    variants: designContext.variants || {},
    styles: designContext.styles || {},
    autoLayout: designContext.autoLayout || {},
    timestamp: new Date().toISOString()
  };
}

/**
 * 备份文件
 */
function backupFiles(componentName) {
  const backupDir = path.join(__dirname, '../backups');
  if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir, { recursive: true });
  }

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupPath = path.join(backupDir, `${componentName}-${timestamp}`);

  // 备份设计令牌
  if (fs.existsSync(config.paths.tokens)) {
    fs.copyFileSync(config.paths.tokens, `${backupPath}-tokens.json`);
  }

  // 备份组件规范
  if (fs.existsSync(config.paths.componentSpecs)) {
    fs.copyFileSync(config.paths.componentSpecs, `${backupPath}-specs.json`);
  }

  // 备份组件代码
  const componentPath = path.join(config.paths.components, `${componentName}.tsx`);
  if (fs.existsSync(componentPath)) {
    fs.copyFileSync(componentPath, `${backupPath}-${componentName}.tsx`);
  }

  console.log(`📦 备份文件已创建: ${backupPath}*`);
}

/**
 * 更新设计令牌
 */
async function updateDesignTokens(designProps, componentName) {
  const tokensPath = config.paths.tokens;

  // 读取现有令牌
  let tokens = {};
  if (fs.existsSync(tokensPath)) {
    tokens = JSON.parse(fs.readFileSync(tokensPath, 'utf8'));
  } else {
    // 创建新的令牌结构
    tokens = {
      colors: { primitives: {}, semantic: {} },
      spacing: {},
      radius: {},
      typography: {},
      effects: {},
      breakpoints: {}
    };
  }

  // 根据组件更新令牌
  if (componentName === 'Tag') {
    // 更新颜色令牌
    if (designProps.styles.backgroundColor) {
      tokens.colors.primitives['gold-light'] = designProps.styles.backgroundColor;
    }

    // 更新间距令牌
    if (designProps.styles.padding) {
      tokens.spacing['spacing/gap-s'] = designProps.styles.padding;
    }

    if (designProps.styles.gap) {
      tokens.spacing['spacing/gap-xs'] = designProps.styles.gap;
    }

    // 更新圆角令牌
    if (designProps.styles.borderRadius) {
      tokens.radius['radius/xxs'] = designProps.styles.borderRadius;
    }
  }

  // 写入更新后的令牌
  fs.writeFileSync(tokensPath, JSON.stringify(tokens, null, 2));
  console.log(`✅ 设计令牌已更新: ${tokensPath}`);
}

/**
 * 更新组件规范
 */
async function updateComponentSpecs(designProps, componentName) {
  const specsPath = config.paths.componentSpecs;

  // 读取现有规范
  let specs = {};
  if (fs.existsSync(specsPath)) {
    specs = JSON.parse(fs.readFileSync(specsPath, 'utf8'));
  }

  // 更新组件规范
  if (!specs[componentName.toLowerCase()]) {
    specs[componentName.toLowerCase()] = {
      component: componentName,
      description: `${componentName} component`,
      variants: {},
      properties: {},
      autoLayout: {},
      states: {},
      figmaMapping: {}
    };
  }

  const componentSpec = specs[componentName.toLowerCase()];

  // 更新变体
  if (designProps.variants) {
    componentSpec.variants = designProps.variants;
  }

  // 更新自动布局
  if (designProps.autoLayout) {
    componentSpec.autoLayout = designProps.autoLayout;
  }

  // 写入更新后的规范
  fs.writeFileSync(specsPath, JSON.stringify(specs, null, 2));
  console.log(`✅ 组件规范已更新: ${specsPath}`);
}

/**
 * 生成组件代码
 */
async function generateComponentCode(designProps, componentName) {
  const componentPath = path.join(config.paths.components, `${componentName}.tsx`);

  // 读取组件模板
  const templatePath = path.join(__dirname, '../templates/component-template.tsx');
  let template = '';

  if (fs.existsSync(templatePath)) {
    template = fs.readFileSync(templatePath, 'utf8');
  } else {
    // 使用默认模板
    template = getDefaultComponentTemplate(componentName);
  }

  // 替换模板变量
  let componentCode = template
    .replace(/{{componentName}}/g, componentName)
    .replace(/{{variants}}/g, JSON.stringify(designProps.variants, null, 2))
    .replace(/{{styles}}/g, JSON.stringify(designProps.styles, null, 2))
    .replace(/{{autoLayout}}/g, JSON.stringify(designProps.autoLayout, null, 2));

  // 写入组件文件
  fs.writeFileSync(componentPath, componentCode);
  console.log(`✅ 组件代码已生成: ${componentPath}`);
}

/**
 * 默认组件模板
 */
function getDefaultComponentTemplate(componentName) {
  return `/**
 * ${componentName} Component
 * 基于 Figma 设计规范自动生成
 */

import React from 'react';

interface ${componentName}Props {
  // 变量属性
  {{variants}}
}

export const ${componentName}: React.FC<${componentName}Props> = ({
  // 默认属性
}) => {
  // 样式定义
  const styles = {{styles}};

  // 自动布局
  const autoLayout = {{autoLayout}};

  return (
    <div className="${componentName.toLowerCase()}-component">
      {/* 组件内容 */}
    </div>
  );
};

export default ${componentName};
`;
}

/**
 * 验证同步结果
 */
async function verifySync(componentName, designProps) {
  const componentPath = path.join(config.paths.components, `${componentName}.tsx`);

  // 检查文件是否存在
  if (!fs.existsSync(componentPath)) {
    throw new Error(`组件文件不存在: ${componentPath}`);
  }

  // 检查文件内容
  const componentCode = fs.readFileSync(componentPath, 'utf8');

  // 验证关键内容
  const validations = [
    { name: '组件名称', check: componentCode.includes(componentName) },
    { name: '变体定义', check: componentCode.includes('variants') },
    { name: '样式定义', check: componentCode.includes('styles') }
  ];

  const failedValidations = validations.filter(v => !v.check);

  if (failedValidations.length > 0) {
    throw new Error(`验证失败: ${failedValidations.map(v => v.name).join(', ')}`);
  }

  console.log(`✅ 验证通过: ${validations.length}/${validations.length} 检查项`);
}

/**
 * 命令行接口
 */
async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.log('用法: node auto-sync-figma.js <component-name>');
    console.log('示例: node auto-sync-figma.js Tag');
    process.exit(1);
  }

  const componentName = args[0];
  const result = await syncComponentFromFigma(componentName);

  if (!result.success) {
    process.exit(1);
  }
}

// 如果直接运行脚本
if (require.main === module) {
  main().catch(console.error);
}

module.exports = { syncComponentFromFigma };