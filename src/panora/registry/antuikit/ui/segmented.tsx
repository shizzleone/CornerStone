import React from 'react';
import { cn } from '../lib/utils';

export type SegmentedOption<T = string | number> =
  | T
  | { label: React.ReactNode; value: T; disabled?: boolean };

export interface SegmentedProps<T = string | number> {
  options: SegmentedOption<T>[];
  value?: T;
  defaultValue?: T;
  onChange?: (val: T) => void;
  size?: 'small' | 'middle' | 'large';
  block?: boolean;
  disabled?: boolean;
  className?: string;
}

export function Segmented<T extends string | number = string | number>({
  options,
  value,
  defaultValue,
  onChange,
  size = 'small',
  block,
  disabled: groupDisabled,
  className,
}: SegmentedProps<T>) {
  const firstVal = typeof options[0] === 'object' ? (options[0] as any).value : options[0];
  const [internal, setInternal] = React.useState<T>(defaultValue ?? firstVal);
  const current = value !== undefined ? value : internal;

  return (
    <div
      className={cn(
        'inline-flex items-center p-0.5 rounded-lg border',
        block && 'w-full',
        groupDisabled && 'opacity-50 pointer-events-none',
        className,
      )}
      style={{
        backgroundColor: 'var(--cs-layer-primary-2-default)',
        borderColor: 'var(--cs-border-1)',
      }}
      onClick={(e) => e.stopPropagation()}
    >
      {options.map((opt) => {
        const val = (typeof opt === 'object' ? (opt as any).value : opt) as T;
        const lbl = typeof opt === 'object' ? (opt as any).label : opt;
        const disabled = groupDisabled || (typeof opt === 'object' ? (opt as any).disabled : false);
        const active = current === val;
        return (
          <button
            key={String(val)}
            type="button"
            disabled={disabled}
            onClick={() => {
              if (value === undefined) setInternal(val);
              onChange?.(val);
            }}
            className={cn(
              'rounded-md font-medium transition-all cursor-pointer select-none whitespace-nowrap',
              block && 'flex-1',
              size === 'small' ? 'px-1.5 py-0.5 text-[11px]' : 'px-2.5 py-1 text-[12px]',
            )}
            style={{
              backgroundColor: active ? 'var(--cs-background-base)' : 'transparent',
              color: active ? 'var(--cs-label-primary)' : 'var(--cs-label-secondary)',
              boxShadow: active ? '0 1px 2px rgba(0,0,0,0.08)' : undefined,
            }}
          >
            {lbl}
          </button>
        );
      })}
    </div>
  );
}
