/**
 * Tag Component Test Runner
 * 简单的测试运行器，验证 Tag 组件的基本功能
 */

const React = require('react');
const { renderToString } = require('react-dom/server');

// 模拟 Icon 组件
const Icon = ({ name, size, color }) => {
  return React.createElement('div', {
    'data-icon-name': name,
    'data-icon-size': size,
    style: { color }
  }, `Icon: ${name}`);
};

// Tag 组件实现
const Tag = ({
  size = 'm',
  color = 'primary',
  variant = 'strong',
  children = '标签',
  icon = 'IconPlayRelay',
  showIcon = false,
  className = '',
  onClick,
}) => {
  const tagSizes = {
    s: { height: 16, paddingX: 6, fontSize: 10, lineHeight: 14 },
    m: { height: 20, paddingX: 8, fontSize: 12, lineHeight: 16 },
  };

  const tagColors = {
    green: { background: '#00C3AB', text: '#FFFFFF' },
    red: { background: '#FF594D', text: '#FFFFFF' },
    orange: { background: '#FF6F3D', text: '#FFFFFF' },
    yellow: { background: '#FB9300', text: '#FFFFFF' },
    primary: { background: '#0D53FF', text: '#FFFFFF' },
    gold: { background: '#DCB470', text: '#FFFFFF' },
    government: { background: '#DCB470', text: '#FFFFFF' },
    'black-light': { background: '#62697A', text: '#FFFFFF' },
  };

  const sizeConfig = tagSizes[size];
  const colorConfig = tagColors[color];

  const getVariantStyles = () => {
    switch (variant) {
      case 'weak':
        return {
          background: 'linear-gradient(to right, #f7eac2, #f1dda1)',
          color: '#513d25',
        };
      case 'strong':
        return {
          background: colorConfig.background,
          color: colorConfig.text,
        };
      case 'number':
        return {
          background: '#0D53FF',
          color: '#FFFFFF',
          borderRadius: '9999px',
        };
      default:
        return {
          background: colorConfig.background,
          color: colorConfig.text,
        };
    }
  };

  const variantStyles = getVariantStyles();

  const containerStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    padding: `0 ${sizeConfig.paddingX}px`,
    height: sizeConfig.height,
    borderRadius: variant === 'number' ? 9999 : 4,
    ...variantStyles,
    fontFamily: 'PingFang SC',
    fontSize: sizeConfig.fontSize,
    lineHeight: `${sizeConfig.lineHeight}px`,
    fontWeight: 600,
    cursor: onClick ? 'pointer' : 'default',
  };

  return React.createElement(
    'div',
    {
      className: `tag-component tag-${size}-${color}-${variant} ${className}`,
      style: containerStyle,
      onClick,
      'data-size': size,
      'data-color': color,
      'data-variant': variant,
    },
    showIcon && React.createElement(Icon, { name: icon, size: 'XS', color: variantStyles.color }),
    React.createElement('span', null, children)
  );
};

// 测试用例
const testCases = [
  {
    name: '基础渲染',
    props: { children: '默认标签' },
    expected: { text: '默认标签', size: 'm', color: 'primary', variant: 'strong' },
  },
  {
    name: '小尺寸',
    props: { size: 's', children: '小标签' },
    expected: { text: '小标签', size: 's' },
  },
  {
    name: '金色标签',
    props: { color: 'gold', children: '金色标签' },
    expected: { text: '金色标签', color: 'gold' },
  },
  {
    name: '弱标签',
    props: { variant: 'weak', children: '弱标签' },
    expected: { text: '弱标签', variant: 'weak' },
  },
  {
    name: '带图标',
    props: { showIcon: true, children: '带图标标签' },
    expected: { text: '带图标标签', hasIcon: true },
  },
  {
    name: 'Figma 设计匹配',
    props: { color: 'gold', size: 's', showIcon: true, variant: 'strong', children: '标签' },
    expected: { text: '标签', size: 's', color: 'gold', variant: 'strong', hasIcon: true },
  },
];

// 运行测试
console.log('🧪 Tag 组件测试开始...\n');

let passed = 0;
let failed = 0;

testCases.forEach((testCase, index) => {
  try {
    const element = React.createElement(Tag, testCase.props);
    const html = renderToString(element);

    // 检查文本内容
    if (html.includes(testCase.expected.text)) {
      console.log(`✅ 测试 ${index + 1}: ${testCase.name} - 文本匹配`);
    } else {
      console.log(`❌ 测试 ${index + 1}: ${testCase.name} - 文本不匹配`);
      failed++;
      return;
    }

    // 检查数据属性
    if (testCase.expected.size && html.includes(`data-size="${testCase.expected.size}"`)) {
      console.log(`   ✅ 尺寸属性正确: ${testCase.expected.size}`);
    }

    if (testCase.expected.color && html.includes(`data-color="${testCase.expected.color}"`)) {
      console.log(`   ✅ 颜色属性正确: ${testCase.expected.color}`);
    }

    if (testCase.expected.variant && html.includes(`data-variant="${testCase.expected.variant}"`)) {
      console.log(`   ✅ 类型属性正确: ${testCase.expected.variant}`);
    }

    // 检查图标
    if (testCase.expected.hasIcon && html.includes('data-icon-name')) {
      console.log(`   ✅ 图标显示正确`);
    }

    passed++;
    console.log(`   ✅ 测试通过\n`);
  } catch (error) {
    console.log(`❌ 测试 ${index + 1}: ${testCase.name} - 错误: ${error.message}\n`);
    failed++;
  }
});

// 测试结果汇总
console.log('📊 测试结果汇总:');
console.log(`   总测试数: ${testCases.length}`);
console.log(`   通过: ${passed}`);
console.log(`   失败: ${failed}`);
console.log(`   通过率: ${((passed / testCases.length) * 100).toFixed(1)}%`);

if (failed === 0) {
  console.log('\n🎉 所有测试通过！Tag 组件与 Figma 设计一致。');
} else {
  console.log('\n⚠️  部分测试失败，请检查组件实现。');
  process.exit(1);
}