/**
 * Text Component
 * 基于 Figma 设计规范自动生成
 * 包含文本显示组件
 * 最后更新: 2026-04-15
 */

import React from 'react';

// 设计令牌导入 - 基于 quark-design-tokens.json
const designTokens = {
  colors: {
    'color/text/darkest': '#0F101E',
    'color/brand/primary': '#0D53FF',
    'color/text/inverse': '#FFFFFF',
  },
  spacing: {
    'spacing/gap-xs': 2,
    'spacing/gap-m': 8,
  },
  radius: {
    'radius/xxs': 4,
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
    'tag-s': {
      fontFamily: 'PingFang SC',
      fontSize: 10,
      lineHeight: 14,
      fontWeight: 600,
    },
  },
};

// 组件属性定义
interface TextProps {
  /** 标题文本 */
  title?: string;
  /** 正文文本 */
  content?: string;
  /** 是否显示标签 */
  showTag?: boolean;
  /** 标签文本 */
  tagText?: string;
  /** 文本颜色变体 */
  color?: 'darkest' | 'primary';
  /** 尺寸变体 */
  size?: 'm' | 's';
  /** 自定义类名 */
  className?: string;
  /** 点击回调 */
  onClick?: () => void;
}

/**
 * Text Component
 * 基于 Figma 设计规范实现
 * 包含文本显示组件
 */
export const Text: React.FC<TextProps> = ({
  title = '',
  content = '',
  showTag = false,
  tagText = '标签',
  color = 'darkest',
  size = 'm',
  className = '',
  onClick,
}) => {
  const textColor = color === 'primary'
    ? designTokens.colors['color/brand/primary']
    : designTokens.colors['color/text/darkest'];

  return (
    <div
      className={`text-component ${className}`}
      onClick={onClick}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: designTokens.spacing['spacing/gap-m'],
        alignItems: 'center',
        justifyContent: 'center',
        width: '327px',
        position: 'relative',
        cursor: onClick ? 'pointer' : 'default',
      }}
    >
      {/* 标签（如果显示） */}
      {showTag && (
        <div
          style={{
            position: 'absolute',
            backgroundColor: designTokens.colors['color/brand/primary'],
            display: 'flex',
            flexWrap: 'wrap',
            gap: designTokens.spacing['spacing/gap-xs'],
            height: '16px',
            alignItems: 'center',
            justifyContent: 'center',
            left: 0,
            padding: `0 ${designTokens.spacing['spacing/gap-xs']}px`,
            borderRadius: designTokens.radius['radius/xxs'],
            top: '3px',
          }}
        >
          <p
            style={{
              fontFamily: 'PingFang SC',
              fontSize: designTokens.typography['tag-s'].fontSize,
              lineHeight: `${designTokens.typography['tag-s'].lineHeight}px`,
              fontWeight: designTokens.typography['tag-s'].fontWeight,
              color: designTokens.colors['color/text/inverse'],
              whiteSpace: 'nowrap',
            }}
          >
            {tagText}
          </p>
        </div>
      )}

      {/* 文本内容 */}
      <p
        style={{
          fontFamily: 'PingFang SC',
          fontSize: size === 'm'
            ? designTokens.typography['body-m'].fontSize
            : designTokens.typography['body-m'].fontSize,
          lineHeight: `${designTokens.typography['body-m'].lineHeight}px`,
          color: textColor,
          width: '100%',
          whiteSpace: 'pre-wrap',
        }}
      >
        {title && (
          <span
            style={{
              fontFamily: 'PingFang SC',
              fontWeight: 600,
            }}
          >
            {title}
          </span>
        )}
        {content}
      </p>
    </div>
  );
};

export { Text };
export default Text;
