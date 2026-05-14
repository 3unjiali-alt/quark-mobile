/**
 * {{componentName}} Component
 * 基于 Figma 设计规范自动生成
 * 最后更新: {{timestamp}}
 */

import React from 'react';

// 设计令牌导入
const designTokens = {
  colors: {
    'color/brand/primary': '#0D53FF',
    'color/text/secondary': '#62697A',
  },
  spacing: {
    'spacing/gap-xs': 2,
    'spacing/gap-s': 4,
  },
  radius: {
    'radius/xxs': 4,
  },
};

// 组件属性定义
interface {{componentName}}Props {
  /** 尺寸变体 */
  size?: 's' | 'm';
  /** 颜色变体 */
  color?: string;
  /** 类型变体 */
  variant?: 'weak' | 'strong' | 'number';
  /** 子元素 */
  children?: React.ReactNode;
  /** 自定义类名 */
  className?: string;
  /** 点击事件 */
  onClick?: () => void;
}

/**
 * {{componentName}} Component
 * 基于 Figma 设计规范实现
 */
export const {{componentName}}: React.FC<{{componentName}}Props> = ({
  size = 'm',
  color = 'primary',
  variant = 'strong',
  children,
  className = '',
  onClick,
}) => {
  // 变体配置
  const variants = {{variants}};

  // 样式配置
  const styles = {{styles}};

  // 自动布局配置
  const autoLayout = {{autoLayout}};

  // 生成样式对象
  const containerStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: designTokens.spacing['spacing/gap-xs'],
    padding: `0 ${designTokens.spacing['spacing/gap-s']}px`,
    borderRadius: designTokens.radius['radius/xxs'],
    fontFamily: 'PingFang SC',
    fontWeight: 600,
    cursor: onClick ? 'pointer' : 'default',
  };

  return (
    <div
      className={`{{componentName.toLowerCase()}}-component ${className}`}
      style={containerStyle}
      onClick={onClick}
      data-size={size}
      data-color={color}
      data-variant={variant}
    >
      {children}
    </div>
  );
};

// 示例用法
export const {{componentName}}Examples: React.FC = () => {
  return (
    <div style={{ padding: 20, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
      <{{componentName}}>默认</{{componentName}}>
      <{{componentName}} size="s">小尺寸</{{componentName}}>
      <{{componentName}} variant="weak">弱类型</{{componentName}}>
    </div>
  );
};

export default {{componentName}};