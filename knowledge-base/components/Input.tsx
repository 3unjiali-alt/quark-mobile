/**
 * Input Component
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
    'color/text/inverse': '#FFFFFF',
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
interface InputProps {
  /** 样式变体: line | gray-bg */
  style?: 'line' | 'gray-bg';
  /** 状态: Default | input | down */
  status?: 'Default' | 'input' | 'down';
  /** 标题强度: weak | strong */
  title?: 'weak' | 'strong';
  /** 标题文本 */
  titleText?: string;
  /** 输入占位符 */
  placeholder?: string;
  /** 输入值 */
  value?: string;
  /** 后缀文本 */
  suffix?: string;
  /** 自定义类名 */
  className?: string;
  /** 输入变更回调 */
  onChange?: (value: string) => void;
  /** 是否显示关闭图标 */
  showCloseIcon?: boolean;
}

/**
 * Input Component
 * 基于 Figma 设计规范实现
 * 严格按设计组件还原
 */
export const Input: React.FC<InputProps> = ({
  style = 'gray-bg',
  status = 'Default',
  title = 'weak',
  titleText = '标题标题',
  placeholder = '输入要查询的专业',
  value = '',
  suffix = '后缀',
  className = '',
  onChange,
  showCloseIcon = false,
}) => {
  // 计算状态
  const isDefaultOrDown = ['Default', 'down'].includes(status);
  const isDown = status === 'down';
  const isGrayBgAndDown = style === 'gray-bg' && status === 'down';
  const isGrayBgAndInput = style === 'gray-bg' && status === 'input';
  const isInput = status === 'input';
  const isInputOrDown = ['input', 'down'].includes(status);
  const isLineAndDefault = style === 'line' && status === 'Default';
  const isLineAndDown = style === 'line' && status === 'down';
  const isLineAndInput = style === 'line' && status === 'input';
  const isStrong = title === 'strong';
  const isStrongAndDefault = title === 'strong' && status === 'Default';
  const isStrongAndDown = title === 'strong' && status === 'down';
  const isStrongAndGrayBgAndDefault = title === 'strong' && style === 'gray-bg' && status === 'Default';
  const isStrongAndGrayBgAndDown = title === 'strong' && style === 'gray-bg' && status === 'down';
  const isStrongAndGrayBgAndInput = title === 'strong' && style === 'gray-bg' && status === 'input';
  const isStrongAndInput = title === 'strong' && status === 'input';
  const isStrongAndLineAndDefault = title === 'strong' && style === 'line' && status === 'Default';
  const isStrongAndLineAndDown = title === 'strong' && style === 'line' && status === 'down';
  const isStrongAndLineAndInput = title === 'strong' && style === 'line' && status === 'input';
  const isWeakAndGrayBgAndDown = title === 'weak' && style === 'gray-bg' && status === 'down';
  const isWeakAndGrayBgAndInput = title === 'weak' && style === 'gray-bg' && status === 'input';
  const isWeakAndLineAndDefault = title === 'weak' && style === 'line' && status === 'Default';
  const isWeakAndLineAndDown = title === 'weak' && style === 'line' && status === 'down';
  const isWeakAndLineAndInput = title === 'weak' && style === 'line' && status === 'input';

  // 根据状态获取显示文本
  const getDisplayText = () => {
    if (isInputOrDown) return placeholder;
    if (isLineAndDefault) return placeholder;
    return placeholder;
  };

  // 获取容器样式
  const getContainerStyle = () => {
    const baseStyle = {
      display: 'flex' as const,
      alignItems: 'center' as const,
      gap: designTokens.spacing['spacing/gap-l'],
      position: 'relative' as const,
      width: '335px',
    };

    // weak样式
    if (title === 'weak') {
      const weakStyle = {
        ...baseStyle,
        height: '46px',
        padding: `0 ${designTokens.spacing['spacing/gap-l']}px`,
        borderRadius: designTokens.radius['radius/s'],
        ...(style === 'line'
          ? {
              backgroundColor: designTokens.colors['color/bg/primary'],
              border: `1px solid ${designTokens.colors['color/border/default']}`,
            }
          : {
              backgroundColor: designTokens.colors['color/bg/secondary'],
            }),
      };

      if (isWeakAndLineAndDown) {
        return {
          ...weakStyle,
          color: designTokens.colors['color/text/primary'],
        };
      }

      return weakStyle;
    }

    // strong样式
    return {
      ...baseStyle,
      ...(isStrongAndDown
        ? {
            lineHeight: '22px',
            fontStyle: 'normal' as const,
            fontSize: '14px',
            color: designTokens.colors['color/text/primary'],
          }
        : {}),
    };
  };

  // 关闭图标样式 (已弃用，使用 IconCircleFillCloseCS 组件)
  const closeIconStyle: React.CSSProperties = {
    width: '16px',
    height: '16px',
    backgroundColor: designTokens.colors['color/text/primary'],
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: designTokens.colors['color/text/inverse'] || '#FFFFFF',
    fontSize: '10px',
    cursor: 'pointer',
  };

  return (
    <div
      className={`input-component ${className}`}
      style={getContainerStyle()}
      data-node-id={
        isStrongAndLineAndDown
          ? 'node-239_365'
          : isStrongAndLineAndInput
          ? 'node-239_353'
          : isStrongAndLineAndDefault
          ? 'node-239_384'
          : isStrongAndGrayBgAndDown
          ? 'node-243_251'
          : isStrongAndGrayBgAndInput
          ? 'node-243_241'
          : isStrongAndGrayBgAndDefault
          ? 'node-239_351'
          : isWeakAndLineAndDown
          ? 'node-228_293'
          : isWeakAndLineAndInput
          ? 'node-228_283'
          : isWeakAndLineAndDefault
          ? 'node-228_278'
          : isWeakAndGrayBgAndDown
          ? 'node-228_259'
          : isWeakAndGrayBgAndInput
          ? 'node-228_247'
          : 'node-228_240'
      }
    >
      {title === 'weak' && (
        <div
          style={{
            display: 'flex',
            flex: '1 0 0',
            gap: designTokens.spacing['spacing/gap-l'],
            alignItems: 'center',
            minWidth: '1px',
            position: 'relative',
            ...(isInput
              ? {
                  lineHeight: '22px',
                  fontStyle: 'normal',
                  fontSize: '14px',
                  color: designTokens.colors['color/text/primary'],
                  whiteSpace: 'nowrap' as const,
                }
              : {}),
          }}
          data-node-id={
            isLineAndDown
              ? 'node-228_294'
              : isLineAndInput
              ? 'node-228_284'
              : isLineAndDefault
              ? 'node-228_279'
              : isGrayBgAndDown
              ? 'node-228_260'
              : isGrayBgAndInput
              ? 'node-228_248'
              : 'node-228_237'
          }
        >
          <p
            style={{
              position: 'relative',
              flexShrink: 0,
              ...(isInputOrDown
                ? {
                    fontFamily: 'PingFang SC',
                    fontWeight: 400,
                  }
                : {
                    color: designTokens.colors['color/text/primary'],
                  }),
            }}
            data-node-id={
              isLineAndDown
                ? 'node-228_295'
                : isLineAndInput
                ? 'node-228_285'
                : isLineAndDefault
                ? 'node-228_280'
                : isGrayBgAndDown
                ? 'node-228_261'
                : isGrayBgAndInput
                ? 'node-228_249'
                : 'node-228_230'
            }
          >
            {titleText}
          </p>
          <p
            style={{
              position: 'relative',
              flexShrink: 0,
              ...(isInputOrDown
                ? {
                    fontFamily: 'PingFang SC',
                    fontWeight: 600,
                  }
                : {
                    color: 'rgba(98, 105, 122, 0.6)',
                  }),
            }}
            data-node-id={
              isLineAndDown
                ? 'node-228_296'
                : isLineAndInput
                ? 'node-228_286'
                : isLineAndDefault
                ? 'node-228_281'
                : isGrayBgAndDown
                ? 'node-228_262'
                : isGrayBgAndInput
                ? 'node-228_250'
                : 'node-228_235'
            }
          >
            {isInputOrDown ? placeholder : isLineAndDefault ? placeholder : placeholder}
          </p>
        </div>
      )}
      {(isDefaultOrDown || isStrongAndInput) && (
        <p
          style={{
            position: 'relative',
            flexShrink: 0,
            ...(isStrongAndDown
              ? {
                  fontFamily: 'PingFang SC',
                  fontWeight: 400,
                  whiteSpace: 'nowrap' as const,
                }
              : isStrongAndInput
              ? {
                  fontFamily: 'PingFang SC',
                  fontWeight: 400,
                  lineHeight: '22px',
                  fontStyle: 'normal',
                  fontSize: '14px',
                  color: designTokens.colors['color/text/primary'],
                  whiteSpace: 'nowrap' as const,
                }
              : isStrongAndDefault
              ? {
                  color: designTokens.colors['color/text/primary'],
                  whiteSpace: 'nowrap' as const,
                }
              : title === 'weak' && status === 'down'
              ? {
                  fontFamily: 'PingFang SC',
                  fontWeight: 400,
                }
              : {
                  color: designTokens.colors['color/text/primary'],
                }),
          }}
          data-node-id={
            isStrongAndLineAndDown
              ? 'node-239_366'
              : isStrongAndLineAndInput
              ? 'node-239_354'
              : isStrongAndLineAndDefault
              ? 'node-239_385'
              : isStrongAndGrayBgAndDown
              ? 'node-243_252'
              : isStrongAndGrayBgAndInput
              ? 'node-243_242'
              : isStrongAndGrayBgAndDefault
              ? 'node-239_348'
              : isWeakAndLineAndDown
              ? 'node-228_297'
              : isWeakAndLineAndDefault
              ? 'node-228_282'
              : isWeakAndGrayBgAndDown
              ? 'node-228_276'
              : 'node-228_238'
          }
        >
          {isStrong ? titleText : title === 'weak' && (status === 'down' || (style === 'line' && status === 'Default')) ? suffix : suffix}
        </p>
      )}
      {isStrong && (
        <div
          style={{
            display: 'flex',
            flex: '1 0 0',
            gap: designTokens.spacing['spacing/gap-l'],
            height: '46px',
            alignItems: 'center',
            minWidth: '1px',
            padding: `0 ${designTokens.spacing['spacing/gap-l']}px`,
            position: 'relative',
            borderRadius: designTokens.radius['radius/s'],
            ...(style === 'line'
              ? {
                  backgroundColor: designTokens.colors['color/bg/primary'],
                  border: `1px solid ${designTokens.colors['color/border/default']}`,
                }
              : {
                  backgroundColor: designTokens.colors['color/bg/secondary'],
                }),
          }}
          data-node-id={
            isLineAndDown
              ? 'node-239_367'
              : isLineAndInput
              ? 'node-239_355'
              : isLineAndDefault
              ? 'node-239_386'
              : isGrayBgAndDown
              ? 'node-243_253'
              : isGrayBgAndInput
              ? 'node-243_243'
              : 'node-239_341'
          }
          data-name="Input"
        >
          <p
            style={{
              flex: '1 0 0',
              minWidth: '1px',
              position: 'relative',
              ...(isDown
                ? {
                    fontFamily: 'PingFang SC',
                    fontWeight: 600,
                  }
                : isInput
                ? {
                    fontFamily: 'PingFang SC',
                    fontWeight: 600,
                    lineHeight: '22px',
                    fontStyle: 'normal',
                    fontSize: '14px',
                    color: designTokens.colors['color/text/primary'],
                  }
                : {
                    color: 'rgba(98, 105, 122, 0.6)',
                  }),
            }}
            data-node-id={
              isLineAndDown
                ? 'node-239_368'
                : isLineAndInput
                ? 'node-239_356'
                : isLineAndDefault
                ? 'node-239_387'
                : isGrayBgAndDown
                ? 'node-243_254'
                : isGrayBgAndInput
                ? 'node-243_244'
                : 'node-239_344'
            }
          >
            {placeholder}
          </p>
          {isDefaultOrDown && (
            <p
              style={{
                position: 'relative',
                flexShrink: 0,
                whiteSpace: 'nowrap' as const,
                ...(isDown
                  ? {
                      fontFamily: 'PingFang SC',
                      fontWeight: 400,
                    }
                  : {
                      color: designTokens.colors['color/text/primary'],
                    }),
              }}
              data-node-id={
                isLineAndDown
                  ? 'node-239_382'
                  : isLineAndDefault
                  ? 'node-239_388'
                  : isGrayBgAndDown
                  ? 'node-243_255'
                  : 'node-239_345'
              }
            >
              {suffix}
            </p>
          )}
          {/* IconCircleFillCloseCS icon - 仅在input状态下显示 */}
          {isInput && (
            <Icon name="iconCircleFillCloseCS" size="m" />
          )}
        </div>
      )}
    </div>
  );
};

export default Input;
