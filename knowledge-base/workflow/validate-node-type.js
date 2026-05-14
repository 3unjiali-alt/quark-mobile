#!/usr/bin/env node

/**
 * Figma 节点类型验证脚本
 * 用于检查节点是否为容器框架，防止误识别
 */

const fs = require('fs');
const path = require('path');

// 验证规则
const VALIDATION_RULES = {
  // 单个组件的合理尺寸范围
  COMPONENT_SIZE: {
    MIN_WIDTH: 8,
    MAX_WIDTH: 500,
    MIN_HEIGHT: 8,
    MAX_HEIGHT: 500
  },
  // 容器框架的典型特征
  CONTAINER_INDICATORS: {
    MIN_CHILD_COUNT: 3,
    SIZE_RATIO_THRESHOLD: 3, // 容器尺寸/组件尺寸 > 3倍
    NAME_PATTERNS: ['number', 'tag', 'button', 'input']
  }
};

/**
 * 检查节点元数据是否为容器框架
 * @param {Object} metadata - Figma 元数据
 * @returns {Object} 检查结果
 */
function validateNodeType(metadata) {
  const result = {
    isContainer: false,
    reasons: [],
    recommendations: [],
    confidence: 0
  };

  if (!metadata || !metadata.children) {
    result.reasons.push('元数据缺少 children 信息');
    return result;
  }

  const children = metadata.children;
  const childCount = children.length;

  // 规则 1: 检查子节点数量
  if (childCount >= VALIDATION_RULES.CONTAINER_INDICATORS.MIN_CHILD_COUNT) {
    result.reasons.push(`包含 ${childCount} 个子节点（容器特征）`);
    result.confidence += 30;
  }

  // 规则 2: 检查尺寸比例
  const containerWidth = metadata.width || 0;
  const containerHeight = metadata.height || 0;

  if (children.length > 0) {
    const firstChild = children[0];
    const childWidth = firstChild.width || 0;
    const childHeight = firstChild.height || 0;

    if (childWidth > 0 && containerWidth > 0) {
      const widthRatio = containerWidth / childWidth;
      if (widthRatio > VALIDATION_RULES.CONTAINER_INDICATORS.SIZE_RATIO_THRESHOLD) {
        result.reasons.push(`容器宽度 (${containerWidth}) 是子节点宽度 (${childWidth}) 的 ${widthRatio.toFixed(1)} 倍`);
        result.confidence += 30;
      }
    }

    if (childHeight > 0 && containerHeight > 0) {
      const heightRatio = containerHeight / childHeight;
      if (heightRatio > VALIDATION_RULES.CONTAINER_INDICATORS.SIZE_RATIO_THRESHOLD) {
        result.reasons.push(`容器高度 (${containerHeight}) 是子节点高度 (${childHeight}) 的 ${heightRatio.toFixed(1)} 倍`);
        result.confidence += 30;
      }
    }
  }

  // 规则 3: 检查子节点名称模式
  const childNames = children.map(c => c.name || '').join(' ');
  VALIDATION_RULES.CONTAINER_INDICATORS.NAME_PATTERNS.forEach(pattern => {
    if (childNames.includes(pattern)) {
      result.reasons.push(`子节点名称包含 "${pattern}" 模式`);
      result.confidence += 20;
    }
  });

  // 规则 4: 检查子节点是否为相似类型
  if (childCount > 1) {
    const childTypes = children.map(c => c.type || 'unknown');
    const uniqueTypes = [...new Set(childTypes)];
    if (uniqueTypes.length === 1 && uniqueTypes[0] === 'symbol') {
      result.reasons.push(`所有子节点都是相同类型 (${uniqueTypes[0]})`);
      result.confidence += 20;
    }
  }

  // 判断是否为容器
  result.isContainer = result.confidence >= 50;

  // 生成建议
  if (result.isContainer) {
    result.recommendations.push('这是一个容器框架，建议提取第一个子节点');
    if (children.length > 0) {
      result.recommendations.push(`建议提取节点: ${children[0].id} (${children[0].name})`);
    }
  }

  return result;
}

/**
 * 生成验证报告
 * @param {Object} metadata - Figma 元数据
 * @param {Object} validation - 验证结果
 */
function generateReport(metadata, validation) {
  console.log('='.repeat(60));
  console.log('Figma 节点类型验证报告');
  console.log('='.repeat(60));
  console.log(`节点ID: ${metadata.id}`);
  console.log(`节点名称: ${metadata.name}`);
  console.log(`节点类型: ${metadata.type}`);
  console.log(`尺寸: ${metadata.width} x ${metadata.height}`);
  console.log(`子节点数量: ${metadata.children?.length || 0}`);
  console.log('-'.repeat(60));

  console.log(`\n验证结果: ${validation.isContainer ? '⚠️ 容器框架' : '✅ 单个组件'}`);
  console.log(`置信度: ${validation.confidence}%`);

  if (validation.reasons.length > 0) {
    console.log('\n检查原因:');
    validation.reasons.forEach((reason, index) => {
      console.log(`  ${index + 1}. ${reason}`);
    });
  }

  if (validation.recommendations.length > 0) {
    console.log('\n建议操作:');
    validation.recommendations.forEach((rec, index) => {
      console.log(`  ${index + 1}. ${rec}`);
    });
  }

  if (validation.isContainer && metadata.children?.length > 0) {
    console.log('\n子节点列表:');
    metadata.children.forEach((child, index) => {
      console.log(`  ${index + 1}. ${child.id} - ${child.name} (${child.width}x${child.height})`);
    });
  }

  console.log('\n' + '='.repeat(60));
}

// 主函数
function main() {
  // 从命令行参数获取元数据文件路径
  const args = process.argv.slice(2);
  if (args.length === 0) {
    console.log('用法: node validate-node-type.js <metadata-file>');
    console.log('示例: node validate-node-type.js ./metadata.json');
    process.exit(1);
  }

  const filePath = args[0];
  if (!fs.existsSync(filePath)) {
    console.error(`错误: 文件不存在 - ${filePath}`);
    process.exit(1);
  }

  try {
    const metadataContent = fs.readFileSync(filePath, 'utf8');
    const metadata = JSON.parse(metadataContent);

    const validation = validateNodeType(metadata);
    generateReport(metadata, validation);

    // 退出码：0=组件，1=容器（需要进一步处理）
    process.exit(validation.isContainer ? 1 : 0);
  } catch (error) {
    console.error(`错误: ${error.message}`);
    process.exit(1);
  }
}

// 如果直接运行脚本
if (require.main === module) {
  main();
}

module.exports = { validateNodeType, generateReport };