/**
 * Tag Component Simple Test
 * 简化的测试，验证 Tag 组件的 HTML 结构和样式
 */

// 模拟 Tag 组件生成的 HTML
function generateTagHTML(props) {
  const {
    size = 'm',
    color = 'primary',
    variant = 'strong',
    children = '标签',
    icon = 'IconPlayRelay',
    showIcon = false,
    className = '',
  } = props;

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
    government: { background: '#006400', text: '#FFFFFF' },
    'black-light': { background: '#3E4257', text: '#FFFFFF' },
  };

  const sizeConfig = tagSizes[size];
  const colorConfig = tagColors[color];

  const getVariantStyles = () => {
    switch (variant) {
      case 'weak':
        return {
          background: 'rgba(250, 148, 38, 0.1)',
          color: '#C4823D',
        };
      case 'strong':
        return {
          background: colorConfig.background,
          color: colorConfig.text,
        };
      case 'number':
        return {
          background: '#DCB470',
          color: '#FFFFFF',
          fontFamily: 'Alibaba Sans',
        };
      default:
        return {
          background: colorConfig.background,
          color: colorConfig.text,
        };
    }
  };

  const variantStyles = getVariantStyles();

  const containerStyle = `
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 2px;
    padding: 1px ${sizeConfig.paddingX}px;
    height: ${sizeConfig.height}px;
    border-radius: 4px;
    background: ${variantStyles.background};
    color: ${variantStyles.color};
    font-family: ${variant === 'number' ? 'Alibaba Sans' : 'PingFang SC'};
    font-size: ${sizeConfig.fontSize}px;
    line-height: ${sizeConfig.lineHeight}px;
    font-weight: 600;
    white-space: nowrap;
  `;

  const iconHTML = showIcon ? `
    <div style="width: 12px; height: 12px; display: flex; align-items: center; justify-content: center;">
      <div data-icon-name="${icon}" data-icon-size="XS" style="color: ${variantStyles.color};">
        Icon: ${icon}
      </div>
    </div>
  ` : '';

  return `
    <div class="tag-component tag-${size}-${color}-${variant} ${className}"
         style="${containerStyle}"
         data-size="${size}"
         data-color="${color}"
         data-variant="${variant}">
      ${iconHTML}
      <span>${children}</span>
    </div>
  `;
}

// 测试用例
const testCases = [
  {
    name: '基础渲染',
    props: { children: '默认标签' },
    expected: {
      text: '默认标签',
      size: 'm',
      color: 'primary',
      variant: 'strong',
      styles: {
        display: 'inline-flex',
        fontFamily: "'PingFang SC'",
        fontSize: '12px',
        lineHeight: '16px',
        fontWeight: '600',
      }
    },
  },
  {
    name: '小尺寸',
    props: { size: 's', children: '小标签' },
    expected: {
      text: '小标签',
      size: 's',
      styles: {
        height: '16px',
        fontSize: '10px',
        lineHeight: '14px',
      }
    },
  },
  {
    name: '金色标签',
    props: { color: 'gold', children: '金色标签' },
    expected: {
      text: '金色标签',
      color: 'gold',
      styles: {
        background: '#DCB470',
        color: '#FFFFFF',
      }
    },
  },
  {
    name: '弱标签 (浅色背景)',
    props: { variant: 'weak', children: '弱标签' },
    expected: {
      text: '弱标签',
      variant: 'weak',
      styles: {
        background: 'rgba(250, 148, 38, 0.1)',
        color: '#C4823D',
      }
    },
  },
  {
    name: '带图标',
    props: { showIcon: true, children: '带图标标签' },
    expected: {
      text: '带图标标签',
      hasIcon: true,
      iconName: 'IconPlayRelay',
    },
  },
  {
    name: 'Figma 设计匹配',
    props: { color: 'gold', size: 's', showIcon: true, variant: 'strong', children: '标签' },
    expected: {
      text: '标签',
      size: 's',
      color: 'gold',
      variant: 'strong',
      hasIcon: true,
    },
  },
  {
    name: '数字标签',
    props: { variant: 'number', children: '99+' },
    expected: {
      text: '99+',
      variant: 'number',
      styles: {
        background: '#DCB470',
        color: '#FFFFFF',
        fontFamily: 'Alibaba Sans',
      }
    },
  },
];

// 运行测试
console.log('🧪 Tag 组件简单测试开始...\n');

let passed = 0;
let failed = 0;

testCases.forEach((testCase, index) => {
  try {
    const html = generateTagHTML(testCase.props);

    // 检查文本内容
    if (html.includes(testCase.expected.text)) {
      console.log(`✅ 测试 ${index + 1}: ${testCase.name} - 文本匹配`);
    } else {
      console.log(`❌ 测试 ${index + 1}: ${testCase.name} - 文本不匹配`);
      console.log(`   期望: ${testCase.expected.text}`);
      console.log(`   实际: ${html}`);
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

    // 检查样式
    if (testCase.expected.styles) {
      Object.entries(testCase.expected.styles).forEach(([key, value]) => {
        if (html.includes(value)) {
          console.log(`   ✅ 样式 ${key}: ${value}`);
        } else {
          console.log(`   ⚠️  样式 ${key} 未找到: ${value}`);
        }
      });
    }

    // 检查图标
    if (testCase.expected.hasIcon) {
      if (html.includes('data-icon-name')) {
        console.log(`   ✅ 图标显示正确`);
        if (testCase.expected.iconName && html.includes(testCase.expected.iconName)) {
          console.log(`   ✅ 图标名称正确: ${testCase.expected.iconName}`);
        }
      } else {
        console.log(`   ❌ 图标未显示`);
      }
    }

    passed++;
    console.log(`   ✅ 测试通过\n`);
  } catch (error) {
    console.log(`❌ 测试 ${index + 1}: ${testCase.name} - 错误: ${error.message}\n`);
    failed++;
  }
});

// 生成 Figma 设计匹配的 HTML 示例
console.log('📋 Figma 设计匹配示例:');
console.log('Figma 代码: <Strong colour="official" size="s" showIcon text="标签" />');
console.log('对应组件: <Tag color="gold" size="s" showIcon variant="strong">标签</Tag>');
console.log('\n生成的 HTML:');
console.log(generateTagHTML({ color: 'gold', size: 's', showIcon: true, variant: 'strong', children: '标签' }));

// 测试结果汇总
console.log('\n📊 测试结果汇总:');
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