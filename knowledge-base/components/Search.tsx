/**
 * Search Component
 * 基于 Figma 设计规范自动生成
 * 严格按设计组件还原
 * 最后更新: 2026-04-16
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
    'spacing/gap-s': 4,
    'spacing/gap-l': 12,
  },
  radius: {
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
};

// 组件属性定义
interface SearchProps {
  /** 样式变体: gray-bg | line */
  style?: 'gray-bg' | 'line';
  /** 状态: Default | search | down */
  status?: 'Default' | 'search' | 'down';
  /** 占位符文本 */
  placeholder?: string;
  /** 输入值 */
  value?: string;
  /** 自定义类名 */
  className?: string;
  /** 取消按钮点击回调 */
  onCancel?: () => void;
  /** 输入变更回调 */
  onChange?: (value: string) => void;
}

/**
 * Search Component
 * 基于 Figma 设计规范实现
 * 严格按设计组件还原
 */
export const Search: React.FC<SearchProps> = ({
  style = 'gray-bg',
  status = 'Default',
  placeholder = '输入提示',
  value = '',
  className = '',
  onCancel,
  onChange,
}) => {
  // 计算状态
  const isDown = status === 'down';
  const isGrayBgAndDown = style === 'gray-bg' && status === 'down';
  const isLine = style === 'line';
  const isLineAndDefault = style === 'line' && status === 'Default';
  const isLineAndDown = style === 'line' && status === 'down';
  const isSearch = status === 'search';

  // 根据状态获取显示文本
  const getDisplayText = () => {
    if (isDown) return '输入完成';
    if (isLineAndDefault) return '输入提示';
    return placeholder;
  };

  return (
    <div
      className={`search-component ${className}`}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: designTokens.spacing['spacing/gap-l'],
        height: '46px',
        padding: `0 ${designTokens.spacing['spacing/gap-l']}px`,
        position: 'relative',
        borderRadius: designTokens.radius['radius/s'],
        width: '100%',
        backgroundColor: isLine
          ? designTokens.colors['color/bg/primary']
          : designTokens.colors['color/bg/secondary'],
        border: isLine
          ? `1px solid ${designTokens.colors['color/border/default']}`
          : 'none',
      }}
      data-node-id={
        isLineAndDown
          ? 'node-219_1109'
          : style === 'line' && status === 'search'
          ? 'node-219_1097'
          : isLineAndDefault
          ? 'node-219_1091'
          : isGrayBgAndDown
          ? 'node-219_1085'
          : style === 'gray-bg' && status === 'search'
          ? 'node-219_1040'
          : 'node-219_1032'
      }
    >
      {['Default', 'down'].includes(status) && (
        <>
          <p
            style={{
              flex: '1 0 0',
              lineHeight: '22px',
              minWidth: '1px',
              fontStyle: 'normal',
              position: 'relative',
              fontSize: '14px',
              ...(isDown
                ? {
                    fontFamily: 'PingFang SC',
                    fontWeight: 600,
                    color: designTokens.colors['color/text/primary'],
                  }
                : {
                    fontFamily: 'PingFang SC',
                    fontWeight: 400,
                    color: 'rgba(98, 105, 122, 0.6)',
                  }),
            }}
            data-node-id={
              isLineAndDown
                ? 'node-219_1110'
                : isLineAndDefault
                ? 'node-219_1092'
                : isGrayBgAndDown
                ? 'node-219_1086'
                : 'node-217_964'
            }
          >
            {getDisplayText()}
          </p>
          <Icon name="iconSearch" size="l" />
        </>
      )}
      {isSearch && (
        <>
          <div
            style={{
              display: 'flex',
              flex: '1 0 0',
              gap: designTokens.spacing['spacing/gap-s'],
              alignItems: 'center',
              minWidth: '1px',
              position: 'relative',
            }}
            data-node-id={isLine ? 'node-219_1098' : 'node-219_1084'}
          >
            <p
              style={{
                fontFamily: 'PingFang SC',
                fontWeight: 600,
                lineHeight: '22px',
                fontStyle: 'normal',
                position: 'relative',
                flexShrink: 0,
                fontSize: '14px',
                color: designTokens.colors['color/text/primary'],
                whiteSpace: 'nowrap',
              }}
              data-node-id={isLine ? 'node-219_1099' : 'node-219_1041'}
            >
              输入内容输入内容
            </p>
            <div
              style={{
                backgroundColor: designTokens.colors['color/brand/primary'],
                height: '16px',
                flexShrink: 0,
                width: '2px',
              }}
              data-node-id={isLine ? 'node-219_1100' : 'node-219_1083'}
            />
          </div>
          <div
            style={{
              display: 'flex',
              gap: designTokens.spacing['spacing/gap-l'],
              alignItems: 'center',
              position: 'relative',
              flexShrink: 0,
            }}
            data-node-id={isLine ? 'node-219_1101' : 'node-219_1072'}
          >
            <p
              style={{
                fontFamily: 'PingFang SC',
                fontWeight: 600,
                lineHeight: '22px',
                fontStyle: 'normal',
                position: 'relative',
                flexShrink: 0,
                fontSize: '14px',
                color: designTokens.colors['color/text/primary'],
                width: '30px',
              }}
              data-node-id={isLine ? 'node-219_1103' : 'node-219_1070'}
            >
              取消
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default Search;
