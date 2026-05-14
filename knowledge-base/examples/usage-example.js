/**
 * 实际使用示例
 * 展示如何在夸克项目中使用精确读取工具
 */

const PrecisionWrapper = require('../scripts/precision-wrapper');

// 示例 1：读取组件设计（最常用）
async function example1_ReadComponent() {
  console.log('=== 示例 1: 读取组件设计 ===\n');

  const wrapper = new PrecisionWrapper();

  // 读取 Tabs 组件设计
  const { design, validation } = await wrapper.readDesign(
    '120-11727',  // Tabs 节点 ID
    'wSrmWpmZBoUGq8AwFYZiCz'  // 文件 Key
  );

  console.log('✅ 设计读取成功');
  console.log('  位置:', design.position);
  console.log('  尺寸:', design.size);
  console.log('  颜色:', design.colors.fills[0]?.color);

  return { design, validation };
}

// 示例 2：生成组件代码
async function example2_GenerateCode() {
  console.log('\n=== 示例 2: 生成组件代码 ===\n');

  const wrapper = new PrecisionWrapper();

  // 读取设计
  const { design } = await wrapper.readDesign(
    '120-11727',
    'wSrmWpmZBoUGq8AwFYZiCz'
  );

  // 生成 CSS
  const css = wrapper.generateCode(design, 'css');
  console.log('✅ CSS 生成成功');
  console.log(css);

  // 生成 React 样式
  const reactStyle = wrapper.generateCode(design, 'react');
  console.log('\n✅ React 样式生成成功');
  console.log(JSON.stringify(reactStyle, null, 2));

  return { css, reactStyle };
}

// 示例 3：批量处理多个组件
async function example3_BatchProcess() {
  console.log('\n=== 示例 3: 批量处理多个组件 ===\n');

  const wrapper = new PrecisionWrapper();

  // 定义要处理的组件
  const components = [
    { name: 'Button', nodeId: '120-11727', fileKey: 'wSrmWpmZBoUGq8AwFYZiCz' },
    { name: 'Input', nodeId: '130-12345', fileKey: 'wSrmWpmZBoUGq8AwFYZiCz' },
    { name: 'Tag', nodeId: '140-67890', fileKey: 'wSrmWpmZBoUGq8AwFYZiCz' }
  ];

  // 批量读取
  const results = await wrapper.batchRead(components);

  // 显示结果
  console.log('批量处理结果:');
  results.forEach(result => {
    if (result.success) {
      console.log(`  ✅ ${result.nodeId}: 成功`);
    } else {
      console.log(`  ❌ ${result.nodeId}: ${result.error}`);
    }
  });

  return results;
}

// 示例 4：创建 React 组件
async function example4_CreateReactComponent() {
  console.log('\n=== 示例 4: 创建 React 组件 ===\n');

  const wrapper = new PrecisionWrapper();

  // 读取设计
  const { design } = await wrapper.readDesign(
    '120-11727',
    'wSrmWpmZBoUGq8AwFYZiCz'
  );

  // 生成 React 组件代码
  const reactStyle = wrapper.generateCode(design, 'react');

  const componentCode = `
import React from 'react';

const Button = ({ children, onClick, disabled }) => {
  const style = ${JSON.stringify(reactStyle, null, 2)};

  return (
    <button
      style={style}
      onClick={onClick}
      disabled={disabled}
      className="quark-button"
    >
      {children}
    </button>
  );
};

export default Button;
`;

  console.log('✅ React 组件生成成功');
  console.log(componentCode);

  return componentCode;
}

// 运行所有示例
async function runAllExamples() {
  console.log('🚀 实际使用示例\n');

  try {
    await example1_ReadComponent();
    await example2_GenerateCode();
    await example3_BatchProcess();
    await example4_CreateReactComponent();

    console.log('\n=== 所有示例完成 ===\n');
  } catch (error) {
    console.error('示例运行失败:', error);
  }
}

module.exports = {
  example1_ReadComponent,
  example2_GenerateCode,
  example3_BatchProcess,
  example4_CreateReactComponent,
  runAllExamples
};

// 如果直接运行此文件
if (require.main === module) {
  runAllExamples();
}
