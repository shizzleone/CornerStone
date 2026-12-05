import React from 'react';
import { cn } from '../lib/cn';

export interface GridCellSpec {
  id: string;
  colSpan: number;
  rowSpan: number;
  label?: string;
}

export type BentoPreset =
  | 'bento-01' | 'bento-02' | 'bento-03' | 'bento-04' | 'bento-05'
  | 'bento-06' | 'bento-07' | 'bento-08' | 'bento-09' | 'bento-10'
  | 'bento-11' | 'bento-12' | 'bento-13' | 'bento-14' | 'bento-15';

export type MasonryPreset =
  | 'masonry-01' | 'masonry-02' | 'masonry-03' | 'masonry-04' | 'masonry-05';

export type StaggeredPreset =
  | 'staggered-01' | 'staggered-02' | 'staggered-03' | 'staggered-04' | 'staggered-05'
  | 'staggered-06' | 'staggered-07' | 'staggered-08' | 'staggered-09' | 'staggered-10'
  | 'staggered-11' | 'staggered-12' | 'staggered-13' | 'staggered-14' | 'staggered-15';

export const BENTO_PRESETS: Record<BentoPreset, GridCellSpec[]> = {
  'bento-01': [
    { id: '1', colSpan: 6, rowSpan: 2, label: 'Hero Feature' },
    { id: '2', colSpan: 6, rowSpan: 1, label: 'Metric A' },
    { id: '3', colSpan: 3, rowSpan: 1, label: 'Tile B' },
    { id: '4', colSpan: 3, rowSpan: 1, label: 'Tile C' },
  ],
  'bento-02': [
    { id: '1', colSpan: 4, rowSpan: 2, label: 'Left Spotlight' },
    { id: '2', colSpan: 4, rowSpan: 1, label: 'Top Center' },
    { id: '3', colSpan: 4, rowSpan: 1, label: 'Top Right' },
    { id: '4', colSpan: 8, rowSpan: 1, label: 'Wide Bottom' },
  ],
  'bento-03': [
    { id: '1', colSpan: 8, rowSpan: 1, label: 'Banner' },
    { id: '2', colSpan: 4, rowSpan: 2, label: 'Tall Sidebar' },
    { id: '3', colSpan: 4, rowSpan: 1, label: 'Card 1' },
    { id: '4', colSpan: 4, rowSpan: 1, label: 'Card 2' },
  ],
  'bento-04': [
    { id: '1', colSpan: 4, rowSpan: 1 },
    { id: '2', colSpan: 4, rowSpan: 1 },
    { id: '3', colSpan: 4, rowSpan: 1 },
    { id: '4', colSpan: 6, rowSpan: 2 },
    { id: '5', colSpan: 6, rowSpan: 2 },
  ],
  'bento-05': [
    { id: '1', colSpan: 3, rowSpan: 2 },
    { id: '2', colSpan: 6, rowSpan: 2 },
    { id: '3', colSpan: 3, rowSpan: 1 },
    { id: '4', colSpan: 3, rowSpan: 1 },
  ],
  'bento-06': [
    { id: '1', colSpan: 5, rowSpan: 2 },
    { id: '2', colSpan: 7, rowSpan: 1 },
    { id: '3', colSpan: 4, rowSpan: 1 },
    { id: '4', colSpan: 3, rowSpan: 1 },
  ],
  'bento-07': [
    { id: '1', colSpan: 7, rowSpan: 2 },
    { id: '2', colSpan: 5, rowSpan: 1 },
    { id: '3', colSpan: 5, rowSpan: 1 },
    { id: '4', colSpan: 4, rowSpan: 1 },
    { id: '5', colSpan: 4, rowSpan: 1 },
    { id: '6', colSpan: 4, rowSpan: 1 },
  ],
  'bento-08': [
    { id: '1', colSpan: 3, rowSpan: 1 },
    { id: '2', colSpan: 6, rowSpan: 1 },
    { id: '3', colSpan: 3, rowSpan: 1 },
    { id: '4', colSpan: 4, rowSpan: 2 },
    { id: '5', colSpan: 8, rowSpan: 2 },
  ],
  'bento-09': [
    { id: '1', colSpan: 6, rowSpan: 1 },
    { id: '2', colSpan: 6, rowSpan: 1 },
    { id: '3', colSpan: 3, rowSpan: 2 },
    { id: '4', colSpan: 6, rowSpan: 2 },
    { id: '5', colSpan: 3, rowSpan: 2 },
  ],
  'bento-10': [
    { id: '1', colSpan: 4, rowSpan: 2 },
    { id: '2', colSpan: 4, rowSpan: 2 },
    { id: '3', colSpan: 4, rowSpan: 1 },
    { id: '4', colSpan: 4, rowSpan: 1 },
  ],
  'bento-11': [
    { id: '1', colSpan: 8, rowSpan: 2 },
    { id: '2', colSpan: 4, rowSpan: 1 },
    { id: '3', colSpan: 4, rowSpan: 1 },
    { id: '4', colSpan: 12, rowSpan: 1 },
  ],
  'bento-12': [
    { id: '1', colSpan: 3, rowSpan: 2 },
    { id: '2', colSpan: 3, rowSpan: 1 },
    { id: '3', colSpan: 6, rowSpan: 1 },
    { id: '4', colSpan: 6, rowSpan: 1 },
    { id: '5', colSpan: 3, rowSpan: 1 },
  ],
  'bento-13': [
    { id: '1', colSpan: 6, rowSpan: 1 },
    { id: '2', colSpan: 3, rowSpan: 1 },
    { id: '3', colSpan: 3, rowSpan: 2 },
    { id: '4', colSpan: 3, rowSpan: 1 },
    { id: '5', colSpan: 6, rowSpan: 1 },
  ],
  'bento-14': [
    { id: '1', colSpan: 4, rowSpan: 1 },
    { id: '2', colSpan: 4, rowSpan: 2 },
    { id: '3', colSpan: 4, rowSpan: 1 },
    { id: '4', colSpan: 4, rowSpan: 1 },
    { id: '5', colSpan: 4, rowSpan: 1 },
  ],
  'bento-15': [
    { id: '1', colSpan: 3, rowSpan: 3, label: 'Tall Left' },
    { id: '2', colSpan: 5, rowSpan: 1, label: 'Top Bar' },
    { id: '3', colSpan: 1, rowSpan: 1, label: 'Mini' },
    { id: '4', colSpan: 3, rowSpan: 2, label: 'Top Right' },
    { id: '5', colSpan: 6, rowSpan: 2, label: 'Center Stage' },
    { id: '6', colSpan: 3, rowSpan: 1, label: 'Right Mid' },
    { id: '7', colSpan: 3, rowSpan: 1, label: 'Bottom Left' },
    { id: '8', colSpan: 6, rowSpan: 1, label: 'Bottom Center' },
    { id: '9', colSpan: 3, rowSpan: 1, label: 'Bottom Right' },
  ],
};

export const MASONRY_PRESETS: Record<MasonryPreset, { cols: number; heights: number[] }> = {
  'masonry-01': { cols: 2, heights: [180, 120, 140, 200, 130, 160] },
  'masonry-02': { cols: 3, heights: [140, 210, 120, 190, 110, 170, 150, 130, 180] },
  'masonry-03': { cols: 3, heights: [110, 160, 220, 180, 120, 140, 150, 190, 110] },
  'masonry-04': { cols: 4, heights: [130, 180, 110, 210, 160, 120, 190, 140] },
  'masonry-05': { cols: 4, heights: [150, 150, 150, 150, 150, 260, 150, 260] },
};

export const STAGGERED_PRESETS: Record<StaggeredPreset, Array<[number, number]>> = {
  'staggered-01': [[7, 5], [5, 7]],
  'staggered-02': [[8, 4], [4, 8]],
  'staggered-03': [[6, 6], [4, 8]],
  'staggered-04': [[9, 3], [3, 9]],
  'staggered-05': [[5, 7], [7, 5]],
  'staggered-06': [[4, 4, 4], [6, 6]] as unknown as Array<[number, number]>,
  'staggered-07': [[8, 4], [6, 6]],
  'staggered-08': [[7, 5], [4, 8]],
  'staggered-09': [[5, 7], [8, 4]],
  'staggered-10': [[4, 8], [7, 5]],
  'staggered-11': [[6, 6], [8, 4]],
  'staggered-12': [[9, 3], [6, 6]],
  'staggered-13': [[7, 5], [7, 5]],
  'staggered-14': [[3, 9], [9, 3]],
  'staggered-15': [[5, 7], [6, 6]],
};

export const BentoGrid: React.FC<{
  preset?: BentoPreset;
  renderCell?: (cell: GridCellSpec, index: number) => React.ReactNode;
  className?: string;
}> = ({ preset = 'bento-15', renderCell, className }) => {
  const cells = BENTO_PRESETS[preset];
  return (
    <div className={cn('grid grid-cols-1 md:grid-cols-12 auto-rows-[76px] gap-3 w-full', className)}>
      {cells.map((cell, idx) => (
        <div
          key={cell.id}
          className="border p-4 flex flex-col justify-between transition-all hover:border-[var(--cs-border-accent)]"
          style={{
            gridColumn: `span ${cell.colSpan} / span ${cell.colSpan}`,
            gridRow: `span ${cell.rowSpan} / span ${cell.rowSpan}`,
            backgroundColor: idx === 0 ? 'var(--cs-layer-accent-1-default)' : 'var(--cs-background-base)',
            borderColor: idx === 0 ? 'var(--cs-border-accent)' : 'var(--cs-border-1)',
            borderRadius: 'var(--cs-radius-large)',
          }}
        >
          {renderCell ? (
            renderCell(cell, idx)
          ) : (
            <>
              <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--cs-label-secondary)' }}>
                {cell.label ?? `Cell ${cell.id}`}
              </span>
              <span className="text-[11px] font-mono" style={{ color: 'var(--cs-label-tertiary)' }}>
                {cell.colSpan}c × {cell.rowSpan}r
              </span>
            </>
          )}
        </div>
      ))}
    </div>
  );
};

export const MasonryGrid: React.FC<{
  preset?: MasonryPreset;
  className?: string;
}> = ({ preset = 'masonry-04', className }) => {
  const cfg = MASONRY_PRESETS[preset];
  const colClass =
    cfg.cols === 2 ? 'columns-1 sm:columns-2' : cfg.cols === 3 ? 'columns-1 sm:columns-2 lg:columns-3' : 'columns-1 sm:columns-2 lg:columns-4';
  return (
    <div className={cn(colClass, 'gap-3 w-full space-y-3', className)}>
      {cfg.heights.map((h, i) => (
        <div
          key={i}
          className="break-inside-avoid border p-4 flex flex-col justify-between"
          style={{
            height: `${h}px`,
            backgroundColor: 'var(--cs-background-base)',
            borderColor: 'var(--cs-border-1)',
            borderRadius: 'var(--cs-radius-large)',
          }}
        >
          <span className="text-[12px] font-semibold" style={{ color: 'var(--cs-label-primary)' }}>
            Tile {i + 1}
          </span>
          <span className="text-[11px] font-mono" style={{ color: 'var(--cs-label-tertiary)' }}>
            {h}px
          </span>
        </div>
      ))}
    </div>
  );
};

export const StaggeredGrid: React.FC<{
  preset?: StaggeredPreset;
  className?: string;
}> = ({ preset = 'staggered-01', className }) => {
  const rows = STAGGERED_PRESETS[preset];
  return (
    <div className={cn('space-y-3 w-full', className)}>
      {rows.map((row, rIdx) => (
        <div key={rIdx} className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {row.map((span, cIdx) => (
            <div
              key={`${rIdx}-${cIdx}`}
              className="border p-5 h-28 flex flex-col justify-between"
              style={{
                gridColumn: `span ${span} / span ${span}`,
                backgroundColor: (rIdx + cIdx) % 2 === 0 ? 'var(--cs-background-base)' : 'var(--cs-background-1)',
                borderColor: 'var(--cs-border-1)',
                borderRadius: 'var(--cs-radius-large)',
              }}
            >
              <span className="text-[13px] font-semibold">Row {rIdx + 1} · Slot {cIdx + 1}</span>
              <span className="text-[11px] font-mono" style={{ color: 'var(--cs-label-secondary)' }}>{span} / 12 cols</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};
