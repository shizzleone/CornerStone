import React from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Layers, XCircle } from 'lucide-react';
import { Badge, Breadcrumb, Button, Card } from '../../components';
import { CodeSnippet } from '../../patterns';
import { InspectBadge, useCodeInspector } from '../components/CodeInspectorDrawer';
import { COMPONENT_STATES_MAP } from '../data/componentStates';
import type { ComponentDocEntry } from '../data/types';

interface ComponentDetailPageProps {
  sectionLabel: string;
  items: ComponentDocEntry[];
  component: ComponentDocEntry;
  onSelectComponent: (slug: string) => void;
  onBackToAll: () => void;
}

export const ComponentDetailPage: React.FC<ComponentDetailPageProps> = ({
  sectionLabel,
  items,
  component,
  onSelectComponent,
  onBackToAll,
}) => {
  const { openInspector } = useCodeInspector();
  const Preview = component.Preview;
  const stateSpecimens = COMPONENT_STATES_MAP[component.slug];
  const currentIdx = items.findIndex((i) => i.slug === component.slug);
  const prevItem = currentIdx > 0 ? items[currentIdx - 1] : null;
  const nextItem = currentIdx >= 0 && currentIdx < items.length - 1 ? items[currentIdx + 1] : null;
  const jumpTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <div className="space-y-8">
      {/* Top Breadcrumb & Header */}
      <div className="space-y-4">
        <Breadcrumb
          items={[
            { label: sectionLabel, onClick: onBackToAll },
            { label: component.name },
          ]}
        />

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="blue">{component.category}</Badge>
            </div>
            <h1 className="cs-type-h2" style={{ color: 'var(--cs-label-primary)' }}>
              {component.name}
            </h1>
            <p className="text-[15px] leading-[22px]" style={{ color: 'var(--cs-label-secondary)' }}>
              {component.summary}
            </p>
          </div>
          <Button size="sm" variant="secondary" leadingIcon={<ArrowLeft className="h-3.5 w-3.5" />} onClick={onBackToAll}>
            All {items.length} {sectionLabel}
          </Button>
        </div>

        <CodeSnippet language="import" code={component.importCode} />

        {/* On-this-page quick jump strip */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {[
            { id: 'section-preview', label: 'Preview' },
            ...(stateSpecimens && stateSpecimens.length > 0 ? [{ id: 'section-states', label: `States (${stateSpecimens.length})` }] : []),
            { id: 'section-usage', label: 'Usage' },
            { id: 'section-props', label: `Props (${component.props.length})` },
          ].map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => jumpTo(sec.id)}
              className="px-2.5 py-1 rounded-full text-[11.5px] font-medium border cursor-pointer transition-colors hover:border-[var(--cs-border-accent)]"
              style={{
                backgroundColor: 'var(--cs-background-base)',
                borderColor: 'var(--cs-border-1)',
                color: 'var(--cs-label-secondary)',
              }}
            >
              {sec.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Example Card (with corner </> Code Drawer trigger) */}
      <div id="section-preview" className="relative group scroll-mt-20">
        <InspectBadge
          label={`Inspect ${component.name} code & preview`}
          onClick={() =>
            openInspector({
              id: component.slug,
              title: component.name,
              category: component.category,
              summary: component.summary,
              importCode: component.importCode,
              usageCode: component.usageCode,
              codeVariants: component.codeVariants,
              renderPreview: () => <Preview />,
            })
          }
        />
        <Card padding="none" className="overflow-hidden">
          <div
            className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-b"
            style={{ borderColor: 'var(--cs-border-1)', backgroundColor: 'var(--cs-background-base)' }}
          >
            <span className="text-[12px] font-semibold" style={{ color: 'var(--cs-label-primary)' }}>
              Interactive Preview
            </span>
            <span className="text-[12px]" style={{ color: 'var(--cs-label-secondary)' }}>
              Hover top-right corner for code · Light &amp; Dark theme aware
            </span>
          </div>
          <div
            className="cs-density-preview p-8 min-h-[220px] flex items-center justify-center"
            style={{ backgroundColor: 'var(--cs-background-1)' }}
          >
            <Preview />
          </div>
        </Card>
      </div>

      {/* Figma Interactive States Matrix */}
      {stateSpecimens && stateSpecimens.length > 0 && (
        <Card id="section-states" className="space-y-4 scroll-mt-20">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4" style={{ color: 'var(--cs-label-accent)' }} />
                <h2 className="cs-type-title-3">Component States</h2>
              </div>
              <p className="text-[13px] mt-0.5" style={{ color: 'var(--cs-label-secondary)' }}>
                All Figma interaction states for {component.name} bound to Cornerstone state tokens.
              </p>
            </div>
            <Badge tone="blue">{stateSpecimens.length} States</Badge>
          </div>
          <div className="cs-density-preview grid grid-flow-dense grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {stateSpecimens.map((s) => (
              <div
                key={s.state}
                className={`relative group border p-4 flex flex-col justify-between gap-3 ${s.span === 2 ? 'sm:col-span-2' : ''}`}
                style={{
                  backgroundColor: 'var(--cs-background-1)',
                  borderColor: 'var(--cs-border-1)',
                  borderRadius: 'var(--cs-radius-medium)',
                }}
              >
                <InspectBadge
                  label={`Inspect ${component.name} (${s.state})`}
                  onClick={() =>
                    openInspector({
                      id: `${component.slug}-${s.state.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
                      title: `${component.name} · ${s.state}`,
                      category: component.category,
                      summary: component.summary,
                      importCode: component.importCode,
                      usageCode: s.code ?? component.usageCode,
                      codeVariants: s.code ? undefined : component.codeVariants,
                      renderPreview: s.render,
                    })
                  }
                />
                <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--cs-label-secondary)' }}>
                  {s.state}
                </span>
                <div className="flex items-center justify-start min-h-[44px]">
                  {s.render()}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Salt-Style Structured Usage Documentation */}
      <Card id="section-usage" className="space-y-5 scroll-mt-20">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[15px] font-semibold">
            <BookOpen className="h-4 w-4" style={{ color: 'var(--cs-label-accent)' }} />
            <span>Usage Guidelines</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge tone="blue" size="sm">High · 28px</Badge>
            <Badge tone="gray" size="sm">Medium · 36px</Badge>
            <Badge tone="gray" size="sm">Low · 44px</Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div
            className="rounded-xl border p-4 space-y-2.5"
            style={{ backgroundColor: 'var(--cs-background-1)', borderColor: 'var(--cs-border-1)' }}
          >
            <div className="flex items-center gap-1.5 text-[13px] font-semibold" style={{ color: 'var(--cs-utility-green-color)' }}>
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>When to use</span>
            </div>
            <ul className="space-y-1.5 m-0 pl-0 list-none text-[13.5px] leading-[20px]" style={{ color: 'var(--cs-label-secondary)' }}>
              {(component.whenToUseList ?? [component.whenToUse]).map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full shrink-0" style={{ backgroundColor: 'var(--cs-utility-green-color)' }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="rounded-xl border p-4 space-y-2.5"
            style={{ backgroundColor: 'var(--cs-background-1)', borderColor: 'var(--cs-border-1)' }}
          >
            <div className="flex items-center gap-1.5 text-[13px] font-semibold" style={{ color: 'var(--cs-utility-orange-color)' }}>
              <XCircle className="h-4 w-4 shrink-0" />
              <span>When not to use</span>
            </div>
            <ul className="space-y-1.5 m-0 pl-0 list-none text-[13.5px] leading-[20px]" style={{ color: 'var(--cs-label-secondary)' }}>
              {(
                component.whenNotToUse ?? [
                  `Avoid using ${component.name} when a simpler native or inline control communicates the same state with less visual weight.`,
                  'Do not override semantic --cs-* surface or contrast tokens with hardcoded values.',
                ]
              ).map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full shrink-0" style={{ backgroundColor: 'var(--cs-utility-orange-color)' }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>

      {/* Props API Reference */}
      <Card id="section-props" className="scroll-mt-20">
        <div className="mb-4">
          <h2 className="cs-type-title-3">Props &amp; API Reference</h2>
          <p className="text-[13px] mt-0.5" style={{ color: 'var(--cs-label-secondary)' }}>
            API specification for {component.name}.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--cs-border-1)' }}>
                <th className="py-2.5 pr-4 font-semibold">Prop</th>
                <th className="py-2.5 pr-4 font-semibold">Type</th>
                <th className="py-2.5 pr-4 font-semibold">Default</th>
                <th className="py-2.5 font-semibold">Description</th>
              </tr>
            </thead>
            <tbody>
              {component.props.map((p) => (
                <tr key={p.name} className="border-b last:border-b-0" style={{ borderColor: 'var(--cs-border-1)' }}>
                  <td className="py-3 pr-4 font-mono font-semibold" style={{ color: 'var(--cs-label-accent)' }}>
                    {p.name}
                  </td>
                  <td className="py-3 pr-4 font-mono text-[12px]" style={{ color: 'var(--cs-label-primary)' }}>
                    {p.type}
                  </td>
                  <td className="py-3 pr-4 font-mono text-[12px]" style={{ color: 'var(--cs-label-secondary)' }}>
                    {p.defaultVal}
                  </td>
                  <td className="py-3" style={{ color: 'var(--cs-label-secondary)' }}>
                    {p.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Sequential Prev / Next Component Navigation */}
      {(prevItem || nextItem) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {prevItem ? (
            <button
              type="button"
              onClick={() => onSelectComponent(prevItem.slug)}
              className="group flex items-center justify-between gap-3 p-4 rounded-2xl border text-left cursor-pointer transition-all hover:border-[var(--cs-border-accent)]"
              style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)' }}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <ArrowLeft className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-x-0.5" style={{ color: 'var(--cs-label-secondary)' }} />
                <div className="min-w-0">
                  <div className="text-[11px] font-medium" style={{ color: 'var(--cs-label-tertiary)' }}>Previous</div>
                  <div className="text-[14px] font-semibold truncate" style={{ color: 'var(--cs-label-primary)' }}>{prevItem.name}</div>
                </div>
              </div>
              <Badge tone="gray" size="sm">{prevItem.category}</Badge>
            </button>
          ) : (
            <div />
          )}
          {nextItem && (
            <button
              type="button"
              onClick={() => onSelectComponent(nextItem.slug)}
              className="group flex items-center justify-between gap-3 p-4 rounded-2xl border text-right cursor-pointer transition-all hover:border-[var(--cs-border-accent)]"
              style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)' }}
            >
              <Badge tone="gray" size="sm">{nextItem.category}</Badge>
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="min-w-0">
                  <div className="text-[11px] font-medium" style={{ color: 'var(--cs-label-tertiary)' }}>Next</div>
                  <div className="text-[14px] font-semibold truncate" style={{ color: 'var(--cs-label-primary)' }}>{nextItem.name}</div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" style={{ color: 'var(--cs-label-secondary)' }} />
              </div>
            </button>
          )}
        </div>
      )}
    </div>
  );
};
