/**
 * Select Component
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
interface SelectProps {
  /** 样式变体: gray-bg | line */
  style?: 'gray-bg' | 'line';
  /** 标题强度: weak | strong */
  title?: 'weak' | 'strong';
  /** 标题文本 */
  titleText?: string;
  /** 选中项文本 */
  selectedText?: string;
  /** 自定义类名 */
  className?: string;
  /** 点击回调 */
  onClick?: () => void;
}

/**
 * Select Component
 * 基于 Figma 设计规范实现
 * 严格按设计组件还原
 * Figma Node ID: 243:932
 */
export const Select: React.FC<SelectProps> = ({
  style = 'gray-bg',
  title = 'weak',
  titleText = '标题标题',
  selectedText = '筛选项',
  className = '',
  onClick,
}) => {
  // 计算状态
  const isLine = style === 'line';
  const isStrong = title === 'strong';
  const isWeak = title === 'weak';
  const isWeakAndLine = title === 'weak' && style === 'line';

  // 获取容器样式
  const getContainerStyle = () => {
    const baseStyle = {
      display: 'flex' as const,
      alignItems: 'center' as const,
      gap: designTokens.spacing['spacing/gap-l'],
      position: 'relative' as const,
      width: '335px',
    };

    if (isStrong) {
      return baseStyle;
    }

    // weak样式
    const weakStyle = {
      ...baseStyle,
      height: '46px',
      padding: `0 ${designTokens.spacing['spacing/gap-l']}px`,
      borderRadius: designTokens.radius['radius/s'],
      ...(isLine
        ? {
            backgroundColor: designTokens.colors['color/bg/primary'],
            border: `1px solid ${designTokens.colors['color/border/default']}`,
          }
        : {
            backgroundColor: designTokens.colors['color/bg/secondary'],
          }),
    };

    return weakStyle;
  };

  // 获取内部输入框样式 (strong模式)
  const getInputContainerStyle = () => {
    return {
      display: 'flex' as const,
      flex: '1 0 0' as const,
      gap: designTokens.spacing['spacing/gap-l'],
      height: '46px',
      alignItems: 'center' as const,
      minWidth: '1px' as const,
      padding: `0 ${designTokens.spacing['spacing/gap-l']}px`,
      position: 'relative' as const,
      borderRadius: designTokens.radius['radius/s'],
      ...(isLine
        ? {
            backgroundColor: designTokens.colors['color/bg/primary'],
            border: `1px solid ${designTokens.colors['color/border/default']}`,
          }
        : {
            backgroundColor: designTokens.colors['color/bg/secondary'],
          }),
    };
  };

  return (
    <div
      className={`select-component ${className}`}
      style={getContainerStyle()}
      data-node-id={
        isStrong && isLine
          ? 'node-243_953'
          : isStrong && !isLine
          ? 'node-243_952'
          : isWeakAndLine
          ? 'node-243_933'
          : 'node-243_931'
      }
      onClick={onClick}
    >
      {/* Weak标题模式 */}
      {isWeak && (
        <div
          style={{
            display: 'flex',
            flex: '1 0 0',
            gap: designTokens.spacing['spacing/gap-l'],
            alignItems: 'center',
            minWidth: '1px',
            position: 'relative',
            lineHeight: '22px',
            fontSize: '14px',
            whiteSpace: 'nowrap' as const,
          }}
          data-node-id={isLine ? 'node-243_934' : 'node-243_857'}
        >
          <p
            style={{
              position: 'relative',
              flexShrink: 0,
              fontFamily: 'PingFang SC',
              fontWeight: 400,
              color: designTokens.colors['color/text/primary'],
            }}
            data-node-id={isLine ? 'node-243_935' : 'node-243_858'}
          >
            {titleText}
          </p>
          <p
            style={{
              position: 'relative',
              flexShrink: 0,
              fontFamily: 'PingFang SC',
              fontWeight: 600,
              color: designTokens.colors['color/text/primary'],
            }}
            data-node-id={isLine ? 'node-243_936' : 'node-243_859'}
          >
            {selectedText}
          </p>
          {/* 三角形图标 */}
          <Icon name="iconFilterArrows" size="s" />
        </div>
      )}

      {/* Strong标题模式 */}
      {isStrong && (
        <>
          <p
            style={{
              position: 'relative',
              flexShrink: 0,
              fontFamily: 'PingFang SC',
              fontWeight: 400,
              lineHeight: '22px',
              fontSize: '14px',
              color: designTokens.colors['color/text/primary'],
              whiteSpace: 'nowrap' as const,
            }}
            data-node-id={isLine ? 'node-243_954' : 'node-243_945'}
          >
            {titleText}
          </p>
          <div
            style={getInputContainerStyle()}
            data-node-id={isLine ? 'node-243_955' : 'node-243_946'}
            data-name="Input"
          >
            <p
              style={{
                flex: '1 0 0',
                minWidth: '1px',
                position: 'relative',
                fontFamily: 'PingFang SC',
                fontWeight: 600,
                lineHeight: '22px',
                fontSize: '14px',
                color: designTokens.colors['color/text/primary'],
              }}
              data-node-id={isLine ? 'node-243_956' : 'node-243_947'}
            >
              {selectedText}
            </p>
            {/* 筛选图标 */}
            <Icon name="iconFilterArrows" size="s" />
          </div>
        </>
      )}
    </div>
  );
};

export default Select;
