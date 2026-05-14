/**
 * SearchCard Component
 * 基于 Figma 设计规范 — 搜索发现页卡片 (node 903:6279, variant: text+3:2/screen=375)
 * 结构: Header(title+sep+suffix+tag) → Body(paragraph+3:2 picture) → Footer(source+avatar+more)
 * 最后更新: 2026-04-29
 */

import React from 'react';

const tokens = {
  colors: {
    'color/bg/primary': '#FFFFFF',
    'color/text/darkest': '#0F101E',
    'color/text/darker': '#3E4257',
    'color/text/secondary': 'rgba(98, 105, 122, 0.6)',
    'color/text/inverse': '#FFFFFF',
    'color/border/default': '#F3F3F5',
    'color/bg/secondary': '#F8F8FA',
    'color/query-red': '#FF002F',
  },
  spacing: {
    'spacing/gap-s': 4,
    'spacing/gap-m': 8,
    'spacing/gap-l': 12,
    'spacing/gap-xl-s': 16,
  },
  radius: {
    'radius/xxs': 4,
    'radius/s': 8,
    'radius/m': 10,
    'radius/full': 9999,
  },
  typography: {
    'title-p': { fontFamily: 'PingFang SC', fontSize: 17, lineHeight: 26, fontWeight: 600 },
    'body-m': { fontFamily: 'PingFang SC', fontSize: 14, lineHeight: 22, fontWeight: 400 },
    'body-s': { fontFamily: 'PingFang SC', fontSize: 12, lineHeight: 16, fontWeight: 400 },
    'title-tag': { fontFamily: 'PingFang SC', fontSize: 10, lineHeight: 14, fontWeight: 600 },
  },
};

interface SearchCardProps {
  /** 搜索词（红色高亮） */
  title?: string;
  /** 行业名称 */
  titleSuffix?: string;
  /** 标签文本 */
  tagText?: string;
  /** 正文摘要 */
  summary?: string;
  /** 正文最大行数 */
  summaryLines?: number;
  /** 图片URL */
  imageUrl?: string;
  /** 来源文本 */
  source?: string;
  /** 头像URL */
  avatarUrl?: string;
  /** 是否显示图片 */
  showImage?: boolean;
  /** 自定义类名 */
  className?: string;
  /** 点击回调 */
  onClick?: () => void;
}

export const SearchCard: React.FC<SearchCardProps> = ({
  title = '搜索词',
  titleSuffix = '行业名称',
  tagText = '标签',
  summary = '正文摘要正文摘要正文摘要正正文摘要正文摘要正文摘要正',
  summaryLines = 3,
  imageUrl,
  source = '夸克 · 1小时',
  avatarUrl,
  showImage = true,
  className = '',
  onClick,
}) => {
  return (
    <div
      className={`search-card ${className}`}
      onClick={onClick}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 0,
        border: `1px solid ${tokens.colors['color/border/default']}`,
        borderRadius: tokens.radius['radius/m'],
        padding: `${tokens.spacing['spacing/gap-xl-s']}px ${tokens.spacing['spacing/gap-l']}px`,
        width: '100%',
        cursor: onClick ? 'pointer' : 'default',
        backgroundColor: tokens.colors['color/bg/primary'],
      }}
    >
      {/* Header — padding-bottom 8px creates gap */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: tokens.spacing['spacing/gap-s'],
        width: '100%',
        padding: `0 0 ${tokens.spacing['spacing/gap-m']}px 0`,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 0, flex: '1 0 0', minWidth: 0 }}>
          <span style={{
            fontFamily: tokens.typography['title-p'].fontFamily,
            fontSize: tokens.typography['title-p'].fontSize,
            fontWeight: tokens.typography['title-p'].fontWeight,
            lineHeight: `${tokens.typography['title-p'].lineHeight}px`,
            color: tokens.colors['color/query-red'],
            whiteSpace: 'nowrap',
          }}>{title}</span>
          <span style={{
            fontFamily: tokens.typography['title-p'].fontFamily,
            fontSize: tokens.typography['title-p'].fontSize,
            fontWeight: tokens.typography['title-p'].fontWeight,
            lineHeight: `${tokens.typography['title-p'].lineHeight}px`,
            color: tokens.colors['color/text/darkest'],
          }}>-</span>
          <span style={{
            fontFamily: tokens.typography['title-p'].fontFamily,
            fontSize: tokens.typography['title-p'].fontSize,
            fontWeight: tokens.typography['title-p'].fontWeight,
            lineHeight: `${tokens.typography['title-p'].lineHeight}px`,
            color: tokens.colors['color/text/darkest'],
          }}>{titleSuffix}</span>
        </div>
        {/* Tag hidden in text+3:2 variant — use showTag prop to enable */}
      </div>

      {/* Body — 66px height, gap 10px */}
      <div style={{
        display: 'flex',
        gap: 10,
        alignItems: 'flex-start',
        width: '100%',
        height: 66,
      }}>
        <p style={{
          flex: '1 0 0',
          minWidth: 0,
          fontFamily: tokens.typography['body-m'].fontFamily,
          fontSize: tokens.typography['body-m'].fontSize,
          fontWeight: tokens.typography['body-m'].fontWeight,
          lineHeight: `${tokens.typography['body-m'].lineHeight}px`,
          color: tokens.colors['color/text/darkest'],
          display: '-webkit-box',
          WebkitLineClamp: summaryLines,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          height: 66,
          margin: 0,
        }}>{summary}</p>
        {showImage && (
          <div style={{
            flexShrink: 0,
            width: 105,
            height: 66,
            borderRadius: 6,
            backgroundColor: tokens.colors['color/bg/secondary'],
            overflow: 'hidden',
            position: 'relative',
            boxShadow: 'inset 0 0 30px 0 rgba(0, 0, 0, 0.04)',
          }}>
            {imageUrl ? (
              <img src={imageUrl} alt="" style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }} />
            ) : null}
          </div>
        )}
      </div>

      {/* Footer — padding-top 8px, space-between */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        padding: `${tokens.spacing['spacing/gap-m']}px 0 0 0`,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: tokens.spacing['spacing/gap-m'], width: 95 }}>
          <div style={{
            width: 20,
            height: 20,
            borderRadius: tokens.radius['radius/full'],
            flexShrink: 0,
            overflow: 'hidden',
            backgroundColor: tokens.colors['color/text/darker'],
          }}>
            {avatarUrl ? (
              <img src={avatarUrl} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : null}
          </div>
          <span style={{
            fontFamily: tokens.typography['body-s'].fontFamily,
            fontSize: tokens.typography['body-s'].fontSize,
            fontWeight: tokens.typography['body-s'].fontWeight,
            lineHeight: `${tokens.typography['body-s'].lineHeight}px`,
            color: tokens.colors['color/text/darker'],
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}>{source}</span>
        </div>
        {/* More — three dots 18×14 */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 2,
          width: 18,
          height: 14,
          flexShrink: 0,
          cursor: 'pointer',
        }}>
          {[0, 1, 2].map(i => (
            <div key={i} style={{
              width: 3,
              height: 3,
              borderRadius: '50%',
              backgroundColor: tokens.colors['color/text/darker'],
            }} />
          ))}
        </div>
      </div>
    </div>
  );
};

export { SearchCard };
export default SearchCard;
