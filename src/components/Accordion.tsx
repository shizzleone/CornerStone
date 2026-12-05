import React, { useLayoutEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { cn } from '../lib/cn';

/* -------------------------------- Accordion -------------------------------- */
export interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  multiple?: boolean;
  defaultOpen?: string[];
  variant?: 'subtle' | 'line' | 'fill' | 'onColor';
  size?: 'sm' | 'md' | 'lg';
  chevronPosition?: 'left' | 'right';
  className?: string;
}

export const Accordion: React.FC<AccordionProps> = ({
  items,
  multiple = false,
  defaultOpen = [],
  variant = 'line',
  size = 'md',
  chevronPosition = 'right',
  className,
}) => {
  const [openIds, setOpenIds] = useState<string[]>(defaultOpen);

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      return multiple ? [...prev, id] : [id];
    });
  };

  const titleCls =
    size === 'sm'
      ? 'text-[13px] py-2.5'
      : size === 'lg'
        ? 'text-[16px] py-4'
        : 'text-[14.5px] py-3.5';

  const bodyCls =
    size === 'sm'
      ? 'text-[12.5px] leading-[18px] pb-3'
      : size === 'lg'
        ? 'text-[14.5px] leading-[22px] pb-5'
        : 'text-[13.5px] leading-[20px] pb-4';

  const isOnColor = variant === 'onColor';
  const isFill = variant === 'fill';
  const isLine = variant === 'line';

  return (
    <div
      className={cn(
        'w-full',
        isFill || isOnColor ? 'space-y-2' : '',
        isOnColor && 'p-4 rounded-2xl bg-[#141414]',
        className
      )}
    >
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div
            key={item.id}
            className={cn(
              'transition-colors duration-200',
              isLine && 'border-b first:border-t',
              isFill && 'rounded-xl',
              isOnColor && 'rounded-lg',
              variant === 'subtle' && 'rounded-lg'
            )}
            style={{
              borderColor: isLine ? 'var(--cs-border-1)' : undefined,
              backgroundColor: isOnColor
                ? isOpen
                  ? 'var(--cs-background-base)'
                  : undefined
                : isFill
                  ? isOpen
                    ? 'var(--cs-background-1)'
                    : undefined
                  : undefined,
            }}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => toggle(item.id)}
              className={cn(
                'cs-focusable flex w-full items-center gap-2.5 px-3.5 text-left font-medium cursor-pointer transition-colors duration-150 rounded-lg',
                chevronPosition === 'right' ? 'justify-between' : 'justify-start',
                !isOnColor && !isOpen && 'hover:bg-[var(--cs-layer-primary-1-default)]',
                isOnColor && !isOpen && 'text-[var(--cs-label-white)] hover:bg-white/15',
                isOnColor && isOpen && 'text-[var(--cs-label-primary)]',
                !isOnColor && 'text-[var(--cs-label-primary)]',
                titleCls
              )}
            >
              {chevronPosition === 'left' && (
                <ChevronDown
                  className={cn('h-4 w-4 shrink-0 transition-transform duration-200', isOpen && 'rotate-180')}
                  style={{ opacity: 0.7 }}
                />
              )}
              <span className="flex-1">{item.title}</span>
              {chevronPosition === 'right' && (
                <ChevronDown
                  className={cn('h-4 w-4 shrink-0 transition-transform duration-200', isOpen && 'rotate-180')}
                  style={{ opacity: 0.7 }}
                />
              )}
            </button>
            <div className="cs-accordion-grid" data-open={isOpen ? 'true' : 'false'}>
              <div className="cs-accordion-inner">
                <div
                  className={cn('px-3.5', chevronPosition === 'left' && 'pl-10', bodyCls)}
                  style={{
                    color: 'var(--cs-label-secondary)',
                  }}
                >
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/* ------------------------------- Breadcrumb -------------------------------- */
export interface BreadcrumbItem {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  separator?: 'slash' | 'chevron';
  className?: string;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({
  items,
  separator = 'slash',
  className,
}) => {
  return (
    <nav aria-label="Breadcrumb" className={cn('flex items-center gap-2 text-[14px]', className)}>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${index}`}>
            {index > 0 && (
              <span style={{ color: 'var(--cs-label-tertiary)' }} aria-hidden="true">
                {separator === 'slash' ? '/' : <ChevronRight className="h-3.5 w-3.5" />}
              </span>
            )}
            {isLast ? (
              <span className="font-medium" style={{ color: 'var(--cs-label-primary)' }}>
                {item.label}
              </span>
            ) : (
              <button
                type="button"
                onClick={item.onClick}
                className="cs-focusable hover:underline cursor-pointer"
                style={{ color: 'var(--cs-label-secondary)' }}
              >
                {item.label}
              </button>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

/* --------------------------------- Toolbar --------------------------------- */
export type ToolbarType = 'accent' | 'primary' | 'secondary';
export type ToolbarVariant = 'light' | 'fill' | 'outline' | 'hazy';

export interface ToolbarItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

export interface ToolbarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  items?: ToolbarItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  type?: ToolbarType;
  variant?: ToolbarVariant;
  compact?: boolean;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  items,
  activeId,
  onSelect,
  type = 'accent',
  variant = 'light',
  compact = false,
  className,
  style,
  children,
  ...props
}) => {
  const accentColor =
    type === 'accent'
      ? 'var(--cs-button-accent-fill-default)'
      : type === 'primary'
        ? 'var(--cs-background-primary)'
        : 'var(--cs-layer-primary-2-default)';

  const containerStyle: React.CSSProperties = (() => {
    if (variant === 'fill') {
      return {
        backgroundColor: accentColor,
        borderColor: 'transparent',
        color:
          type === 'primary'
            ? 'var(--cs-label-inverse)'
            : type === 'secondary'
              ? 'var(--cs-label-primary)'
              : 'var(--cs-label-white)',
      };
    }
    if (variant === 'outline') {
      return {
        backgroundColor: 'var(--cs-background-base)',
        borderColor: type === 'secondary' ? 'var(--cs-border-2)' : accentColor,
        color: 'var(--cs-label-primary)',
      };
    }
    if (variant === 'hazy') {
      return {
        backgroundColor: 'var(--cs-layer-primary-2-default)',
        borderColor: 'transparent',
        backdropFilter: 'blur(var(--cs-blur-sm))',
        color: 'var(--cs-label-primary)',
      };
    }
    return {
      backgroundColor: 'var(--cs-background-base)',
      borderColor: 'var(--cs-border-1)',
      color: 'var(--cs-label-primary)',
    };
  })();

  const activePillStyle: React.CSSProperties = (() => {
    if (variant === 'fill' || variant === 'hazy') {
      return {
        backgroundColor: 'var(--cs-background-base)',
        color: 'var(--cs-label-primary)',
        boxShadow: 'var(--cs-shadow-xs)',
      };
    }
    return {
      backgroundColor: accentColor,
      color:
        type === 'primary'
          ? 'var(--cs-label-inverse)'
          : type === 'secondary'
            ? 'var(--cs-label-primary)'
            : 'var(--cs-label-white)',
    };
  })();

  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [ind, setInd] = useState<{ left: number; width: number; ready: boolean }>({ left: 0, width: 0, ready: false });

  useLayoutEffect(() => {
    if (!activeId) return;
    const el = btnRefs.current[activeId];
    if (el) setInd({ left: el.offsetLeft, width: el.offsetWidth, ready: true });
  }, [activeId, items?.length, compact]);

  return (
    <div
      role="toolbar"
      className={cn(
        'relative inline-flex items-center gap-1 border',
        (variant === 'light' || variant === 'hazy') && 'cs-glass-adapt',
        compact ? 'p-1' : 'p-1.5',
        className
      )}
      style={{
        borderRadius: 'var(--cs-radius-full)',
        boxShadow: variant === 'light' ? 'var(--cs-shadow-xs)' : undefined,
        ...containerStyle,
        ...style,
      }}
      {...props}
    >
      {items && ind.ready && (
        <span
          aria-hidden="true"
          className="cs-glide-indicator pointer-events-none absolute top-1.5 bottom-1.5 left-0 rounded-full"
          style={{
            width: `${ind.width}px`,
            transform: `translateX(${ind.left}px)`,
            ...activePillStyle,
          }}
        />
      )}
      {items
        ? items.map((item) => {
            const active = item.id === activeId;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  btnRefs.current[item.id] = el;
                }}
                type="button"
                aria-label={item.label}
                aria-pressed={active}
                onClick={() => onSelect?.(item.id)}
                className="cs-focusable relative z-10 h-8 w-9 rounded-full inline-flex items-center justify-center cursor-pointer transition-colors duration-200"
                style={
                  active
                    ? { color: activePillStyle.color }
                    : { color: 'inherit', opacity: variant === 'fill' ? 0.85 : 0.75 }
                }
              >
                {item.icon}
              </button>
            );
          })
        : children}
    </div>
  );
};

/* -------------------------------- IndexBar --------------------------------- */
export interface IndexBarProps {
  letters?: string[];
  active?: string;
  onSelect?: (letter: string) => void;
  className?: string;
}

const DEFAULT_LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export const IndexBar: React.FC<IndexBarProps> = ({
  letters = DEFAULT_LETTERS,
  active,
  onSelect,
  className,
}) => (
  <div
    className={cn('inline-flex flex-col items-center gap-0.5 py-1 px-1 border select-none', className)}
    style={{
      backgroundColor: 'var(--cs-background-1)',
      borderColor: 'var(--cs-border-1)',
      borderRadius: 'var(--cs-radius-full)',
    }}
  >
    {letters.map((l) => {
      const isAct = active === l;
      return (
        <button
          key={l}
          type="button"
          onClick={() => onSelect?.(l)}
          className="h-4 w-4 rounded-full text-[10px] font-semibold flex items-center justify-center cursor-pointer transition-colors"
          style={{
            backgroundColor: isAct ? 'var(--cs-button-accent-fill-default)' : 'transparent',
            color: isAct ? 'var(--cs-label-white)' : 'var(--cs-label-secondary)',
          }}
        >
          {l}
        </button>
      );
    })}
  </div>
);
