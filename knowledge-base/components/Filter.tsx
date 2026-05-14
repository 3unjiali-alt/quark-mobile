/**
 * Filter Component
 * 基于 Figma 设计规范自动生成
 * Filter component - 筛选组件
 * 最后更新: 2026-04-17
 */

import React from 'react';
import { Icon } from './Icon';

// 设计令牌导入 - 基于 quark-design-tokens.json
const designTokens = {
  colors: {
    'color/bg/primary': '#FFFFFF',
    'color/bg/secondary': '#F8F8FA',
    'color/text/primary': '#0F101E',
    'color/text/secondary': '#62697A',
    'color/brand/primary': '#0D53FF',
    'color/border/default': '#F8F8FA',
  },
  spacing: {
    'spacing/gap-xs': 2,
    'spacing/gap-s': 4,
    'spacing/gap-m': 8,
    'spacing/gap-l': 12,
  },
  radius: {
    'radius/xxs': 4,
    'radius/xs': 6,
    'radius/s': 8,
  },
  typography: {
    'body-m': {
      fontFamily: 'PingFang SC',
      fontSize: 14,
      lineHeight: 22,
      fontWeight: 400,
    },
    'body-m-semibold': {
      fontFamily: 'PingFang SC',
      fontSize: 14,
      lineHeight: 22,
      fontWeight: 600,
    },
  },
  effects: {
    'shadow/inner-small': {
      type: 'innerShadow' as const,
      color: '#000000',
      alpha: 0.1,
      offsetX: 0,
      offsetY: 1,
      blur: 2,
    },
  },
};

// 组件属性定义
interface FilterProps {
  /** 主题: shadow | gray | text */
  theme?: 'shadow' | 'gray' | 'text';
  /** 状态: default | selected */
  status?: 'default' | 'selected';
  /** 自定义类名 */
  className?: string;
  /** 点击回调 */
  onClick?: () => void;
}

/**
 * Filter Component
 * 基于 Figma 设计规范实现
 * Filter component - 筛选组件
 * Figma Node ID: 128:13866
 */
export const Filter: React.FC<FilterProps> = ({
  theme = 'shadow',
  status = 'default',
  className = '',
  onClick,
}) => {
  // 计算状态
  const isSelected = status === 'selected';
  const isDefault = status === 'default';

  // 获取容器样式
  const getContainerStyle = () => {
    // Text theme has different dimensions
    if (theme === 'text') {
      return {
        display: 'flex',
        alignItems: 'center',
        gap: designTokens.spacing['spacing/gap-xs'],
        padding: `0 ${designTokens.spacing['spacing/gap-s']}px`,
        height: '22px',
        borderRadius: designTokens.radius['radius/xxs'],
        backgroundColor: 'transparent',
        color: isSelected ? designTokens.colors['color/brand/primary'] : designTokens.colors['color/text/primary'],
        cursor: 'pointer',
        position: 'relative',
        flexShrink: 0,
      };
    }

    // Shadow and Gray themes share the same base style
    const baseStyle: React.CSSProperties = {
      display: 'flex',
      alignItems: 'center',
      gap: designTokens.spacing['spacing/gap-xs'],
      padding: `0 ${designTokens.spacing['spacing/gap-m']}px`,
      height: '34px',
      borderRadius: designTokens.radius['radius/xs'],
      cursor: 'pointer',
      position: 'relative',
      flexShrink: 0,
    };

    if (theme === 'shadow') {
      return {
        ...baseStyle,
        backgroundColor: isSelected ? designTokens.colors['color/brand/primary'] : designTokens.colors['color/bg/primary'],
        color: isSelected ? designTokens.colors['color/text/inverse'] : designTokens.colors['color/text/primary'],
        boxShadow: isSelected ? '0 2px 8px rgba(13, 83, 255, 0.2)' : '0 2px 4px rgba(0, 0, 0, 0.05)',
      };
    }

    if (theme === 'gray') {
      return {
        ...baseStyle,
        backgroundColor: isSelected ? designTokens.colors['color/bg/secondary'] : designTokens.colors['color/bg/primary'],
        color: designTokens.colors['color/text/primary'],
        border: `1px solid ${designTokens.colors['color/border/default']}`,
      };
    }

    return baseStyle;
  };

  // 获取文字样式
  const getTextStyle = (): React.CSSProperties => {
    if (theme === 'text' && isSelected) {
      return {
        fontFamily: designTokens.typography['body-m-semibold'].fontFamily,
        fontSize: designTokens.typography['body-m-semibold'].fontSize,
        lineHeight: designTokens.typography['body-m-semibold'].lineHeight,
        fontWeight: designTokens.typography['body-m-semibold'].fontWeight,
        color: designTokens.colors['color/brand/primary'],
      };
    }

    return {
      fontFamily: designTokens.typography['body-m'].fontFamily,
      fontSize: designTokens.typography['body-m'].fontSize,
      lineHeight: designTokens.typography['body-m'].lineHeight,
      fontWeight: designTokens.typography['body-m'].fontWeight,
      color: theme === 'shadow' && isSelected ? designTokens.colors['color/text/inverse'] : designTokens.colors['color/text/primary'],
    };
  };

  return (
    <div
      className={`filter-component ${className}`}
      style={getContainerStyle()}
      data-node-id="128:13866"
      data-theme={theme}
      data-status={status}
      onClick={onClick}
    >
      <span style={getTextStyle()}>筛选</span>
      <Icon name="IconFilterArrows" size="s" />
    </div>
  );
};

export default Filter;
