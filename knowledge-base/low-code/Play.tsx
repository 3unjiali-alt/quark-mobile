import React from 'react';
import { Icon } from '../components/Icon';

// 设计令牌导入 - 基于 quark-design-tokens.json
const designTokens = {
  colors: {
    'bg/play': 'rgba(15, 16, 30, 0.4)', // TabPlay 背景色
    'text/white': '#FFFFFF', // TabPlay 文字色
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
interface PlayProps {
  className?: string;
  icon?: boolean;
  size?: 's' | 'm';
  time?: string;
}

/**
 * Play Component
 * 基于 Figma 设计规范实现 (node-id: 76-852)
 * 播放时间标签组件
 */
export default function Play({ className, icon = true, size = 's', time = '06:32' }: PlayProps) {
  const isM = size === 'm';

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: designTokens.spacing['spacing/gap-xs'],
    padding: `0 ${designTokens.spacing['spacing/gap-s']}px`,
    height: isM ? '20px' : '16px',  // Size S: 16px, Size M: 20px (基于 Figma 设计)
    borderRadius: designTokens.radius['radius/xxs'],
    backgroundColor: designTokens.colors['bg/play'],
    position: 'relative',
    whiteSpace: 'nowrap',
  };

  const textStyle: React.CSSProperties = {
    fontFamily: `${designTokens.typography[`number-tag-${size}`].fontFamily}, sans-serif`,
    fontStyle: 'normal',
    fontWeight: designTokens.typography[`number-tag-${size}`].fontWeight,
    fontSize: designTokens.typography[`number-tag-${size}`].fontSize,
    lineHeight: `${designTokens.typography[`number-tag-${size}`].lineHeight}px`,
    color: designTokens.colors['text/white'],
    position: 'relative',
    shrink: 0,
  };

  return (
    <div
      className={className}
      style={containerStyle}
      id={isM ? 'node-76_853' : 'node-76_841'}
    >
      {icon && <Icon name="IconCircleFillPlaySOne" size={size} />}
      <p style={textStyle} id={isM ? 'node-76_855' : 'node-76_763'}>
        {time}
      </p>
    </div>
  );
}
