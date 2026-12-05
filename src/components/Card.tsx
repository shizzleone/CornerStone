import React from 'react';
import { cn } from '../lib/cn';

/* ---------------------------------- Card ----------------------------------- */
export type CardState = 'default' | 'hover' | 'active' | 'focus' | 'selected' | 'disabled';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  elevated?: boolean;
  interactive?: boolean;
  glass?: boolean | 'thin' | 'regular' | 'thick';
  state?: CardState;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const padMap = {
  none: 'p-0',
  sm: 'p-3',
  md: 'p-5',
  lg: 'p-6',
};

export const Card: React.FC<CardProps> = ({
  elevated = false,
  interactive = false,
  glass = false,
  state,
  padding = 'md',
  className,
  style,
  children,
  ...props
}) => {
  const glassCls =
    glass === 'thin'
      ? 'cs-glass-thin'
      : glass === 'thick'
        ? 'cs-glass-thick'
        : glass
          ? 'cs-glass-regular'
          : '';
  return (
    <div
      data-interactive={interactive || Boolean(props.onClick) ? 'true' : undefined}
      data-state={state}
      className={cn('cs-card border', glassCls, (interactive || Boolean(props.onClick)) && 'cursor-pointer', padMap[padding], className)}
      style={{
        borderRadius: 'var(--cs-radius-large)',
        boxShadow: elevated && !state && !glass ? 'var(--cs-shadow-md)' : undefined,
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className, ...props }) => (
  <div className={cn('flex items-start justify-between gap-4 mb-3', className)} {...props} />
);

export const CardTitle: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({ className, style, ...props }) => (
  <h3
    className={cn('text-[16px] font-semibold leading-[21px] tracking-[-0.3px]', className)}
    style={{ color: 'var(--cs-label-primary)', ...style }}
    {...props}
  />
);

export const CardDescription: React.FC<React.HTMLAttributes<HTMLParagraphElement>> = ({ className, style, ...props }) => (
  <p
    className={cn('text-[13px] leading-[18px] mt-0.5', className)}
    style={{ color: 'var(--cs-label-secondary)', ...style }}
    {...props}
  />
);

export const CardContent: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className, ...props }) => (
  <div className={cn('', className)} {...props} />
);

export const CardFooter: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className, style, ...props }) => (
  <div
    className={cn('flex items-center justify-between gap-3 mt-4 pt-3 border-t', className)}
    style={{ borderColor: 'var(--cs-border-1)', ...style }}
    {...props}
  />
);

/* ---------------------------------- Well ----------------------------------- */
export interface WellProps extends React.HTMLAttributes<HTMLDivElement> {
  bordered?: boolean;
}

export const Well: React.FC<WellProps> = ({ bordered = true, className, style, children, ...props }) => (
  <div
    className={cn('p-4', bordered && 'border', className)}
    style={{
      backgroundColor: 'var(--cs-background-1)',
      borderColor: bordered ? 'var(--cs-border-1)' : undefined,
      borderRadius: 'var(--cs-radius-medium)',
      ...style,
    }}
    {...props}
  >
    {children}
  </div>
);

/* ------------------------------- AspectRatio ------------------------------- */
export interface AspectRatioProps extends React.HTMLAttributes<HTMLDivElement> {
  ratio?: '1/1' | '4/3' | '16/9' | '21/9' | '3/4' | number;
}

export const AspectRatio: React.FC<AspectRatioProps> = ({
  ratio = '16/9',
  className,
  style,
  children,
  ...props
}) => {
  const aspectRatio = typeof ratio === 'number' ? String(ratio) : ratio.replace('/', ' / ');
  return (
    <div
      className={cn('relative w-full overflow-hidden', className)}
      style={{
        aspectRatio,
        borderRadius: 'var(--cs-radius-medium)',
        backgroundColor: 'var(--cs-background-1)',
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
};
