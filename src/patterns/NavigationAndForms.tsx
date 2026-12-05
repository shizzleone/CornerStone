import React from 'react';
import { Button, Card } from '../components';
import { BrandLogo } from '../misc';
import { cn } from '../lib/cn';

/* 12. Forms */
export const FormLayout: React.FC<{
  title: string;
  description?: string;
  onSubmit?: (e: React.FormEvent) => void;
  submitLabel?: string;
  children: React.ReactNode;
}> = ({ title, description, onSubmit, submitLabel = 'Save changes', children }) => (
  <Card>
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.(e);
      }}
      className="space-y-4"
    >
      <div>
        <h3 className="text-[16px] font-semibold" style={{ color: 'var(--cs-label-primary)' }}>{title}</h3>
        {description && (
          <p className="text-[13px] mt-0.5" style={{ color: 'var(--cs-label-secondary)' }}>{description}</p>
        )}
      </div>
      <div className="space-y-3.5">{children}</div>
      <div className="flex items-center justify-end gap-2 pt-2">
        <Button type="button" variant="secondary">Cancel</Button>
        <Button type="submit" variant="accent">{submitLabel}</Button>
      </div>
    </form>
  </Card>
);

/* 13. Grids and Layouts */
export const GridLayout: React.FC<{
  columns?: 2 | 3 | 4;
  gap?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
}> = ({ columns = 3, gap = 'md', children, className }) => {
  const cols =
    columns === 2
      ? 'grid-cols-1 md:grid-cols-2'
      : columns === 4
        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
        : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';
  const g = gap === 'sm' ? 'gap-3' : gap === 'lg' ? 'gap-6' : 'gap-4';
  return <div className={cn('grid', cols, g, className)}>{children}</div>;
};

/* 14. Bottom Nav / TabBar (Mobile) */
export const MobileTabBar: React.FC<{
  items: Array<{ id: string; label: string; icon: React.ReactNode }>;
  activeId: string;
  onChange: (id: string) => void;
  variant?: 'standard' | 'hybrid' | 'floating' | 'experimental';
  glass?: boolean;
  className?: string;
}> = ({ items, activeId, onChange, variant = 'standard', glass = false, className }) => {
  const isFloating = variant === 'floating' || variant === 'experimental' || glass;
  const isHybrid = variant === 'hybrid';
  return (
    <nav
      aria-label="Mobile navigation"
      className={cn(
        'w-full flex items-center justify-around gap-1 border px-2 py-2 overflow-hidden',
        glass ? 'cs-glass-regular' : variant !== 'experimental' && 'cs-glass-adapt',
        className
      )}
      style={{
        backgroundColor: glass
          ? undefined
          : variant === 'experimental'
            ? 'var(--cs-background-primary)'
            : 'var(--cs-background-base)',
        borderColor: glass
          ? undefined
          : variant === 'experimental'
            ? 'transparent'
            : 'var(--cs-border-1)',
        borderRadius: isFloating ? 'var(--cs-radius-full)' : 'var(--cs-radius-large)',
        boxShadow: isFloating && !glass ? 'var(--cs-shadow-lg)' : undefined,
      }}
    >
      {items.map((item) => {
        const active = item.id === activeId;
        const showLabel = isHybrid || variant === 'floating' ? active : true;
        return (
          <button
            key={item.id}
            type="button"
            title={item.label}
            aria-label={item.label}
            onClick={() => onChange(item.id)}
            className={cn(
              'min-w-0 flex items-center justify-center gap-1.5 cursor-pointer transition-all duration-200',
              isHybrid
                ? active
                  ? 'flex-row px-3.5 py-2 rounded-full'
                  : 'flex-row h-9 w-9 rounded-full'
                : 'flex-col px-2.5 py-1.5 rounded-xl'
            )}
            style={{
              backgroundColor: glass
                ? active
                  ? 'var(--cs-glass-pill-active)'
                  : 'transparent'
                : active && (isHybrid || variant === 'floating')
                  ? 'var(--cs-layer-accent-1-default)'
                  : active && variant === 'experimental'
                    ? 'var(--cs-button-accent-fill-default)'
                    : 'transparent',
              boxShadow: glass && active ? 'var(--cs-glass-pill-shadow)' : undefined,
              color: glass
                ? active
                  ? 'var(--cs-glass-fg)'
                  : 'var(--cs-glass-fg-muted)'
                : variant === 'experimental'
                  ? active
                    ? 'var(--cs-label-white)'
                    : 'var(--cs-label-inverse)'
                  : active
                    ? 'var(--cs-label-accent)'
                    : 'var(--cs-label-secondary)',
              opacity: variant === 'experimental' && !active ? 0.68 : 1,
            }}
          >
            <span className="shrink-0">{item.icon}</span>
            {showLabel && (
              <span className="text-[11px] font-medium truncate">{item.label}</span>
            )}
          </button>
        );
      })}
    </nav>
  );
};

/* 18. Sidebar / Drawer / Collapsible */
export interface SidebarNavItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
}

export const Sidebar: React.FC<{
  brand?: React.ReactNode;
  items: SidebarNavItem[];
  footerItems?: SidebarNavItem[];
  activeId: string;
  onSelect: (id: string) => void;
  footer?: React.ReactNode;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  className?: string;
}> = ({ brand, items, footerItems, activeId, onSelect, footer, collapsed = false, onToggleCollapse, className }) => (
  <aside
    className={cn(
      'shrink-0 border-r flex flex-col justify-between p-3.5 transition-all duration-200',
      collapsed ? 'w-[72px]' : 'w-[240px]',
      className
    )}
    style={{
      backgroundColor: 'var(--cs-background-base)',
      borderColor: 'var(--cs-border-1)',
    }}
  >
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-2">
        {collapsed ? <BrandLogo compact /> : (brand ?? <BrandLogo />)}
        {onToggleCollapse && (
          <Button size="sm" variant="ghost" iconOnly aria-label="Toggle sidebar" onClick={onToggleCollapse}>
            {collapsed ? '→' : '←'}
          </Button>
        )}
      </div>
      <nav className="flex flex-col gap-1">
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              title={collapsed ? item.label : undefined}
              onClick={() => onSelect(item.id)}
              className={cn(
                'cs-focusable flex items-center gap-2.5 px-3 py-2 text-[14px] font-medium text-left cursor-pointer transition-colors',
                collapsed ? 'justify-center px-0' : 'justify-between'
              )}
              style={{
                borderRadius: 'var(--cs-radius-small)',
                backgroundColor: active ? 'var(--cs-layer-accent-1-default)' : 'transparent',
                color: active ? 'var(--cs-label-accent)' : 'var(--cs-label-primary)',
              }}
            >
              <span className="flex items-center gap-2.5 truncate">
                {item.icon}
                {!collapsed && <span className="truncate">{item.label}</span>}
              </span>
              {!collapsed && item.badge !== undefined && (
                <span className="text-[11px] font-semibold opacity-75">{item.badge}</span>
              )}
            </button>
          );
        })}
      </nav>
    </div>
    <div className="space-y-3 pt-4 border-t" style={{ borderColor: 'var(--cs-border-1)' }}>
      {footerItems && (
        <div className="flex flex-col gap-1">
          {footerItems.map((item) => (
            <button
              key={item.id}
              type="button"
              title={collapsed ? item.label : undefined}
              onClick={() => onSelect(item.id)}
              className={cn(
                'flex items-center gap-2.5 px-3 py-1.5 text-[13px] font-medium cursor-pointer rounded-lg hover:bg-[var(--cs-layer-primary-1-default)]',
                collapsed && 'justify-center px-0'
              )}
              style={{ color: 'var(--cs-label-secondary)' }}
            >
              {item.icon}
              {!collapsed && <span>{item.label}</span>}
            </button>
          ))}
        </div>
      )}
      {!collapsed && footer}
    </div>
  </aside>
);

/* 21. Top Nav / Header (Website) */
export const TopNav: React.FC<{
  brand?: React.ReactNode;
  links: Array<{ label: string; active?: boolean; onClick?: () => void }>;
  actions?: React.ReactNode;
  variant?: 'light' | 'inverse' | 'oncolor' | 'glass';
  alignment?: 'left' | 'center' | 'right';
  className?: string;
}> = ({ brand, links, actions, variant = 'light', alignment = 'left', className }) => {
  const isGlass = variant === 'glass';
  const surface: React.CSSProperties =
    isGlass
      ? { color: 'var(--cs-glass-fg)' }
      : variant === 'inverse'
        ? { backgroundColor: 'var(--cs-background-primary)', color: 'var(--cs-label-inverse)', borderColor: 'transparent' }
        : variant === 'oncolor'
          ? { backgroundColor: 'var(--cs-button-accent-fill-default)', color: 'var(--cs-label-white)', borderColor: 'transparent' }
          : { backgroundColor: 'var(--cs-background-base)', color: 'var(--cs-label-primary)', borderColor: 'var(--cs-border-1)' };

  return (
    <header
      className={cn(
        'flex items-center justify-between gap-4 px-5 h-16 border',
        isGlass ? 'cs-glass-regular' : variant === 'light' && 'cs-glass-adapt',
        className
      )}
      style={{
        borderRadius: 'var(--cs-radius-large)',
        ...surface,
      }}
    >
      <div className={cn('flex items-center gap-8', alignment === 'center' && 'flex-1')}>
        {brand ?? <BrandLogo />}
        {alignment === 'left' && (
          <nav className="hidden md:flex items-center gap-5">
            {links.map((l) => (
              <button
                key={l.label}
                type="button"
                onClick={l.onClick}
                className="text-[14px] font-medium cursor-pointer transition-opacity hover:opacity-80"
                style={{
                  color:
                    variant === 'light'
                      ? l.active
                        ? 'var(--cs-label-accent)'
                        : 'var(--cs-label-secondary)'
                      : 'inherit',
                  opacity: variant === 'light' ? 1 : l.active ? 1 : 0.75,
                }}
              >
                {l.label}
              </button>
            ))}
          </nav>
        )}
      </div>
      {alignment === 'center' && (
        <nav className="hidden md:flex items-center gap-5">
          {links.map((l) => (
            <button
              key={l.label}
              type="button"
              onClick={l.onClick}
              className="text-[14px] font-medium cursor-pointer transition-opacity hover:opacity-80"
              style={{ color: variant === 'light' ? (l.active ? 'var(--cs-label-accent)' : 'var(--cs-label-secondary)') : 'inherit' }}
            >
              {l.label}
            </button>
          ))}
        </nav>
      )}
      <div className={cn('flex items-center gap-4', alignment === 'center' && 'flex-1 justify-end')}>
        {alignment === 'right' && (
          <nav className="hidden md:flex items-center gap-5">
            {links.map((l) => (
              <button
                key={l.label}
                type="button"
                onClick={l.onClick}
                className="text-[14px] font-medium cursor-pointer transition-opacity hover:opacity-80"
                style={{ color: variant === 'light' ? (l.active ? 'var(--cs-label-accent)' : 'var(--cs-label-secondary)') : 'inherit' }}
              >
                {l.label}
              </button>
            ))}
          </nav>
        )}
        <div className="flex items-center gap-2">{actions}</div>
      </div>
    </header>
  );
};
