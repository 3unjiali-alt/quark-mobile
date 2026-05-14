/**
 * Gray Button Group Component
 * 基于 Figma 设计规范 — mobile library node 121:11972 (Tab bar / gray-btn COMPONENT_SET)
 * Variants: size=m|s, theme=gray, 5 items with icon+text+chevron
 * Spec: items 59px, gap 8, bg rgba(13,83,255,0.06), radius 6, text #0D53FF
 * 最后更新: 2026-04-29
 */

import React, { useState } from 'react';
import { Icon } from './Icon';

// Figma-verified design tokens (re-inspection 2026-04-30, all 5 buttons inspected)
// Button 0 = active, Buttons 1-4 = inactive
const t = {
  color: {
    darkest: '#0F101E',
    primary: '#0D53FF',
    line: '#F8F8FA',
  },
  colorActive: {
    bg: 'rgba(13, 83, 255, 0.06)',
    fg: '#0D53FF',
  },
  fontSize: 14,
  lineHeight: 22,
  fontWeight: 600,
  fontFamily: 'PingFang SC',
};

// 按钮项数据接口
interface ButtonItem {
  /** 按钮文本 */
  label: string;
  /** 按钮唯一标识 */
  key: string;
}

// 组件属性定义
interface GrayButtonGroupProps {
  /** 按钮组尺寸: m(34px) | s(28px) */
  size?: 'm' | 's';
  /** 按钮数据 */
  items?: ButtonItem[];
  /** 当前激活的按钮 key */
  activeKey?: string;
  /** 自定义类名 */
  className?: string;
  /** 按钮点击回调 */
  onChange?: (key: string) => void;
}

/**
 * Gray Button Group Component
 * 基于 Figma 设计规范实现
 * 支持 M 和 S 两种尺寸的灰色按钮组
 * 每个按钮包含: IconLongVideoPlay + 文本 + IconAngleRight
 */
export const GrayButtonGroup: React.FC<GrayButtonGroupProps> = ({
  size = 'm',
  items,
  activeKey,
  className = '',
  onChange,
}) => {
  const isM = size === 'm';

  // 默认 5 个按钮数据
  const defaultItems: ButtonItem[] = [
    { key: '1', label: '按钮' },
    { key: '2', label: '按钮' },
    { key: '3', label: '按钮' },
    { key: '4', label: '按钮' },
    { key: '5', label: '按钮' },
  ];

  const buttonItems = items || defaultItems;
  const [internalActiveKey, setInternalActiveKey] = useState(buttonItems[0]?.key || '');

  const currentActiveKey = activeKey !== undefined ? activeKey : internalActiveKey;

  const handleClick = (key: string) => {
    if (activeKey === undefined) {
      setInternalActiveKey(key);
    }
    onChange?.(key);
  };

  // 容器样式 - 327px 宽，gap 8，居中
  const containerStyle: React.CSSProperties = {
    display: 'flex',
    gap: '8px',
    alignItems: 'center',
    justifyContent: 'center',
    width: '327px',
  };

  // 单个按钮样式 — Figma: bg-active=rgba(13,83,255,0.06) / bg-inactive=#F8F8FA
  const getButtonStyle = (isActive: boolean): React.CSSProperties => ({
    width: '59px',
    height: isM ? '34px' : '28px',
    backgroundColor: isActive ? t.colorActive.bg : t.color.line,
    borderRadius: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '2px',
    padding: '0 8px',
    cursor: 'pointer',
  });

  // 文本 + 图标颜色 — Figma: fg-active=#0D53FF / fg-inactive=#0F101E
  const getFgColor = (isActive: boolean): string => isActive ? t.colorActive.fg : t.color.darkest;

  return (
    <div
      className={`gray-button-group ${className}`}
      style={containerStyle}
      data-size={size}
      data-testid="gray-button-group"
    >
      {buttonItems.map((item) => {
        const isActive = item.key === currentActiveKey;
        const fgColor = getFgColor(isActive);
        const iconVariant = isActive ? 'primary' : 'default';

        return (
          <div
            key={item.key}
            style={getButtonStyle(isActive)}
            onClick={() => handleClick(item.key)}
            data-active={isActive}
          >
            {/* IconLongVideoPlay - 20x20 */}
            <Icon name="iconLongVideoPlay" size="m" variant={iconVariant} />

            {/* 文本 */}
            <span style={{
              fontFamily: t.fontFamily,
              fontSize: t.fontSize,
              lineHeight: `${t.lineHeight}px`,
              fontWeight: t.fontWeight,
              color: fgColor,
              flexShrink: 0,
            }}>
              {item.label}
            </span>

            {/* IconAngleRight - 16x16 */}
            <Icon name="iconAngleRight" size="s" variant={iconVariant} />
          </div>
        );
      })}
    </div>
  );
};

// 示例用法
export const GrayButtonGroupExamples: React.FC = () => {
  const [activeKeyM, setActiveKeyM] = useState('1');
  const [activeKeyS, setActiveKeyS] = useState('1');

  const items: ButtonItem[] = [
    { key: '1', label: '按钮' },
    { key: '2', label: '按钮' },
    { key: '3', label: '按钮' },
    { key: '4', label: '按钮' },
    { key: '5', label: '按钮' },
  ];

  return (
    <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 40 }}>
      {/* M 尺寸 */}
      <div>
        <h3>M 尺寸 (34px)</h3>
        <GrayButtonGroup
          size="m"
          items={items}
          activeKey={activeKeyM}
          onChange={setActiveKeyM}
        />
      </div>

      {/* S 尺寸 */}
      <div>
        <h3>S 尺寸 (28px)</h3>
        <GrayButtonGroup
          size="s"
          items={items}
          activeKey={activeKeyS}
          onChange={setActiveKeyS}
        />
      </div>
    </div>
  );
};

export default GrayButtonGroup;
