/**
 * ToolBar Component
 * 基于 Figma 设计规范自动生成
 * 包含状态栏和底部导航栏
 * 最后更新: 2026-04-15
 */

import React from 'react';

// 设计令牌导入 - 基于 quark-design-tokens.json
const designTokens = {
  colors: {
    'color/bg/primary': '#FFFFFF',
    'color/text/darkest': '#0F101E',
    'color/text/darker': '#3E4257',
    'color/brand/primary': '#0D53FF',
  },
  spacing: {
    'spacing/gap-xs': 2,
    'spacing/gap-s': 4,
    'spacing/gap-m': 8,
    'spacing/gap-l': 12,
    'spacing/gap-xl-s': 16,
  },
  radius: {
    'radius/s': 4,
    'radius/m': 10,
    'radius/l': 12,
  },
  typography: {
    'body-m': {
      fontFamily: 'PingFang SC',
      fontSize: 14,
      lineHeight: 22,
      fontWeight: 600,
    },
    'body-s': {
      fontFamily: 'PingFang SC',
      fontSize: 12,
      lineHeight: 16,
      fontWeight: 400,
    },
  },
};

// 组件属性定义
interface ToolBarProps {
  /** 工具栏类型 */
  bar?: 'Status Bars' | 'Bottom Bar';
  /** 自定义类名 */
  className?: string;
  /** 搜索词（仅 Bottom Bar） */
  searchTerm?: string;
  /** 左侧图标点击回调 */
  onLeftIconClick?: () => void;
  /** 右侧图标点击回调 */
  onRightIconClick?: () => void;
  /** 搜索框点击回调 */
  onSearchClick?: () => void;
}

/**
 * ToolBar Component
 * 基于 Figma 设计规范实现
 * 包含状态栏和底部导航栏
 */
export const ToolBar: React.FC<ToolBarProps> = ({
  bar = 'Status Bars',
  className = '',
  searchTerm = '搜索词搜索词',
  onLeftIconClick,
  onRightIconClick,
  onSearchClick,
}) => {
  const isBottomBar = bar === 'Bottom Bar';
  const isStatusBars = bar === 'Status Bars';

  return (
    <div
      className={`tool-bar-component ${className}`}
      style={{
        backgroundColor: designTokens.colors['color/bg/primary'],
        position: 'relative',
        width: '375px',
        ...(isBottomBar
          ? {
              display: 'flex',
              flexDirection: 'column',
              gap: '30px',
              alignItems: 'center',
              justifyContent: 'center',
              padding: `${designTokens.spacing['spacing/gap-l']}px ${designTokens.spacing['spacing/gap-m']}px`,
            }
          : {
              height: '44px',
            }),
      }}
    >
      {isStatusBars && (
        <>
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
              width: '37px',
            }}
          >
            15:06
          </p>
          <div
            style={{
              position: 'absolute',
              height: '12px',
              right: '23.36px',
              top: '16px',
              width: '67.272px',
            }}
          >
            {/* 信号图标占位符 */}
            <div
              style={{
                width: '100%',
                height: '100%',
                backgroundColor: designTokens.colors['color/text/darkest'],
                borderRadius: '2px',
              }}
            />
          </div>
        </>
      )}

      {isBottomBar && (
        <>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              position: 'relative',
              shrink: 0,
            }}
          >
            {/* 左侧返回图标 */}
            <div
              onClick={onLeftIconClick}
              style={{
                width: '24px',
                height: '24px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </div>

            {/* 多窗口图标 */}
            <div
              onClick={onRightIconClick}
              style={{
                width: '24px',
                height: '24px',
                cursor: 'pointer',
                position: 'relative',
              }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M3 9h18" />
                <path d="M9 21V9" />
              </svg>
            </div>

            {/* 搜索框 */}
            <div
              onClick={onSearchClick}
              style={{
                backgroundColor: designTokens.colors['color/bg/primary'],
                border: `1px solid ${designTokens.colors['color/text/darkest']}`,
                borderRadius: '12px',
                padding: '10px',
                width: '191px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0px 6px 23px 0px rgba(0, 24, 71, 0.02)',
                cursor: 'pointer',
              }}
            >
              <p
                style={{
                  fontFamily: 'PingFang SC',
                  fontSize: '14px',
                  fontWeight: 600,
                  lineHeight: '22px',
                  color: designTokens.colors['color/text/darkest'],
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {searchTerm}
              </p>
            </div>

            {/* 工具箱图标 */}
            <div
              onClick={onRightIconClick}
              style={{
                width: '24px',
                height: '24px',
                cursor: 'pointer',
                position: 'relative',
              }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                <line x1="12" y1="22.08" x2="12" y2="12" />
              </svg>
            </div>

            {/* 菜单图标 */}
            <div
              onClick={onRightIconClick}
              style={{
                width: '24px',
                height: '24px',
                cursor: 'pointer',
                position: 'relative',
              }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </div>
          </div>

          {/* 底部指示条 */}
          <div
            style={{
              backgroundColor: 'black',
              height: '5px',
              borderRadius: '3px',
              width: '135px',
            }}
          />
        </>
      )}
    </div>
  );
};

export default ToolBar;
