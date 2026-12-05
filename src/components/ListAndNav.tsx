import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, ChevronDown, Check } from 'lucide-react';
import { cn } from '../lib/cn';

/* -------------------------------- ListItem --------------------------------- */
export interface ListItemProps {
  title: string;
  subtitle?: string;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
}

export const ListItem: React.FC<ListItemProps> = ({
  title,
  subtitle,
  leading,
  trailing,
  selected = false,
  onClick,
  className,
}) => (
  <div
    role={onClick ? 'button' : undefined}
    tabIndex={onClick ? 0 : undefined}
    onClick={onClick}
    onKeyDown={(e) => {
      if (onClick && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        onClick();
      }
    }}
    className={cn(
      'cs-focusable flex items-center gap-3 px-3 py-2.5 transition-colors',
      onClick && 'cursor-pointer hover:opacity-90',
      className
    )}
    style={{
      borderRadius: 'var(--cs-radius-small)',
      backgroundColor: selected ? 'var(--cs-layer-accent-1-default)' : 'transparent',
      color: selected ? 'var(--cs-label-accent)' : 'var(--cs-label-primary)',
    }}
  >
    {leading && <span className="shrink-0">{leading}</span>}
    <div className="min-w-0 flex-1">
      <div className="text-[14px] font-medium truncate leading-[18px]">{title}</div>
      {subtitle && (
        <div className="text-[12px] truncate mt-0.5" style={{ color: 'var(--cs-label-secondary)' }}>
          {subtitle}
        </div>
      )}
    </div>
    {trailing && <span className="shrink-0 flex items-center gap-1.5">{trailing}</span>}
  </div>
);

/* -------------------------------- ListMenu --------------------------------- */
export interface ListMenuItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  shortcut?: string;
  destructive?: boolean;
  dividerBefore?: boolean;
  disabled?: boolean;
}

export interface ListMenuProps {
  items: ListMenuItem[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  className?: string;
}

export const ListMenu: React.FC<ListMenuProps> = ({
  items,
  selectedId,
  onSelect,
  className,
}) => (
  <div
    role="menu"
    className={cn('min-w-[200px] border p-1.5 flex flex-col gap-0.5', className)}
    style={{
      backgroundColor: 'var(--cs-background-base)',
      borderColor: 'var(--cs-border-1)',
      borderRadius: 'var(--cs-radius-medium)',
      boxShadow: 'var(--cs-shadow-lg)',
    }}
  >
    {items.map((item) => {
      const isSel = item.id === selectedId;
      return (
        <React.Fragment key={item.id}>
          {item.dividerBefore && (
            <div className="my-1 h-px" style={{ backgroundColor: 'var(--cs-border-1)' }} />
          )}
          <button
            type="button"
            role="menuitem"
            disabled={item.disabled}
            onClick={() => onSelect?.(item.id)}
            className="cs-focusable flex items-center justify-between gap-2 px-2.5 py-2 text-[13px] font-medium text-left cursor-pointer transition-colors disabled:opacity-40"
            style={{
              borderRadius: 'var(--cs-radius-small)',
              backgroundColor: isSel ? 'var(--cs-layer-accent-1-default)' : 'transparent',
              color: item.destructive
                ? 'var(--cs-label-error)'
                : isSel
                  ? 'var(--cs-label-accent)'
                  : 'var(--cs-label-primary)',
            }}
          >
            <span className="flex items-center gap-2">
              {item.icon}
              <span>{item.label}</span>
            </span>
            <span className="flex items-center gap-1.5">
              {item.shortcut && (
                <span className="text-[11px]" style={{ color: 'var(--cs-label-tertiary)' }}>
                  {item.shortcut}
                </span>
              )}
              {isSel && <Check className="h-3.5 w-3.5" />}
            </span>
          </button>
        </React.Fragment>
      );
    })}
  </div>
);

/* -------------------------------- ListTree --------------------------------- */
export interface TreeNode {
  id: string;
  label: string;
  icon?: React.ReactNode;
  children?: TreeNode[];
}

export interface ListTreeProps {
  nodes: TreeNode[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  className?: string;
}

const TreeBranch: React.FC<{
  node: TreeNode;
  depth: number;
  selectedId?: string;
  onSelect?: (id: string) => void;
}> = ({ node, depth, selectedId, onSelect }) => {
  const [expanded, setExpanded] = useState(depth === 0);
  const hasChildren = Boolean(node.children?.length);
  const active = node.id === selectedId;

  return (
    <div>
      <button
        type="button"
        onClick={() => {
          if (hasChildren) setExpanded((e) => !e);
          onSelect?.(node.id);
        }}
        className="cs-focusable flex w-full items-center gap-1.5 py-1.5 pr-2.5 text-[13px] font-medium cursor-pointer transition-colors"
        style={{
          paddingLeft: `${depth * 16 + 8}px`,
          borderRadius: 'var(--cs-radius-small)',
          backgroundColor: active ? 'var(--cs-layer-accent-1-default)' : 'transparent',
          color: active ? 'var(--cs-label-accent)' : 'var(--cs-label-primary)',
        }}
      >
        {hasChildren ? (
          expanded ? (
            <ChevronDown className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--cs-label-secondary)' }} />
          ) : (
            <ChevronRight className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--cs-label-secondary)' }} />
          )
        ) : (
          <span className="w-3.5 shrink-0" />
        )}
        {node.icon}
        <span className="truncate">{node.label}</span>
      </button>
      {hasChildren && expanded && (
        <div className="mt-0.5">
          {node.children!.map((child) => (
            <TreeBranch
              key={child.id}
              node={child}
              depth={depth + 1}
              selectedId={selectedId}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export const ListTree: React.FC<ListTreeProps> = ({ nodes, selectedId, onSelect, className }) => (
  <div role="tree" className={cn('flex flex-col gap-0.5', className)}>
    {nodes.map((node) => (
      <TreeBranch key={node.id} node={node} depth={0} selectedId={selectedId} onSelect={onSelect} />
    ))}
  </div>
);

/* ------------------------------- PageControl ------------------------------- */
export interface PageControlProps {
  total: number;
  current: number;
  onChange?: (index: number) => void;
  className?: string;
}

export const PageControl: React.FC<PageControlProps> = ({ total, current, onChange, className }) => (
  <div className={cn('inline-flex items-center gap-1.5', className)} role="tablist" aria-label="Slide indicators">
    {Array.from({ length: total }, (_, idx) => {
      const active = idx === current;
      return (
        <button
          key={idx}
          type="button"
          aria-label={`Page ${idx + 1}`}
          onClick={() => onChange?.(idx)}
          className="h-2 rounded-full transition-all cursor-pointer"
          style={{
            width: active ? '20px' : '8px',
            backgroundColor: active ? 'var(--cs-button-accent-fill-default)' : 'var(--cs-layer-primary-2-default)',
          }}
        />
      );
    })}
  </div>
);

/* ------------------------------- Pagination -------------------------------- */
export interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  compact?: boolean;
  className?: string;
}

export const Pagination: React.FC<PaginationProps> = ({
  page,
  totalPages,
  onPageChange,
  compact = false,
  className,
}) => {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <nav aria-label="Pagination" className={cn('inline-flex items-center gap-1.5', className)}>
      {compact && (
        <span className="text-[13px] font-medium mr-1" style={{ color: 'var(--cs-label-primary)' }}>
          Page {page}
        </span>
      )}
      <button
        type="button"
        aria-label="Previous page"
        disabled={page <= 1}
        onClick={() => onPageChange(Math.max(1, page - 1))}
        className="cs-focusable h-8 w-8 rounded-full border flex items-center justify-center cursor-pointer disabled:opacity-35"
        style={{
          borderColor: 'var(--cs-border-1)',
          backgroundColor: 'var(--cs-background-base)',
          color: 'var(--cs-label-primary)',
        }}
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      {!compact &&
        pages.map((p) => {
          const active = p === page;
          return (
            <button
              key={p}
              type="button"
              onClick={() => onPageChange(p)}
              className="cs-focusable h-8 min-w-[32px] px-2 rounded-full text-[13px] font-medium cursor-pointer transition-colors"
              style={{
                backgroundColor: active ? 'var(--cs-button-accent-fill-default)' : 'transparent',
                color: active ? 'var(--cs-label-white)' : 'var(--cs-label-secondary)',
              }}
            >
              {p}
            </button>
          );
        })}
      <button
        type="button"
        aria-label="Next page"
        disabled={page >= totalPages}
        onClick={() => onPageChange(Math.min(totalPages, page + 1))}
        className="cs-focusable h-8 w-8 rounded-full border flex items-center justify-center cursor-pointer disabled:opacity-35"
        style={{
          borderColor: 'var(--cs-border-1)',
          backgroundColor: 'var(--cs-background-base)',
          color: 'var(--cs-label-primary)',
        }}
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  );
};
