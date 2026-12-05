import React from 'react';
import { cn } from '../lib/utils';

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  src?: string;
  alt?: string;
  size?: number | 'small' | 'default' | 'large';
  shape?: 'circle' | 'square';
  icon?: React.ReactNode;
  indicator?: React.ReactNode;
  indicatorPosition?: string;
  children?: React.ReactNode;
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt = '',
  size = 'default',
  shape = 'circle',
  icon,
  indicator,
  indicatorPosition = 'bottom-end',
  className,
  style,
  children,
  ...rest
}) => {
  const px = typeof size === 'number' ? size : size === 'small' ? 24 : size === 'large' ? 40 : 32;
  const posCls = indicatorPosition === 'top-end' ? '-top-0.5 -right-0.5' : '-bottom-0.5 -right-0.5';
  return (
    <span
      className={cn('relative inline-flex items-center justify-center shrink-0', className)}
      style={{ width: px, height: px, ...style }}
      {...rest}
    >
      <span
        className={cn(
          'w-full h-full inline-flex items-center justify-center overflow-hidden',
          shape === 'circle' ? 'rounded-full' : 'rounded-lg',
        )}
        style={{
          backgroundColor: 'var(--cs-layer-primary-2-default)',
          color: 'var(--cs-label-primary)',
        }}
      >
        {src ? <img src={src} alt={alt} className="w-full h-full object-cover" /> : icon ?? children}
      </span>
      {indicator && <span className={cn('absolute', posCls)}>{indicator}</span>}
    </span>
  );
};
