import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Badge, Card, SegmentedControl } from '../../components';
import { InspectBadge, useCodeInspector } from '../components/CodeInspectorDrawer';
import { COMPONENT_STATES_MAP } from '../data/componentStates';
import type { ComponentDocEntry } from '../data/types';

export const SectionDirectory: React.FC<{
  eyebrow: string;
  title: string;
  description: string;
  items: ComponentDocEntry[];
  filter?: string;
  onSelect: (slug: string) => void;
}> = ({ eyebrow, title, description, items, filter = '', onSelect }) => {
  const uniqueCats = Array.from(new Set(items.map((i) => i.category)));
  const showCats = uniqueCats.length > 2;
  const [category, setCategory] = useState<string>('All');
  const { openInspector } = useCodeInspector();
  const q = filter.trim().toLowerCase();

  const visible = items.filter((c) => {
    const matchesCat = !showCats || category === 'All' || c.category === category;
    const matchesQ =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.figmaPage.toLowerCase().includes(q) ||
      c.summary.toLowerCase().includes(q);
    return matchesCat && matchesQ;
  });

  return (
    <div className="space-y-8">
      {/* Editorial Directory Header */}
      <div
        className="relative overflow-hidden rounded-3xl border p-7 sm:p-9 space-y-4"
        style={{
          borderColor: 'var(--cs-border-1)',
          backgroundColor: 'var(--cs-background-base)',
          boxShadow: 'var(--cs-shadow-sm)',
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[460px] h-[240px] rounded-full blur-3xl opacity-15"
          style={{ background: 'radial-gradient(circle, var(--cs-button-accent-fill-default) 0%, transparent 70%)' }}
        />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <Badge tone="blue" dot>{eyebrow}</Badge>
          <span className="text-[12px] font-mono font-medium" style={{ color: 'var(--cs-label-secondary)' }}>
            {visible.length} of {items.length} shown
          </span>
        </div>
        <div className="relative z-10 space-y-2 max-w-2xl">
          <h1 className="text-[32px] sm:text-[38px] font-bold tracking-[-0.03em] leading-[1.1] m-0" style={{ color: 'var(--cs-label-primary)' }}>
            {title}
          </h1>
          <p className="text-[15px] leading-[1.6] m-0" style={{ color: 'var(--cs-label-secondary)' }}>
            {description}
          </p>
        </div>

        {showCats && (
          <div className="relative z-10 overflow-x-auto pt-2">
            <SegmentedControl
              size="sm"
              value={category}
              onChange={setCategory}
              options={['All', ...uniqueCats].map((cat) => ({ value: cat, label: cat }))}
            />
          </div>
        )}
      </div>

      {/* Staggered Editorial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visible.map((comp, idx) => (
          <div
            key={comp.slug}
            className="cs-stagger-item relative group"
            style={{ '--cs-stagger': Math.min(idx, 12) } as React.CSSProperties}
          >
            <InspectBadge
              label={`Inspect ${comp.name} code & preview`}
              onClick={() =>
                openInspector({
                  id: comp.slug,
                  title: comp.name,
                  category: comp.category,
                  summary: comp.summary,
                  importCode: comp.importCode,
                  usageCode: comp.usageCode,
                  codeVariants: comp.codeVariants,
                  renderPreview: () => <comp.Preview />,
                  onOpenFullDocs: () => onSelect(comp.slug),
                })
              }
            />
            <Card
              interactive
              onClick={() => onSelect(comp.slug)}
              padding="none"
              className="h-full overflow-hidden cursor-pointer flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--cs-border-accent)]"
            >
              <div
                className="h-28 w-full border-b px-5 flex items-center justify-center overflow-hidden pointer-events-none select-none"
                style={{
                  backgroundColor: 'var(--cs-background-1)',
                  borderColor: 'var(--cs-border-1)',
                }}
              >
                <div className="scale-[0.88] origin-center w-full flex items-center justify-center">
                  {COMPONENT_STATES_MAP[comp.slug]?.[0]
                    ? COMPONENT_STATES_MAP[comp.slug][0].render()
                    : <comp.Preview />}
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[15.5px] font-bold tracking-tight m-0" style={{ color: 'var(--cs-label-primary)' }}>
                      {comp.name}
                    </h3>
                    <Badge tone="blue" size="sm">{comp.category}</Badge>
                  </div>
                  <p className="text-[13px] leading-[1.5] m-0 line-clamp-2" style={{ color: 'var(--cs-label-secondary)' }}>
                    {comp.summary}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t text-[12px]" style={{ borderColor: 'var(--cs-border-1)' }}>
                  <span className="font-medium" style={{ color: 'var(--cs-label-tertiary)' }}>
                    {comp.props.length > 0 ? `${comp.props.length} props` : 'Interactive showcase'}
                  </span>
                  <span
                    className="inline-flex items-center gap-1 font-semibold shrink-0 transition-transform group-hover:translate-x-0.5"
                    style={{ color: 'var(--cs-label-accent)' }}
                  >
                    Explore <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};
