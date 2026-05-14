/**
 * Tag Component
 * 基于 Figma 设计规范自动生成
 * 包含 TabPlay 变体（播放时间标签）和 Number 变体（多彩数字标签 1-4）
 * 最后更新: 2026-04-08
 */

import React from 'react';

// 导入图标组件（用于 TabPlay 变体）
import { Icon } from './Icon';

// 设计令牌导入
const designTokens = {
  colors: {
    'color/brand/primary': '#0D53FF',
    'color/text/secondary': '#62697A',
    'bg/play': 'rgba(15, 16, 30, 0.4)', // TabPlay 背景色
    'text/white': '#FFFFFF', // TabPlay 文字色
    // Number 类型颜色变体
    'number-1-bg': '#f7d39e',
    'number-1-text': '#aa6319',
    'number-2-bg': '#c6d3f4',
    'number-2-text': '#5d6186',
    'number-3-bg': '#eebe95',
    'number-3-text': '#845831',
    'number-4-bg': '#f8f8fa',
    'number-4-text': '#62697a',
  },
  spacing: {
    'spacing/gap-xs': 2,
    'spacing/gap-s': 4,
  },
  radius: {
    'radius/xxs': 4,
  },
  typography: {
    'number-tag-s': {
      fontFamily: 'Alibaba Sans',
      fontSize: 10,
      lineHeight: 14,
      fontWeight: 700,
    },
    'number-tag-m': {
      fontFamily: 'Alibaba Sans',
      fontSize: 12,
      lineHeight: 16,
      fontWeight: 700,
    },
  },
};

// 组件属性定义
interface TagProps {
  /** 尺寸变体 */
  size?: 's' | 'm';
  /** 颜色变体 */
  color?: string;
  /** 类型变体: weak/strong/number/tagplay */
  variant?: 'weak' | 'strong' | 'number' | 'tagplay';
  /** 子元素 */
  children?: React.ReactNode;
  /** 自定义类名 */
  className?: string;
  /** 点击事件 */
  onClick?: () => void;
  /** TagPlay 特有属性: 是否显示图标 */
  icon?: boolean;
  /** TagPlay 特有属性: 播放时间文本 */
  time?: string;
  /** Number 类型特有属性: 数字值 (1-4) */
  number?: '1' | '2' | '3' | '4';
}

/**
 * Tag Component
 * 基于 Figma 设计规范实现
 * 支持多种变体包括 TagPlay（播放时间标签）和 Number（多彩数字标签）
 */
export const Tag: React.FC<TagProps> = ({
  size = 'm',
  color = 'primary',
  variant = 'strong',
  children,
  className = '',
  onClick,
  icon = true,
  time = '06:32',
  number = '1',
}) => {
  // TagPlay 变体样式
  if (variant === 'tagplay') {
    const sizeStyles = {
      s: {
        height: 'auto',
        padding: '1px 4px',
        fontSize: designTokens.typography['number-tag-s'].fontSize,
        lineHeight: `${designTokens.typography['number-tag-s'].lineHeight}px`,
      },
      m: {
        height: '20px',
        padding: '1px 4px',
        fontSize: designTokens.typography['number-tag-m'].fontSize,
        lineHeight: `${designTokens.typography['number-tag-m'].lineHeight}px`,
      },
    };

    const currentSizeStyles = sizeStyles[size];

    const containerStyle: React.CSSProperties = {
      display: 'inline-flex',
      alignItems: 'center',
      gap: designTokens.spacing['spacing/gap-xs'],
      padding: currentSizeStyles.padding,
      height: currentSizeStyles.height,
      borderRadius: designTokens.radius['radius/xxs'],
      backgroundColor: designTokens.colors['bg/play'],
      fontFamily: designTokens.typography[`number-tag-${size}`].fontFamily,
      fontSize: currentSizeStyles.fontSize,
      lineHeight: currentSizeStyles.lineHeight,
      fontWeight: designTokens.typography[`number-tag-${size}`].fontWeight,
      color: designTokens.colors['text/white'],
      cursor: onClick ? 'pointer' : 'default',
      whiteSpace: 'nowrap',
    };

    return (
      <div
        className={`tag-component tag-tagplay tag-tagplay-${size} ${className}`}
        style={containerStyle}
        onClick={onClick}
        data-size={size}
        data-variant={variant}
        data-icon={icon}
      >
        {icon && <Icon name="IconCircleFillPlaySOne" size={size} />}
        <span>{time || children}</span>
      </div>
    );
  }

  // Number 变体样式
  if (variant === 'number') {
    const numberColors = {
      '1': {
        bg: designTokens.colors['number-1-bg'],
        text: designTokens.colors['number-1-text'],
      },
      '2': {
        bg: designTokens.colors['number-2-bg'],
        text: designTokens.colors['number-2-text'],
      },
      '3': {
        bg: designTokens.colors['number-3-bg'],
        text: designTokens.colors['number-3-text'],
      },
      '4': {
        bg: designTokens.colors['number-4-bg'],
        text: designTokens.colors['number-4-text'],
      },
    };

    const currentColors = numberColors[number];

    const sizeStyles = {
      s: {
        width: '16px',
        height: '16px',
        padding: '0',
        fontSize: designTokens.typography['number-tag-s'].fontSize,
        lineHeight: `${designTokens.typography['number-tag-s'].lineHeight}px`,
        fontWeight: designTokens.typography['number-tag-s'].fontWeight,
      },
      m: {
        width: '20px',
        height: '20px',
        padding: '0',
        fontSize: designTokens.typography['number-tag-m'].fontSize,
        lineHeight: `${designTokens.typography['number-tag-m'].lineHeight}px`,
        fontWeight: designTokens.typography['number-tag-m'].fontWeight,
      },
    };

    const currentSizeStyles = sizeStyles[size];

    const containerStyle: React.CSSProperties = {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: currentSizeStyles.width,
      height: currentSizeStyles.height,
      padding: currentSizeStyles.padding,
      borderRadius: designTokens.radius['radius/xxs'],
      backgroundColor: currentColors.bg,
      fontFamily: 'Alibaba Sans',
      fontSize: currentSizeStyles.fontSize,
      lineHeight: currentSizeStyles.lineHeight,
      fontWeight: currentSizeStyles.fontWeight,
      color: currentColors.text,
      cursor: onClick ? 'pointer' : 'default',
      whiteSpace: 'nowrap',
    };

    return (
      <div
        className={`tag-component tag-number tag-number-${number} tag-number-${size} ${className}`}
        style={containerStyle}
        onClick={onClick}
        data-size={size}
        data-variant={variant}
        data-number={number}
      >
        {number}
      </div>
    );
  }

  // 其他 Tag 变体样式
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
      className={`tag-component tag-${variant} ${className}`}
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
export const TagExamples: React.FC = () => {
  return (
    <div style={{ padding: 20, display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
      {/* 基础 Tag */}
      <Tag>默认</Tag>
      <Tag size="s">小尺寸</Tag>
      <Tag variant="weak">弱类型</Tag>

      {/* TabPlay 变体 */}
      <Tag variant="tagplay" time="06:32" />
      <Tag variant="tagplay" size="s" time="06:32" />
      <Tag variant="tagplay" size="m" time="06:32" />
      <Tag variant="tagplay" icon={false} time="06:32" />
      <Tag variant="tagplay" time="00:00" />
      <Tag variant="tagplay" time="12:34" />

      {/* Number 变体 */}
      <Tag variant="number" number="1" />
      <Tag variant="number" number="2" />
      <Tag variant="number" number="3" />
      <Tag variant="number" number="4" />
      <Tag variant="number" number="1" size="s" />
      <Tag variant="number" number="2" size="s" />
      <Tag variant="number" number="3" size="s" />
      <Tag variant="number" number="4" size="s" />
    </div>
  );
};

export default Tag;