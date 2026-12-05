import React from 'react';
import { cn } from '../lib/utils';

export interface WidgetCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: string;
  size?: string;
  classNames?: Record<string, string>;
  styles?: Record<string, React.CSSProperties>;
  children?: React.ReactNode;
}

export const Card: React.FC<WidgetCardProps> = ({
  className,
  classNames,
  styles,
  style,
  children,
  variant: _v,
  size: _s,
  ...rest
}) => {
  const hasCustomBg = typeof className === 'string' && /\bbg-(?!widget-surface\b)/.test(className);
  return (
    <div
      className={cn(
        'rounded-[22px] border border-[var(--cs-border-1)]',
        !hasCustomBg && 'bg-[var(--cs-background-base)] text-[var(--cs-label-primary)]',
        className,
      )}
      style={style}
      {...rest}
    >
    <div className={cn('h-full', classNames?.body)} style={styles?.body}>
      {children}
    </div>
  </div>
  );
};
