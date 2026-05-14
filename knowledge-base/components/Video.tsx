/**
 * Video Component
 * 基于 Figma 设计规范自动生成
 * 支持多种尺寸、样式和宽高比变体
 * 最后更新: 2026-04-17
 */

import React from 'react';
import { Icon } from './Icon';
import { Tag } from './Tag';

// 设计令牌导入 - 基于 quark-design-tokens.json
const designTokens = {
  colors: {
    'shadow-color': 'rgba(0, 0, 0, 0.04)',
    'color/darker': '#3E4257',  // primitives/darker
    'color/bg/button': '#F8F8FA',  // primitives/bg-button
  },
  radius: {
    'radius/xs': 6,
  },
  spacing: {
    'spacing/gap-xs': 2,
    'spacing/gap-s': 4,
    'spacing/gap-m': 8,
  },
};

// 组件属性定义
interface VideoProps {
  /** 尺寸变体 */
  size?: 'm' | 'm2' | 'l' | 'xl' | 'xxl';
  /** 视频样式变体 */
  videoStyle?: 'strong' | 'weak';
  /** 宽高比变体 */
  scale?: '3-2' | '16-9' | 'max';
  /** 视频源URL */
  src?: string;
  /** 是否自动播放 */
  autoplay?: boolean;
  /** 是否循环播放 */
  loop?: boolean;
  /** 控制器样式 */
  controls?: 'Default' | 'Minimal' | 'Hidden';
  /** 自定义类名 */
  className?: string;
  /** 点击事件 */
  onClick?: () => void;
}

// 尺寸配置 (基于 Figma 设计精确像素值)
const sizeConfig = {
  '3-2': {
    m: { width: 105, height: 66 },
    l: { width: 134, height: 89 },
    xl: { width: 163, height: 109 },
  },
  '16-9': {
    m: { width: 110, height: 62 },
    m2: { width: 138, height: 78 },
    l: { width: 163, height: 92 },
    xl: { width: 216, height: 122 },
  },
  max: {
    xl: { width: 327, height: 162 },
    xxl: { width: 327, height: 182 },
  },
};

/**
 * Video Component
 * 基于 Figma 设计规范实现
 * 支持多种尺寸、样式和比例变体
 * 3-2 和 16-9 比例保持固定宽高比
 * max 比例使用固定最大宽度(327px)，不同尺寸仅高度变化 (xl: 162px, xxl: 182px)
 */
export const Video: React.FC<VideoProps> = ({
  size = 'm',
  videoStyle = 'strong',
  scale = '16-9',
  src,
  autoplay = false,
  loop = false,
  controls = 'Default',
  className = '',
  onClick,
}) => {
  // 获取尺寸配置
  const getSizeConfig = () => {
    if (scale === '3-2') {
      // 3-2 scale only has m, l, xl (no m2, xxl)
      if (size === 'm2' || size === 'xxl') {
        return sizeConfig['3-2']['l']; // fallback to l
      }
      return sizeConfig['3-2'][size];
    } else if (scale === '16-9') {
      return sizeConfig['16-9'][size];
    } else if (scale === 'max') {
      // max scale only has xl, xxl
      if (size === 'm' || size === 'm2' || size === 'l') {
        return sizeConfig['max']['xl']; // fallback to xl
      }
      return sizeConfig['max'][size];
    }
    return sizeConfig['16-9'][size];
  };

  const currentSize = getSizeConfig();

  const containerStyle: React.CSSProperties = {
    width: currentSize.width,
    height: currentSize.height,
    position: 'relative',
    borderRadius: designTokens.radius['radius/xs'],
    overflow: 'hidden',
    cursor: onClick ? 'pointer' : 'default',
  };

  const imageStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: designTokens.radius['radius/xs'],
  };

  const overlayStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 'inherit',
    boxShadow: `inset 0px 0px 30px 0px rgba(0, 0, 0, 0.04)`, // shadow/pic from Figma
  };

  return (
    <div
      className={`video-component video-${size} video-${videoStyle} video-${scale} ${className}`}
      style={containerStyle}
      onClick={onClick}
      data-size={size}
      data-video-style={videoStyle}
      data-scale={scale}
    >
      {src ? (
        <img
          src={src}
          alt="Video thumbnail"
          style={imageStyle}
        />
      ) : (
        <div
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: videoStyle === 'strong' ? designTokens.colors['color/darker'] : designTokens.colors['color/bg/button'],
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
          }}
        >
          <Icon name="IconCircleFillPlaySOne" size={size === 'xl' || size === 'xxl' ? 'l' : size === 'l' ? 'm' : 's'} />
          {/* Time duration label - 使用组件库内的 Tag 组件 */}
          <Tag
            variant="tagplay"
            size="s"
            time="06:32"
            icon={false}
            style={{
              position: 'absolute',
              bottom: designTokens.spacing['spacing/gap-m'],
              right: designTokens.spacing['spacing/gap-m'],
            }}
          />
        </div>
      )}
      <div style={overlayStyle} />
    </div>
  );
};

// 示例用法
export const VideoExamples: React.FC = () => {
  return (
    <div style={{ padding: 20, display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'center' }}>
      {/* 3-2 比例 */}
      <Video size="m" scale="3-2" videoStyle="strong" />
      <Video size="l" scale="3-2" videoStyle="strong" />
      <Video size="xl" scale="3-2" videoStyle="weak" />

      {/* 16-9 比例 */}
      <Video size="m" scale="16-9" videoStyle="strong" />
      <Video size="l" scale="16-9" videoStyle="strong" />
      <Video size="xl" scale="16-9" videoStyle="weak" />

      {/* Max 比例 */}
      <Video size="xl" scale="max" videoStyle="strong" />
      <Video size="xxl" scale="max" videoStyle="weak" />
    </div>
  );
};

export default Video;
