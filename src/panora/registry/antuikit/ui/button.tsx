import React from 'react';
import { cn } from '../lib/utils';

export interface WidgetButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  type?: 'primary' | 'default' | 'dashed' | 'link' | 'text' | 'button' | 'submit' | 'reset';
  variant?: 'solid' | 'outlined' | 'dashed' | 'filled' | 'text' | 'link';
  color?: string;
  size?: 'small' | 'middle' | 'large' | 'sm' | 'md' | 'lg';
  shape?: 'default' | 'circle' | 'round';
  icon?: React.ReactNode;
  block?: boolean;
  loading?: boolean;
  danger?: boolean;
  ghost?: boolean;
  htmlType?: 'button' | 'submit' | 'reset';
}

export const Button: React.FC<WidgetButtonProps> = ({
  type = 'default',
  variant,
  color,
  size = 'middle',
  shape = 'default',
  icon,
  block,
  loading,
  danger,
  ghost: _ghost,
  htmlType = 'button',
  className,
  style,
  children,
  disabled,
  ...rest
}) => {
  const isPrimary = type === 'primary' || variant === 'solid';
  const isDanger = danger || color === 'danger';
  const isText = type === 'text' || type === 'link' || variant === 'text' || variant === 'link';
  const sizeCls =
    size === 'small' || size === 'sm'
      ? 'h-6 px-2 text-[11.5px] gap-1'
      : size === 'large' || size === 'lg'
        ? 'h-9 px-3.5 text-[13.5px] gap-2'
        : 'h-7 px-2.5 text-[12px] gap-1.5';

  const shapeCls =
    shape === 'circle'
      ? 'rounded-full !px-0 aspect-square justify-center'
      : shape === 'round'
        ? 'rounded-full'
        : 'rounded-lg';

  return (
    <button
      type={htmlType}
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center font-medium cursor-pointer transition-all active:scale-95 disabled:opacity-45 disabled:pointer-events-none select-none',
        block && 'w-full',
        sizeCls,
        shapeCls,
        className,
      )}
      style={{
        backgroundColor: isDanger && isPrimary
          ? 'var(--cs-utility-red-color)'
          : isPrimary
            ? 'var(--cs-button-accent-fill-default)'
            : isText
              ? 'transparent'
              : 'var(--cs-layer-primary-2-default)',
        color: isPrimary ? '#ffffff' : isDanger ? 'var(--cs-utility-red-color)' : 'var(--cs-label-primary)',
        border: isPrimary || isText ? 'none' : '1px solid var(--cs-border-1)',
        ...style,
      }}
      {...rest}
    >
      {icon}
      {children}
    </button>
  );
};
