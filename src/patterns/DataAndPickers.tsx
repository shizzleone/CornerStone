import React, { useEffect, useState } from 'react';
import {
  Copy,
  Check,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Search,
  Plus,
  Pipette,
  X,
  RotateCcw,
  RotateCw,
  MessageSquare,
  MoreVertical,
  PictureInPicture2,
} from 'lucide-react';
import { Button, Card, ColorSelector, Shortcut } from '../components';
import { cn } from '../lib/cn';

/* 8. Code Snippet */
export const CodeSnippet: React.FC<{ code: string; language?: string; className?: string }> = ({
  code,
  language = 'tsx',
  className,
}) => {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  return (
    <div
      className={cn('border overflow-hidden', className)}
      style={{
        borderColor: 'var(--cs-border-1)',
        borderRadius: 'var(--cs-radius-medium)',
        backgroundColor: 'var(--cs-background-1)',
      }}
    >
      <div
        className="flex items-center justify-between px-3.5 py-2 border-b text-[11px] font-medium"
        style={{ borderColor: 'var(--cs-border-1)', color: 'var(--cs-label-secondary)' }}
      >
        <span className="uppercase tracking-wider">{language}</span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1 cursor-pointer hover:opacity-80"
          style={{ color: 'var(--cs-label-primary)' }}
        >
          {copied ? <Check className="h-3.5 w-3.5" style={{ color: 'var(--cs-utility-green-color)' }} /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre
        className="p-4 text-[12px] leading-[18px] overflow-x-auto m-0"
        style={{ fontFamily: 'var(--cs-font-mono)', color: 'var(--cs-label-primary)' }}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
};

/* 9. Color Picker — Matches Exact Figma 12×10 Seamless Grid & Spectrum Color Picker */
const GRID_12X10: string[] = (() => {
  const toHex = (r: number, g: number, b: number) =>
    `#${[r, g, b].map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0')).join('')}`;
  const hslToHex = (h: number, s: number, l: number) => {
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = l - c / 2;
    let r = 0, g = 0, b = 0;
    if (h < 60) [r, g, b] = [c, x, 0];
    else if (h < 120) [r, g, b] = [x, c, 0];
    else if (h < 180) [r, g, b] = [0, c, x];
    else if (h < 240) [r, g, b] = [0, x, c];
    else if (h < 300) [r, g, b] = [x, 0, c];
    else [r, g, b] = [c, 0, x];
    return toHex((r + m) * 255, (g + m) * 255, (b + m) * 255);
  };

  // Row 0: 12-step grayscale from #FFFFFF to #000000
  const cells: string[] = [];
  for (let col = 0; col < 12; col++) {
    const v = Math.round(255 * (1 - col / 11));
    cells.push(toHex(v, v, v));
  }

  // Rows 1..9: 12 Figma hue columns ramping from deep dark (row 1) → vivid midtones → soft pastel (row 9)
  const hues = [194, 214, 242, 276, 330, 358, 16, 32, 44, 56, 72, 98];
  const lightness = [0.16, 0.24, 0.34, 0.44, 0.50, 0.60, 0.70, 0.80, 0.89];
  const saturation = [0.85, 0.90, 0.95, 1.0, 1.0, 0.96, 0.92, 0.86, 0.78];

  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 12; col++) {
      // Pin the iconic Cornerstone electric blue (#004cff) at col=1, row=3 so clicking/default highlights cleanly
      if (row === 3 && col === 1) {
        cells.push('#004cff');
      } else {
        cells.push(hslToHex(hues[col], saturation[row], lightness[row]));
      }
    }
  }
  return cells;
})();

function hsvToHex(h: number, s: number, v: number): string {
  const c = v * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v - c;
  let r = 0, g = 0, b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  const toHex = (n: number) => Math.round((n + m) * 255).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

export const ColorPicker: React.FC<{
  value: string;
  onChange: (hex: string) => void;
  defaultMode?: 'spectrum' | 'grid';
  onClose?: () => void;
}> = ({ value, onChange, defaultMode = 'spectrum', onClose }) => {
  const [mode, setMode] = useState<'spectrum' | 'grid'>(defaultMode);
  const [hue, setHue] = useState(222);
  const [pos, setPos] = useState({ x: 92, y: 12 });
  const [opacity, setOpacity] = useState(100);
  const [savedColors, setSavedColors] = useState<string[]>([]);

  const pureHue = hsvToHex(hue, 1, 1);

  const pickAt = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100));
    setPos({ x: xPct, y: yPct });
    onChange(hsvToHex(hue, xPct / 100, 1 - yPct / 100));
  };

  return (
    <Card
      padding="md"
      className="w-full max-w-[300px] space-y-3.5"
      style={{ boxShadow: 'var(--cs-shadow-xl)', borderRadius: '20px' }}
    >
      {/* Header matching Figma: Grid/Spectrum ⌄ + × */}
      <div className="flex items-center justify-between px-0.5">
        <button
          type="button"
          onClick={() => setMode((m) => (m === 'spectrum' ? 'grid' : 'spectrum'))}
          className="text-[14px] font-semibold inline-flex items-center gap-1.5 cursor-pointer hover:opacity-80"
          style={{ color: 'var(--cs-label-primary)' }}
        >
          <span>{mode === 'spectrum' ? 'Spectrum' : 'Grid'}</span>
          <span className="text-[12px] opacity-65">⌄</span>
        </button>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close color picker"
          className="h-7 w-7 rounded-full inline-flex items-center justify-center cursor-pointer hover:bg-[var(--cs-layer-primary-1-default)]"
          style={{ color: 'var(--cs-label-primary)' }}
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Canvas: 2D Spectrum or Seamless 12×10 Figma Color Grid */}
      {mode === 'spectrum' ? (
        <div
          onClick={pickAt}
          className="relative h-[220px] w-full rounded-xl overflow-hidden cursor-crosshair select-none"
          style={{
            background: `linear-gradient(to top, #000000, transparent), linear-gradient(to right, #ffffff, ${pureHue})`,
          }}
        >
          <span
            className="pointer-events-none absolute h-4 w-4 -ml-2 -mt-2 rounded-full border-2 border-white shadow-md transition-all duration-75"
            style={{ left: `${pos.x}%`, top: `${pos.y}%`, backgroundColor: value }}
          />
        </div>
      ) : (
        <div className="grid grid-cols-12 gap-0 rounded-xl overflow-hidden select-none">
          {GRID_12X10.map((hex, idx) => {
            const active = hex.toLowerCase() === value.toLowerCase();
            return (
              <button
                key={`${hex}-${idx}`}
                type="button"
                aria-label={`Select color ${hex}`}
                onClick={() => onChange(hex)}
                className={cn(
                  'aspect-square w-full cursor-pointer transition-transform focus:outline-none',
                  active && 'relative z-10'
                )}
                style={{
                  backgroundColor: hex,
                  boxShadow: active ? 'inset 0 0 0 2px #ffffff' : undefined,
                }}
              />
            );
          })}
        </div>
      )}

      {/* Eyedropper + Rainbow Hue & Checkerboard Alpha sliders matching Figma */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          title="Eyedropper"
          className="h-10 w-10 rounded-xl inline-flex items-center justify-center shrink-0 cursor-pointer hover:opacity-80"
          style={{ backgroundColor: 'var(--cs-background-1)', color: 'var(--cs-label-primary)' }}
        >
          <Pipette className="h-4 w-4" />
        </button>
        <div className="flex-1 space-y-2.5">
          {/* Rainbow Hue Bar */}
          <div className="relative flex items-center h-4">
            <div
              className="h-3.5 w-full rounded-full"
              style={{ background: 'linear-gradient(to right, #ff3b30, #ff9500, #ffd11a, #34c759, #00c7be, #004cff, #af52de, #ff2d55)' }}
            />
            <input
              type="range"
              aria-label="Hue"
              min={0}
              max={359}
              value={hue}
              onChange={(e) => {
                const nextHue = Number(e.target.value);
                setHue(nextHue);
                onChange(hsvToHex(nextHue, pos.x / 100, 1 - pos.y / 100));
              }}
              className="absolute inset-0 w-full opacity-0 cursor-pointer"
            />
            <span
              className="pointer-events-none absolute h-4 w-4 -ml-2 rounded-full border-2 border-white shadow"
              style={{ left: `${(hue / 359) * 100}%`, backgroundColor: value }}
            />
          </div>
          {/* Checkerboard Alpha Bar */}
          <div className="relative flex items-center h-4">
            <div
              className="h-3.5 w-full rounded-full overflow-hidden relative"
              style={{
                backgroundImage:
                  'linear-gradient(45deg, #d4d4d4 25%, transparent 25%), linear-gradient(-45deg, #d4d4d4 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #d4d4d4 75%), linear-gradient(-45deg, transparent 75%, #d4d4d4 75%)',
                backgroundSize: '8px 8px',
                backgroundPosition: '0 0, 0 4px, 4px -4px, -4px 0px',
                backgroundColor: '#f5f5f5',
              }}
            >
              <div
                className="absolute inset-0"
                style={{ background: `linear-gradient(to right, transparent, ${value})` }}
              />
            </div>
            <input
              type="range"
              aria-label="Opacity"
              min={0}
              max={100}
              value={opacity}
              onChange={(e) => setOpacity(Number(e.target.value))}
              className="absolute inset-0 w-full opacity-0 cursor-pointer"
            />
            <span
              className="pointer-events-none absolute h-4 w-4 -ml-2 rounded-full border-2 border-white shadow"
              style={{ left: `${opacity}%`, backgroundColor: value }}
            />
          </div>
        </div>
      </div>

      {/* HEX ⌄ | #004CFF | 100% */}
      <div className="flex items-center gap-1.5">
        <span className="px-3 py-2 text-[12px] font-medium rounded-xl inline-flex items-center gap-1.5" style={{ backgroundColor: 'var(--cs-background-1)', color: 'var(--cs-label-primary)' }}>
          HEX <span className="opacity-65">⌄</span>
        </span>
        <input
          type="text"
          value={value.toUpperCase()}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 min-w-0 px-3 py-2 text-[12.5px] font-mono rounded-xl outline-none"
          style={{ backgroundColor: 'var(--cs-background-1)', color: 'var(--cs-label-primary)' }}
        />
        <span className="px-3 py-2 text-[12px] font-medium tabular-nums rounded-xl" style={{ backgroundColor: 'var(--cs-background-1)', color: 'var(--cs-label-primary)' }}>
          {opacity}%
        </span>
      </div>

      {/* Clean Color Scheme + footer matching Figma */}
      <div className="flex items-center justify-between gap-2 pt-1">
        <span className="text-[12px]" style={{ color: 'var(--cs-label-secondary)' }}>Color Scheme</span>
        <div className="flex items-center gap-1.5">
          {savedColors.length > 0 && <ColorSelector value={value} onChange={onChange} colors={savedColors} />}
          <button
            type="button"
            title="Save current color"
            onClick={() => {
              if (!savedColors.includes(value)) setSavedColors((prev) => [...prev.slice(-4), value]);
            }}
            className="h-7 w-7 rounded-lg inline-flex items-center justify-center shrink-0 cursor-pointer hover:opacity-80"
            style={{ backgroundColor: 'var(--cs-background-1)', color: 'var(--cs-label-primary)' }}
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </Card>
  );
};

/* 10. Date Picker — Matches Figma Default, Large, and Range Calendar Variants (Dynamic Month Nav) */
const WEEKDAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function buildMonthCells(year: number, monthIdx: number): Array<{ day: number; outside?: boolean }> {
  const firstDow = new Date(year, monthIdx, 1).getDay();
  const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
  const prevMonthDays = new Date(year, monthIdx, 0).getDate();
  const cells: Array<{ day: number; outside?: boolean }> = [];
  for (let i = firstDow - 1; i >= 0; i--) {
    cells.push({ day: prevMonthDays - i, outside: true });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d });
  }
  const rem = cells.length % 7;
  if (rem > 0) {
    for (let d = 1; d <= 7 - rem; d++) cells.push({ day: d, outside: true });
  }
  return cells;
}

interface CalendarMonthProps {
  year: number;
  monthIdx: number;
  selectedDay?: number;
  todayDay?: number;
  rangeStart?: number;
  rangeEnd?: number;
  onSelectDay?: (day: number) => void;
  onPrevMonth?: () => void;
  onNextMonth?: () => void;
  large?: boolean;
  tone?: 'primary' | 'accent';
}

const CalendarMonthGrid: React.FC<CalendarMonthProps> = ({
  year,
  monthIdx,
  selectedDay,
  todayDay,
  rangeStart,
  rangeEnd,
  onSelectDay,
  onPrevMonth,
  onNextMonth,
  large = false,
  tone = 'primary',
}) => {
  const days = buildMonthCells(year, monthIdx);
  const activeBg = tone === 'accent' ? 'var(--cs-button-accent-fill-default)' : 'var(--cs-background-primary)';
  const rangeBg = tone === 'accent' ? 'var(--cs-layer-accent-1-default)' : 'var(--cs-layer-primary-1-default)';
  const cellCls = large ? 'h-10 w-10 text-[13px]' : 'h-8 w-8 text-[12px]';

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-1">
        <button
          type="button"
          aria-label="Previous month"
          onClick={onPrevMonth}
          className="h-7 w-7 rounded-full inline-flex items-center justify-center cursor-pointer transition-colors hover:bg-[var(--cs-layer-primary-1-default)]"
          style={{ color: 'var(--cs-label-primary)' }}
        >
          ‹
        </button>
        <span className="text-[14px] font-semibold" style={{ color: 'var(--cs-label-primary)' }}>
          {MONTH_NAMES[monthIdx]} {year}
        </span>
        <button
          type="button"
          aria-label="Next month"
          onClick={onNextMonth}
          className="h-7 w-7 rounded-full inline-flex items-center justify-center cursor-pointer transition-colors hover:bg-[var(--cs-layer-primary-1-default)]"
          style={{ color: 'var(--cs-label-primary)' }}
        >
          ›
        </button>
      </div>

      <div className="grid grid-cols-7 text-center">
        {WEEKDAYS.map((w) => (
          <span key={w} className="text-[10px] font-medium py-1" style={{ color: 'var(--cs-label-secondary)' }}>
            {w}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-1 text-center">
        {days.map((d, idx) => {
          const isSelected = !d.outside && (d.day === selectedDay || d.day === rangeStart || d.day === rangeEnd);
          const inRange =
            !d.outside &&
            rangeStart !== undefined &&
            rangeEnd !== undefined &&
            d.day > rangeStart &&
            d.day < rangeEnd;
          const isToday = !d.outside && d.day === todayDay;

          return (
            <div
              key={`${d.day}-${idx}`}
              className="flex items-center justify-center"
              style={{
                backgroundColor: inRange ? rangeBg : undefined,
                borderTop: inRange ? '1px solid var(--cs-border-1)' : undefined,
                borderBottom: inRange ? '1px solid var(--cs-border-1)' : undefined,
              }}
            >
              <button
                type="button"
                disabled={d.outside}
                onClick={() => !d.outside && onSelectDay?.(d.day)}
                className={cn(
                  'relative inline-flex flex-col items-center justify-center font-medium transition-all duration-150 cursor-pointer disabled:cursor-default active:scale-95',
                  !d.outside && !isSelected && (
                    tone === 'accent'
                      ? 'hover:bg-[var(--cs-layer-accent-1-default)] hover:text-[var(--cs-label-accent)]'
                      : 'hover:bg-[var(--cs-layer-primary-2-default)]'
                  ),
                  !d.outside && 'hover:scale-105',
                  cellCls
                )}
                style={{
                  borderRadius: 'var(--cs-radius-small)',
                  backgroundColor: isSelected ? activeBg : undefined,
                  color: d.outside
                    ? 'var(--cs-label-tertiary)'
                    : isSelected
                      ? tone === 'accent'
                        ? 'var(--cs-label-white)'
                        : 'var(--cs-label-inverse)'
                      : 'var(--cs-label-primary)',
                }}
              >
                <span>{d.day}</span>
                {isToday && !isSelected && (
                  <span
                    className="absolute bottom-1 h-1 w-1 rounded-full"
                    style={{ backgroundColor: 'var(--cs-button-accent-fill-default)' }}
                  />
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const DatePicker: React.FC<{
  value?: string;
  onChange?: (date: string) => void;
  label?: string;
  variant?: 'default' | 'large' | 'range';
  tone?: 'primary' | 'accent';
  className?: string;
}> = ({
  variant = 'default',
  tone = 'primary',
  onChange,
  className,
}) => {
  const [year, setYear] = useState(2026);
  const [monthIdx, setMonthIdx] = useState(11); // December 2026
  const [day, setDay] = useState(7);
  const [rangeStart, setRangeStart] = useState(24);
  const [rangeEnd, setRangeEnd] = useState(31);
  const [pickingEnd, setPickingEnd] = useState(false);

  const stepMonth = (delta: number) => {
    let nextM = monthIdx + delta;
    let nextY = year;
    if (nextM < 0) { nextM = 11; nextY -= 1; }
    if (nextM > 11) { nextM = 0; nextY += 1; }
    setMonthIdx(nextM);
    setYear(nextY);
  };

  const nextMonthIdx = (monthIdx + 1) % 12;
  const nextMonthYear = monthIdx === 11 ? year + 1 : year;

  const handleSelect = (d: number) => {
    setDay(d);
    onChange?.(`${year}-${String(monthIdx + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`);
  };

  const handleRangeClick = (d: number) => {
    if (!pickingEnd) {
      setRangeStart(d);
      setRangeEnd(d);
      setPickingEnd(true);
    } else {
      if (d < rangeStart) {
        setRangeEnd(rangeStart);
        setRangeStart(d);
      } else {
        setRangeEnd(d);
      }
      setPickingEnd(false);
    }
  };

  return (
    <Card
      padding={variant === 'large' ? 'lg' : 'md'}
      className={cn(variant === 'large' ? 'w-full max-w-[360px]' : 'w-full max-w-[300px]', className)}
      style={{
        backgroundColor: 'var(--cs-background-1)',
        borderRadius: 'var(--cs-radius-xlarge)',
        boxShadow: 'var(--cs-shadow-sm)',
      }}
    >
      {variant === 'range' ? (
        <div className="space-y-6">
          <CalendarMonthGrid
            year={year}
            monthIdx={monthIdx}
            rangeStart={rangeStart}
            rangeEnd={rangeEnd}
            onSelectDay={handleRangeClick}
            onPrevMonth={() => stepMonth(-1)}
            onNextMonth={() => stepMonth(1)}
            tone={tone}
          />
          <CalendarMonthGrid
            year={nextMonthYear}
            monthIdx={nextMonthIdx}
            rangeStart={1}
            rangeEnd={4}
            onPrevMonth={() => stepMonth(-1)}
            onNextMonth={() => stepMonth(1)}
            tone={tone}
          />
        </div>
      ) : (
        <CalendarMonthGrid
          year={year}
          monthIdx={monthIdx}
          selectedDay={day}
          todayDay={9}
          onSelectDay={handleSelect}
          onPrevMonth={() => stepMonth(-1)}
          onNextMonth={() => stepMonth(1)}
          large={variant === 'large'}
          tone={tone}
        />
      )}
    </Card>
  );
};

/* 11. Command Search (Keyboard Arrow + Enter Interactive) */
export const CommandSearch: React.FC<{
  items: Array<{ id: string; label: string; group: string; shortcut?: string[] }>;
  onSelect?: (id: string) => void;
}> = ({ items, onSelect }) => {
  const [q, setQ] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const [lastPicked, setLastPicked] = useState<string | null>(null);
  const filtered = items.filter((i) => i.label.toLowerCase().includes(q.toLowerCase()));

  const choose = (item: { id: string; label: string }) => {
    setLastPicked(item.label);
    onSelect?.(item.id);
  };

  return (
    <div
      className="w-full max-w-lg border overflow-hidden"
      style={{
        backgroundColor: 'var(--cs-background-base)',
        borderColor: 'var(--cs-border-1)',
        borderRadius: 'var(--cs-radius-large)',
        boxShadow: 'var(--cs-shadow-lg)',
      }}
    >
      <div className="flex items-center gap-2.5 px-4 h-12 border-b" style={{ borderColor: 'var(--cs-border-1)' }}>
        <Search className="h-4 w-4" style={{ color: 'var(--cs-label-secondary)' }} />
        <input
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setActiveIdx(0);
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setActiveIdx((i) => Math.min(filtered.length - 1, i + 1));
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              setActiveIdx((i) => Math.max(0, i - 1));
            } else if (e.key === 'Enter' && filtered[activeIdx]) {
              e.preventDefault();
              choose(filtered[activeIdx]);
            }
          }}
          placeholder="Type a command or use ↑↓ + Enter..."
          className="w-full bg-transparent text-[14px] outline-none"
          style={{ color: 'var(--cs-label-primary)' }}
        />
        <Shortcut keys={['⌘', 'K']} />
      </div>
      <div className="p-2 max-h-56 overflow-auto">
        {filtered.map((item, idx) => {
          const highlighted = idx === activeIdx;
          return (
            <button
              key={item.id}
              type="button"
              onMouseEnter={() => setActiveIdx(idx)}
              onClick={() => choose(item)}
              className="flex w-full items-center justify-between px-3 py-2 text-[13px] rounded-lg cursor-pointer transition-colors"
              style={{
                backgroundColor: highlighted ? 'var(--cs-layer-accent-1-default)' : 'transparent',
                color: highlighted ? 'var(--cs-label-accent)' : 'var(--cs-label-primary)',
              }}
            >
              <span className="flex items-center gap-2">
                <span className="text-[11px]" style={{ color: 'var(--cs-label-tertiary)' }}>{item.group}</span>
                <span className="font-medium">{item.label}</span>
              </span>
              {item.shortcut && <Shortcut keys={item.shortcut} />}
            </button>
          );
        })}
        {lastPicked && (
          <div className="mt-1 px-3 py-1.5 text-[11px] border-t" style={{ borderColor: 'var(--cs-border-1)', color: 'var(--cs-label-secondary)' }}>
            Executed: <strong style={{ color: 'var(--cs-label-accent)' }}>{lastPicked}</strong>
          </div>
        )}
      </div>
    </div>
  );
};

/* 19. Search Field */
export const SearchField: React.FC<{
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}> = ({ value, onChange, placeholder = 'Search...', className }) => (
  <div
    className={cn('cs-field flex items-center gap-2 border h-10 px-3.5', className)}
    style={{
      borderRadius: 'var(--cs-radius-full)',
    }}
  >
    <Search className="h-4 w-4 shrink-0" style={{ color: 'var(--cs-label-secondary)' }} />
    <input
      type="search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full bg-transparent text-[14px] outline-none placeholder:opacity-55"
      style={{ color: 'var(--cs-label-primary)' }}
    />
  </div>
);

/* 16. Video Player — Matches Exact Figma Sizes (Full width, Large, Medium, Small), _Video Header & _Video progress */
export const VideoPlayer: React.FC<{
  title?: string;
  subtitle?: string;
  authorName?: string;
  authorRole?: string;
  authorAvatarSrc?: string;
  durationSeconds?: number;
  posterSrc?: string;
  variant?: 'advanced' | 'simple';
  headerVariant?: 'simple' | 'advanced';
  size?: 'full' | 'large' | 'medium' | 'small';
}> = ({
  title = 'The Last Paint',
  subtitle = 'Documentary',
  authorName = 'Lara McKensy',
  authorRole = 'UX/UI Designer',
  authorAvatarSrc = './images/avatar-maya.jpg',
  durationSeconds = 6267,
  posterSrc = './images/video-poster.jpg',
  variant = 'simple',
  headerVariant = 'simple',
  size = 'medium',
}) => {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [captions, setCaptions] = useState(false);
  const [elapsed, setElapsed] = useState(() => (durationSeconds >= 839 ? 839 : Math.round(durationSeconds * 0.36)));

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setElapsed((s) => (s >= durationSeconds ? 0 : s + 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [playing, durationSeconds]);

  const fmt = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return h > 0
      ? `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
      : `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };
  const pct = Math.min(100, Math.max(0, (elapsed / Math.max(1, durationSeconds)) * 100));

  const heightCls =
    size === 'full'
      ? 'h-[360px] sm:h-[420px]'
      : size === 'large'
        ? 'h-[320px] sm:h-[360px]'
        : size === 'small'
          ? 'h-[190px]'
          : 'h-[260px] sm:h-[290px]';

  const radiusVal =
    size === 'full' ? '0px' : size === 'small' ? '12px' : '16px';

  const isCompact = size === 'small';
  const iconBtnCls = isCompact
    ? 'h-7 w-7 rounded-full flex items-center justify-center bg-black/45 hover:bg-black/65 backdrop-blur-xs cursor-pointer transition-colors shrink-0'
    : 'h-8 w-8 rounded-full flex items-center justify-center bg-black/45 hover:bg-black/65 backdrop-blur-xs cursor-pointer transition-colors shrink-0';

  return (
    <div
      className="relative overflow-hidden w-full select-none"
      style={{
        borderRadius: radiusVal,
        backgroundColor: '#000000',
      }}
    >
      {/* Video Canvas */}
      <div
        className={cn('relative w-full flex items-center justify-center overflow-hidden cursor-pointer', heightCls)}
        onClick={() => setPlaying((p) => !p)}
      >
        <img
          src={posterSrc}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700"
          style={{ transform: playing ? 'scale(1.03)' : 'scale(1)' }}
        />
        {/* Exact Figma top + bottom subtle cinematic vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/75 pointer-events-none" />

        {/* TOP OVERLAY: _Video Header (Simple or Advanced with Avatar) */}
        <div
          onClick={(e) => e.stopPropagation()}
          className={cn('absolute inset-x-0 top-0 flex items-start justify-between gap-3 text-white', isCompact ? 'p-3' : 'p-4 sm:p-5')}
        >
          {headerVariant === 'advanced' ? (
            <div className="flex items-center gap-2.5">
              <img
                src={authorAvatarSrc}
                alt={authorName}
                className="h-9 w-9 rounded-full object-cover border border-white/25 shrink-0"
              />
              <div className="leading-tight">
                <div className="text-[13px] font-semibold">{authorName}</div>
                <div className="text-[11px] text-white/75">{authorRole}</div>
              </div>
            </div>
          ) : (
            <div className="leading-tight">
              <div className={cn('font-semibold', isCompact ? 'text-[12px]' : 'text-[14px]')}>{title}</div>
              <div className={cn('text-white/75', isCompact ? 'text-[10px]' : 'text-[11.5px]')}>{subtitle}</div>
            </div>
          )}

          <div className="flex items-center gap-2">
            {headerVariant === 'advanced' && (
              <button type="button" aria-label="Picture in Picture" className={iconBtnCls}>
                <PictureInPicture2 className="h-3.5 w-3.5" />
              </button>
            )}
            <button type="button" aria-label="More options" className={iconBtnCls}>
              <MoreVertical className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* BOTTOM OVERLAY: _Video progress (Simple or Advanced) */}
        <div
          onClick={(e) => e.stopPropagation()}
          className={cn('absolute inset-x-0 bottom-0 text-white', isCompact ? 'p-3' : 'p-4 sm:p-5')}
        >
          {variant === 'advanced' ? (
            <div className="space-y-2.5">
              <div className="flex items-end justify-between gap-4">
                <div className="leading-tight">
                  <div className="text-[15px] font-bold">{title}</div>
                  <div className="text-[11.5px] text-white/75">{subtitle}</div>
                </div>
                <span className="text-[11.5px] tabular-nums text-white/85">
                  {fmt(elapsed)} / {fmt(durationSeconds)}
                </span>
              </div>

              {/* Exact Figma ultra-thin 2px white progress line */}
              <div className="relative h-[2px] w-full rounded-full bg-white/30 cursor-pointer">
                <div className="h-full rounded-full bg-white transition-all duration-200" style={{ width: `${pct}%` }} />
                <input
                  type="range"
                  aria-label="Seek video"
                  min={0}
                  max={durationSeconds}
                  value={elapsed}
                  onChange={(e) => setElapsed(Number(e.target.value))}
                  className="absolute inset-0 -top-2.5 h-5 w-full opacity-0 cursor-pointer"
                />
              </div>

              {/* Bottom circular dark glass controls matching Figma */}
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={playing ? 'Pause' : 'Play'}
                    onClick={() => setPlaying((p) => !p)}
                    className="h-8 w-8 rounded-full flex items-center justify-center hover:bg-white/15 cursor-pointer"
                  >
                    {playing ? <Pause className="h-3.5 w-3.5 fill-current" /> : <Play className="h-3.5 w-3.5 ml-0.5 fill-current" />}
                  </button>
                  <button
                    type="button"
                    aria-label="Rewind 10s"
                    onClick={() => setElapsed((s) => Math.max(0, s - 10))}
                    className={iconBtnCls}
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Forward 10s"
                    onClick={() => setElapsed((s) => Math.min(durationSeconds, s + 10))}
                    className={iconBtnCls}
                  >
                    <RotateCw className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={muted ? 'Unmute' : 'Mute'}
                    onClick={() => setMuted((m) => !m)}
                    className={iconBtnCls}
                  >
                    {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                  </button>
                  <button
                    type="button"
                    aria-label="Toggle captions"
                    onClick={() => setCaptions((c) => !c)}
                    className={iconBtnCls}
                    style={{ backgroundColor: captions ? 'var(--cs-button-accent-fill-default)' : undefined }}
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Fullscreen"
                    className={iconBtnCls}
                  >
                    <Maximize className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                aria-label={playing ? 'Pause' : 'Play'}
                onClick={() => setPlaying((p) => !p)}
                className="h-7 w-7 rounded-full flex items-center justify-center hover:bg-white/15 cursor-pointer shrink-0"
              >
                {playing ? <Pause className="h-3.5 w-3.5 fill-current" /> : <Play className="h-3.5 w-3.5 ml-0.5 fill-current" />}
              </button>
              <div className="relative h-[2px] flex-1 rounded-full bg-white/30 cursor-pointer">
                <div className="h-full rounded-full bg-white transition-all duration-200" style={{ width: `${pct}%` }} />
                <input
                  type="range"
                  aria-label="Seek video"
                  min={0}
                  max={durationSeconds}
                  value={elapsed}
                  onChange={(e) => setElapsed(Number(e.target.value))}
                  className="absolute inset-0 -top-2.5 h-5 w-full opacity-0 cursor-pointer"
                />
              </div>
              <span className="text-[11px] tabular-nums text-white/85 shrink-0">{fmt(elapsed)}</span>
              <button
                type="button"
                aria-label={muted ? 'Unmute' : 'Mute'}
                onClick={() => setMuted((m) => !m)}
                className={iconBtnCls}
              >
                {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                aria-label="Fullscreen"
                className={iconBtnCls}
              >
                <Maximize className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
