import React, { useLayoutEffect, useRef, useState } from 'react';
import { Check, Minus, Plus } from 'lucide-react';
import { cn } from '../lib/cn';

/* -------------------------------- Checkbox --------------------------------- */
export interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  description?: string;
  indeterminate?: boolean;
  disabled?: boolean;
  className?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  checked,
  onChange,
  label,
  description,
  indeterminate = false,
  disabled = false,
  className,
}) => {
  return (
    <label
      className={cn(
        'inline-flex items-start gap-2.5 select-none',
        disabled ? 'opacity-45 cursor-not-allowed' : 'cursor-pointer',
        className
      )}
    >
      <button
        type="button"
        role="checkbox"
        aria-checked={indeterminate ? 'mixed' : checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className="cs-focusable mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center border transition-colors cursor-pointer"
        style={{
          borderRadius: 'var(--cs-radius-xsmall)',
          backgroundColor: checked || indeterminate ? 'var(--cs-button-accent-fill-default)' : 'var(--cs-background-base)',
          borderColor: checked || indeterminate ? 'var(--cs-button-accent-fill-default)' : 'var(--cs-border-2)',
          color: 'var(--cs-label-white)',
        }}
      >
        {indeterminate ? <Minus className="cs-check-pop h-3 w-3 stroke-[3]" /> : checked ? <Check className="cs-check-pop h-3 w-3 stroke-[3]" /> : null}
      </button>
      {(label || description) && (
        <span className="flex flex-col">
          {label && (
            <span className="text-[14px] font-medium leading-[18px]" style={{ color: 'var(--cs-label-primary)' }}>
              {label}
            </span>
          )}
          {description && (
            <span className="text-[12px] leading-[16px] mt-0.5" style={{ color: 'var(--cs-label-secondary)' }}>
              {description}
            </span>
          )}
        </span>
      )}
    </label>
  );
};

/* ---------------------------------- Radio ---------------------------------- */
export interface RadioProps {
  checked: boolean;
  onChange: () => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  name?: string;
  className?: string;
}

export const Radio: React.FC<RadioProps> = ({
  checked,
  onChange,
  label,
  description,
  disabled = false,
  className,
}) => (
  <label
    className={cn(
      'inline-flex items-start gap-2.5 select-none',
      disabled ? 'opacity-45 cursor-not-allowed' : 'cursor-pointer',
      className
    )}
  >
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      disabled={disabled}
      onClick={onChange}
      className="cs-focusable mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer"
      style={{
        backgroundColor: 'var(--cs-background-base)',
        borderColor: checked ? 'var(--cs-button-accent-fill-default)' : 'var(--cs-border-2)',
      }}
    >
      {checked && (
        <span
          className="h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: 'var(--cs-button-accent-fill-default)' }}
        />
      )}
    </button>
    {(label || description) && (
      <span className="flex flex-col">
        {label && (
          <span className="text-[14px] font-medium leading-[18px]" style={{ color: 'var(--cs-label-primary)' }}>
            {label}
          </span>
        )}
        {description && (
          <span className="text-[12px] leading-[16px] mt-0.5" style={{ color: 'var(--cs-label-secondary)' }}>
            {description}
          </span>
        )}
      </span>
    )}
  </label>
);

export interface RadioGroupProps {
  options: Array<{ value: string; label: string; description?: string; disabled?: boolean }>;
  value: string;
  onChange: (value: string) => void;
  direction?: 'vertical' | 'horizontal';
  className?: string;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  options,
  value,
  onChange,
  direction = 'vertical',
  className,
}) => (
  <div
    role="radiogroup"
    className={cn('flex gap-3', direction === 'vertical' ? 'flex-col' : 'flex-row flex-wrap', className)}
  >
    {options.map((opt) => (
      <Radio
        key={opt.value}
        checked={opt.value === value}
        onChange={() => onChange(opt.value)}
        label={opt.label}
        description={opt.description}
        disabled={opt.disabled}
      />
    ))}
  </div>
);

/* ------------------------------ Switch / Toggle ---------------------------- */
export interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  tone?: 'accent' | 'primary';
  disabled?: boolean;
  className?: string;
}

export const Switch: React.FC<SwitchProps> = ({
  checked,
  onChange,
  label,
  tone = 'accent',
  disabled = false,
  className,
}) => {
  const activeBg =
    tone === 'accent' ? 'var(--cs-toggle-base-active-accent)' : 'var(--cs-toggle-base-active-primary)';
  return (
    <label
      className={cn(
        'inline-flex items-center gap-2.5 select-none',
        disabled ? 'opacity-45 cursor-not-allowed' : 'cursor-pointer',
        className
      )}
    >
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className="cs-focusable relative inline-flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors cursor-pointer"
        style={{ backgroundColor: checked ? activeBg : 'var(--cs-toggle-base-default)' }}
      >
        <span
          className={cn(
            'cs-switch-knob inline-block h-5 w-5 rounded-full',
            checked ? 'translate-x-5' : 'translate-x-0'
          )}
          style={{
            backgroundColor: 'var(--cs-toggle-knob)',
            boxShadow: 'var(--cs-shadow-xs)',
          }}
        />
      </button>
      {label && (
        <span className="text-[14px] font-medium" style={{ color: 'var(--cs-label-primary)' }}>
          {label}
        </span>
      )}
    </label>
  );
};

/* --------------------------------- Slider ---------------------------------- */
export interface SliderProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  showValue?: boolean;
  className?: string;
}

export const Slider: React.FC<SliderProps> = ({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  showValue = true,
  className,
}) => {
  const pct = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
  return (
    <div className={cn('flex flex-col gap-1.5 w-full', className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between text-[13px]">
          {label && (
            <span className="font-medium" style={{ color: 'var(--cs-label-primary)' }}>
              {label}
            </span>
          )}
          {showValue && (
            <span className="tabular-nums font-medium" style={{ color: 'var(--cs-label-secondary)' }}>
              {value}
            </span>
          )}
        </div>
      )}
      <div className="relative flex items-center h-5">
        <div
          className="h-1.5 w-full rounded-full overflow-hidden"
          style={{ backgroundColor: 'var(--cs-layer-primary-2-default)' }}
        >
          <div
            className="h-full rounded-full"
            style={{ width: `${pct}%`, backgroundColor: 'var(--cs-button-accent-fill-default)' }}
          />
        </div>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 w-full opacity-0 cursor-pointer"
        />
        <span
          className="pointer-events-none absolute h-4 w-4 -ml-2 rounded-full border-2"
          style={{
            left: `${pct}%`,
            backgroundColor: 'var(--cs-background-base)',
            borderColor: 'var(--cs-button-accent-fill-default)',
            boxShadow: 'var(--cs-shadow-sm)',
          }}
        />
      </div>
    </div>
  );
};

/* ----------------------------- RangeSlider --------------------------------- */
export interface RangeSliderProps {
  value: [number, number];
  onChange: (value: [number, number]) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  formatValue?: (v: number) => string;
  className?: string;
}

export const RangeSlider: React.FC<RangeSliderProps> = ({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  formatValue = (v) => String(v),
  className,
}) => {
  const [low, high] = value;
  const lowPct = Math.min(100, Math.max(0, ((low - min) / (max - min)) * 100));
  const highPct = Math.min(100, Math.max(0, ((high - min) / (max - min)) * 100));

  return (
    <div className={cn('flex flex-col gap-1.5 w-full', className)}>
      {label && (
        <div className="flex items-center justify-between text-[13px]">
          <span className="font-medium" style={{ color: 'var(--cs-label-primary)' }}>{label}</span>
          <span className="tabular-nums font-medium" style={{ color: 'var(--cs-label-secondary)' }}>
            {formatValue(low)} – {formatValue(high)}
          </span>
        </div>
      )}
      <div className="relative flex items-center h-6">
        <div className="h-1.5 w-full rounded-full" style={{ backgroundColor: 'var(--cs-layer-primary-2-default)' }} />
        <div
          className="absolute h-1.5 rounded-full"
          style={{
            left: `${lowPct}%`,
            width: `${Math.max(0, highPct - lowPct)}%`,
            backgroundColor: 'var(--cs-button-accent-fill-default)',
          }}
        />
        <input
          type="range"
          aria-label="Minimum value"
          min={min}
          max={max}
          step={step}
          value={low}
          onChange={(e) => onChange([Math.min(Number(e.target.value), high - step), high])}
          className="pointer-events-auto absolute inset-0 w-full opacity-0 cursor-pointer z-20"
          style={{ clipPath: `inset(0 ${100 - (lowPct + highPct) / 2}% 0 0)` }}
        />
        <input
          type="range"
          aria-label="Maximum value"
          min={min}
          max={max}
          step={step}
          value={high}
          onChange={(e) => onChange([low, Math.max(Number(e.target.value), low + step)])}
          className="pointer-events-auto absolute inset-0 w-full opacity-0 cursor-pointer z-20"
          style={{ clipPath: `inset(0 0 0 ${(lowPct + highPct) / 2}%)` }}
        />
        <span
          className="pointer-events-none absolute h-4 w-4 -ml-2 rounded-full border-2 z-10 transition-transform"
          style={{
            left: `${lowPct}%`,
            backgroundColor: 'var(--cs-background-base)',
            borderColor: 'var(--cs-button-accent-fill-default)',
            boxShadow: 'var(--cs-shadow-sm)',
          }}
        />
        <span
          className="pointer-events-none absolute h-4 w-4 -ml-2 rounded-full border-2 z-10 transition-transform"
          style={{
            left: `${highPct}%`,
            backgroundColor: 'var(--cs-background-base)',
            borderColor: 'var(--cs-button-accent-fill-default)',
            boxShadow: 'var(--cs-shadow-sm)',
          }}
        />
      </div>
    </div>
  );
};

/* --------------------------------- Stepper --------------------------------- */
export interface StepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Stepper: React.FC<StepperProps> = ({
  value,
  onChange,
  min = 0,
  max = 99,
  step = 1,
  size = 'md',
  className,
}) => {
  const btnCls =
    size === 'sm'
      ? 'h-7 w-9 rounded-full'
      : size === 'lg'
        ? 'h-11 w-11 rounded-full'
        : 'h-9 w-10 rounded-full';
  const numCls = size === 'sm' ? 'text-[13px] min-w-[26px]' : size === 'lg' ? 'text-[16px] min-w-[34px]' : 'text-[15px] min-w-[30px]';

  return (
    <div className={cn('inline-flex items-center gap-2', className)}>
      <button
        type="button"
        aria-label="Decrease"
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - step))}
        className={cn('cs-focusable flex items-center justify-center cursor-pointer transition-all hover:opacity-85 active:scale-95 disabled:opacity-35', btnCls)}
        style={{
          backgroundColor: 'var(--cs-layer-primary-1-default)',
          color: 'var(--cs-label-primary)',
        }}
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span
        className={cn('text-center font-medium tabular-nums', numCls)}
        style={{ color: 'var(--cs-label-primary)' }}
      >
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + step))}
        className={cn('cs-focusable flex items-center justify-center cursor-pointer transition-all hover:opacity-85 active:scale-95 disabled:opacity-35', btnCls)}
        style={{
          backgroundColor: 'var(--cs-layer-primary-1-default)',
          color: 'var(--cs-label-primary)',
        }}
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
};

/* ---------------------------- SegmentedControl ----------------------------- */
export interface SegmentedControlProps {
  options: Array<{ value: string; label: string; icon?: React.ReactNode }>;
  value: string;
  onChange: (value: string) => void;
  size?: 'sm' | 'md';
  tone?: 'default' | 'accent' | 'primary';
  className?: string;
}

export const SegmentedControl: React.FC<SegmentedControlProps> = ({
  options,
  value,
  onChange,
  size = 'md',
  tone = 'default',
  className,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  useLayoutEffect(() => {
    const el = btnRefs.current[value];
    if (el) {
      setIndicator({ left: el.offsetLeft, width: el.offsetWidth, ready: true });
    }
  }, [value, options.length, size]);

  const pillBg =
    tone === 'accent'
      ? 'var(--cs-button-accent-fill-default)'
      : tone === 'primary'
        ? 'var(--cs-background-primary)'
        : 'var(--cs-background-base)';

  const activeTextColor =
    tone === 'accent'
      ? 'var(--cs-label-white)'
      : tone === 'primary'
        ? 'var(--cs-label-inverse)'
        : 'var(--cs-label-primary)';

  return (
    <div
      ref={containerRef}
      role="tablist"
      className={cn('relative inline-flex items-center p-1 gap-0.5', className)}
      style={{
        backgroundColor: 'var(--cs-layer-primary-1-default)',
        borderRadius: 'var(--cs-radius-full)',
      }}
    >
      {indicator.ready && (
        <span
          aria-hidden="true"
          className="cs-glide-indicator pointer-events-none absolute top-1 bottom-1 left-0 rounded-full"
          style={{
            width: `${indicator.width}px`,
            transform: `translateX(${indicator.left}px)`,
            backgroundColor: pillBg,
            boxShadow: 'var(--cs-shadow-xs)',
          }}
        />
      )}
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            ref={(el) => {
              btnRefs.current[opt.value] = el;
            }}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={cn(
              'cs-focusable relative z-10 inline-flex items-center gap-1.5 rounded-full font-medium transition-colors duration-200 cursor-pointer',
              size === 'sm' ? 'px-3 py-1 text-[12px]' : 'px-3.5 py-1.5 text-[13px]'
            )}
            style={{
              color: active ? activeTextColor : 'var(--cs-label-secondary)',
            }}
          >
            {opt.icon}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
};

/* ------------------------------ ColorSelector ------------------------------ */
export interface ColorSelectorProps {
  colors?: string[];
  value: string;
  onChange: (color: string) => void;
  className?: string;
}

const DEFAULT_SWATCHES = ['#004cff', '#007aff', '#2a9f47', '#ffd11a', '#ffa01a', '#ff3b30', '#af52de', '#171717'];

export const ColorSelector: React.FC<ColorSelectorProps> = ({
  colors = DEFAULT_SWATCHES,
  value,
  onChange,
  className,
}) => (
  <div className={cn('inline-flex flex-wrap items-center gap-2', className)}>
    {colors.map((hex) => {
      const selected = hex.toLowerCase() === value.toLowerCase();
      return (
        <button
          key={hex}
          type="button"
          aria-label={`Select color ${hex}`}
          onClick={() => onChange(hex)}
          className="cs-focusable h-7 w-7 rounded-full flex items-center justify-center cursor-pointer transition-transform hover:scale-110"
          style={{
            backgroundColor: hex,
            boxShadow: selected ? '0 0 0 2px var(--cs-background-base), 0 0 0 4px var(--cs-border-accent)' : 'inset 0 0 0 1px rgba(0,0,0,0.12)',
          }}
        >
          {selected && <Check className="h-3.5 w-3.5 text-white drop-shadow" />}
        </button>
      );
    })}
  </div>
);
