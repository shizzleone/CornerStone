import React, { useEffect, useRef, useState } from 'react';
import { X, CheckCircle2, AlertCircle, Info, AlertTriangle } from 'lucide-react';
import { cn } from '../lib/cn';

/* ----------------------------- DimmingOverlay ------------------------------ */
export interface DimmingOverlayProps {
  open: boolean;
  onClick?: () => void;
  blur?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export const DimmingOverlay: React.FC<DimmingOverlayProps> = ({
  open,
  onClick,
  blur = true,
  className,
  children,
}) => {
  useEffect(() => {
    if (!open || !onClick) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClick();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClick]);

  if (!open) return null;
  return (
    <div
      onClick={onClick}
      className={cn('cs-animate-fade fixed inset-0 z-50 flex items-center justify-center p-4', className)}
      style={{
        backgroundColor: 'var(--cs-miscellaneous-others-overlay)',
        backdropFilter: blur ? 'blur(var(--cs-blur-xs))' : undefined,
      }}
    >
      {children}
    </div>
  );
};

/* --------------------------------- Dialog ---------------------------------- */
export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  footer?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

export const Dialog: React.FC<DialogProps> = ({
  open,
  onClose,
  title,
  description,
  footer,
  children,
  className,
}) => {
  if (!open) return null;
  return (
    <DimmingOverlay open={open} onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className={cn('cs-animate-modal cs-glass-adapt w-full max-w-md border p-6', className)}
        style={{
          backgroundColor: 'var(--cs-background-base)',
          borderColor: 'var(--cs-border-1)',
          borderRadius: 'var(--cs-radius-large)',
          boxShadow: 'var(--cs-shadow-xl)',
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-[18px] font-semibold leading-[23px]" style={{ color: 'var(--cs-label-primary)' }}>
              {title}
            </h2>
            {description && (
              <p className="text-[13px] mt-1 leading-[18px]" style={{ color: 'var(--cs-label-secondary)' }}>
                {description}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="cs-focusable h-8 w-8 rounded-full flex items-center justify-center cursor-pointer hover:bg-[var(--cs-layer-primary-1-default)]"
            style={{ color: 'var(--cs-label-secondary)' }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        {children && <div className="mt-4">{children}</div>}
        {footer && <div className="mt-6 flex items-center justify-end gap-2">{footer}</div>}
      </div>
    </DimmingOverlay>
  );
};

/* --------------------------------- Popover --------------------------------- */
export type PopoverAlignment =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'center-left'
  | 'center-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

export type PopoverVariant = 'default' | 'inverse' | 'glass';

const popoverBeak = (
  alignment: PopoverAlignment,
  variant: PopoverVariant = 'default'
): React.CSSProperties => {
  const bg =
    variant === 'inverse'
      ? 'var(--cs-background-primary)'
      : variant === 'glass'
        ? 'var(--cs-glass-regular-bg)'
        : 'var(--cs-background-1)';
  const bdr = variant === 'default' ? '1px solid var(--cs-border-1)' : undefined;
  const base: React.CSSProperties = {
    position: 'absolute',
    width: '10px',
    height: '10px',
    backgroundColor: bg,
    transform: 'rotate(45deg)',
    borderRadius: '2px',
  };
  switch (alignment) {
    case 'top-left': return { ...base, top: '-5px', left: '20px', borderTop: bdr, borderLeft: bdr };
    case 'top-center': return { ...base, top: '-5px', left: '50%', marginLeft: '-5px', borderTop: bdr, borderLeft: bdr };
    case 'top-right': return { ...base, top: '-5px', right: '20px', borderTop: bdr, borderLeft: bdr };
    case 'center-left': return { ...base, left: '-5px', top: '50%', marginTop: '-5px', borderBottom: bdr, borderLeft: bdr };
    case 'center-right': return { ...base, right: '-5px', top: '50%', marginTop: '-5px', borderTop: bdr, borderRight: bdr };
    case 'bottom-left': return { ...base, bottom: '-5px', left: '20px', borderBottom: bdr, borderRight: bdr };
    case 'bottom-center': return { ...base, bottom: '-5px', left: '50%', marginLeft: '-5px', borderBottom: bdr, borderRight: bdr };
    case 'bottom-right': return { ...base, bottom: '-5px', right: '20px', borderBottom: bdr, borderRight: bdr };
  }
};

export interface PopoverCardProps {
  title?: string;
  description?: string;
  alignment?: PopoverAlignment;
  variant?: PopoverVariant;
  primaryLabel?: string;
  secondaryLabel?: string;
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
  onClose?: () => void;
  children?: React.ReactNode;
  className?: string;
}

export const PopoverCard: React.FC<PopoverCardProps> = ({
  title = 'Title here',
  description = 'Description',
  alignment = 'top-center',
  variant = 'default',
  primaryLabel = 'Button',
  secondaryLabel = 'Button',
  onPrimaryClick,
  onSecondaryClick,
  onClose,
  children,
  className,
}) => {
  const isInverse = variant === 'inverse';
  const isGlass = variant === 'glass';

  const cardSurface: React.CSSProperties = isGlass
    ? {
        borderRadius: 'var(--cs-radius-large)',
      }
    : isInverse
      ? {
          backgroundColor: 'var(--cs-background-primary)',
          color: 'var(--cs-label-inverse)',
          borderColor: 'transparent',
          borderRadius: 'var(--cs-radius-large)',
          boxShadow: 'var(--cs-shadow-xl)',
        }
      : {
          backgroundColor: 'var(--cs-background-1)',
          color: 'var(--cs-label-primary)',
          borderColor: 'var(--cs-border-1)',
          borderRadius: 'var(--cs-radius-large)',
          boxShadow: 'var(--cs-shadow-xl)',
        };

  const titleColor = isGlass
    ? 'var(--cs-glass-fg)'
    : isInverse
      ? 'var(--cs-label-inverse)'
      : 'var(--cs-label-primary)';

  const descColor = isGlass
    ? 'var(--cs-glass-fg-muted)'
    : isInverse
      ? 'var(--cs-label-inverse)'
      : 'var(--cs-label-secondary)';

  const secondaryStyle: React.CSSProperties = isGlass
    ? {
        backgroundColor: 'var(--cs-glass-btn-bg)',
        color: 'var(--cs-glass-fg)',
        border: '1px solid var(--cs-glass-btn-border)',
        borderRadius: 'var(--cs-radius-small)',
      }
    : isInverse
      ? {
          backgroundColor: 'color-mix(in srgb, var(--cs-label-inverse) 14%, transparent)',
          color: 'var(--cs-label-inverse)',
          borderRadius: 'var(--cs-radius-small)',
        }
      : {
          backgroundColor: 'var(--cs-layer-primary-1-default)',
          color: 'var(--cs-label-primary)',
          border: '1px solid var(--cs-border-1)',
          borderRadius: 'var(--cs-radius-small)',
        };

  return (
    <div
      className={cn(
        'relative w-[240px] p-4 flex flex-col gap-3 border',
        isGlass ? 'cs-glass-regular' : !isInverse && 'cs-glass-adapt',
        className
      )}
      style={cardSurface}
    >
      <span aria-hidden="true" style={popoverBeak(alignment, variant)} />
      <div className="relative z-10 flex items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="text-[14px] font-semibold leading-[18px]" style={{ color: titleColor }}>
            {title}
          </div>
          {description && (
            <div
              className="text-[12px] leading-[16px]"
              style={{ color: descColor, opacity: isInverse ? 0.72 : 1 }}
            >
              {description}
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close popover"
          className="h-6 w-6 rounded-full inline-flex items-center justify-center cursor-pointer opacity-70 hover:opacity-100 transition-opacity"
          style={{ color: titleColor }}
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
      {children && <div className="relative z-10">{children}</div>}
      {(primaryLabel || secondaryLabel) && (
        <div className="relative z-10 flex items-center gap-2 pt-0.5">
          {primaryLabel && (
            <button
              type="button"
              onClick={onPrimaryClick}
              className="cs-focusable h-8 px-3.5 text-[12px] font-medium cursor-pointer transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--cs-button-accent-fill-default)',
                color: 'var(--cs-label-white)',
                borderRadius: 'var(--cs-radius-small)',
              }}
            >
              {primaryLabel}
            </button>
          )}
          {secondaryLabel && (
            <button
              type="button"
              onClick={onSecondaryClick ?? onClose}
              className="cs-focusable h-8 px-3.5 text-[12px] font-medium cursor-pointer transition-opacity hover:opacity-85"
              style={secondaryStyle}
            >
              {secondaryLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export interface PopoverProps {
  trigger: React.ReactNode;
  content?: React.ReactNode;
  title?: string;
  description?: string;
  alignment?: PopoverAlignment;
  variant?: PopoverVariant;
  align?: 'left' | 'right';
  primaryLabel?: string;
  secondaryLabel?: string;
  onPrimaryClick?: () => void;
  className?: string;
}

export const Popover: React.FC<PopoverProps> = ({
  trigger,
  content,
  title = 'Title here',
  description = 'Description',
  alignment,
  variant = 'default',
  align = 'left',
  primaryLabel = 'Button',
  secondaryLabel = 'Button',
  onPrimaryClick,
  className,
}) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const resolvedAlign: PopoverAlignment = alignment ?? (align === 'right' ? 'top-right' : 'top-left');

  return (
    <div ref={ref} className={cn('relative inline-block', className)}>
      <div onClick={() => setOpen((o) => !o)}>{trigger}</div>
      {open && (
        <div
          className={cn(
            'cs-animate-pop absolute top-full z-40 mt-3',
            align === 'right' ? 'right-0' : 'left-0'
          )}
        >
          <PopoverCard
            title={title}
            description={description}
            alignment={resolvedAlign}
            variant={variant}
            primaryLabel={primaryLabel}
            secondaryLabel={secondaryLabel}
            onPrimaryClick={() => {
              onPrimaryClick?.();
              setOpen(false);
            }}
            onClose={() => setOpen(false)}
          >
            {content}
          </PopoverCard>
        </div>
      )}
    </div>
  );
};

/* --------------------------------- Tooltip --------------------------------- */
export type TooltipAlignment =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'left-center'
  | 'center'
  | 'right-center'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

export interface TooltipProps {
  content: string;
  alignment?: TooltipAlignment;
  alwaysVisible?: boolean;
  children?: React.ReactNode;
  className?: string;
}

const beakStyle = (alignment: TooltipAlignment): React.CSSProperties | null => {
  const base: React.CSSProperties = {
    position: 'absolute',
    width: '8px',
    height: '8px',
    backgroundColor: 'var(--cs-background-primary)',
    transform: 'rotate(45deg)',
    borderRadius: '1px',
  };
  switch (alignment) {
    case 'top-left':
      return { ...base, top: '-4px', left: '14px' };
    case 'top-center':
      return { ...base, top: '-4px', left: '50%', marginLeft: '-4px' };
    case 'top-right':
      return { ...base, top: '-4px', right: '14px' };
    case 'bottom-left':
      return { ...base, bottom: '-4px', left: '14px' };
    case 'bottom-center':
      return { ...base, bottom: '-4px', left: '50%', marginLeft: '-4px' };
    case 'bottom-right':
      return { ...base, bottom: '-4px', right: '14px' };
    case 'left-center':
      return { ...base, left: '-4px', top: '50%', marginTop: '-4px' };
    case 'right-center':
      return { ...base, right: '-4px', top: '50%', marginTop: '-4px' };
    case 'center':
    default:
      return null;
  }
};

export const TooltipBubble: React.FC<{ content: string; alignment?: TooltipAlignment; className?: string }> = ({
  content,
  alignment = 'bottom-center',
  className,
}) => {
  const beak = beakStyle(alignment);
  return (
    <span
      role="tooltip"
      className={cn('relative inline-flex items-center px-3 py-1.5 text-[13px] font-medium whitespace-nowrap', className)}
      style={{
        backgroundColor: 'var(--cs-background-primary)',
        color: 'var(--cs-label-inverse)',
        borderRadius: 'var(--cs-radius-small)',
        boxShadow: 'var(--cs-shadow-md)',
      }}
    >
      {beak && <span aria-hidden="true" style={beak} />}
      <span className="relative z-10">{content}</span>
    </span>
  );
};

export const Tooltip: React.FC<TooltipProps> = ({
  content,
  alignment = 'bottom-center',
  alwaysVisible = false,
  children,
  className,
}) => {
  const [visible, setVisible] = useState(alwaysVisible);
  if (!children) {
    return <TooltipBubble content={content} alignment={alignment} className={className} />;
  }
  const show = alwaysVisible || visible;
  return (
    <span
      className={cn('relative inline-flex', className)}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      {children}
      {show && (
        <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 z-50">
          <TooltipBubble content={content} alignment={alignment} />
        </span>
      )}
    </span>
  );
};

/* ------------------------------- ProgressBar ------------------------------- */
export interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  tone?: 'accent' | 'green' | 'yellow' | 'red';
  showPercent?: boolean;
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  label,
  tone = 'accent',
  showPercent = false,
  className,
}) => {
  const pct = Math.min(100, Math.max(0, Math.round((value / max) * 100)));
  const fill =
    tone === 'green'
      ? 'var(--cs-utility-green-color)'
      : tone === 'yellow'
        ? 'var(--cs-utility-yellow-color)'
        : tone === 'red'
          ? 'var(--cs-utility-red-color)'
          : 'var(--cs-button-accent-fill-default)';
  return (
    <div className={cn('flex flex-col gap-1.5 w-full', className)}>
      {(label || showPercent) && (
        <div className="flex items-center justify-between text-[12px]">
          <span className="font-medium" style={{ color: 'var(--cs-label-primary)' }}>
            {label}
          </span>
          {showPercent && (
            <span className="tabular-nums" style={{ color: 'var(--cs-label-secondary)' }}>
              {pct}%
            </span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-2 w-full rounded-full overflow-hidden"
        style={{ backgroundColor: 'var(--cs-layer-primary-1-default)' }}
      >
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${pct}%`, backgroundColor: fill }}
        />
      </div>
    </div>
  );
};

/* ---------------------------- ProgressIndicator ---------------------------- */
export interface ProgressStepItem {
  id: string;
  title: string;
  subtitle?: string;
  state: 'done' | 'active' | 'inactive';
}

export interface ProgressIndicatorProps {
  /** Multi-step Figma Progress Indicator */
  steps?: ProgressStepItem[];
  layout?: 'horizontal' | 'vertical';
  onStepClick?: (id: string) => void;
  /** Circular spinner fallback (used internally by Toast loading state) */
  size?: number;
  value?: number;
  className?: string;
}

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  steps,
  layout = 'horizontal',
  onStepClick,
  size = 28,
  value,
  className,
}) => {
  if (steps && steps.length > 0) {
    return (
      <div
        className={cn(
          'flex',
          layout === 'vertical' ? 'flex-col gap-0' : 'flex-row items-start w-full',
          className
        )}
      >
        {steps.map((step, idx) => {
          const isLast = idx === steps.length - 1;
          const isDone = step.state === 'done';
          const isActive = step.state === 'active';
          const lineColor = isDone || isActive ? 'var(--cs-button-accent-fill-default)' : 'var(--cs-border-1)';

          const dot = isDone ? (
            <span
              className="h-6 w-6 rounded-full inline-flex items-center justify-center shrink-0 text-white"
              style={{ backgroundColor: 'var(--cs-button-accent-fill-default)' }}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
            </span>
          ) : isActive ? (
            <span
              className="h-6 w-6 rounded-full inline-flex items-center justify-center shrink-0 border-2"
              style={{ borderColor: 'var(--cs-button-accent-fill-default)', backgroundColor: 'var(--cs-background-base)' }}
            >
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: 'var(--cs-button-accent-fill-default)' }} />
            </span>
          ) : (
            <span
              className="h-6 w-6 rounded-full inline-flex items-center justify-center shrink-0 border-2"
              style={{ borderColor: 'var(--cs-border-2)', backgroundColor: 'var(--cs-background-base)' }}
            >
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--cs-border-2)' }} />
            </span>
          );

          if (layout === 'vertical') {
            return (
              <div key={step.id} className="flex items-start gap-3">
                <div className="flex flex-col items-center">
                  <button
                    type="button"
                    onClick={() => onStepClick?.(step.id)}
                    className="cs-focusable rounded-full cursor-pointer"
                  >
                    {dot}
                  </button>
                  {!isLast && (
                    <span className="w-0.5 h-8 my-1 rounded-full transition-colors" style={{ backgroundColor: lineColor }} />
                  )}
                </div>
                <div className="pb-5">
                  <div
                    className="text-[14px] font-semibold leading-[18px]"
                    style={{ color: step.state === 'inactive' ? 'var(--cs-label-tertiary)' : 'var(--cs-label-primary)' }}
                  >
                    {step.title}
                  </div>
                  {step.subtitle && (
                    <div
                      className="text-[12px] mt-0.5"
                      style={{ color: step.state === 'inactive' ? 'var(--cs-label-tertiary)' : 'var(--cs-label-secondary)' }}
                    >
                      {step.subtitle}
                    </div>
                  )}
                </div>
              </div>
            );
          }

          return (
            <div key={step.id} className={cn('flex items-start', !isLast && 'flex-1')}>
              <button
                type="button"
                onClick={() => onStepClick?.(step.id)}
                className="cs-focusable flex flex-col items-center text-center gap-1.5 cursor-pointer shrink-0"
              >
                {dot}
                <div>
                  <div
                    className="text-[13px] font-semibold leading-[17px] whitespace-nowrap"
                    style={{ color: step.state === 'inactive' ? 'var(--cs-label-tertiary)' : 'var(--cs-label-primary)' }}
                  >
                    {step.title}
                  </div>
                  {step.subtitle && (
                    <div
                      className="text-[11px] mt-0.5"
                      style={{ color: step.state === 'inactive' ? 'var(--cs-label-tertiary)' : 'var(--cs-label-secondary)' }}
                    >
                      {step.subtitle}
                    </div>
                  )}
                </div>
              </button>
              {!isLast && (
                <div
                  className="h-0.5 flex-1 mx-3 mt-3 rounded-full transition-colors"
                  style={{ backgroundColor: isDone ? 'var(--cs-button-accent-fill-default)' : 'var(--cs-border-1)' }}
                />
              )}
            </div>
          );
        })}
      </div>
    );
  }

  const stroke = 3;
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const determinate = value !== undefined;
  const offset = determinate ? circ - (Math.min(100, Math.max(0, value)) / 100) * circ : circ * 0.72;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={cn(!determinate && 'animate-spin', className)}
      aria-label="Progress indicator"
    >
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--cs-layer-primary-2-default)" strokeWidth={stroke} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="var(--cs-button-accent-fill-default)"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={offset}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
    </svg>
  );
};

/* ---------------------------------- Toast ---------------------------------- */
export type ToastState =
  | 'default'
  | 'information'
  | 'error'
  | 'warning'
  | 'success'
  | 'loading'
  | 'inverse'
  | 'avatar';

export interface ToastProps {
  title: string;
  description?: string;
  /** Matches all 8 Figma Toast states */
  state?: ToastState;
  /** Backward-compatible alias */
  tone?: 'info' | 'success' | 'warning' | 'error';
  avatarSrc?: string;
  onDismiss?: () => void;
  action?: React.ReactNode;
  className?: string;
}

export const Toast: React.FC<ToastProps> = ({
  title,
  description,
  state,
  tone,
  avatarSrc = './images/avatar-maya.jpg',
  onDismiss,
  action,
  className,
}) => {
  const resolved: ToastState =
    state ??
    (tone === 'success'
      ? 'success'
      : tone === 'error'
        ? 'error'
        : tone === 'warning'
          ? 'warning'
          : tone === 'info'
            ? 'information'
            : 'default');

  const isInverse = resolved === 'inverse';

  const renderLeading = () => {
    if (resolved === 'avatar') {
      return (
        <img
          src={avatarSrc}
          alt=""
          className="h-6 w-6 rounded-full object-cover shrink-0 mt-0.5 border"
          style={{ borderColor: 'var(--cs-border-1)' }}
        />
      );
    }
    if (resolved === 'loading') {
      return <ProgressIndicator size={20} className="shrink-0 mt-0.5" />;
    }
    if (resolved === 'information') {
      return <Info className="h-5 w-5 shrink-0 mt-0.5" style={{ color: 'var(--cs-label-secondary)' }} />;
    }
    if (resolved === 'error') {
      return (
        <span
          className="h-5 w-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-white text-[12px] font-bold"
          style={{ backgroundColor: 'var(--cs-utility-red-color)' }}
        >
          !
        </span>
      );
    }
    if (resolved === 'warning') {
      return <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5 fill-current" style={{ color: 'var(--cs-utility-orange-color)' }} />;
    }
    if (resolved === 'success') {
      return (
        <span
          className="h-5 w-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-white"
          style={{ backgroundColor: 'var(--cs-utility-green-color)' }}
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
        </span>
      );
    }
    // default & inverse: Figma electric blue checkmark circle
    return (
      <span
        className="h-5 w-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-white"
        style={{ backgroundColor: 'var(--cs-button-accent-fill-default)' }}
      >
        <CheckCircle2 className="h-3.5 w-3.5" />
      </span>
    );
  };

  return (
    <div
      role="status"
      className={cn('flex items-start gap-3 border px-4 py-3.5 min-w-[280px] max-w-md w-full', !isInverse && 'cs-glass-adapt', className)}
      style={{
        backgroundColor: isInverse ? 'var(--cs-background-primary)' : 'var(--cs-background-base)',
        borderColor: isInverse ? 'transparent' : 'var(--cs-border-1)',
        borderRadius: 'var(--cs-radius-medium)',
        boxShadow: 'var(--cs-shadow-lg)',
      }}
    >
      {renderLeading()}
      <div className="flex-1 min-w-0">
        <div
          className="text-[14px] font-semibold leading-[19px]"
          style={{ color: isInverse ? 'var(--cs-label-inverse)' : 'var(--cs-label-primary)' }}
        >
          {title}
        </div>
        {description && (
          <div
            className="text-[13px] mt-0.5 leading-[18px]"
            style={{
              color: isInverse ? 'var(--cs-label-inverse)' : 'var(--cs-label-secondary)',
              opacity: isInverse ? 0.72 : 1,
            }}
          >
            {description}
          </div>
        )}
        {action && <div className="mt-2">{action}</div>}
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="cursor-pointer opacity-60 hover:opacity-100 mt-0.5"
          style={{ color: isInverse ? 'var(--cs-label-inverse)' : 'var(--cs-label-secondary)' }}
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};
