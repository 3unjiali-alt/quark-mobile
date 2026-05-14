#!/usr/bin/env node

/**
 * MCP 组件规范验证脚本
 * 用法: node validate-component.js [componentName]
 */

const fs = require('fs');
const path = require('path');

// 验证标准
const VALIDATION_RULES = {
  requiredFields: ['component', 'description', 'variants', 'properties', 'autoLayout', 'states', 'figmaMapping'],
  variantRequiredFields: ['type', 'values', 'default'],
  propertyRequiredFields: ['type', 'description'],
  autoLayoutRequiredFields: ['direction', 'padding', 'gap', 'alignment', 'sizing'],
  figmaMappingRequiredFields: ['nodeType', 'componentName', 'propsMapping']
};

// 颜色验证规则
const COLOR_VALIDATION = {
  validColors: ['green', 'red', 'orange', 'yellow', 'primary', 'gold', 'government', 'black-light'],
  validTypes: ['weak', 'strong', 'number'],
  validSizes: ['s', 'm']
};

// 尺寸验证规则
const SIZE_VALIDATION = {
  validSizes: ['xxs', 'xs', 's', 's2', 'm', 'm2', 'l', 'xl', 'xxl'],
  validAspectRatios: ['1:1', '3:2', '3:4', '16:9', 'max', 'app', 'profile'],
  validLayouts: ['single', 'slide-image', 'two-image', 'three-image', 'six-image', 'nine-image', 'three-nowrap-image']
};

/**
 * 验证组件规范
 */
function validateComponentSpec(spec, componentName) {
  const errors = [];
  const warnings = [];

  console.log(`\n🔍 验证组件: ${componentName}`);
  console.log('='.repeat(50));

  // 1. 验证必需字段
  VALIDATION_RULES.requiredFields.forEach(field => {
    if (!spec[field]) {
      errors.push(`❌ 缺少必需字段: ${field}`);
    }
  });

  // 2. 验证变体系统
  if (spec.variants) {
    Object.entries(spec.variants).forEach(([variantName, variant]) => {
      VALIDATION_RULES.variantRequiredFields.forEach(field => {
        if (!variant[field]) {
          errors.push(`❌ 变体 ${variantName} 缺少字段: ${field}`);
        }
      });

      // 验证变体值
      if (variant.values && Array.isArray(variant.values)) {
        if (variant.values.length === 0) {
          warnings.push(`⚠️  变体 ${variantName} 没有定义值`);
        }
      }
    });
  }

  // 3. 验证属性系统
  if (spec.properties) {
    Object.entries(spec.properties).forEach(([propName, prop]) => {
      VALIDATION_RULES.propertyRequiredFields.forEach(field => {
        if (!prop[field]) {
          errors.push(`❌ 属性 ${propName} 缺少字段: ${field}`);
        }
      });
    });
  }

  // 4. 验证布局系统
  if (spec.autoLayout) {
    VALIDATION_RULES.autoLayoutRequiredFields.forEach(field => {
      if (!spec.autoLayout[field]) {
        errors.push(`❌ 布局系统缺少字段: ${field}`);
      }
    });
  }

  // 5. 验证 Figma 映射
  if (spec.figmaMapping) {
    VALIDATION_RULES.figmaMappingRequiredFields.forEach(field => {
      if (!spec.figmaMapping[field]) {
        errors.push(`❌ Figma 映射缺少字段: ${field}`);
      }
    });
  }

  // 6. 组件特定验证
  if (componentName === 'Tag') {
    validateTagComponent(spec, errors, warnings);
  } else if (componentName === 'Image' || componentName === 'Picture') {
    validateImageComponent(spec, errors, warnings);
  }

  // 输出结果
  console.log('\n📊 验证结果:');
  console.log('-'.repeat(50));

  if (errors.length === 0 && warnings.length === 0) {
    console.log('✅ 组件规范完整且正确！');
    return { valid: true, errors: [], warnings: [] };
  }

  if (errors.length > 0) {
    console.log(`\n❌ 发现 ${errors.length} 个错误:`);
    errors.forEach(err => console.log(`  ${err}`));
  }

  if (warnings.length > 0) {
    console.log(`\n⚠️  发现 ${warnings.length} 个警告:`);
    warnings.forEach(warn => console.log(`  ${warn}`));
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings
  };
}

/**
 * 验证 Tag 组件
 */
function validateTagComponent(spec, errors, warnings) {
  // 验证颜色值
  if (spec.variants?.color?.values) {
    spec.variants.color.values.forEach(color => {
      if (!COLOR_VALIDATION.validColors.includes(color)) {
        errors.push(`❌ Tag 颜色值无效: ${color}`);
      }
    });
  }

  // 验证类型值
  if (spec.variants?.type?.values) {
    spec.variants.type.values.forEach(type => {
      if (!COLOR_VALIDATION.validTypes.includes(type)) {
        errors.push(`❌ Tag 类型值无效: ${type}`);
      }
    });
  }

  // 验证尺寸值
  if (spec.variants?.size?.values) {
    spec.variants.size.values.forEach(size => {
      if (!COLOR_VALIDATION.validSizes.includes(size)) {
        errors.push(`❌ Tag 尺寸值无效: ${size}`);
      }
    });
  }

  // 检查变体组合数
  const colorCount = spec.variants?.color?.values?.length || 0;
  const typeCount = spec.variants?.type?.values?.length || 0;
  const sizeCount = spec.variants?.size?.values?.length || 0;
  const totalCombinations = colorCount * typeCount * sizeCount;

  console.log(`  颜色: ${colorCount} 种`);
  console.log(`  类型: ${typeCount} 种`);
  console.log(`  尺寸: ${sizeCount} 种`);
  console.log(`  总变体数: ${totalCombinations} 种`);

  if (totalCombinations < 10) {
    warnings.push(`⚠️  Tag 组件变体组合数较少 (${totalCombinations})，可能遗漏变体`);
  }
}

/**
 * 验证 Image 组件
 */
function validateImageComponent(spec, errors, warnings) {
  // 验证比例值
  if (spec.variants?.aspectRatio?.values) {
    spec.variants.aspectRatio.values.forEach(ratio => {
      if (!SIZE_VALIDATION.validAspectRatios.includes(ratio)) {
        errors.push(`❌ Image 比例值无效: ${ratio}`);
      }
    });
  }

  // 验证尺寸值
  if (spec.variants?.size?.values) {
    spec.variants.size.values.forEach(size => {
      if (!SIZE_VALIDATION.validSizes.includes(size)) {
        errors.push(`❌ Image 尺寸值无效: ${size}`);
      }
    });
  }

  // 验证布局值
  if (spec.variants?.layout?.values) {
    spec.variants.layout.values.forEach(layout => {
      if (!SIZE_VALIDATION.validLayouts.includes(layout)) {
        errors.push(`❌ Image 布局值无效: ${layout}`);
      }
    });
  }

  // 检查变体组合数
  const aspectCount = spec.variants?.aspectRatio?.values?.length || 0;
  const sizeCount = spec.variants?.size?.values?.length || 0;
  const layoutCount = spec.variants?.layout?.values?.length || 0;
  const totalCombinations = aspectCount * sizeCount * layoutCount;

  console.log(`  比例: ${aspectCount} 种`);
  console.log(`  尺寸: ${sizeCount} 种`);
  console.log(`  布局: ${layoutCount} 种`);
  console.log(`  总变体数: ${totalCombinations} 种`);

  if (totalCombinations < 20) {
    warnings.push(`⚠️  Image 组件变体组合数较少 (${totalCombinations})，可能遗漏变体`);
  }
}

/**
 * 主函数
 */
function main() {
  const args = process.argv.slice(2);
  const componentName = args[0];

  if (!componentName) {
    console.log('❌ 用法: node validate-component.js [componentName]');
    console.log('示例: node validate-component.js Tag');
    process.exit(1);
  }

  // 读取组件规范文件
  const specPath = path.join(__dirname, 'quark-component-specs.json');
  const specContent = fs.readFileSync(specPath, 'utf8');
  const specs = JSON.parse(specContent);

  // 查找目标组件
  const targetSpec = specs[componentName.toLowerCase()] || specs[componentName];

  if (!targetSpec) {
    console.log(`❌ 未找到组件: ${componentName}`);
    console.log(`可用组件: ${Object.keys(specs).join(', ')}`);
    process.exit(1);
  }

  // 执行验证
  const result = validateComponentSpec(targetSpec, componentName);

  // 输出总结
  console.log('\n' + '='.repeat(50));
  if (result.valid) {
    console.log('✅ 验证通过！');
    process.exit(0);
  } else {
    console.log('❌ 验证失败，请修复上述错误');
    process.exit(1);
  }
}

// 运行主函数
if (require.main === module) {
  main();
}

module.exports = { validateComponentSpec };
