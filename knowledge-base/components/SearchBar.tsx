/**
 * SearchBar Component
 * 基于 Figma 设计规范自动生成
 * 包含导航栏和筛选标签页
 * 最后更新: 2026-04-15
 */

import React, { useState } from 'react';

// 设计令牌导入 - 基于 quark-design-tokens.json
const designTokens = {
  colors: {
    'color/bg/primary': '#FFFFFF',
    'color/text/darkest': '#0F101E',
    'color/text/secondary': '#62697A',
    'color/brand/primary': '#0D53FF',
    'color/brand/primary-light': '#1E8DFF',
    'color/status/error': '#FF002F',
  },
  spacing: {
    'spacing/gap-xs': 2,
    'spacing/gap-s': 4,
    'spacing/gap-m': 8,
    'spacing/gap-l': 12,
    'spacing/gap-xl-s': 16,
    'spacing/gap-xl': 20,
  },
  radius: {
    'radius/s': 4,
    'radius/m': 10,
    'radius/l': 12,
  },
  typography: {
    'title-l': {
      fontFamily: 'PingFang SC',
      fontSize: 20,
      lineHeight: 30,
      fontWeight: 600,
    },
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
};

// 组件属性定义
interface SearchBarProps {
  /** 搜索词 */
  searchTerm?: string;
  /** 当前选中的筛选标签 */
  activeFilter?: string;
  /** 筛选标签列表 */
  filters?: string[];
  /** 自定义类名 */
  className?: string;
  /** 标签页切换回调 */
  onFilterChange?: (filter: string) => void;
}

/**
 * SearchBar Component
 * 基于 Figma 设计规范实现
 * 包含导航栏和筛选标签页
 */
export const SearchBar: React.FC<SearchBarProps> = ({
  searchTerm = '搜索词搜索词搜索词搜索词搜索词搜',
  activeFilter = '全部',
  filters = ['全部', '图片', '经验', '资讯', '文档'],
  className = '',
  onFilterChange,
}) => {
  const [internalActiveFilter, setInternalActiveFilter] = useState(activeFilter);

  const currentActiveFilter = activeFilter !== undefined ? activeFilter : internalActiveFilter;

  const handleFilterClick = (filter: string) => {
    if (activeFilter === undefined) {
      setInternalActiveFilter(filter);
    }
    onFilterChange?.(filter);
  };

  return (
    <div
      className={`search-bar-component ${className}`}
      style={{
        backgroundColor: designTokens.colors['color/bg/primary'],
        display: 'flex',
        flexDirection: 'column',
        gap: designTokens.spacing['spacing/gap-xl-s'],
        alignItems: 'center',
        width: '100%',
      }}
    >
      {/* 导航栏 */}
      <div
        style={{
          backgroundColor: designTokens.colors['color/bg/primary'],
          height: '44px',
          width: '100%',
          position: 'relative',
        }}
      >
        <p
          style={{
            position: 'absolute',
            fontFamily: 'PingFang SC',
            fontSize: '14px',
            fontWeight: 600,
            lineHeight: '19.6px',
            left: '22.36px',
            top: '12px',
            color: designTokens.colors['color/text/darkest'],
          }}
        >
          15:06
        </p>
      </div>

      {/* 搜索内容区域 */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
          alignItems: 'flex-start',
          padding: `0 ${designTokens.spacing['spacing/gap-xl']}px`,
          width: '100%',
        }}
      >
        {/* 搜索词标题 */}
        <p
          style={{
            fontFamily: 'PingFang SC',
            fontSize: designTokens.typography['title-l'].fontSize,
            lineHeight: `${designTokens.typography['title-l'].lineHeight}px`,
            fontWeight: designTokens.typography['title-l'].fontWeight,
            color: designTokens.colors['color/text/darkest'],
            width: '100%',
          }}
        >
          {searchTerm}
        </p>

        {/* 筛选标签页 */}
        <div
          style={{
            display: 'flex',
            height: '33px',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            paddingLeft: '2px',
            width: '100%',
          }}
        >
          {filters.map((filter) => {
            const isActive = filter === currentActiveFilter;
            return (
              <div
                key={filter}
                onClick={() => handleFilterClick(filter)}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: designTokens.spacing['spacing/gap-m'],
                  cursor: 'pointer',
                }}
              >
                <p
                  style={{
                    fontFamily: 'PingFang SC',
                    fontSize: '14px',
                    lineHeight: '22px',
                    fontWeight: isActive ? 600 : 400,
                    color: isActive
                      ? designTokens.colors['color/text/darkest']
                      : designTokens.colors['color/text/secondary'],
                    textAlign: 'center',
                    width: '30px',
                  }}
                >
                  {filter}
                </p>
                {isActive && (
                  <div
                    style={{
                      background: `linear-gradient(to bottom, ${designTokens.colors['color/brand/primary-light']}, ${designTokens.colors['color/brand/primary']})`,
                      height: '3px',
                      borderRadius: '1px',
                      width: '16px',
                      boxShadow: '0px 3px 14px 0px rgba(13, 84, 255, 0.3)',
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
