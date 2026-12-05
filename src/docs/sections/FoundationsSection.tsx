import React from 'react';
import { Badge, Card } from '../../components';
import { GridLayout, SectionBase } from '../../patterns';
import { tokens } from '../../tokens';

const COLOR_GROUPS = [
  {
    name: 'Surfaces & Backgrounds',
    items: [
      { label: 'background/base', css: '--cs-background-base' },
      { label: 'background/1', css: '--cs-background-1' },
      { label: 'background/2', css: '--cs-background-2' },
      { label: 'background/primary', css: '--cs-background-primary' },
      { label: 'background/accent', css: '--cs-background-accent' },
      { label: 'background/accent-light', css: '--cs-background-accent-light' },
    ],
  },
  {
    name: 'Labels & Borders',
    items: [
      { label: 'label/primary', css: '--cs-label-primary' },
      { label: 'label/secondary', css: '--cs-label-secondary' },
      { label: 'label/tertiary', css: '--cs-label-tertiary' },
      { label: 'label/accent', css: '--cs-label-accent' },
      { label: 'label/error', css: '--cs-label-error' },
      { label: 'border/1', css: '--cs-border-1' },
    ],
  },
  {
    name: 'Semantic Utility Palette',
    items: [
      { label: 'utility/blue', css: '--cs-utility-blue-color' },
      { label: 'utility/green', css: '--cs-utility-green-color' },
      { label: 'utility/teal', css: '--cs-utility-teal-color' },
      { label: 'utility/purple', css: '--cs-utility-purple-color' },
      { label: 'utility/rose', css: '--cs-utility-rose-color' },
      { label: 'utility/red', css: '--cs-utility-red-color' },
      { label: 'utility/orange', css: '--cs-utility-orange-color' },
      { label: 'utility/yellow', css: '--cs-utility-yellow-color' },
    ],
  },
];

export const FoundationsSection: React.FC = () => {
  const typeEntries = Object.entries(tokens.typography.scale);
  const spaceEntries = Object.entries(tokens.spacing.space).slice(0, 11);
  const radiusEntries = Object.entries(tokens.spacing.corner);
  const shadowEntries = Object.entries(tokens.effects.shadows);

  return (
    <div className="space-y-10">
      <SectionBase
        eyebrow="Foundations · 11 Figma Pages"
        title="Color Tokens (Light & Dark Modes)"
        description="All 238 semantic Theme tokens and 168 Primitive palette tokens extracted directly from Figma. Toggle Light/Dark mode in the top bar to see every token adapt live."
      >
        <div className="space-y-6">
          {COLOR_GROUPS.map((group) => (
            <div key={group.name} className="space-y-2.5">
              <h3 className="text-[14px] font-semibold" style={{ color: 'var(--cs-label-primary)' }}>
                {group.name}
              </h3>
              <GridLayout columns={4} gap="sm">
                {group.items.map((item) => (
                  <Card key={item.css} padding="sm" className="flex items-center gap-3">
                    <span
                      className="h-10 w-10 rounded-lg border shrink-0"
                      style={{ backgroundColor: `var(${item.css})`, borderColor: 'var(--cs-border-1)' }}
                    />
                    <div className="min-w-0">
                      <div className="text-[12px] font-semibold truncate">{item.label}</div>
                      <code className="text-[11px] block truncate" style={{ color: 'var(--cs-label-secondary)' }}>
                        var({item.css})
                      </code>
                    </div>
                  </Card>
                ))}
              </GridLayout>
            </div>
          ))}
        </div>
      </SectionBase>

      <SectionBase
        eyebrow="Typography"
        title="Inter Type Scale"
        description="15 precision-tuned text styles from Display 1 (96px) to Note (10px), preserving Figma's exact line-height and negative letter-spacing."
      >
        <Card padding="none" className="divide-y overflow-hidden" style={{ borderColor: 'var(--cs-border-1)' }}>
          {typeEntries.map(([name, spec]) => (
            <div key={name} className="flex flex-wrap items-baseline justify-between gap-4 px-5 py-3.5" style={{ borderColor: 'var(--cs-border-1)' }}>
              <div className="flex items-center gap-3 min-w-[160px]">
                <Badge tone="blue">.cs-type-{name}</Badge>
                <span className="text-[11px] tabular-nums" style={{ color: 'var(--cs-label-secondary)' }}>
                  {spec.size}px / {spec.lineHeight}px · {spec.letterSpacing}px
                </span>
              </div>
              <div
                className="truncate max-w-full"
                style={{
                  fontSize: `${Math.min(spec.size, 42)}px`,
                  lineHeight: `${Math.min(spec.lineHeight, 48)}px`,
                  letterSpacing: `${spec.letterSpacing}px`,
                  fontWeight: spec.weight,
                }}
              >
                Cornerstone Design System
              </div>
            </div>
          ))}
        </Card>
      </SectionBase>

      <SectionBase
        eyebrow="Grid, Spacing & Radii"
        title="Spatial Scale & Corner Radii"
        description="Consistent 4px-based spacing ramp and corner tokens from none (0px) to full pill (9999px)."
      >
        <GridLayout columns={2} gap="md">
          <Card>
            <h3 className="text-[14px] font-semibold mb-3">Spacing Scale</h3>
            <div className="space-y-2">
              {spaceEntries.map(([k, v]) => (
                <div key={k} className="flex items-center gap-3 text-[12px]">
                  <span className="w-24 font-mono" style={{ color: 'var(--cs-label-secondary)' }}>{k}</span>
                  <span className="w-10 tabular-nums font-medium">{v}px</span>
                  <div className="h-2.5 rounded-full" style={{ width: `${Math.min(v * 2, 180)}px`, backgroundColor: 'var(--cs-button-accent-fill-default)' }} />
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h3 className="text-[14px] font-semibold mb-3">Corner Radii</h3>
            <div className="grid grid-cols-3 gap-3">
              {radiusEntries.map(([k, v]) => (
                <div
                  key={k}
                  className="h-16 border flex flex-col items-center justify-center text-[11px]"
                  style={{
                    borderRadius: `${Math.min(v, 999)}px`,
                    borderColor: 'var(--cs-border-2)',
                    backgroundColor: 'var(--cs-background-1)',
                  }}
                >
                  <span className="font-semibold">{k}</span>
                  <span style={{ color: 'var(--cs-label-secondary)' }}>{v === 9999 ? 'full' : `${v}px`}</span>
                </div>
              ))}
            </div>
          </Card>
        </GridLayout>
      </SectionBase>

      <SectionBase
        eyebrow="Effects, Material & Motion"
        title="Elevation Shadows & Backdrop Blurs"
        description="Extracted Figma drop shadows ($Shadows/xs through 2xl) and frosted glass backdrop blurs."
      >
        <GridLayout columns={4} gap="md">
          {shadowEntries.map(([k]) => (
            <div
              key={k}
              className="p-4 border text-center"
              style={{
                backgroundColor: 'var(--cs-background-base)',
                borderColor: 'var(--cs-border-1)',
                borderRadius: 'var(--cs-radius-medium)',
                boxShadow: `var(--cs-shadow-${k})`,
              }}
            >
              <div className="text-[13px] font-semibold">shadow/{k}</div>
              <code className="text-[11px]" style={{ color: 'var(--cs-label-secondary)' }}>--cs-shadow-{k}</code>
            </div>
          ))}
        </GridLayout>
      </SectionBase>
    </div>
  );
};
