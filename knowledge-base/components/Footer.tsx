/**
 * Footer Component
 * 基于 Figma 设计规范自动生成
 * 包含用户信息和反馈区域
 * 最后更新: 2026-04-15
 */

import React from 'react';

// 设计令牌导入 - 基于 quark-design-tokens.json
const designTokens = {
  colors: {
    'color/text/darker': '#3E4257',
    'color/text/darkest': '#0F101E',
  },
  spacing: {
    'spacing/gap-m': 8,
  },
  typography: {
    'body-s': {
      fontFamily: 'PingFang SC',
      fontSize: 12,
      lineHeight: 16,
      fontWeight: 400,
    },
  },
};

// 组件属性定义
interface FooterProps {
  /** 用户名 */
  username?: string;
  /** 用户头像URL */
  avatarUrl?: string;
  /** 自定义类名 */
  className?: string;
  /** 点击回调 */
  onClick?: () => void;
}

/**
 * Footer Component
 * 基于 Figma 设计规范实现
 * 包含用户信息和反馈区域
 */
export const Footer: React.FC<FooterProps> = ({
  username = '夸克 · 1小时',
  avatarUrl,
  className = '',
  onClick,
}) => {
  return (
    <div
      className={`footer-component ${className}`}
      onClick={onClick}
      style={{
        display: 'flex',
        gap: designTokens.spacing['spacing/gap-m'],
        alignItems: 'center',
        width: '95px',
        cursor: onClick ? 'pointer' : 'default',
      }}
    >
      {/* 用户头像 */}
      <div
        style={{
          width: '20px',
          height: '20px',
          borderRadius: '32px',
          overflow: 'hidden',
          flexShrink: 0,
          position: 'relative',
        }}
      >
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt=""
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              borderRadius: '32px',
              pointerEvents: 'none',
            }}
          />
        ) : (
          <div
            style={{
              width: '100%',
              height: '100%',
              backgroundColor: designTokens.colors['color/text/darker'],
              borderRadius: '32px',
            }}
          />
        )}
      </div>

      {/* 用户名 */}
      <p
        style={{
          fontFamily: 'PingFang SC',
          fontSize: designTokens.typography['body-s'].fontSize,
          lineHeight: `${designTokens.typography['body-s'].lineHeight}px`,
          color: designTokens.colors['color/text/darker'],
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}
      >
        {username}
      </p>
    </div>
  );
};

export default Footer;
