import React, { useRef, useState } from 'react';
import { ChevronDown, UploadCloud, X, Check } from 'lucide-react';
import { cn } from '../lib/cn';

export type FieldState = 'default' | 'hover' | 'active' | 'error' | 'loading' | 'disabled' | 'read-only';

/* -------------------------------- TextField -------------------------------- */
export interface TextFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  helperText?: string;
  error?: string;
  state?: FieldState;
  loading?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  shape?: 'rounded' | 'pill';
}

export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(
  (
    {
      label,
      helperText,
      error,
      state,
      loading = false,
      leadingIcon,
      trailingIcon,
      size = 'md',
      shape = 'rounded',
      className,
      id,
      disabled,
      readOnly,
      ...props
    },
    ref
  ) => {
    const inputId = id || React.useId();
    const resolvedState: FieldState =
      state ??
      (error ? 'error' : disabled ? 'disabled' : readOnly ? 'read-only' : loading ? 'loading' : 'default');
    const isLoading = loading || resolvedState === 'loading';
    const isDisabled = disabled || resolvedState === 'disabled';
    const isReadOnly = readOnly || resolvedState === 'read-only';
    const h = size === 'sm' ? 'h-8 text-[13px]' : size === 'lg' ? 'h-12 text-[15px]' : 'h-10 text-[14px]';
    return (
      <div className={cn('flex flex-col gap-1.5 w-full', className)}>
        {label && (
          <label htmlFor={inputId} className="text-[13px] font-medium" style={{ color: 'var(--cs-label-primary)' }}>
            {label}
          </label>
        )}
        <div
          data-state={resolvedState}
          className={cn('cs-field flex items-center gap-2 border px-3', h)}
          style={{
            borderRadius: shape === 'pill' ? 'var(--cs-radius-full)' : 'var(--cs-radius-small)',
          }}
        >
          {leadingIcon && <span style={{ color: 'var(--cs-label-secondary)' }}>{leadingIcon}</span>}
          <input
            ref={ref}
            id={inputId}
            disabled={isDisabled}
            readOnly={isReadOnly}
            className="w-full bg-transparent outline-none placeholder:opacity-50 disabled:cursor-not-allowed"
            style={{ color: 'var(--cs-label-primary)' }}
            {...props}
          />
          {isLoading ? (
            <span
              className="inline-block h-3.5 w-3.5 shrink-0 rounded-full border-2 border-t-transparent animate-spin"
              style={{ borderColor: 'var(--cs-button-accent-fill-default)', borderTopColor: 'transparent' }}
              aria-label="Loading"
            />
          ) : (
            trailingIcon && <span style={{ color: 'var(--cs-label-secondary)' }}>{trailingIcon}</span>
          )}
        </div>
        {(error || helperText) && (
          <span
            className="text-[12px] leading-[16px]"
            style={{ color: error || resolvedState === 'error' ? 'var(--cs-label-error)' : 'var(--cs-label-secondary)' }}
          >
            {error || helperText}
          </span>
        )}
      </div>
    );
  }
);
TextField.displayName = 'TextField';

/* -------------------------------- TextArea --------------------------------- */
export interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
}

export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ label, helperText, error, className, id, rows = 4, ...props }, ref) => {
    const areaId = id || React.useId();
    return (
      <div className={cn('flex flex-col gap-1.5 w-full', className)}>
        {label && (
          <label htmlFor={areaId} className="text-[13px] font-medium" style={{ color: 'var(--cs-label-primary)' }}>
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={areaId}
          rows={rows}
          className="cs-focusable w-full border p-3 text-[14px] leading-[20px] resize-y outline-none placeholder:opacity-50"
          style={{
            backgroundColor: 'var(--cs-background-base)',
            color: 'var(--cs-label-primary)',
            borderColor: error ? 'var(--cs-border-error)' : 'var(--cs-border-1)',
            borderRadius: 'var(--cs-radius-small)',
          }}
          {...props}
        />
        {(error || helperText) && (
          <span
            className="text-[12px]"
            style={{ color: error ? 'var(--cs-label-error)' : 'var(--cs-label-secondary)' }}
          >
            {error || helperText}
          </span>
        )}
      </div>
    );
  }
);
TextArea.displayName = 'TextArea';

/* ------------------------------- SelectInput ------------------------------- */
export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectInputProps {
  label?: string;
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  error?: string;
  styleVariant?: 'white' | 'gray' | 'high-contrast';
  state?: FieldState;
  loading?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const SelectInput: React.FC<SelectInputProps> = ({
  label,
  options,
  value: controlledValue,
  defaultValue = '',
  onChange,
  placeholder = 'Select option',
  error,
  styleVariant = 'white',
  state,
  loading = false,
  disabled = false,
  readOnly = false,
  size = 'md',
  className,
}) => {
  const [internalVal, setInternalVal] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentVal = controlledValue !== undefined ? controlledValue : internalVal;
  const selectedOpt = options.find((o) => o.value === currentVal);

  const resolvedState: FieldState =
    state ??
    (error ? 'error' : disabled ? 'disabled' : readOnly ? 'read-only' : loading ? 'loading' : open ? 'active' : 'default');
  const isDisabled = disabled || resolvedState === 'disabled';
  const isReadOnly = readOnly || resolvedState === 'read-only';
  const isLoading = loading || resolvedState === 'loading';
  const isError = Boolean(error) || resolvedState === 'error';

  React.useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) setOpen(false);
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

  const h = size === 'sm' ? 'h-8 text-[13px]' : size === 'lg' ? 'h-12 text-[15px]' : 'h-10 text-[14px]';

  const variantBg =
    styleVariant === 'gray'
      ? 'var(--cs-layer-primary-1-default)'
      : 'var(--cs-background-base)';
  const variantBorder =
    isError
      ? 'var(--cs-border-error)'
      : resolvedState === 'active'
        ? 'var(--cs-border-accent)'
        : styleVariant === 'high-contrast'
          ? 'var(--cs-border-primary)'
          : 'var(--cs-border-1)';

  return (
    <div ref={containerRef} className={cn('relative flex flex-col gap-1.5 w-full', className)}>
      {label && (
        <span className="text-[12px] font-medium" style={{ color: 'var(--cs-label-secondary)' }}>
          {label}
        </span>
      )}
      <button
        type="button"
        disabled={isDisabled}
        data-state={resolvedState}
        onClick={() => {
          if (!isDisabled && !isReadOnly) setOpen((o) => !o);
        }}
        className={cn(
          'cs-field cs-focusable flex w-full items-center justify-between gap-2 border px-3 text-left cursor-pointer disabled:cursor-not-allowed',
          h
        )}
        style={{
          backgroundColor: isError ? 'var(--cs-utility-red-background)' : variantBg,
          borderColor: variantBorder,
          borderRadius: 'var(--cs-radius-small)',
          color: selectedOpt ? 'var(--cs-label-primary)' : 'var(--cs-label-secondary)',
        }}
      >
        <span className="truncate">{selectedOpt ? selectedOpt.label : placeholder}</span>
        <span className="inline-flex items-center gap-1.5 shrink-0">
          {isError && (
            <span
              className="h-4 w-4 rounded-full inline-flex items-center justify-center text-white text-[10px] font-bold"
              style={{ backgroundColor: 'var(--cs-utility-red-color)' }}
            >
              !
            </span>
          )}
          {isLoading ? (
            <span
              className="inline-block h-3.5 w-3.5 rounded-full border-2 border-t-transparent animate-spin"
              style={{ borderColor: 'var(--cs-button-accent-fill-default)', borderTopColor: 'transparent' }}
            />
          ) : (
            <ChevronDown
              className={cn('h-4 w-4 transition-transform duration-200', open && 'rotate-180')}
              style={{ color: 'var(--cs-label-secondary)' }}
            />
          )}
        </span>
      </button>

      {open && !isDisabled && !isReadOnly && (
        <div
          role="listbox"
          className="cs-animate-pop absolute top-full left-0 right-0 z-40 mt-1.5 border py-1.5 max-h-56 overflow-auto"
          style={{
            backgroundColor: 'var(--cs-background-base)',
            borderColor: 'var(--cs-border-1)',
            borderRadius: 'var(--cs-radius-medium)',
            boxShadow: 'var(--cs-shadow-lg)',
          }}
        >
          {options.map((opt) => {
            const active = opt.value === currentVal;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={active}
                disabled={opt.disabled}
                onClick={() => {
                  setInternalVal(opt.value);
                  onChange?.(opt.value);
                  setOpen(false);
                }}
                className="flex w-full items-center justify-between px-3.5 py-2 text-[14px] text-left cursor-pointer transition-colors hover:bg-[var(--cs-layer-primary-1-default)] disabled:opacity-40"
                style={{
                  backgroundColor: active ? 'var(--cs-layer-accent-1-default)' : undefined,
                  color: active ? 'var(--cs-label-accent)' : 'var(--cs-label-primary)',
                  fontWeight: active ? 500 : 400,
                }}
              >
                <span>{opt.label}</span>
                {active && <Check className="h-4 w-4" />}
              </button>
            );
          })}
        </div>
      )}

      {error && (
        <span className="text-[12px]" style={{ color: 'var(--cs-label-error)' }}>
          {error}
        </span>
      )}
    </div>
  );
};

/* -------------------------------- ComboBox --------------------------------- */
export interface ComboBoxProps {
  label?: string;
  helperText?: string;
  error?: string;
  state?: FieldState;
  loading?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  options: SelectOption[];
  value?: string;
  onChange?: (val: string) => void;
  placeholder?: string;
  className?: string;
}

export const ComboBox: React.FC<ComboBoxProps> = ({
  label,
  helperText,
  error,
  state,
  loading = false,
  disabled = false,
  readOnly = false,
  options,
  value,
  onChange,
  placeholder = 'Search or select...',
  className,
}) => {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);

  const resolvedState: FieldState =
    state ??
    (error ? 'error' : disabled ? 'disabled' : readOnly ? 'read-only' : loading ? 'loading' : open ? 'active' : 'default');
  const isLoading = loading || resolvedState === 'loading';
  const isDisabled = disabled || resolvedState === 'disabled';
  const isReadOnly = readOnly || resolvedState === 'read-only';

  const selectedLabel = options.find((o) => o.value === value)?.label ?? '';
  const filtered = options.filter((o) => o.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className={cn('relative flex flex-col gap-1.5 w-full', className)}>
      {label && (
        <span className="text-[13px] font-medium" style={{ color: 'var(--cs-label-primary)' }}>
          {label}
        </span>
      )}
      <div
        data-state={resolvedState}
        className="cs-field flex items-center border h-10 px-3 gap-2"
        style={{
          borderRadius: 'var(--cs-radius-small)',
        }}
      >
        <input
          value={open ? query : selectedLabel}
          disabled={isDisabled}
          readOnly={isReadOnly}
          onFocus={() => {
            if (isDisabled || isReadOnly) return;
            setOpen(true);
            setQuery('');
          }}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-transparent text-[14px] outline-none disabled:cursor-not-allowed"
          style={{ color: 'var(--cs-label-primary)' }}
        />
        {isLoading ? (
          <span
            className="inline-block h-3.5 w-3.5 shrink-0 rounded-full border-2 border-t-transparent animate-spin"
            style={{ borderColor: 'var(--cs-button-accent-fill-default)', borderTopColor: 'transparent' }}
            aria-label="Loading"
          />
        ) : (
          <>
            {value && !isDisabled && !isReadOnly && (
              <button
                type="button"
                onClick={() => {
                  onChange?.('');
                  setQuery('');
                }}
                className="cursor-pointer opacity-60 hover:opacity-100"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
            <ChevronDown className="h-4 w-4 shrink-0" style={{ color: 'var(--cs-label-secondary)' }} />
          </>
        )}
      </div>
      {(error || helperText) && (
        <span
          className="text-[12px] leading-[16px]"
          style={{ color: error || resolvedState === 'error' ? 'var(--cs-label-error)' : 'var(--cs-label-secondary)' }}
        >
          {error || helperText}
        </span>
      )}
      {open && !isDisabled && !isReadOnly && (
        <div
          className="cs-animate-pop absolute top-full left-0 right-0 z-30 mt-1 max-h-52 overflow-auto border py-1"
          style={{
            backgroundColor: 'var(--cs-background-base)',
            borderColor: 'var(--cs-border-1)',
            borderRadius: 'var(--cs-radius-medium)',
            boxShadow: 'var(--cs-shadow-lg)',
          }}
        >
          {filtered.length === 0 ? (
            <div className="px-3 py-2 text-[13px]" style={{ color: 'var(--cs-label-secondary)' }}>
              No matches found
            </div>
          ) : (
            filtered.map((opt) => {
              const active = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onMouseDown={() => {
                    onChange?.(opt.value);
                    setOpen(false);
                  }}
                  className="flex w-full items-center justify-between px-3 py-2 text-left text-[14px] cursor-pointer transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--cs-layer-accent-1-default)' : 'transparent',
                    color: active ? 'var(--cs-label-accent)' : 'var(--cs-label-primary)',
                  }}
                >
                  <span>{opt.label}</span>
                  {active && <Check className="h-4 w-4" />}
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};

/* ------------------------------- DigitEntry -------------------------------- */
export interface DigitEntryProps {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  label?: string;
  className?: string;
}

export const DigitEntry: React.FC<DigitEntryProps> = ({
  length = 6,
  value,
  onChange,
  label,
  className,
}) => {
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  const digits = Array.from({ length }, (_, i) => value[i] ?? '');

  const handleDigit = (idx: number, char: string) => {
    const clean = char.replace(/\D/g, '').slice(-1);
    const next = digits.map((d, i) => (i === idx ? clean : d)).join('');
    onChange(next);
    if (clean && idx < length - 1) refs.current[idx + 1]?.focus();
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[idx] && idx > 0) {
      refs.current[idx - 1]?.focus();
    }
  };

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {label && (
        <span className="text-[13px] font-medium" style={{ color: 'var(--cs-label-primary)' }}>
          {label}
        </span>
      )}
      <div className="inline-flex items-center gap-2">
        {digits.map((d, idx) => (
          <input
            key={idx}
            ref={(el) => {
              refs.current[idx] = el;
            }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={d}
            onChange={(e) => handleDigit(idx, e.target.value)}
            onKeyDown={(e) => handleKeyDown(idx, e)}
            aria-label={`Digit ${idx + 1}`}
            className="cs-focusable h-11 w-10 text-center text-[18px] font-semibold border outline-none"
            style={{
              backgroundColor: 'var(--cs-background-base)',
              color: 'var(--cs-label-primary)',
              borderColor: d ? 'var(--cs-border-accent)' : 'var(--cs-border-1)',
              borderRadius: 'var(--cs-radius-small)',
            }}
          />
        ))}
      </div>
    </div>
  );
};

/* -------------------------------- FileDrop --------------------------------- */
export interface FileDropProps {
  onFiles?: (files: File[]) => void;
  accept?: string;
  label?: string;
  hint?: string;
  className?: string;
}

export const FileDrop: React.FC<FileDropProps> = ({
  onFiles,
  accept,
  label = 'Drop files here or click to browse',
  hint = 'PNG, JPG, PDF, SVG up to 10 MB',
  className,
}) => {
  const [dragging, setDragging] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleList = (list: FileList | null) => {
    if (!list) return;
    const files = Array.from(list);
    setSelected(files.map((f) => f.name));
    onFiles?.(files);
  };

  return (
    <div
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        handleList(e.dataTransfer.files);
      }}
      className={cn(
        'flex flex-col items-center justify-center gap-2 p-6 text-center border-2 border-dashed cursor-pointer transition-colors',
        className
      )}
      style={{
        borderRadius: 'var(--cs-radius-large)',
        borderColor: dragging ? 'var(--cs-border-accent)' : 'var(--cs-border-2)',
        backgroundColor: dragging ? 'var(--cs-layer-accent-1-default)' : 'var(--cs-background-1)',
      }}
    >
      <input
        ref={inputRef}
        type="file"
        multiple
        accept={accept}
        className="hidden"
        onChange={(e) => handleList(e.target.files)}
      />
      <UploadCloud className="h-7 w-7" style={{ color: 'var(--cs-label-accent)' }} />
      <div className="text-[14px] font-medium" style={{ color: 'var(--cs-label-primary)' }}>
        {label}
      </div>
      <div className="text-[12px]" style={{ color: 'var(--cs-label-secondary)' }}>
        {selected.length > 0 ? `Selected: ${selected.join(', ')}` : hint}
      </div>
    </div>
  );
};
