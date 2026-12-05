import React, { createContext, useContext, useEffect, useState } from 'react';
import { ArrowUpRight, Code2, RotateCcw, X } from 'lucide-react';
import { Badge, Button, ButtonTab, SegmentedControl } from '../../components';
import { CodeSnippet } from '../../patterns';
import { cn } from '../../lib/cn';

export interface InspectorTarget {
  id: string;
  title: string;
  category: string;
  summary?: string;
  importCode: string;
  usageCode: string;
  codeVariants?: Array<{ id: string; label: string; code: string }>;
  renderPreview: () => React.ReactNode;
  onOpenFullDocs?: () => void;
}

interface CodeInspectorContextValue {
  activeTarget: InspectorTarget | null;
  openInspector: (target: InspectorTarget) => void;
  closeInspector: () => void;
}

const CodeInspectorContext = createContext<CodeInspectorContextValue>({
  activeTarget: null,
  openInspector: () => {},
  closeInspector: () => {},
});

export const useCodeInspector = () => useContext(CodeInspectorContext);

export const CodeInspectorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTarget, setActiveTarget] = useState<InspectorTarget | null>(null);
  return (
    <CodeInspectorContext.Provider
      value={{
        activeTarget,
        openInspector: (t) => setActiveTarget(t),
        closeInspector: () => setActiveTarget(null),
      }}
    >
      {children}
      {activeTarget && (
        <CodeInspectorDrawer
          target={activeTarget}
          onClose={() => setActiveTarget(null)}
        />
      )}
    </CodeInspectorContext.Provider>
  );
};

export const InspectBadge: React.FC<{
  onClick: (e: React.MouseEvent) => void;
  label?: string;
  className?: string;
}> = ({ onClick, label = 'Inspect code & preview', className }) => (
  <button
    type="button"
    aria-label={label}
    title={label}
    onClick={(e) => {
      e.stopPropagation();
      onClick(e);
    }}
    className={cn(
      'absolute -right-2 -top-2 z-30 h-7 w-7 rounded-full inline-flex items-center justify-center cursor-pointer',
      'opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 focus-visible:opacity-100 focus-visible:scale-100',
      'transition-all duration-200 hover:scale-110 active:scale-90',
      className,
    )}
    style={{
      backgroundColor: 'var(--cs-background-primary)',
      color: 'var(--cs-label-inverse)',
      boxShadow: '0 6px 16px rgba(0, 0, 0, 0.24), 0 0 0 1px var(--cs-border-1)',
    }}
  >
    <Code2 className="h-3.5 w-3.5" />
  </button>
);

export const CodeInspectorDrawer: React.FC<{
  target: InspectorTarget;
  onClose: () => void;
}> = ({ target, onClose }) => {
  const [codeTab, setCodeTab] = useState<'usage' | 'import'>('usage');
  const [variantId, setVariantId] = useState<string>(target.codeVariants?.[0]?.id ?? 'default');
  const [surface, setSurface] = useState<'regular' | 'glass'>('regular');
  const [replay, setReplay] = useState(0);

  useEffect(() => {
    setCodeTab('usage');
    setVariantId(target.codeVariants?.[0]?.id ?? 'default');
    setReplay(0);
  }, [target.id, target.codeVariants]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const activeUsageCode =
    target.codeVariants?.find((v) => v.id === variantId)?.code ?? target.usageCode;

  return (
    <aside
      aria-label={`${target.title} code inspector`}
      className="cs-animate-page fixed top-4 right-4 bottom-4 z-50 flex w-[min(500px,calc(100vw-32px))] flex-col gap-4 overflow-y-auto rounded-2xl border p-5"
      style={{
        backgroundColor: 'var(--cs-background-base)',
        borderColor: 'var(--cs-border-1)',
        boxShadow: '0 24px 60px -16px rgba(0, 0, 0, 0.35), 0 0 0 1px var(--cs-border-1)',
      }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-[16px] font-bold tracking-tight m-0 truncate" style={{ color: 'var(--cs-label-primary)' }}>
              {target.title}
            </h3>
            <Badge tone="blue" size="sm">{target.category}</Badge>
          </div>
          {target.summary && (
            <p className="text-[12.5px] leading-[18px] m-0" style={{ color: 'var(--cs-label-secondary)' }}>
              {target.summary}
            </p>
          )}
        </div>
        <div className="flex items-center gap-1 shrink-0">
          {target.onOpenFullDocs && (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                target.onOpenFullDocs?.();
                onClose();
              }}
              title="Open full documentation page"
            >
              Docs
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Button>
          )}
          <button
            type="button"
            aria-label="Close code inspector"
            onClick={onClose}
            className="h-8 w-8 rounded-lg inline-flex items-center justify-center cursor-pointer transition-colors hover:opacity-80"
            style={{
              backgroundColor: 'var(--cs-background-1)',
              color: 'var(--cs-label-secondary)',
            }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Live Preview Stage */}
      <div
        data-surface={surface}
        className="relative rounded-xl border p-4 space-y-3"
        style={{
          backgroundColor: 'var(--cs-background-1)',
          borderColor: 'var(--cs-border-1)',
        }}
      >
        <div className="flex items-center justify-between gap-2">
          <SegmentedControl
            size="sm"
            value={surface}
            onChange={(v) => setSurface(v as 'regular' | 'glass')}
            options={[
              { value: 'regular', label: 'Regular' },
              { value: 'glass', label: 'Glass' },
            ]}
          />
          <button
            type="button"
            aria-label="Replay entrance animation"
            title="Replay animation"
            onClick={() => setReplay((r) => r + 1)}
            className="h-7 w-7 rounded-lg inline-flex items-center justify-center cursor-pointer transition-transform active:scale-90"
            style={{
              backgroundColor: 'var(--cs-background-base)',
              color: 'var(--cs-label-secondary)',
              border: '1px solid var(--cs-border-1)',
            }}
          >
            <RotateCcw
              className="h-3.5 w-3.5 transition-transform duration-300"
              style={{ transform: `rotate(${replay * -360}deg)` }}
            />
          </button>
        </div>

        <div
          key={`${target.id}-${surface}-${replay}`}
          className="w-full overflow-x-auto py-3 px-1 flex items-center justify-center min-h-[140px]"
        >
          <div className="w-full">{target.renderPreview()}</div>
        </div>
      </div>

      {/* Code Tabs + Variants */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <ButtonTab
            value={codeTab}
            onChange={(id) => setCodeTab(id as 'usage' | 'import')}
            className="w-auto border-b-0"
            items={[
              { id: 'usage', label: 'Usage' },
              { id: 'import', label: 'Import' },
            ]}
          />
          {codeTab === 'usage' && target.codeVariants && target.codeVariants.length > 1 && (
            <SegmentedControl
              size="sm"
              value={variantId}
              onChange={setVariantId}
              options={target.codeVariants.map((v) => ({ value: v.id, label: v.label }))}
            />
          )}
        </div>

        {codeTab === 'usage' ? (
          <CodeSnippet key={`${target.id}-${variantId}`} language="tsx" code={activeUsageCode} />
        ) : (
          <CodeSnippet key={`${target.id}-import`} language="ts" code={target.importCode} />
        )}
      </div>
    </aside>
  );
};
