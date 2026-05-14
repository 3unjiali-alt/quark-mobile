import React from 'react';
import { iconRegistry } from './icon-registry';

export type IconSize = 'xs' | 's' | 'm' | 'l';
export type IconVariant = 'default' | 'primary' | 'secondary' | 'inverse';

export interface IconProps {
  name: string;
  size?: IconSize;
  variant?: IconVariant;
  className?: string;
  style?: React.CSSProperties;
}

const sizeMap: Record<IconSize, number> = {
  xs: 12,
  s: 16,
  m: 20,
  l: 24,
};

const colorMap: Record<IconVariant, string> = {
  default: 'var(--color-text-primary)',
  primary: 'var(--color-brand-primary)',
  secondary: 'var(--color-text-secondary)',
  inverse: 'var(--color-text-inverse)',
};

export const Icon: React.FC<IconProps> = ({
  name,
  size = 'm',
  variant = 'default',
  className = '',
  style,
}) => {
  const iconSize = sizeMap[size];
  const iconColor = colorMap[variant];
  const iconDefinition = iconRegistry[name];

  if (!iconDefinition) {
    console.warn(`Icon "${name}" not found in registry`);
    return null;
  }

  return (
    <svg
      width={iconSize}
      height={iconSize}
      viewBox={iconDefinition.viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ ...style, color: iconColor }}
      aria-hidden="true"
    >
      {iconDefinition.path}
    </svg>
  );
};
