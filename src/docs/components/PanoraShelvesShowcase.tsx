import React, { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { categories, total, type Category, type WidgetEntry } from '@/catalog';
import { InspectContext } from '@/motion/inspect';
import { SPAN } from '@/motion/widget';
import { cn } from '../../lib/cn';
import { Badge, Button, SegmentedControl } from '../../components';
import { useCodeInspector } from './CodeInspectorDrawer';

const MOUNT_MARGIN = '400px 0px';
const KEEP_MARGIN = '1400px 0px';

function useIntersecting(ref: React.RefObject<Element | null>, rootMargin: string) {
  const [hit, setHit] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setHit(e.isIntersecting), { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return hit;
}

const LazyBentoWidget: React.FC<{
  entry: WidgetEntry;
  index: number;
  onInspect: () => void;
}> = ({ entry, index, onInspect }) => {
  const ref = useRef<HTMLDivElement>(null);
  const near = useIntersecting(ref, MOUNT_MARGIN);
  const keep = useIntersecting(ref, KEEP_MARGIN);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (near) setMounted(true);
    else if (!keep) setMounted(false);
  }, [near, keep]);

  return (
    <div
      ref={ref}
      className={cn('grid grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)]', SPAN[entry.size])}
    >
      {mounted ? (
        <InspectContext.Provider value={onInspect}>
          <entry.Component index={index} />
        </InspectContext.Provider>
      ) : (
        <div
          className="h-full w-full rounded-[22px] border"
          style={{
            backgroundColor: 'var(--cs-background-base)',
            borderColor: 'var(--cs-border-1)',
          }}
        />
      )}
    </div>
  );
};

export const PanoraShelvesShowcase: React.FC = () => {
  const { openInspector } = useCodeInspector();
  const groups = useMemo(() => ['All', ...Array.from(new Set(categories.map((c) => c.group)))], []);
  const [activeGroup, setActiveGroup] = useState<string>('All');
  const [activeShelf, setActiveShelf] = useState<string>('all');
  const [replayKey, setReplayKey] = useState(0);

  const groupCategories = useMemo(
    () => categories.filter((c) => activeGroup === 'All' || c.group === activeGroup),
    [activeGroup],
  );

  const visibleShelves = useMemo(
    () => groupCategories.filter((c) => activeShelf === 'all' || c.slug === activeShelf),
    [groupCategories, activeShelf],
  );

  const openWidgetInspector = (cat: Category, entry: WidgetEntry) => {
    const name = entry.Component.name || 'Widget';
    openInspector({
      id: `panora-${cat.slug}-${entry.id}`,
      title: entry.title,
      category: `${cat.name} · ${entry.size}`,
      summary: entry.description,
      importCode: `import { ${name} } from '@cornerstone/design-system';`,
      usageCode: `import { ${name} } from '@cornerstone/design-system';\n\nexport function Dashboard() {\n  return (\n    <div className="shelf-grid">\n      <div className="bento">\n        <${name} />\n      </div>\n    </div>\n  );\n}`,
      renderPreview: () => (
        <div className="shelf-grid w-full flex justify-center">
          <div
            className="grid gap-4 [grid-auto-rows:196px]"
            style={{
              width: entry.size === 'small' ? '196px' : '408px',
              maxWidth: '100%',
              gridTemplateColumns: entry.size === 'small' ? 'minmax(0, 1fr)' : 'repeat(2, minmax(0, 1fr))',
            }}
          >
            <entry.Component />
          </div>
        </div>
      ),
    });
  };

  return (
    <div className="space-y-6 w-full text-left">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="blue" size="sm">{categories.length} Shelves</Badge>
          <Badge tone="green" size="sm">{total} Live Widgets</Badge>
        </div>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setReplayKey((k) => k + 1)}
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Replay Animations
        </Button>
      </div>

      {/* Group Tabs */}
      <div className="overflow-x-auto">
        <SegmentedControl
          size="sm"
          value={activeGroup}
          onChange={(v) => {
            setActiveGroup(v);
            setActiveShelf('all');
          }}
          options={groups.map((g) => ({
            value: g,
            label: g === 'All' ? `All (${categories.length})` : g,
          }))}
        />
      </div>

      {/* Shelf Filter Pills */}
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setActiveShelf('all')}
          className="px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer transition-colors border"
          style={{
            backgroundColor: activeShelf === 'all' ? 'var(--cs-button-accent-fill-default)' : 'var(--cs-background-base)',
            color: activeShelf === 'all' ? '#ffffff' : 'var(--cs-label-secondary)',
            borderColor: activeShelf === 'all' ? 'var(--cs-button-accent-fill-default)' : 'var(--cs-border-1)',
          }}
        >
          All in {activeGroup} ({groupCategories.reduce((sum, c) => sum + c.entries.length, 0)})
        </button>
        {groupCategories.map((c) => {
          const active = activeShelf === c.slug;
          return (
            <button
              key={c.slug}
              type="button"
              onClick={() => setActiveShelf(c.slug)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer transition-colors border"
              style={{
                backgroundColor: active ? 'var(--cs-button-accent-fill-default)' : 'var(--cs-background-base)',
                color: active ? '#ffffff' : 'var(--cs-label-secondary)',
                borderColor: active ? 'var(--cs-button-accent-fill-default)' : 'var(--cs-border-1)',
              }}
            >
              <span>{c.name}</span>
              <span className="opacity-75 font-mono text-[10.5px]">{c.entries.length}</span>
            </button>
          );
        })}
      </div>

      {/* 42 Shelves in Compact 196px Bento Grid */}
      <div key={`${activeGroup}-${activeShelf}-${replayKey}`} className="space-y-12">
        {visibleShelves.map((cat) => {
          const Icon = cat.icon;
          return (
            <section key={cat.slug} className="space-y-4">
              <div className="flex items-center justify-between gap-3 border-b pb-2.5" style={{ borderColor: 'var(--cs-border-1)' }}>
                <div className="flex items-center gap-2">
                  <Icon className="h-5 w-5" style={{ color: 'var(--cs-label-accent)' }} />
                  <h3 className="text-[16px] font-bold tracking-tight m-0" style={{ color: 'var(--cs-label-primary)' }}>
                    {cat.name}
                  </h3>
                  <Badge tone="gray" size="sm">{cat.group}</Badge>
                </div>
                <span className="text-[11.5px] font-mono" style={{ color: 'var(--cs-label-secondary)' }}>
                  {cat.entries.length} widgets
                </span>
              </div>

              <div className="shelf-grid">
                <div className="bento !justify-start">
                  {cat.entries.map((entry, idx) => (
                    <LazyBentoWidget
                      key={entry.id}
                      entry={entry}
                      index={idx}
                      onInspect={() => openWidgetInspector(cat, entry)}
                    />
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
