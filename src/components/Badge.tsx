import React from 'react';
import { X, Info, CheckCircle2, AlertTriangle, AlertCircle } from 'lucide-react';
import { cn } from '../lib/cn';

export type SemanticTone = 'gray' | 'primary' | 'blue' | 'green' | 'yellow' | 'orange' | 'red' | 'purple' | 'teal' | 'rose';

const toneMap: Record<SemanticTone, { bg: string; fg: string; dot: string; solidFg?: string; lightBorder?: string }> = {
  gray: { bg: 'var(--cs-background-1)', fg: 'var(--cs-label-primary)', dot: '#e5e5e5', solidFg: '#171717' },
  primary: { bg: 'var(--cs-background-base)', fg: 'var(--cs-label-primary)', dot: 'var(--cs-background-primary)', solidFg: 'var(--cs-label-inverse)', lightBorder: 'var(--cs-border-1)' },
  blue: { bg: 'var(--cs-utility-blue-background)', fg: 'var(--cs-utility-blue-label)', dot: 'var(--cs-button-accent-fill-default)' },
  green: { bg: 'var(--cs-utility-green-background)', fg: 'var(--cs-utility-green-label)', dot: 'var(--cs-utility-green-color)' },
  yellow: { bg: 'var(--cs-utility-yellow-background)', fg: 'var(--cs-utility-yellow-label)', dot: 'var(--cs-utility-yellow-color)', solidFg: '#171717' },
  orange: { bg: 'var(--cs-utility-orange-background)', fg: 'var(--cs-utility-orange-label)', dot: 'var(--cs-utility-orange-color)' },
  red: { bg: 'var(--cs-utility-red-background)', fg: 'var(--cs-utility-red-label)', dot: 'var(--cs-utility-red-color)' },
  purple: { bg: 'var(--cs-utility-purple-background)', fg: 'var(--cs-utility-purple-label)', dot: 'var(--cs-utility-purple-color)' },
  teal: { bg: 'var(--cs-utility-teal-background)', fg: 'var(--cs-utility-teal-label)', dot: 'var(--cs-utility-teal-color)' },
  rose: { bg: 'var(--cs-utility-rose-background)', fg: 'var(--cs-utility-rose-label)', dot: 'var(--cs-utility-rose-color)' },
};

/* ---------------------------------- Badge ---------------------------------- */
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: SemanticTone;
  appearance?: 'light' | 'solid' | 'outline' | 'glass';
  size?: 'sm' | 'md' | 'lg';
  dot?: boolean;
  disabled?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  tone = 'gray',
  appearance = 'light',
  size = 'md',
  dot = false,
  disabled = false,
  className,
  style,
  children,
  ...props
}) => {
  const t = toneMap[tone];
  const sizeCls =
    size === 'sm'
      ? 'px-2.5 py-0.5 text-[11px] leading-[15px]'
      : size === 'lg'
        ? 'px-3.5 py-1 text-[13.5px] leading-[18px]'
        : 'px-3 py-0.5 text-[12px] leading-[16px]';

  const surface: React.CSSProperties =
    disabled
      ? appearance === 'outline'
        ? { backgroundColor: 'transparent', color: 'var(--cs-label-disabled)', borderColor: 'var(--cs-border-disabled)' }
        : { backgroundColor: 'var(--cs-layer-primary-1-default)', color: 'var(--cs-label-disabled)', borderColor: 'transparent' }
      : appearance === 'glass'
        ? {}
        : appearance === 'solid'
          ? { backgroundColor: t.dot, color: t.solidFg ?? 'var(--cs-label-white)', borderColor: 'transparent' }
          : appearance === 'outline'
            ? { backgroundColor: 'transparent', color: t.fg, borderColor: tone === 'gray' ? 'var(--cs-border-3)' : t.dot }
            : { backgroundColor: t.bg, color: t.fg, borderColor: t.lightBorder ?? 'transparent' };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 font-medium whitespace-nowrap border',
        appearance === 'glass' && !disabled && 'cs-glass-badge',
        sizeCls,
        className
      )}
      style={{
        borderRadius: 'var(--cs-radius-full)',
        ...surface,
        ...style,
      }}
      {...props}
    >
      {dot && (
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: appearance === 'solid' ? 'currentColor' : t.dot }}
        />
      )}
      {children}
    </span>
  );
};

/* ----------------------------------- Tag ----------------------------------- */
export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: SemanticTone;
  appearance?: 'light' | 'solid' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  count?: number | string;
  removable?: boolean;
  disabled?: boolean;
  onRemove?: () => void;
  icon?: React.ReactNode;
}

export const Tag: React.FC<TagProps> = ({
  tone = 'gray',
  appearance = 'light',
  size = 'md',
  count,
  removable = false,
  disabled = false,
  onRemove,
  icon,
  className,
  children,
  ...props
}) => {
  const t = toneMap[tone];
  const sizeCls =
    size === 'sm' ? 'px-2.5 py-0.5 text-[11px]' : size === 'lg' ? 'px-3.5 py-1.5 text-[13px]' : 'px-3 py-1 text-[12px]';

  const surface: React.CSSProperties = disabled
    ? { backgroundColor: 'var(--cs-background-1)', color: 'var(--cs-label-disabled)', borderColor: 'var(--cs-border-disabled)' }
    : appearance === 'solid'
      ? { backgroundColor: t.dot, color: t.solidFg ?? 'var(--cs-label-white)', borderColor: 'transparent' }
      : appearance === 'outline'
        ? { backgroundColor: 'transparent', color: t.fg, borderColor: t.dot }
        : { backgroundColor: t.bg, color: t.fg, borderColor: 'transparent' };

  return (
    <span
      className={cn('inline-flex items-center gap-1.5 font-medium border transition-all', sizeCls, className)}
      style={{
        borderRadius: 'var(--cs-radius-full)',
        ...surface,
      }}
      {...props}
    >
      {icon}
      <span>{children}</span>
      {count !== undefined && (
        <span
          className="px-1.5 py-0.2 rounded-full text-[10px] font-bold tabular-nums"
          style={{
            backgroundColor: appearance === 'solid' ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.08)',
            color: 'inherit',
          }}
        >
          {count}
        </span>
      )}
      {removable && !disabled && (
        <button
          type="button"
          onClick={onRemove}
          aria-label="Remove tag"
          className="inline-flex items-center justify-center h-4 w-4 rounded-full hover:bg-black/10 transition-colors cursor-pointer"
        >
          <X className="h-3 w-3" />
        </button>
      )}
    </span>
  );
};

/* -------------------------------- Shortcut --------------------------------- */
export interface ShortcutProps {
  keys: string[];
  className?: string;
}

export const Shortcut: React.FC<ShortcutProps> = ({ keys, className }) => {
  return (
    <span className={cn('inline-flex items-center gap-1', className)}>
      {keys.map((k, idx) => (
        <kbd
          key={`${k}-${idx}`}
          className="inline-flex min-w-[22px] h-[22px] items-center justify-center px-1.5 text-[11px] font-medium border"
          style={{
            fontFamily: 'var(--cs-font-mono)',
            borderRadius: 'var(--cs-radius-xsmall)',
            backgroundColor: 'var(--cs-background-1)',
            borderColor: 'var(--cs-border-1)',
            color: 'var(--cs-label-secondary)',
            boxShadow: 'var(--cs-shadow-xs)',
          }}
        >
          {k}
        </kbd>
      ))}
    </span>
  );
};

/* -------------------------------- InfoLabel -------------------------------- */
export type InfoLabelSize = 'xs' | 'sm' | 'md' | 'lg';

export interface InfoLabelProps {
  label: string;
  hint?: string;
  size?: InfoLabelSize;
  required?: boolean;
  /** Forces the Help tooltip open (matches Figma Help Active=True) */
  active?: boolean;
  className?: string;
}

const infoLabelSizes: Record<InfoLabelSize, string> = {
  xs: 'text-[11px] leading-[15px]',
  sm: 'text-[12px] leading-[16px]',
  md: 'text-[14px] leading-[18px]',
  lg: 'text-[16px] leading-[21px]',
};

export const InfoLabel: React.FC<InfoLabelProps> = ({
  label,
  hint,
  size = 'md',
  required,
  active = false,
  className,
}) => {
  const [open, setOpen] = React.useState(active);
  const showTip = active || open;

  return (
    <span
      className={cn('inline-flex items-center gap-1.5 font-normal', infoLabelSizes[size], className)}
      style={{ color: 'var(--cs-label-secondary)' }}
    >
      <span>
        {label}
        {required && <span style={{ color: 'var(--cs-label-error)' }}> *</span>}
      </span>
      {hint && (
        <span
          className="relative inline-flex items-center"
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
        >
          <button
            type="button"
            aria-label={hint}
            onClick={() => setOpen((o) => !o)}
            className="cs-focusable h-4 w-4 rounded-full inline-flex items-center justify-center text-[10px] font-bold text-white cursor-pointer transition-colors duration-150"
            style={{
              backgroundColor: showTip ? 'var(--cs-layer-primary-5-default)' : 'var(--cs-layer-primary-3-default)',
            }}
          >
            ?
          </button>
          {showTip && (
            <span
              role="tooltip"
              className="cs-animate-pop pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 text-[12px] font-medium whitespace-nowrap z-50"
              style={{
                backgroundColor: 'var(--cs-background-primary)',
                color: 'var(--cs-label-inverse)',
                borderRadius: 'var(--cs-radius-small)',
                boxShadow: 'var(--cs-shadow-md)',
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  width: '8px',
                  height: '8px',
                  bottom: '-4px',
                  left: '50%',
                  marginLeft: '-4px',
                  transform: 'rotate(45deg)',
                  backgroundColor: 'var(--cs-background-primary)',
                  borderRadius: '1px',
                }}
              />
              <span className="relative z-10">{hint}</span>
            </span>
          )}
        </span>
      )}
    </span>
  );
};

/* ------------------------------ InlineMessage ------------------------------ */
export interface InlineMessageProps {
  tone?: 'info' | 'success' | 'warning' | 'error';
  title?: string;
  children: React.ReactNode;
  className?: string;
}

const msgConfig = {
  info: { tone: 'blue' as SemanticTone, Icon: Info },
  success: { tone: 'green' as SemanticTone, Icon: CheckCircle2 },
  warning: { tone: 'yellow' as SemanticTone, Icon: AlertTriangle },
  error: { tone: 'red' as SemanticTone, Icon: AlertCircle },
};

export const InlineMessage: React.FC<InlineMessageProps> = ({
  tone = 'info',
  title,
  children,
  className,
}) => {
  const { tone: tKey, Icon } = msgConfig[tone];
  const t = toneMap[tKey];
  return (
    <div
      role="status"
      className={cn('flex items-start gap-2.5 px-3.5 py-2.5 text-[13px] border', className)}
      style={{
        borderRadius: 'var(--cs-radius-medium)',
        backgroundColor: t.bg,
        color: t.fg,
        borderColor: 'var(--cs-border-1)',
      }}
    >
      <Icon className="h-4 w-4 shrink-0 mt-0.5" style={{ color: t.dot }} />
      <div className="leading-[18px]">
        {title && <div className="font-semibold mb-0.5">{title}</div>}
        <div>{children}</div>
      </div>
    </div>
  );
};

/* ---------------------------------- Link ----------------------------------- */
export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'accent' | 'primary' | 'subtle';
  underline?: 'always' | 'hover' | 'none';
}

export const Link: React.FC<LinkProps> = ({
  variant = 'accent',
  underline = 'hover',
  className,
  style,
  children,
  ...props
}) => {
  const color =
    variant === 'accent'
      ? 'var(--cs-label-accent)'
      : variant === 'primary'
        ? 'var(--cs-label-primary)'
        : 'var(--cs-label-secondary)';
  return (
    <a
      className={cn(
        'cs-focusable inline-flex items-center gap-1 font-medium transition-opacity hover:opacity-80',
        underline === 'always' && 'underline underline-offset-2',
        underline === 'hover' && 'hover:underline underline-offset-2',
        className
      )}
      style={{ color, ...style }}
      {...props}
    >
      {children}
    </a>
  );
};
