/**
 * 实际使用示例
 * 展示如何在夸克项目中使用精确读取工具
 */

const PrecisionWrapper = require('../scripts/precision-wrapper');
const FigmaPrecisionReader = require('../scripts/figma-precision-reader');
const DesignValidator = require('../scripts/design-validator');
const { quickCheck } = require('../scripts/checklist');

// 示例 1: 读取 Tabs 组件设计
async function example1_ReadTabsComponent() {
  console.log('=== 示例 1: 读取 Tabs 组件设计 ===\n');

  const wrapper = new PrecisionWrapper();

  try {
    // 读取 Tabs 组件设计
    const { design, validation } = await wrapper.readDesign(
      '120-11727',  // Tabs 节点 ID
      'wSrmWpmZBoUGq8AwFYZiCz'
    );

    console.log('📍 位置:', design.position);
    console.log('📐 尺寸:', design.size);
    console.log('🎨 颜色:', design.colors.fills[0]?.color);

    // 生成 React 组件代码
    const reactStyle = wrapper.generateCode(design, 'react');

    console.log('\n⚛️ 生成的 React 样式:');
    console.log(JSON.stringify(reactStyle, null, 2));

    return { design, validation };

  } catch (error) {
    console.error('❌ 读取失败:', error.message);
    throw error;
  }
}

// 示例 2: 实现 Button 组件
async function example2_ImplementButton() {
  console.log('\n=== 示例 2: 实现 Button 组件 ===\n');

  const reader = new FigmaPrecisionReader();
  const validator = new DesignValidator();

  // 模拟 Figma 节点数据
  const figmaNode = {
    id: 'button-123',
    name: 'Button/Primary',
    x: 100,
    y: 200,
    width: 120,
    height: 44,
    absoluteBoundingBox: { x: 100, y: 200, width: 120, height: 44 },
    fills: [{
      type: 'SOLID',
      color: { r: 0.051, g: 0.325, b: 1.0, a: 1 }
    }],
    cornerRadius: 6,
    padding: { top: 12, right: 24, bottom: 12, left: 24 },
    style: {
      fontFamily: 'PingFang SC',
      fontSize: 14,
      fontWeight: 600,
      lineHeightPx: 22
    }
  };

  // 精确读取设计
  const design = reader.readPrecisionDesign(figmaNode);

  // 验证设计
  const expectedDesign = {
    position: { x: 100, y: 200 },
    size: { width: 120, height: 44 },
    colors: { fills: [{ color: '#0D53FF' }] }
  };

  const validation = validator.validateComponent(figmaNode, expectedDesign);

  if (!validation.valid) {
    validator.printResults(validation);
    throw new Error('设计验证失败');
  }

  // 生成组件代码
  const componentCode = generateButtonComponent(design);

  console.log('✅ Button 组件生成成功');
  console.log('\n组件代码:');
  console.log(componentCode);

  return { design, validation, componentCode };
}

// 生成 Button 组件代码
function generateButtonComponent(design) {
  const tokens = design.tokens;

  return `
import React from 'react';
import './Button.css';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ children, onClick, disabled }) => {
  const buttonStyle = {
    backgroundColor: 'var(--color-brand-primary)',
    borderRadius: 'var(--radius-xs)',
    padding: '12px 24px',
    fontFamily: 'var(--typography-body-m-fontFamily)',
    fontSize: 'var(--typography-body-m-fontSize)',
    fontWeight: 'var(--typography-body-m-fontWeight)',
    lineHeight: 'var(--typography-body-m-lineHeight)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1
  };

  return (
    <button
      style={buttonStyle}
      onClick={onClick}
      disabled={disabled}
      className="quark-button"
    >
      {children}
    </button>
  );
};
`;
}

// 示例 3: 验证现有组件
async function example3_ValidateExistingComponent() {
  console.log('\n=== 示例 3: 验证现有组件 ===\n');

  // 检查 Tabs 组件代码
  const tabsCode = `
import React from 'react';
import './Tabs.css';

interface TabsProps {
  num: number;
  type: string;
  welling: boolean;
  justifyContent: string;
}

export const Tabs: React.FC<TabsProps> = ({ num, type, welling, justifyContent }) => {
  const tabsStyle = {
    display: 'flex',
    justifyContent: justifyContent,
    borderBottom: '1px solid var(--color-bg-secondary)'
  };

  return (
    <div style={tabsStyle} className="quark-tabs">
      {/* Tabs 内容 */}
    </div>
  );
};
`;

  // 使用检查清单验证
  const report = quickCheck(tabsCode);

  console.log('检查结果:');
  console.log(`通过率: ${report.summary.passRate}%`);
  console.log(`问题数量: ${report.summary.failed}`);

  if (report.summary.failed > 0) {
    console.log('\n需要修复的问题:');
    report.failedItems.forEach(item => {
      console.log(`- ${item.item}`);
      console.log(`  建议: ${item.fix}`);
    });
  }

  return report;
}

// 示例 4: 批量处理多个组件
async function example4_BatchProcess() {
  console.log('\n=== 示例 4: 批量处理多个组件 ===\n');

  const wrapper = new PrecisionWrapper();

  // 定义要处理的组件
  const components = [
    { name: 'Button', nodeId: '120-11727', fileKey: 'wSrmWpmZBoUGq8AwFYZiCz' },
    { name: 'Input', nodeId: '130-12345', fileKey: 'wSrmWpmZBoUGq8AwFYZiCz' },
    { name: 'Tag', nodeId: '140-67890', fileKey: 'wSrmWpmZBoUGq8AwFYZiCz' }
  ];

  const results = [];

  for (const component of components) {
    try {
      console.log(`处理 ${component.name}...`);

      const { design, validation } = await wrapper.readDesign(
        component.nodeId,
        component.fileKey,
        { strict: false }  // 不抛出错误，继续处理其他组件
      );

      results.push({
        name: component.name,
        success: true,
        design,
        validation
      });

      console.log(`  ✅ ${component.name} 处理成功`);

    } catch (error) {
      results.push({
        name: component.name,
        success: false,
        error: error.message
      });

      console.log(`  ❌ ${component.name} 处理失败: ${error.message}`);
    }
  }

  // 统计结果
  const successCount = results.filter(r => r.success).length;
  const failCount = results.filter(r => !r.success).length;

  console.log(`\n📊 批量处理完成: ${successCount} 成功, ${failCount} 失败`);

  return results;
}

// 示例 5: 解决常见问题
async function example5_SolveCommonProblems() {
  console.log('\n=== 示例 5: 解决常见问题 ===\n');

  const problems = [
    {
      title: '问题 1: 位置偏差',
      description: '元素位置与 Figma 设计不一致',
      solution: '使用 absoluteBoundingBox 而非 x/y 属性',
      code: `
// ❌ 错误
const position = { x: node.x, y: node.y };

// ✅ 正确
const position = {
  x: node.absoluteBoundingBox.x,
  y: node.absoluteBoundingBox.y
};
`
    },
    {
      title: '问题 2: 颜色不匹配',
      description: '颜色与 Figma 设计不一致',
      solution: '精确 RGB → Hex 转换',
      code: `
// ❌ 错误
const color = '#' + Math.floor(Math.random() * 16777215).toString(16);

// ✅ 正确
function rgbToHex(color) {
  const r = Math.round(color.r * 255);
  const g = Math.round(color.g * 255);
  const b = Math.round(color.b * 255);
  return \`#\${r.toString(16).padStart(2, '0')}\${g.toString(16).padStart(2, '0')}\${b.toString(16).padStart(2, '0')}\`;
}
`
    },
    {
      title: '问题 3: 设计令牌缺失',
      description: '硬编码值未映射到设计令牌',
      solution: '自动查找并映射到设计令牌',
      code: `
// ❌ 错误
const style = {
  backgroundColor: '#0D53FF',
  borderRadius: '6px'
};

// ✅ 正确
const style = {
  backgroundColor: 'var(--color-brand-primary)',
  borderRadius: 'var(--radius-xs)'
};
`
    }
  ];

  problems.forEach(problem => {
    console.log(`📌 ${problem.title}`);
    console.log(`   描述: ${problem.description}`);
    console.log(`   解决方案: ${problem.solution}`);
    console.log(`   代码示例: ${problem.code}`);
    console.log('');
  });
}

// 运行所有示例
async function runAllExamples() {
  console.log('🚀 实际使用示例\n');

  try {
    await example1_ReadTabsComponent();
    await example2_ImplementButton();
    await example3_ValidateExistingComponent();
    await example4_BatchProcess();
    await example5_SolveCommonProblems();

    console.log('\n=== 所有示例完成 ===\n');
  } catch (error) {
    console.error('示例运行失败:', error);
  }
}

module.exports = {
  example1_ReadTabsComponent,
  example2_ImplementButton,
  example3_ValidateExistingComponent,
  example4_BatchProcess,
  example5_SolveCommonProblems,
  runAllExamples
};

// 如果直接运行此文件
if (require.main === module) {
  runAllExamples();
}
