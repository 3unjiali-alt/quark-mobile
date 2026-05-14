/**
 * Tag Component - 基于 Quark 设计系统规范实现
 *
 * 设计规范来源: knowledge-base/design-system/quark-component-specs.json
 * 组件变体: size (s/m), color (green/red/orange/yellow/primary/gold/government/black-light), type (weak/strong/number)
 */

import React from 'react';

// 设计令牌 - 基于 quark-design-tokens.json
const designTokens = {
  colors: {
    'primitives/darker': '#3E4257',
    'primitives/dark': '#62697A',
    'primitives/line': '#F8F8FA',
    'color/bg/gold-weak': 'rgba(250, 148, 38, 0.1)',
    'color/text/gold': '#C4823D',
  },
  spacing: {
    'spacing/gap-xs': 2,
    'spacing/gap-s': 4,
  },
  radius: {
    'radius/xxs': 4,
  },
  typography: {
    'typography/title-tag': {
      fontFamily: 'PingFang SC',
      fontSize: 10,
      lineHeight: 14,
    },
    'typography/number-tag-s': {
      fontFamily: 'Alibaba Sans',
      fontSize: 10,
      lineHeight: 14,
    },
    'typography/number-tag-m': {
      fontFamily: 'Alibaba Sans',
      fontSize: 12,
      lineHeight: 16,
    },
  },
};

// 组件属性定义 - 基于规范
interface TagProps {
  /** 标签文本内容 */
  text?: string;
  /** 标签颜色主题 */
  color?: 'green' | 'red' | 'orange' | 'yellow' | 'primary' | 'gold' | 'government' | 'black-light' | 'official';
  /** 标签尺寸 */
  size?: 's' | 'm';
  /** 标签样式类型 */
  type?: 'weak' | 'strong' | 'number';
  /** 是否显示图标 */
  showIcon?: boolean;
  /** 图标名称 */
  icon?: string;
  /** 数字 (用于 number 类型) */
  number?: number;
  /** 自定义类名 */
  className?: string;
}

/**
 * Tag Component - 标签组件
 *
 * 基于 Quark 设计系统规范实现，支持多种尺寸、颜色和样式
 */
export const Tag: React.FC<TagProps> = ({
  text = '标签',
  color = 'primary',
  size = 'm',
  type = 'strong',
  showIcon = false,
  icon,
  number,
  className = '',
}) => {
  // 获取尺寸样式 - 基于规范
  const getSizeStyles = (size: 's' | 'm') => {
    const sizeConfig = designTokens.typography[`typography/title-tag`];
    const dimensions = {
      s: {
        height: 16,
        paddingX: 8, // px-2 in Tailwind is 8px
        paddingTop: 1, // py-px
        paddingBottom: 1, // py-px
        fontSize: sizeConfig?.fontSize || 10,
        lineHeight: sizeConfig?.lineHeight || 14,
      },
      m: {
        height: 20,
        paddingX: 8, // px-2 in Tailwind is 8px
        paddingTop: 2, // py-[2px]
        paddingBottom: 2, // py-[2px]
        fontSize: sizeConfig?.fontSize || 12,
        lineHeight: sizeConfig?.lineHeight || 16,
      },
    };
    return dimensions[size];
  };

  // 获取颜色样式 - 基于规范
  const getColorStyles = (color: string, type: string) => {
    const colorMap: Record<string, { bg: string; text: string }> = {
      // Weak 类型 - 浅色背景
      'weak-green': {
        bg: 'rgba(0, 195, 171, 0.1)',
        text: '#00C3AB',
      },
      'weak-red': {
        bg: 'rgba(255, 89, 77, 0.1)',
        text: '#FF594D',
      },
      'weak-orange': {
        bg: 'rgba(255, 111, 61, 0.1)',
        text: '#FF6F3D',
      },
      'weak-yellow': {
        bg: 'rgba(251, 147, 0, 0.1)',
        text: '#FB9300',
      },
      'weak-primary': {
        bg: 'rgba(13, 83, 255, 0.1)',
        text: '#0D53FF',
      },
      'weak-gold': {
        bg: 'rgba(250, 148, 38, 0.1)',
        text: '#C4823D',
      },
      'weak-government': {
        bg: 'rgba(255, 0, 47, 0.1)',
        text: '#FF002F',
      },
      'weak-black-light': {
        bg: designTokens.colors['primitives/line'],
        text: designTokens.colors['primitives/dark'],
      },
      // Strong 类型 - 实色背景
      'strong-green': {
        bg: '#00C3AB',
        text: '#FFFFFF',
      },
      'strong-red': {
        bg: '#FF594D',
        text: '#FFFFFF',
      },
      'strong-orange': {
        bg: '#FF6F3D',
        text: '#FFFFFF',
      },
      'strong-yellow': {
        bg: '#FB9300',
        text: '#FFFFFF',
      },
      'strong-primary': {
        bg: '#0D53FF',
        text: '#FFFFFF',
      },
      'strong-gold': {
        bg: '#DCB470',
        text: '#FFFFFF',
      },
      'strong-government': {
        bg: '#006400',
        text: '#FFFFFF',
      },
      'strong-black-light': {
        bg: '#3E4257',
        text: '#FFFFFF',
      },
      'strong-official': {
        bg: '#006400',
        text: '#FFFFFF',
      },
    };

    // Map 'government' to 'official' for Strong type to match Figma design
    let finalColor = color;
    if (type === 'strong' && color === 'government') {
      finalColor = 'official';
    }

    const key = `${type}-${finalColor}`;
    return colorMap[key] || { bg: 'transparent', text: '#000' };
  };

  const sizeStyles = getSizeStyles(size);
  const colorStyles = getColorStyles(color, type);

  // 样式对象 - 基于规范的 autoLayout
  const containerStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: sizeStyles.height,
    paddingTop: sizeStyles.paddingTop,
    paddingBottom: sizeStyles.paddingBottom,
    paddingLeft: sizeStyles.paddingX,
    paddingRight: sizeStyles.paddingX,
    gap: designTokens.spacing['spacing/gap-xs'],
    backgroundColor: colorStyles.bg,
    borderRadius: designTokens.radius['radius/xxs'],
    fontFamily: 'PingFang SC',
    fontSize: sizeStyles.fontSize,
    lineHeight: `${sizeStyles.lineHeight}px`,
    color: colorStyles.text,
    fontWeight: 600,
    whiteSpace: 'nowrap',
  };

  return (
    <div className={`tag-component ${className}`} style={containerStyle}>
      {showIcon && icon && (
        <div className="tag-icon" style={{ width: 12, height: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {icon}
        </div>
      )}
      <span className="tag-text">
        {type === 'number' && number !== undefined ? number : text}
      </span>
    </div>
  );
};

// 示例用法
export const TagExamples: React.FC = () => {
  return (
    <div style={{ padding: 20, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
      {/* 基础用法 - Weak 类型 */}
      <Tag text="标签" color="gold" size="m" type="weak" />

      {/* 带图标 */}
      <Tag text="标签" color="gold" size="m" type="weak" showIcon icon="★" />

      {/* 小尺寸 */}
      <Tag text="标签" color="gold" size="s" type="weak" />

      {/* 不同颜色 - Weak 类型 */}
      <Tag text="绿色" color="green" size="m" type="weak" />
      <Tag text="红色" color="red" size="m" type="weak" />
      <Tag text="橙色" color="orange" size="m" type="weak" />
      <Tag text="黄色" color="yellow" size="m" type="weak" />
      <Tag text="主色" color="primary" size="m" type="weak" />
      <Tag text="黑色浅色" color="black-light" size="m" type="weak" />

      {/* Strong 类型 */}
      <Tag text="强调标签" color="gold" size="m" type="strong" />
      <Tag text="绿色" color="green" size="m" type="strong" />
      <Tag text="红色" color="red" size="m" type="strong" />
      <Tag text="橙色" color="orange" size="m" type="strong" />
      <Tag text="黄色" color="yellow" size="m" type="strong" />
      <Tag text="主色" color="primary" size="m" type="strong" />
      <Tag text="官方" color="official" size="m" type="strong" />

      {/* Number 类型 */}
      <Tag text="标签" color="gold" size="m" type="number" number={5} />
      <Tag text="标签" color="primary" size="s" type="number" number={99} />
    </div>
  );
};

export default Tag;
