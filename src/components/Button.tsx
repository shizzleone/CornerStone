import React, { useLayoutEffect, useRef, useState } from 'react';
import { cn } from '../lib/cn';

export type ButtonVariant = 'accent' | 'primary' | 'secondary' | 'destructive' | 'inverse' | 'ghost' | 'glass' | 'glow' | 'shiny' | 'gradient';
export type ButtonAppearance = 'fill' | 'light' | 'outline' | 'subtle';
export type ButtonSize = 'sm' | 'md' | 'lg';

export type ButtonState = 'default' | 'hover' | 'active' | 'focus' | 'disabled' | 'loading';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  appearance?: ButtonAppearance;
  size?: ButtonSize;
  shape?: 'pill' | 'rounded' | 'square';
  state?: ButtonState;
  iconOnly?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  loading?: boolean;
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-[13px] gap-1.5',
  md: 'h-10 px-4 text-[14px] gap-2',
  lg: 'h-12 px-5 text-[15px] gap-2.5',
};

const iconOnlySizes: Record<ButtonSize, string> = {
  sm: 'h-8 w-8 p-0',
  md: 'h-10 w-10 p-0',
  lg: 'h-12 w-12 p-0',
};

function getVariantStyle(variant: ButtonVariant, appearance: ButtonAppearance): React.CSSProperties {
  if (variant === 'accent') {
    if (appearance === 'fill') {
      return { backgroundColor: 'var(--cs-button-accent-fill-default)', color: 'var(--cs-label-white)', borderColor: 'transparent' };
    }
    if (appearance === 'light') {
      return { backgroundColor: 'var(--cs-button-accent-light-default)', color: 'var(--cs-label-accent)', borderColor: 'transparent' };
    }
    if (appearance === 'outline') {
      return { backgroundColor: 'transparent', color: 'var(--cs-label-accent)', borderColor: 'var(--cs-border-accent)' };
    }
    return { backgroundColor: 'transparent', color: 'var(--cs-label-accent)', borderColor: 'transparent' };
  }
  if (variant === 'primary') {
    if (appearance === 'fill') {
      return { backgroundColor: 'var(--cs-button-primary-fill-default)', color: 'var(--cs-label-inverse)', borderColor: 'transparent' };
    }
    if (appearance === 'light') {
      return { backgroundColor: 'var(--cs-button-primary-light-default)', color: 'var(--cs-label-primary)', borderColor: 'transparent' };
    }
    if (appearance === 'outline') {
      return { backgroundColor: 'transparent', color: 'var(--cs-label-primary)', borderColor: 'var(--cs-border-primary)' };
    }
    return { backgroundColor: 'transparent', color: 'var(--cs-label-primary)', borderColor: 'transparent' };
  }
  if (variant === 'destructive') {
    if (appearance === 'fill') {
      return { backgroundColor: 'var(--cs-button-destructive-fill-default)', color: 'var(--cs-label-white)', borderColor: 'transparent' };
    }
    if (appearance === 'light') {
      return { backgroundColor: 'var(--cs-button-destructive-light-default)', color: 'var(--cs-label-error)', borderColor: 'transparent' };
    }
    if (appearance === 'outline') {
      return { backgroundColor: 'transparent', color: 'var(--cs-label-error)', borderColor: 'var(--cs-border-error)' };
    }
    return { backgroundColor: 'transparent', color: 'var(--cs-label-error)', borderColor: 'transparent' };
  }
  if (variant === 'inverse') {
    return {
      backgroundColor: appearance === 'fill' ? 'var(--cs-button-inverse-fill-default)' : 'var(--cs-button-inverse-light-default)',
      color: appearance === 'fill' ? 'var(--cs-label-black)' : 'var(--cs-label-white)',
      borderColor: appearance === 'outline' ? 'var(--cs-border-oncolor)' : 'transparent',
    };
  }
  if (variant === 'glass' || variant === 'glow' || variant === 'shiny' || variant === 'gradient') {
    return {};
  }
  if (variant === 'ghost') {
    return { backgroundColor: 'transparent', color: 'var(--cs-label-primary)', borderColor: 'transparent' };
  }
  // secondary (matches Cornerstone Figma Secondary Button: subtle white/base fill with border-1)
  if (appearance === 'fill') {
    return { backgroundColor: 'var(--cs-button-secondary-fill-default)', color: 'var(--cs-label-primary)', borderColor: 'transparent' };
  }
  if (appearance === 'subtle') {
    return { backgroundColor: 'transparent', color: 'var(--cs-label-secondary)', borderColor: 'transparent' };
  }
  return { backgroundColor: 'var(--cs-background-base)', color: 'var(--cs-label-primary)', borderColor: 'var(--cs-border-1)' };
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      appearance = variant === 'secondary' ? 'outline' : 'fill',
      size = 'md',
      shape = 'pill',
      state,
      iconOnly = false,
      leadingIcon,
      trailingIcon,
      loading = false,
      disabled,
      className,
      style,
      children,
      ...props
    },
    ref
  ) => {
    const isLoading = loading || state === 'loading';
    const isDisabled = disabled || state === 'disabled' || isLoading;
    const radiusStyle =
      shape === 'pill'
        ? 'var(--cs-radius-full)'
        : shape === 'rounded'
          ? 'var(--cs-radius-small)'
          : 'var(--cs-radius-none)';

    const useCssTokens =
      (variant === 'accent' && (appearance === 'fill' || appearance === 'light')) ||
      (variant === 'primary' && appearance === 'fill') ||
      (variant === 'secondary' && appearance === 'outline') ||
      (variant === 'destructive' && appearance === 'fill');

    return (
      <button
        ref={ref}
        type={props.type ?? 'button'}
        disabled={isDisabled}
        data-variant={variant}
        data-appearance={appearance}
        data-state={state}
        className={cn(
          'cs-btn cs-focusable inline-flex items-center justify-center font-medium border select-none whitespace-nowrap cursor-pointer transition-all duration-150',
          variant === 'secondary' && appearance === 'outline' && 'cs-btn-secondary',
          variant === 'glass' && 'cs-glass-btn',
          variant === 'glow' && 'cs-btn-glow',
          variant === 'shiny' && 'cs-btn-shiny',
          variant === 'gradient' && 'cs-btn-gradient',
          iconOnly ? iconOnlySizes[size] : sizeClasses[size],
          className
        )}
        style={{
          borderRadius: radiusStyle,
          ...(useCssTokens ? {} : getVariantStyle(variant, appearance)),
          ...style,
        }}
        {...props}
      >
        {isLoading ? (
          <span
            className="inline-block h-3.5 w-3.5 rounded-full border-2 border-current border-t-transparent animate-spin"
            aria-hidden="true"
          />
        ) : (
          leadingIcon
        )}
        {!iconOnly && children}
        {iconOnly && !leadingIcon && children}
        {!iconOnly && trailingIcon}
      </button>
    );
  }
);
Button.displayName = 'Button';

/* -------------------------------- ButtonTab -------------------------------- */
export interface ButtonTabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
  disabled?: boolean;
}

export interface ButtonTabProps {
  items: ButtonTabItem[];
  value: string;
  onChange: (id: string) => void;
  variant?: 'underline' | 'pill';
  className?: string;
}

export const ButtonTab: React.FC<ButtonTabProps> = ({
  items,
  value,
  onChange,
  variant = 'underline',
  className,
}) => {
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [ind, setInd] = useState<{ left: number; width: number; ready: boolean }>({ left: 0, width: 0, ready: false });

  useLayoutEffect(() => {
    const el = btnRefs.current[value];
    if (el) setInd({ left: el.offsetLeft, width: el.offsetWidth, ready: true });
  }, [value, items.length, variant]);

  return (
    <div
      role="tablist"
      className={cn(
        'relative inline-flex items-center gap-1',
        variant === 'underline' && 'border-b w-full',
        className
      )}
      style={{ borderColor: variant === 'underline' ? 'var(--cs-border-1)' : undefined }}
    >
      {ind.ready && variant === 'underline' && (
        <span
          aria-hidden="true"
          className="cs-glide-indicator pointer-events-none absolute bottom-0 left-0 h-0.5 rounded-full"
          style={{
            width: `${ind.width}px`,
            transform: `translateX(${ind.left}px)`,
            backgroundColor: 'var(--cs-border-accent)',
          }}
        />
      )}
      {ind.ready && variant === 'pill' && (
        <span
          aria-hidden="true"
          className="cs-glide-indicator pointer-events-none absolute top-0 bottom-0 left-0 rounded-full"
          style={{
            width: `${ind.width}px`,
            transform: `translateX(${ind.left}px)`,
            backgroundColor: 'var(--cs-layer-primary-1-default)',
          }}
        />
      )}
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            ref={(el) => {
              btnRefs.current[item.id] = el;
            }}
            role="tab"
            type="button"
            aria-selected={active}
            disabled={item.disabled}
            onClick={() => onChange(item.id)}
            className={cn(
              'cs-focusable relative z-10 inline-flex items-center gap-2 px-3.5 py-2 text-[14px] font-medium transition-colors duration-200 cursor-pointer disabled:opacity-40',
              variant === 'pill' && 'rounded-full'
            )}
            style={{
              color: active ? 'var(--cs-label-primary)' : 'var(--cs-label-secondary)',
            }}
          >
            {item.icon}
            <span>{item.label}</span>
            {item.badge !== undefined && (
              <span
                className="px-1.5 py-0.5 text-[11px] font-semibold rounded-full transition-colors duration-200"
                style={{
                  backgroundColor: active ? 'var(--cs-layer-accent-1-default)' : 'var(--cs-layer-primary-1-default)',
                  color: active ? 'var(--cs-label-accent)' : 'var(--cs-label-secondary)',
                }}
              >
                {item.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

/* -------------------------------- ButtonTile ------------------------------- */
export interface ButtonTileProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  selected?: boolean;
}

export const ButtonTile: React.FC<ButtonTileProps> = ({
  title,
  description,
  icon,
  selected = false,
  className,
  ...props
}) => {
  return (
    <button
      type="button"
      className={cn(
        'cs-focusable flex flex-col items-start text-left gap-2 p-4 border transition-all cursor-pointer disabled:opacity-45',
        className
      )}
      style={{
        borderRadius: 'var(--cs-radius-medium)',
        backgroundColor: selected ? 'var(--cs-layer-accent-1-default)' : 'var(--cs-background-base)',
        borderColor: selected ? 'var(--cs-border-accent)' : 'var(--cs-border-1)',
        color: 'var(--cs-label-primary)',
      }}
      {...props}
    >
      {icon && (
        <span
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg"
          style={{
            backgroundColor: selected ? 'var(--cs-button-accent-fill-default)' : 'var(--cs-layer-primary-1-default)',
            color: selected ? 'var(--cs-label-white)' : 'var(--cs-label-primary)',
          }}
        >
          {icon}
        </span>
      )}
      <div>
        <div className="text-[14px] font-semibold leading-[18px]">{title}</div>
        {description && (
          <div className="text-[12px] leading-[16px] mt-0.5" style={{ color: 'var(--cs-label-secondary)' }}>
            {description}
          </div>
        )}
      </div>
    </button>
  );
};

/* ------------------------------- ButtonGroup ------------------------------- */
export interface ButtonGroupProps {
  children: React.ReactNode;
  attached?: boolean;
  className?: string;
}

export const ButtonGroup: React.FC<ButtonGroupProps> = ({
  children,
  attached = false,
  className,
}) => {
  return (
    <div
      role="group"
      className={cn(
        'inline-flex items-center',
        attached
          ? '[&>button]:rounded-none [&>button:first-child]:rounded-l-full [&>button:last-child]:rounded-r-full [&>button:not(:first-child)]:-ml-px'
          : 'gap-2',
        className
      )}
    >
      {children}
    </div>
  );
};
