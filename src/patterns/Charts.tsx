import React, { useState } from 'react';
import { Badge, Card } from '../components';
import { cn } from '../lib/cn';

/* ============================================================================
   CORNERSTONE DATA VISUALIZATION PATTERNS (17 Animated & Interactive Charts)
   100% Token-Driven SVG Charts (Light/Dark + Global Brand Accent Aware)
============================================================================ */

/* 1. AreaChart */
export const AreaChart: React.FC<{
  data: number[];
  labels?: string[];
  height?: number;
  className?: string;
}> = ({ data, labels, height = 220, className }) => {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const w = 520;
  const h = height;
  const padL = 34;
  const padR = 14;
  const padT = 16;
  const padB = 26;
  const maxVal = Math.max(...data, 40);
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;

  const pts = data.map((v, i) => {
    const x = padL + (i / Math.max(1, data.length - 1)) * innerW;
    const y = padT + innerH - (v / maxVal) * innerH;
    return { x, y, v };
  });

  const linePath = pts.reduce((acc, p, i) => {
    if (i === 0) return `M ${p.x} ${p.y}`;
    const prev = pts[i - 1];
    const cx = (prev.x + p.x) / 2;
    return `${acc} C ${cx} ${prev.y}, ${cx} ${p.y}, ${p.x} ${p.y}`;
  }, '');

  const areaPath = `${linePath} L ${pts[pts.length - 1].x} ${padT + innerH} L ${pts[0].x} ${padT + innerH} Z`;
  const yTicks = [0, Math.round(maxVal * 0.25), Math.round(maxVal * 0.5), Math.round(maxVal * 0.75), maxVal];

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width) return;
    const svgX = ((e.clientX - rect.left) / rect.width) * w;
    const ratio = Math.max(0, Math.min(1, (svgX - padL) / innerW));
    setHoverIdx(Math.round(ratio * Math.max(0, pts.length - 1)));
  };

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className={cn('w-full h-auto cursor-crosshair select-none touch-none', className)}
      role="img"
      aria-label="Area trend chart"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setHoverIdx(null)}
    >
      {yTicks.map((t) => {
        const y = padT + innerH - (t / maxVal) * innerH;
        return (
          <g key={t}>
            <line x1={padL} x2={w - padR} y1={y} y2={y} stroke="var(--cs-border-1)" strokeWidth="1" />
            <text x={padL - 8} y={y + 4} textAnchor="end" fontSize="10" fill="var(--cs-label-secondary)">
              {t}
            </text>
          </g>
        );
      })}
      {pts.map((p, i) => (
        <g key={i}>
          <line
            x1={p.x}
            x2={p.x}
            y1={padT}
            y2={padT + innerH}
            stroke={hoverIdx === i ? 'var(--cs-border-2)' : 'var(--cs-border-1)'}
            strokeOpacity={hoverIdx === i ? 0.9 : 0.4}
            strokeDasharray={hoverIdx === i ? '3 3' : undefined}
            strokeWidth="1"
          />
          <text x={p.x} y={h - 6} textAnchor="middle" fontSize="10" fill="var(--cs-label-secondary)">
            {labels?.[i] ?? i}
          </text>
        </g>
      ))}
      <path d={areaPath} fill="var(--cs-layer-accent-1-default)" className="cs-animate-fade" />
      <path d={linePath} fill="none" stroke="var(--cs-button-accent-fill-default)" strokeWidth="2.2" strokeLinecap="round" className="cs-chart-draw" />
      {pts.map((p, i) => (
        <g key={i} onMouseEnter={() => setHoverIdx(i)} onMouseLeave={() => setHoverIdx(null)} className="cursor-pointer">
          <circle cx={p.x} cy={p.y} r="13" fill="transparent" />
          <circle
            cx={p.x}
            cy={p.y}
            r={hoverIdx === i ? 5.5 : 3}
            fill={hoverIdx === i ? 'var(--cs-button-accent-fill-default)' : 'var(--cs-background-base)'}
            stroke="var(--cs-button-accent-fill-default)"
            strokeWidth="2"
            style={{ transition: 'r 150ms ease' }}
          />
          {hoverIdx === i && (
            <g>
              <rect x={Math.min(w - 58, Math.max(8, p.x - 22))} y={Math.max(2, p.y - 28)} width="44" height="20" rx="6" fill="var(--cs-background-primary)" />
              <text x={Math.min(w - 36, Math.max(30, p.x))} y={Math.max(15, p.y - 14)} textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--cs-label-inverse)">
                {p.v}
              </text>
            </g>
          )}
        </g>
      ))}
    </svg>
  );
};

/* 2. MultiLineChart */
export interface LineSeries {
  name: string;
  data: number[];
  color: string;
}

export const MultiLineChart: React.FC<{
  series: LineSeries[];
  labels: string[];
  height?: number;
  className?: string;
}> = ({ series, labels, height = 210, className }) => {
  const [hidden, setHidden] = useState<Record<string, boolean>>({});
  const [hoverCol, setHoverCol] = useState<number | null>(null);
  const w = 520;
  const h = height;
  const padL = 34;
  const padR = 14;
  const padT = 14;
  const padB = 26;
  const allVals = series.flatMap((s) => s.data);
  const maxVal = Math.max(...allVals, 10);
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;

  const toPts = (vals: number[]) =>
    vals.map((v, i) => ({
      x: padL + (i / Math.max(1, vals.length - 1)) * innerW,
      y: padT + innerH - (v / maxVal) * innerH,
      v,
    }));

  return (
    <div className={cn('space-y-3', className)}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-3">
          {series.map((s) => {
            const isOff = Boolean(hidden[s.name]);
            return (
              <button
                key={s.name}
                type="button"
                onClick={() => setHidden((prev) => ({ ...prev, [s.name]: !prev[s.name] }))}
                className="inline-flex items-center gap-1.5 text-[12px] font-medium cursor-pointer transition-opacity"
                style={{ color: 'var(--cs-label-primary)', opacity: isOff ? 0.38 : 1 }}
              >
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: s.color }} />
                {s.name}
              </button>
            );
          })}
        </div>
        {hoverCol !== null && (
          <span className="text-[11px] font-mono font-semibold" style={{ color: 'var(--cs-label-accent)' }}>
            {labels[hoverCol]}: {series.filter((s) => !hidden[s.name]).map((s) => `${s.name} ${s.data[hoverCol]}`).join(' · ')}
          </span>
        )}
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Multi-series line chart">
        {[0, 0.25, 0.5, 0.75, 1].map((t) => {
          const y = padT + innerH * (1 - t);
          return (
            <g key={t}>
              <line x1={padL} x2={w - padR} y1={y} y2={y} stroke="var(--cs-border-1)" strokeWidth="1" />
              <text x={padL - 8} y={y + 3} textAnchor="end" fontSize="10" fill="var(--cs-label-secondary)">
                {Math.round(maxVal * t)}
              </text>
            </g>
          );
        })}
        {labels.map((lbl, i) => {
          const x = padL + (i / Math.max(1, labels.length - 1)) * innerW;
          return (
            <g key={lbl}>
              {hoverCol === i && <line x1={x} x2={x} y1={padT} y2={padT + innerH} stroke="var(--cs-border-2)" strokeDasharray="3 3" />}
              <text x={x} y={h - 6} textAnchor="middle" fontSize="10" fill="var(--cs-label-secondary)">
                {lbl}
              </text>
              <rect
                x={x - innerW / (labels.length * 2)}
                y={padT}
                width={innerW / labels.length}
                height={innerH}
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setHoverCol(i)}
                onMouseLeave={() => setHoverCol(null)}
              />
            </g>
          );
        })}
        {series.map((s) => {
          if (hidden[s.name]) return null;
          const pts = toPts(s.data);
          const d = pts.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
          return (
            <g key={s.name} className="pointer-events-none">
              <path d={d} fill="none" stroke={s.color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="cs-chart-draw" />
              {pts.map((p, idx) => (
                <circle
                  key={idx}
                  cx={p.x}
                  cy={p.y}
                  r={hoverCol === idx ? 5 : 2.5}
                  fill="var(--cs-background-base)"
                  stroke={s.color}
                  strokeWidth="2"
                />
              ))}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/* 3. SparklineCard */
export const SparklineCard: React.FC<{
  title: string;
  value: string;
  delta: string;
  tone?: 'green' | 'red' | 'blue';
  data: number[];
  className?: string;
}> = ({ title, value, delta, tone = 'green', data, className }) => {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => ({
    x: (i / Math.max(1, data.length - 1)) * 120,
    y: 34 - ((v - min) / range) * 28,
    v,
  }));
  const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const stroke =
    tone === 'green'
      ? 'var(--cs-utility-green-color)'
      : tone === 'red'
        ? 'var(--cs-utility-red-color)'
        : 'var(--cs-button-accent-fill-default)';

  return (
    <Card padding="md" className={cn('space-y-3', className)}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[12px] font-medium" style={{ color: 'var(--cs-label-secondary)' }}>{title}</span>
        <Badge tone={tone} size="sm">{hoverIdx !== null ? `Pt ${hoverIdx + 1}: ${pts[hoverIdx].v}` : delta}</Badge>
      </div>
      <div className="flex items-end justify-between gap-3">
        <span className="text-[24px] font-bold tracking-tight" style={{ color: 'var(--cs-label-primary)' }}>{value}</span>
        <svg
          width="120"
          height="38"
          viewBox="0 0 120 38"
          className="shrink-0 overflow-visible cursor-crosshair touch-none"
          onPointerMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            if (!rect.width) return;
            const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
            setHoverIdx(Math.round(ratio * Math.max(0, pts.length - 1)));
          }}
          onPointerLeave={() => setHoverIdx(null)}
        >
          <path d={d} fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="cs-chart-draw" />
          {pts.map((p, i) => (
            <g key={i} onMouseEnter={() => setHoverIdx(i)} onMouseLeave={() => setHoverIdx(null)} className="cursor-pointer">
              <circle cx={p.x} cy={p.y} r="7" fill="transparent" />
              {hoverIdx === i && <circle cx={p.x} cy={p.y} r="3.5" fill={stroke} stroke="var(--cs-background-base)" strokeWidth="1.5" />}
            </g>
          ))}
        </svg>
      </div>
    </Card>
  );
};

/* 4. BarChart */
export const BarChart: React.FC<{ items: Array<{ label: string; value: number }>; className?: string }> = ({
  items,
  className,
}) => {
  const [hovered, setHovered] = useState<string | null>(null);
  const max = Math.max(...items.map((i) => i.value), 1);
  return (
    <div className={cn('flex items-end gap-3 h-44 pt-6', className)}>
      {items.map((item, idx) => {
        const isHover = hovered === item.label;
        return (
          <div
            key={item.label}
            onMouseEnter={() => setHovered(item.label)}
            onMouseLeave={() => setHovered(null)}
            className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end cursor-pointer"
          >
            <span
              className="text-[10.5px] font-mono font-semibold transition-opacity duration-150"
              style={{ color: isHover ? 'var(--cs-label-accent)' : 'var(--cs-label-primary)', opacity: isHover ? 1 : 0.65 }}
            >
              {item.value}
            </span>
            <div
              className="cs-chart-bar-grow w-full max-w-[36px] rounded-t-md transition-all duration-200"
              style={{
                '--cs-stagger': idx,
                height: `${Math.round((item.value / max) * 100)}%`,
                backgroundColor: 'var(--cs-button-accent-fill-default)',
                opacity: hovered && !isHover ? 0.45 : 1,
                transform: isHover ? 'scaleY(1.04)' : undefined,
              } as React.CSSProperties}
            />
            <span className="text-[11px]" style={{ color: 'var(--cs-label-secondary)' }}>{item.label}</span>
          </div>
        );
      })}
    </div>
  );
};

/* 5. StackedBarChart */
export const StackedBarChart: React.FC<{
  categories: string[];
  series: Array<{ name: string; color: string; data: number[] }>;
  className?: string;
}> = ({ categories, series, className }) => {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const totals = categories.map((_, i) => series.reduce((sum, s) => sum + (s.data[i] ?? 0), 0));
  const maxTotal = Math.max(...totals, 1);

  return (
    <div className={cn('space-y-4', className)}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-3">
          {series.map((s) => (
            <span key={s.name} className="inline-flex items-center gap-1.5 text-[12px]" style={{ color: 'var(--cs-label-primary)' }}>
              <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: s.color }} />
              {s.name}
            </span>
          ))}
        </div>
        {hoverIdx !== null && (
          <span className="text-[11px] font-mono font-semibold" style={{ color: 'var(--cs-label-accent)' }}>
            {categories[hoverIdx]} Total: {totals[hoverIdx]}
          </span>
        )}
      </div>
      <div className="flex items-end gap-3 h-40 pt-2">
        {categories.map((cat, i) => {
          const total = totals[i];
          const pctH = Math.round((total / maxTotal) * 100);
          const isH = hoverIdx === i;
          return (
            <div
              key={cat}
              onMouseEnter={() => setHoverIdx(i)}
              onMouseLeave={() => setHoverIdx(null)}
              className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end cursor-pointer"
            >
              <div
                className="cs-chart-bar-grow w-full max-w-[38px] rounded-t-md overflow-hidden flex flex-col-reverse transition-opacity"
                style={{ '--cs-stagger': i, height: `${pctH}%`, opacity: hoverIdx !== null && !isH ? 0.5 : 1 } as React.CSSProperties}
              >
                {series.map((s) => {
                  const val = s.data[i] ?? 0;
                  const segPct = total > 0 ? (val / total) * 100 : 0;
                  return <div key={s.name} style={{ height: `${segPct}%`, backgroundColor: s.color }} title={`${s.name}: ${val}`} />;
                })}
              </div>
              <span className="text-[11px]" style={{ color: isH ? 'var(--cs-label-primary)' : 'var(--cs-label-secondary)' }}>{cat}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* 6. GroupedBarChart */
export const GroupedBarChart: React.FC<{
  categories: string[];
  series: Array<{ name: string; color: string; data: number[] }>;
  className?: string;
}> = ({ categories, series, className }) => {
  const [hoverCol, setHoverCol] = useState<number | null>(null);
  const maxVal = Math.max(...series.flatMap((s) => s.data), 1);

  return (
    <div className={cn('space-y-4', className)}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-3">
          {series.map((s) => (
            <span key={s.name} className="inline-flex items-center gap-1.5 text-[12px]" style={{ color: 'var(--cs-label-primary)' }}>
              <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: s.color }} />
              {s.name}
            </span>
          ))}
        </div>
        {hoverCol !== null && (
          <span className="text-[11px] font-mono font-semibold" style={{ color: 'var(--cs-label-accent)' }}>
            {categories[hoverCol]}: {series.map((s) => `${s.name} ${s.data[hoverCol]}`).join(' · ')}
          </span>
        )}
      </div>
      <div className="flex items-end gap-2.5 h-40 pt-2">
        {categories.map((cat, i) => (
          <div
            key={cat}
            onMouseEnter={() => setHoverCol(i)}
            onMouseLeave={() => setHoverCol(null)}
            className="flex-1 min-w-0 flex flex-col items-center gap-1.5 h-full justify-end cursor-pointer"
          >
            <div className="flex items-end gap-1 h-full w-full justify-center">
              {series.map((s, si) => (
                <div
                  key={s.name}
                  className="cs-chart-bar-grow flex-1 max-w-3.5 rounded-t-sm transition-opacity"
                  style={{
                    '--cs-stagger': i + si * 0.5,
                    height: `${Math.round(((s.data[i] ?? 0) / maxVal) * 100)}%`,
                    backgroundColor: s.color,
                    opacity: hoverCol !== null && hoverCol !== i ? 0.45 : 1,
                  } as React.CSSProperties}
                />
              ))}
            </div>
            <span className="text-[11px]" style={{ color: 'var(--cs-label-secondary)' }}>{cat}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* 7. HorizontalBarChart */
export const HorizontalBarChart: React.FC<{
  items: Array<{ label: string; value: number; formatted?: string }>;
  className?: string;
}> = ({ items, className }) => {
  const [hovered, setHovered] = useState<string | null>(null);
  const max = Math.max(...items.map((i) => i.value), 1);
  return (
    <div className={cn('space-y-3', className)}>
      {items.map((item, idx) => {
        const isH = hovered === item.label;
        return (
          <div
            key={item.label}
            onMouseEnter={() => setHovered(item.label)}
            onMouseLeave={() => setHovered(null)}
            className="space-y-1 cursor-pointer"
          >
            <div className="flex items-center justify-between text-[12.5px]">
              <span className="font-medium" style={{ color: isH ? 'var(--cs-label-accent)' : 'var(--cs-label-primary)' }}>{item.label}</span>
              <span className="font-mono font-semibold" style={{ color: 'var(--cs-label-secondary)' }}>
                {item.formatted ?? item.value}
              </span>
            </div>
            <div className="h-2.5 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--cs-layer-primary-1-default)' }}>
              <div
                className="cs-chart-bar-x-grow h-full rounded-full transition-opacity"
                style={{
                  '--cs-stagger': idx,
                  width: `${Math.round((item.value / max) * 100)}%`,
                  backgroundColor: 'var(--cs-button-accent-fill-default)',
                  opacity: hovered && !isH ? 0.5 : 1,
                } as React.CSSProperties}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

/* 8. BulletChart */
export const BulletChart: React.FC<{
  items: Array<{ label: string; actual: number; target: number; max?: number }>;
  className?: string;
}> = ({ items, className }) => {
  const [hovered, setHovered] = useState<string | null>(null);
  return (
    <div className={cn('space-y-4', className)}>
      {items.map((item, idx) => {
        const m = item.max ?? 100;
        const actPct = Math.min(100, Math.round((item.actual / m) * 100));
        const tgtPct = Math.min(100, Math.round((item.target / m) * 100));
        const isH = hovered === item.label;
        return (
          <div
            key={item.label}
            onMouseEnter={() => setHovered(item.label)}
            onMouseLeave={() => setHovered(null)}
            className="space-y-1.5 cursor-pointer"
          >
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-medium" style={{ color: 'var(--cs-label-primary)' }}>{item.label}</span>
              <span className="font-mono" style={{ color: isH ? 'var(--cs-label-accent)' : 'var(--cs-label-secondary)' }}>
                {item.actual} / target {item.target}
              </span>
            </div>
            <div className="relative h-5 rounded-md overflow-hidden" style={{ backgroundColor: 'var(--cs-layer-primary-1-default)' }}>
              <div className="absolute inset-y-0 left-0 w-3/4" style={{ backgroundColor: 'var(--cs-layer-primary-2-default)' }} />
              <div
                className="cs-chart-bar-x-grow absolute top-1.5 bottom-1.5 left-0 rounded-r-sm"
                style={{ '--cs-stagger': idx, width: `${actPct}%`, backgroundColor: 'var(--cs-button-accent-fill-default)' } as React.CSSProperties}
              />
              <div
                className="absolute top-0.5 bottom-0.5 w-0.5"
                style={{ left: `${tgtPct}%`, backgroundColor: 'var(--cs-label-primary)' }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

/* 9. DonutChart */
export interface DonutSlice {
  label: string;
  value: number;
  color: string;
}

export const DonutChart: React.FC<{ slices: DonutSlice[]; size?: number; className?: string }> = ({
  slices,
  size = 180,
  className,
}) => {
  const [hovered, setHovered] = useState<string | null>(null);
  const total = slices.reduce((s, x) => s + x.value, 0) || 1;
  const r = 64;
  const stroke = 28;
  const c = 2 * Math.PI * r;
  let acc = 0;
  const activeSlice = slices.find((s) => s.label === hovered);

  return (
    <div className={cn('flex flex-col items-center gap-4', className)}>
      <div className="relative flex items-center justify-center">
        <svg width={size} height={size} viewBox="0 0 180 180" role="img" aria-label="Donut chart">
          {slices.map((s) => {
            const dash = (s.value / total) * c;
            const offset = -acc;
            acc += dash;
            const isH = hovered === s.label;
            return (
              <circle
                key={s.label}
                cx="90"
                cy="90"
                r={r}
                fill="none"
                stroke={s.color}
                strokeWidth={isH ? stroke + 4 : stroke}
                strokeDasharray={`${dash} ${c - dash}`}
                strokeDashoffset={offset}
                transform="rotate(-90 90 90)"
                className="cursor-pointer transition-all duration-150"
                style={{ opacity: hovered && !isH ? 0.45 : 1 }}
                onMouseEnter={() => setHovered(s.label)}
                onMouseLeave={() => setHovered(null)}
              />
            );
          })}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-[18px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>
            {activeSlice ? `${activeSlice.value}%` : `${total}%`}
          </span>
          <span className="text-[10.5px] font-medium" style={{ color: 'var(--cs-label-secondary)' }}>
            {activeSlice ? activeSlice.label : 'Total'}
          </span>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[12px]" style={{ color: 'var(--cs-label-primary)' }}>
        {slices.map((s) => (
          <button
            key={s.label}
            type="button"
            onMouseEnter={() => setHovered(s.label)}
            onMouseLeave={() => setHovered(null)}
            className="inline-flex items-center gap-1.5 cursor-pointer transition-opacity"
            style={{ opacity: hovered && hovered !== s.label ? 0.45 : 1 }}
          >
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: s.color }} />
            <span>{s.label} {s.value}%</span>
          </button>
        ))}
      </div>
    </div>
  );
};

/* 10. GaugeChart */
export const GaugeChart: React.FC<{
  value: number;
  label?: string;
  subtitle?: string;
  className?: string;
}> = ({ value, label = 'Health Score', subtitle = 'Optimal range', className }) => {
  const pct = Math.min(100, Math.max(0, value));
  const r = 68;
  const semiC = Math.PI * r;
  const fillLen = (pct / 100) * semiC;

  return (
    <div className={cn('flex flex-col items-center', className)}>
      <svg width="180" height="106" viewBox="0 0 180 106" role="img" aria-label={label}>
        <path
          d="M 22 92 A 68 68 0 0 1 158 92"
          fill="none"
          stroke="var(--cs-layer-primary-2-default)"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M 22 92 A 68 68 0 0 1 158 92"
          fill="none"
          stroke="var(--cs-button-accent-fill-default)"
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={`${fillLen} ${semiC}`}
          className="cs-chart-draw"
        />
        <text x="90" y="78" textAnchor="middle" fontSize="24" fontWeight="700" fill="var(--cs-label-primary)">
          {pct}%
        </text>
        <text x="90" y="96" textAnchor="middle" fontSize="11" fill="var(--cs-label-secondary)">
          {subtitle}
        </text>
      </svg>
      <div className="text-[12.5px] font-semibold mt-1" style={{ color: 'var(--cs-label-primary)' }}>{label}</div>
    </div>
  );
};

/* 11. TreemapChart */
export const TreemapChart: React.FC<{
  items: Array<{ label: string; value: number; color: string }>;
  className?: string;
}> = ({ items, className }) => {
  const [hovered, setHovered] = useState<string | null>(null);
  const total = items.reduce((s, x) => s + x.value, 0) || 1;
  return (
    <div className={cn('grid grid-cols-12 gap-2 h-40', className)}>
      {items.map((item, idx) => {
        const span = idx === 0 ? 'col-span-6' : idx === 1 ? 'col-span-6' : 'col-span-4';
        const pct = Math.round((item.value / total) * 100);
        const isH = hovered === item.label;
        return (
          <div
            key={item.label}
            onMouseEnter={() => setHovered(item.label)}
            onMouseLeave={() => setHovered(null)}
            className={cn(span, 'rounded-xl p-3 flex flex-col justify-between text-white cursor-pointer transition-all duration-150')}
            style={{
              backgroundColor: item.color,
              opacity: hovered && !isH ? 0.55 : 0.92,
              transform: isH ? 'scale(1.02)' : 'scale(1)',
            }}
          >
            <span className="text-[11.5px] font-semibold truncate">{item.label}</span>
            <span className="text-[16px] font-bold font-mono">{pct}%</span>
          </div>
        );
      })}
    </div>
  );
};

/* 12. RadarChart */
export const RadarChart: React.FC<{
  axes: string[];
  series: Array<{ name: string; values: number[]; color: string }>;
  className?: string;
}> = ({ axes, series, className }) => {
  const [hidden, setHidden] = useState<Record<string, boolean>>({});
  const cx = 110;
  const cy = 105;
  const r = 74;
  const n = axes.length;

  const pt = (idx: number, ratio: number) => {
    const angle = (idx / n) * Math.PI * 2 - Math.PI / 2;
    return { x: cx + Math.cos(angle) * r * ratio, y: cy + Math.sin(angle) * r * ratio };
  };

  return (
    <div className={cn('flex flex-col items-center gap-3', className)}>
      <svg width="220" height="210" viewBox="0 0 220 210" role="img" aria-label="Radar comparison chart">
        {[0.25, 0.5, 0.75, 1].map((lvl) => {
          const pts = axes.map((_, i) => pt(i, lvl)).map((p) => `${p.x},${p.y}`).join(' ');
          return <polygon key={lvl} points={pts} fill="none" stroke="var(--cs-border-1)" strokeWidth="1" />;
        })}
        {axes.map((ax, i) => {
          const edge = pt(i, 1);
          const lbl = pt(i, 1.18);
          return (
            <g key={ax}>
              <line x1={cx} y1={cy} x2={edge.x} y2={edge.y} stroke="var(--cs-border-1)" strokeWidth="1" />
              <text x={lbl.x} y={lbl.y + 3} textAnchor="middle" fontSize="10" fill="var(--cs-label-secondary)">
                {ax}
              </text>
            </g>
          );
        })}
        {series.map((s) => {
          if (hidden[s.name]) return null;
          const pts = s.values.map((v, i) => pt(i, Math.min(1, v / 100))).map((p) => `${p.x},${p.y}`).join(' ');
          return (
            <polygon
              key={s.name}
              points={pts}
              fill={s.color}
              fillOpacity="0.18"
              stroke={s.color}
              strokeWidth="2"
              className="cs-animate-fade"
            />
          );
        })}
      </svg>
      <div className="flex flex-wrap gap-4 text-[12px]" style={{ color: 'var(--cs-label-primary)' }}>
        {series.map((s) => (
          <button
            key={s.name}
            type="button"
            onClick={() => setHidden((prev) => ({ ...prev, [s.name]: !prev[s.name] }))}
            className="inline-flex items-center gap-1.5 cursor-pointer transition-opacity"
            style={{ opacity: hidden[s.name] ? 0.38 : 1 }}
          >
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: s.color }} />
            {s.name}
          </button>
        ))}
      </div>
    </div>
  );
};

/* 13. ScatterChart */
export const ScatterChart: React.FC<{
  points: Array<{ x: number; y: number; r?: number; label?: string }>;
  className?: string;
}> = ({ points, className }) => {
  const [hover, setHover] = useState<number | null>(null);
  const w = 360;
  const h = 200;
  const pad = 28;
  const iw = w - pad * 2;
  const ih = h - pad * 2;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={cn('w-full h-auto', className)} role="img" aria-label="Scatter distribution chart">
      {[0, 0.5, 1].map((t) => (
        <g key={t}>
          <line x1={pad} x2={w - pad} y1={pad + ih * (1 - t)} y2={pad + ih * (1 - t)} stroke="var(--cs-border-1)" strokeWidth="1" />
          <line x1={pad + iw * t} x2={pad + iw * t} y1={pad} y2={h - pad} stroke="var(--cs-border-1)" strokeWidth="1" />
        </g>
      ))}
      {points.map((p, i) => {
        const px = pad + (p.x / 100) * iw;
        const py = pad + (1 - p.y / 100) * ih;
        const isH = hover === i;
        return (
          <g key={i} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} className="cursor-pointer">
            <circle
              cx={px}
              cy={py}
              r={(p.r ?? 5) + (isH ? 2.5 : 0)}
              fill="var(--cs-button-accent-fill-default)"
              fillOpacity={isH ? 0.98 : 0.72}
              stroke="var(--cs-background-base)"
              strokeWidth="1.5"
              style={{ transition: 'r 150ms ease, fill-opacity 150ms ease' }}
            />
            {isH && p.label && (
              <text x={px} y={py - 11} textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--cs-label-primary)">
                {p.label}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
};

/* 14. HeatmapChart */
export const HeatmapChart: React.FC<{
  rows: string[];
  cols: string[];
  matrix: number[][];
  className?: string;
}> = ({ rows, cols, matrix, className }) => {
  const [hoverCell, setHoverCell] = useState<{ r: string; c: string; val: number } | null>(null);
  const max = Math.max(...matrix.flat(), 1);
  return (
    <div className={cn('space-y-2.5 overflow-x-auto', className)}>
      <div className="flex items-center justify-between text-[11px] min-h-[16px]">
        <span style={{ color: 'var(--cs-label-secondary)' }}>Intensity Matrix</span>
        {hoverCell && (
          <span className="font-mono font-semibold" style={{ color: 'var(--cs-label-accent)' }}>
            {hoverCell.r} · {hoverCell.c}: {hoverCell.val}
          </span>
        )}
      </div>
      <div className="grid gap-1.5" style={{ gridTemplateColumns: `44px repeat(${cols.length}, minmax(18px, 1fr))` }}>
        <div />
        {cols.map((c) => (
          <div key={c} className="text-center text-[10px] font-medium" style={{ color: 'var(--cs-label-secondary)' }}>
            {c}
          </div>
        ))}
        {rows.map((r, ri) => (
          <React.Fragment key={r}>
            <div className="text-[11px] font-medium flex items-center" style={{ color: 'var(--cs-label-secondary)' }}>
              {r}
            </div>
            {cols.map((c, ci) => {
              const val = matrix[ri]?.[ci] ?? 0;
              const alpha = val === 0 ? 0.06 : 0.16 + (val / max) * 0.84;
              return (
                <div
                  key={`${r}-${c}`}
                  onMouseEnter={() => setHoverCell({ r, c, val })}
                  onMouseLeave={() => setHoverCell(null)}
                  className="h-6 rounded-md cursor-pointer transition-transform hover:scale-110"
                  style={{
                    backgroundColor: 'var(--cs-button-accent-fill-default)',
                    opacity: alpha,
                  }}
                />
              );
            })}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

/* 15. HistogramChart */
export const HistogramChart: React.FC<{
  bins: Array<{ range: string; count: number }>;
  className?: string;
}> = ({ bins, className }) => {
  const [hovered, setHovered] = useState<string | null>(null);
  const max = Math.max(...bins.map((b) => b.count), 1);
  return (
    <div className={cn('space-y-2', className)}>
      <div className="flex items-end gap-1 h-36 pt-4">
        {bins.map((b, idx) => {
          const isH = hovered === b.range;
          return (
            <div
              key={b.range}
              onMouseEnter={() => setHovered(b.range)}
              onMouseLeave={() => setHovered(null)}
              className="flex-1 flex flex-col items-center justify-end h-full gap-1 cursor-pointer"
            >
              <span className="text-[10px] font-mono" style={{ color: 'var(--cs-label-accent)', opacity: isH ? 1 : 0 }}>
                {b.count}
              </span>
              <div
                className="cs-chart-bar-grow w-full rounded-t-sm transition-opacity"
                style={{
                  '--cs-stagger': idx,
                  height: `${Math.round((b.count / max) * 100)}%`,
                  backgroundColor: 'var(--cs-button-accent-fill-default)',
                  opacity: hovered && !isH ? 0.45 : 0.88,
                } as React.CSSProperties}
              />
            </div>
          );
        })}
      </div>
      <div className="flex justify-between text-[10px] font-mono" style={{ color: 'var(--cs-label-secondary)' }}>
        <span>{bins[0]?.range}</span>
        <span>{bins[bins.length - 1]?.range}</span>
      </div>
    </div>
  );
};

/* 16. FunnelChart */
export const FunnelChart: React.FC<{
  stages: Array<{ label: string; value: number; pct: string }>;
  className?: string;
}> = ({ stages, className }) => {
  const [hovered, setHovered] = useState<string | null>(null);
  const max = Math.max(...stages.map((s) => s.value), 1);
  return (
    <div className={cn('space-y-2.5', className)}>
      {stages.map((s, idx) => {
        const wPct = Math.max(18, Math.round((s.value / max) * 100));
        const isH = hovered === s.label;
        return (
          <div
            key={s.label}
            onMouseEnter={() => setHovered(s.label)}
            onMouseLeave={() => setHovered(null)}
            className="space-y-1 cursor-pointer"
          >
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-medium" style={{ color: isH ? 'var(--cs-label-accent)' : 'var(--cs-label-primary)' }}>{s.label}</span>
              <span className="font-mono" style={{ color: 'var(--cs-label-secondary)' }}>
                {s.value.toLocaleString()} · {s.pct}
              </span>
            </div>
            <div className="flex justify-center">
              <div
                className="cs-chart-bar-x-grow h-7 rounded-lg transition-all duration-200"
                style={{
                  '--cs-stagger': idx,
                  width: `${wPct}%`,
                  backgroundColor: 'var(--cs-button-accent-fill-default)',
                  opacity: hovered && !isH ? 0.4 : 1 - idx * 0.14,
                  transform: isH ? 'scale(1.02)' : undefined,
                } as React.CSSProperties}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

/* 17. SankeyChart */
export const SankeyChart: React.FC<{ className?: string }> = ({ className }) => {
  const [hovered, setHovered] = useState<string | null>(null);
  const flows = [
    { y1: 24, y2: 20, h: 24, label: 'Direct', val: '4.2k', color: 'var(--cs-button-accent-fill-default)' },
    { y1: 62, y2: 54, h: 18, label: 'Organic', val: '2.8k', color: 'var(--cs-utility-purple-color)' },
    { y1: 96, y2: 92, h: 14, label: 'Referral', val: '1.6k', color: 'var(--cs-utility-green-color)' },
  ];
  return (
    <svg viewBox="0 0 420 132" className={cn('w-full h-auto', className)} role="img" aria-label="Sankey flow diagram">
      {flows.map((f) => {
        const isH = hovered === f.label;
        return (
          <g
            key={f.label}
            onMouseEnter={() => setHovered(f.label)}
            onMouseLeave={() => setHovered(null)}
            className="cursor-pointer"
          >
            <rect x="8" y={f.y1} width="76" height={f.h} rx="6" fill={f.color} fillOpacity={hovered && !isH ? 0.45 : 0.92} />
            <text x="14" y={f.y1 + f.h / 2 + 3.5} fontSize="10" fontWeight="600" fill="#ffffff">{f.label}</text>
            <path
              d={`M 84 ${f.y1 + f.h / 2} C 190 ${f.y1 + f.h / 2}, 220 ${f.y2 + f.h / 2}, 326 ${f.y2 + f.h / 2}`}
              fill="none"
              stroke={f.color}
              strokeOpacity={isH ? 0.56 : hovered ? 0.14 : 0.30}
              strokeWidth={f.h}
              className="transition-all duration-150"
            />
            <rect x="326" y={f.y2} width="84" height={f.h} rx="6" fill={f.color} fillOpacity={hovered && !isH ? 0.45 : 0.92} />
            <text x="334" y={f.y2 + f.h / 2 + 3.5} fontSize="10" fontWeight="600" fill="#ffffff">{f.val}</text>
          </g>
        );
      })}
    </svg>
  );
};


/* 19. WaterfallChart (Bridge / MRR Movement) */
export const WaterfallChart: React.FC<{
  steps: Array<{ label: string; delta: number; total?: boolean }>;
  className?: string;
}> = ({ steps, className }) => {
  const [hovered, setHovered] = useState<string | null>(null);
  let running = 0;
  const computed = steps.map((s) => {
    if (s.total) {
      const end = running === 0 ? s.delta : running;
      running = end;
      return { ...s, start: 0, end, value: end };
    }
    const start = running;
    const end = running + s.delta;
    running = end;
    return { ...s, start, end, value: s.delta };
  });
  const maxVal = Math.max(...computed.flatMap((c) => [Math.abs(c.start), Math.abs(c.end)]), 1);

  return (
    <div className={cn('space-y-3', className)}>
      <div className="flex items-end gap-2.5 h-40 pt-4">
        {computed.map((c, idx) => {
          const low = Math.min(c.start, c.end);
          const high = Math.max(c.start, c.end);
          const bottomPct = Math.round((low / maxVal) * 100);
          const heightPct = Math.max(6, Math.round(((high - low) / maxVal) * 100));
          const isH = hovered === c.label;
          const color = c.total
            ? 'var(--cs-button-accent-fill-default)'
            : c.delta >= 0
              ? 'var(--cs-utility-green-color)'
              : 'var(--cs-utility-red-color)';
          return (
            <div
              key={c.label}
              onMouseEnter={() => setHovered(c.label)}
              onMouseLeave={() => setHovered(null)}
              className="flex-1 min-w-0 flex flex-col items-center gap-1.5 h-full justify-end cursor-pointer"
            >
              <div className="relative w-full h-full flex items-end justify-center">
                <div
                  className="cs-chart-bar-grow absolute w-full max-w-10 rounded-md transition-opacity"
                  style={{
                    '--cs-stagger': idx,
                    bottom: `${bottomPct}%`,
                    height: `${heightPct}%`,
                    backgroundColor: color,
                    opacity: hovered && !isH ? 0.5 : 1,
                  } as React.CSSProperties}
                >
                  <span
                    className="absolute -top-4 left-1/2 -translate-x-1/2 text-[10px] font-mono font-semibold whitespace-nowrap"
                    style={{ color: isH ? 'var(--cs-label-primary)' : 'var(--cs-label-secondary)' }}
                  >
                    {c.total ? c.value : `${c.delta >= 0 ? '+' : ''}${c.delta}`}
                  </span>
                </div>
              </div>
              <span className="text-[10.5px] truncate max-w-full" style={{ color: 'var(--cs-label-secondary)' }}>{c.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* 21. RadialRingChart (Concentric Multi-Ring KPIs) */
export const RadialRingChart: React.FC<{
  rings: Array<{ label: string; value: number; color: string }>;
  className?: string;
}> = ({ rings, className }) => {
  const [hovered, setHovered] = useState<string | null>(null);
  return (
    <div className={cn('flex flex-wrap items-center gap-5', className)}>
      <svg width="136" height="136" viewBox="0 0 136 136" className="shrink-0">
        {rings.map((ring, idx) => {
          const r = 56 - idx * 14;
          const circ = 2 * Math.PI * r;
          const pct = Math.max(0, Math.min(100, ring.value)) / 100;
          const isH = hovered === ring.label;
          return (
            <g
              key={ring.label}
              onMouseEnter={() => setHovered(ring.label)}
              onMouseLeave={() => setHovered(null)}
              className="cursor-pointer"
            >
              <circle cx="68" cy="68" r={r} fill="none" stroke="var(--cs-layer-primary-3-default)" strokeWidth="9" />
              <circle
                cx="68"
                cy="68"
                r={r}
                fill="none"
                stroke={ring.color}
                strokeWidth={isH ? '10.5' : '9'}
                strokeLinecap="round"
                strokeDasharray={circ}
                strokeDashoffset={circ * (1 - pct)}
                transform="rotate(-90 68 68)"
                className="cs-chart-draw"
                style={{ opacity: hovered && !isH ? 0.45 : 1, transition: 'stroke-width 150ms ease, opacity 150ms ease' }}
              />
            </g>
          );
        })}
      </svg>
      <div className="space-y-2 flex-1 min-w-[120px]">
        {rings.map((ring) => (
          <div
            key={ring.label}
            onMouseEnter={() => setHovered(ring.label)}
            onMouseLeave={() => setHovered(null)}
            className="flex items-center justify-between gap-2 text-[12px] cursor-pointer"
          >
            <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--cs-label-primary)' }}>
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: ring.color }} />
              {ring.label}
            </span>
            <span className="font-mono font-semibold" style={{ color: hovered === ring.label ? 'var(--cs-label-accent)' : 'var(--cs-label-secondary)' }}>
              {ring.value}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* 22. TimelineChart (Milestone / Gantt Phase Flow) */
export const TimelineChart: React.FC<{
  phases: Array<{ label: string; startPct: number; widthPct: number; status: string; color: string }>;
  className?: string;
}> = ({ phases, className }) => {
  const [hovered, setHovered] = useState<string | null>(null);
  return (
    <div className={cn('space-y-2.5', className)}>
      {phases.map((p, idx) => {
        const isH = hovered === p.label;
        return (
          <div
            key={p.label}
            onMouseEnter={() => setHovered(p.label)}
            onMouseLeave={() => setHovered(null)}
            className="space-y-1 cursor-pointer"
          >
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-medium" style={{ color: isH ? 'var(--cs-label-accent)' : 'var(--cs-label-primary)' }}>{p.label}</span>
              <span className="font-mono text-[11px]" style={{ color: 'var(--cs-label-secondary)' }}>{p.status}</span>
            </div>
            <div className="relative h-3 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--cs-layer-primary-2-default)' }}>
              <div
                className="cs-chart-bar-x-grow absolute top-0 bottom-0 rounded-full"
                style={{
                  '--cs-stagger': idx,
                  left: `${p.startPct}%`,
                  width: `${p.widthPct}%`,
                  backgroundColor: p.color,
                  opacity: hovered && !isH ? 0.55 : 1,
                } as React.CSSProperties}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
