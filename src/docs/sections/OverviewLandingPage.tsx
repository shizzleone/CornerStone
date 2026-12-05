import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Eye,
  Figma,
  Mail,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
} from 'lucide-react';
import {
  Accordion,
  Badge,
  Button,
  Card,
  Checkbox,
  PopoverCard,
  SegmentedControl,
  Slider,
  Switch,
  TextField,
} from '../../components';
import { CodeSnippet, DatePicker } from '../../patterns';
import { InspectBadge, useCodeInspector } from '../components/CodeInspectorDrawer';
import { CornerstoneWordmark } from '../../misc';
import type { CornerstoneThemeMode } from '../../tokens';

export interface OverviewLandingPageProps {
  counts: {
    foundations: number;
    misc: number;
    components: number;
    patterns: number;
  };
  theme: CornerstoneThemeMode;
  onToggleTheme: () => void;
  onNavigateTab: (tab: 'foundations' | 'misc' | 'components' | 'patterns' | 'ai') => void;
  onNavigateItem: (section: 'foundations' | 'misc' | 'components' | 'patterns', slug: string) => void;
}

const PRIMITIVE_RAMPS = [
  {
    name: 'Brand Blue',
    steps: [
      { label: '50', hex: '#eff6ff', fg: '#1e3a8a' },
      { label: '200', hex: '#bfdbfe', fg: '#1e3a8a' },
      { label: '400', hex: '#60a5fa', fg: '#0f172a' },
      { label: '500', hex: '#004cff', fg: '#ffffff' },
      { label: '700', hex: '#1d4ed8', fg: '#ffffff' },
      { label: '900', hex: '#1e3a8a', fg: '#ffffff' },
    ],
  },
  {
    name: 'Neutral Slate',
    steps: [
      { label: '50', hex: '#f8fafc', fg: '#0f172a' },
      { label: '200', hex: '#e2e8f0', fg: '#0f172a' },
      { label: '400', hex: '#94a3b8', fg: '#0f172a' },
      { label: '600', hex: '#475569', fg: '#ffffff' },
      { label: '800', hex: '#1e293b', fg: '#ffffff' },
      { label: '950', hex: '#020617', fg: '#ffffff' },
    ],
  },
];

const RevealSection: React.FC<{
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}> = ({ children, delayMs = 0, className }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-visible={visible ? 'true' : 'false'}
      className={`cs-reveal ${className ?? ''}`}
      style={{ '--cs-reveal-delay': `${delayMs}ms` } as React.CSSProperties}
    >
      {children}
    </div>
  );
};

export const OverviewLandingPage: React.FC<OverviewLandingPageProps> = ({
  counts,
  theme,
  onToggleTheme,
  onNavigateTab,
  onNavigateItem,
}) => {
  const [stageTab, setStageTab] = useState<'components' | 'glass' | 'primitives' | 'patterns'>('components');
  const [onboardTab, setOnboardTab] = useState<'engineers' | 'designers' | 'ai'>('engineers');
  const { openInspector } = useCodeInspector();

  // Interactive Workbench States
  const [autoSync, setAutoSync] = useState(true);
  const [strictTokens, setStrictTokens] = useState(true);
  const [radiusVal, setRadiusVal] = useState(16);
  const [glassPreviewMode, setGlassPreviewMode] = useState<'light' | 'dark'>('light');
  const [springActive, setSpringActive] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      className="min-h-screen w-full transition-colors duration-300"
      style={{ backgroundColor: 'var(--cs-background-base)', color: 'var(--cs-label-primary)' }}
    >
      {/* ====================================================================
          0. STICKY EDITORIAL NAVBAR
      ==================================================================== */}
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-xl transition-colors duration-300"
        style={{
          backgroundColor: theme === 'dark' ? 'rgba(0, 0, 0, 0.78)' : 'rgba(255, 255, 255, 0.84)',
          borderColor: 'var(--cs-border-1)',
        }}
      >
        <div className="max-w-[1240px] mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center cursor-pointer transition-opacity hover:opacity-80"
            aria-label="Cornerstone Design System Home"
          >
            <CornerstoneWordmark height={22} color="var(--cs-label-primary)" />
          </button>

          <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
            {[
              { label: 'Getting Started', onClick: () => scrollTo('cs-getting-started') },
              { label: 'Primitives', onClick: () => onNavigateTab('foundations') },
              { label: 'Components', onClick: () => onNavigateTab('components') },
              { label: 'Patterns', onClick: () => onNavigateTab('patterns') },
              { label: 'AI Spec', onClick: () => onNavigateTab('ai') },
            ].map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={link.onClick}
                className="text-[13.5px] font-medium cursor-pointer transition-colors hover:text-[var(--cs-label-primary)]"
                style={{ color: 'var(--cs-label-secondary)' }}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <Button
              size="sm"
              variant="secondary"
              onClick={onToggleTheme}
              leadingIcon={theme === 'light' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            >
              {theme === 'light' ? 'Dark' : 'Light'}
            </Button>
            <Button
              size="sm"
              variant="primary"
              trailingIcon={<ArrowRight className="h-3.5 w-3.5" />}
              onClick={() => onNavigateTab('components')}
            >
              Documentation
            </Button>
          </div>
        </div>
      </header>

      {/* ====================================================================
          1. EDITORIAL HERO SECTION (OPEN CANVAS + INTERACTIVE WORKBENCH)
      ==================================================================== */}
      <section className="relative overflow-hidden border-b" style={{ borderColor: 'var(--cs-border-1)' }}>
        {/* Subtle Architectural Dot Matrix */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.32]"
          style={{
            backgroundImage: 'radial-gradient(var(--cs-border-2) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
            maskImage: 'linear-gradient(to bottom, black 35%, transparent 95%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 35%, transparent 95%)',
          }}
        />
        <div
          aria-hidden="true"
          className="cs-aura-drift pointer-events-none absolute -top-32 left-1/2 w-[920px] h-[440px] rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(circle, var(--cs-button-accent-fill-default) 0%, transparent 70%)' }}
        />

        <div className="relative z-10 max-w-[1240px] mx-auto px-6 sm:px-8 pt-16 sm:pt-24 pb-20 sm:pb-24 space-y-14">
          {/* Centered Editorial Title Block */}
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="cs-stagger-item inline-flex items-center gap-2.5" style={{ '--cs-stagger': 0 } as React.CSSProperties}>
              <Badge tone="blue" dot>Cornerstone 1.0</Badge>
              <span className="text-[12.5px] font-medium" style={{ color: 'var(--cs-label-secondary)' }}>
                Figma Variables · React · Tailwind · AI-Ready
              </span>
            </div>

            <h1
              className="cs-stagger-item text-[40px] sm:text-[56px] lg:text-[64px] font-bold leading-[1.04] tracking-[-0.035em] m-0"
              style={{ color: 'var(--cs-label-primary)', '--cs-stagger': 1 } as React.CSSProperties}
            >
              Interface foundations built for{' '}
              <span style={{ color: 'var(--cs-label-accent)' }}>precision</span> and scale.
            </h1>

            <p
              className="cs-stagger-item text-[17px] sm:text-[19px] leading-[1.6] max-w-2xl mx-auto m-0"
              style={{ color: 'var(--cs-label-secondary)', '--cs-stagger': 2 } as React.CSSProperties}
            >
              One unified system of Light &amp; Dark semantic tokens, adaptive Liquid Glass surfaces, accessible React components, and production patterns — synced 1-to-1 with Figma.
            </p>

            <div
              className="cs-stagger-item flex flex-wrap items-center justify-center gap-3 pt-2"
              style={{ '--cs-stagger': 3 } as React.CSSProperties}
            >
              <Button
                variant="glow"
                size="lg"
                trailingIcon={<ArrowRight className="h-4 w-4" />}
                onClick={() => onNavigateTab('components')}
              >
                Browse Components
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => scrollTo('cs-getting-started')}
              >
                Getting Started
              </Button>
              <Button
                variant="ghost"
                size="lg"
                onClick={() => onNavigateItem('foundations', 'color')}
              >
                Explore Primitives
              </Button>
            </div>
          </div>

          {/* Interactive Live Workbench Stage with Animated Segmented Tabs */}
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <SegmentedControl
                size="md"
                value={stageTab}
                onChange={(v) => setStageTab(v as typeof stageTab)}
                options={[
                  { value: 'components', label: 'Components' },
                  { value: 'glass', label: 'Liquid Glass' },
                  { value: 'primitives', label: 'Primitives' },
                  { value: 'patterns', label: 'Patterns' },
                ]}
              />
              <span className="text-[12.5px] font-medium" style={{ color: 'var(--cs-label-secondary)' }}>
                Live interactive preview · responds to Light/Dark &amp; the bottom-right accent dock
              </span>
            </div>

            <div
              key={stageTab}
              className="cs-animate-page rounded-3xl border p-6 sm:p-8 transition-colors"
              style={{
                backgroundColor: 'var(--cs-background-1)',
                borderColor: 'var(--cs-border-1)',
                boxShadow: 'var(--cs-shadow-lg)',
              }}
            >
              {stageTab === 'components' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Left: Controls & Inputs */}
                  <Card padding="lg" className="lg:col-span-5 space-y-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-[15px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>Interactive Controls</div>
                        <div className="text-[12px]" style={{ color: 'var(--cs-label-secondary)' }}>Try toggling, sliding, or typing</div>
                      </div>
                      <Badge tone="green" dot>WCAG AAA</Badge>
                    </div>
                    <TextField label="Workspace Name" defaultValue="Cornerstone Studio" placeholder="Enter name" />
                    <div className="space-y-3 pt-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[13px] font-medium" style={{ color: 'var(--cs-label-primary)' }}>Auto-sync Figma Tokens</span>
                        <Switch checked={autoSync} onChange={setAutoSync} tone="accent" />
                      </div>
                      <Checkbox checked={strictTokens} onChange={setStrictTokens} label="Enforce zero hardcoded hex colors" />
                    </div>
                    <div className="space-y-1.5 pt-1">
                      <div className="flex items-center justify-between text-[12px]">
                        <span style={{ color: 'var(--cs-label-secondary)' }}>Surface Radius</span>
                        <span className="font-mono font-semibold" style={{ color: 'var(--cs-label-primary)' }}>{radiusVal}px</span>
                      </div>
                      <Slider value={radiusVal} onChange={setRadiusVal} min={4} max={28} />
                    </div>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <Button variant="accent" size="sm">Save</Button>
                      <Button variant="shiny" size="sm">Preview</Button>
                      <Button variant="gradient" size="sm" leadingIcon={<Sparkles className="h-3.5 w-3.5" />}>Publish</Button>
                    </div>
                  </Card>

                  {/* Middle: Live DatePicker */}
                  <div className="lg:col-span-4 flex justify-center">
                    <DatePicker variant="default" tone="accent" />
                  </div>

                  {/* Right: Live Popover & Badges */}
                  <div className="lg:col-span-3 flex flex-col items-center lg:items-end gap-5 pt-2">
                    <PopoverCard
                      alignment="top-center"
                      variant="default"
                      title="Token Update"
                      description="Accent & theme variables propagate in real time."
                      primaryLabel="Apply"
                      secondaryLabel="Later"
                    />
                    <div className="flex flex-wrap justify-center lg:justify-end gap-2">
                      <Badge tone="blue">v1.0</Badge>
                      <Badge tone="purple">Tokens</Badge>
                      <Badge tone="green" dot>Ready</Badge>
                    </div>
                  </div>
                </div>
              )}

              {stageTab === 'glass' && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="text-[15px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>
                        Adaptive Liquid Glass Surfaces
                      </div>
                      <div className="text-[12.5px]" style={{ color: 'var(--cs-label-secondary)' }}>
                        Frosted snow in Light Mode and obsidian inner-glow in Dark Mode with guaranteed contrast.
                      </div>
                    </div>
                    <SegmentedControl
                      size="sm"
                      value={glassPreviewMode}
                      onChange={(v) => setGlassPreviewMode(v as 'light' | 'dark')}
                      options={[
                        { value: 'light', label: 'Light Glass' },
                        { value: 'dark', label: 'Dark Glass' },
                      ]}
                    />
                  </div>

                  <div
                    data-glass-mode={glassPreviewMode}
                    className="rounded-2xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-5 border transition-all duration-300"
                    style={{
                      borderColor: 'var(--cs-border-1)',
                      background:
                        glassPreviewMode === 'light'
                          ? 'radial-gradient(circle at 12% 16%, #60a5fa 0%, transparent 45%), radial-gradient(circle at 86% 24%, #818cf8 0%, transparent 48%), radial-gradient(circle at 35% 88%, #fed7aa 0%, #f1f5f9 70%)'
                          : 'radial-gradient(circle at 18% 18%, rgba(56,189,248,0.32) 0%, transparent 48%), radial-gradient(circle at 84% 82%, rgba(168,85,247,0.30) 0%, transparent 50%), #060715',
                    }}
                  >
                    <div className="relative group">
                      <InspectBadge
                        label="Inspect Thin Glass Card code"
                        onClick={() =>
                          openInspector({
                            id: 'overview-glass-thin',
                            title: 'Glass Card · Thin Tier',
                            category: 'Materials',
                            summary: 'Airy 16px translucent tint for floating pills, chips, and subtle HUD overlays.',
                            importCode: `import { Card, Badge, Button } from '@cornerstone/design-system';`,
                            usageCode: `<Card glass="thin" padding="md" className="space-y-3">\n  <div className="flex items-center justify-between">\n    <span>Thin Tier</span>\n    <Badge appearance="glass" size="sm">16px</Badge>\n  </div>\n  <Button variant="glass" size="sm">Inspect Thin</Button>\n</Card>`,
                            renderPreview: () => (
                              <Card glass="thin" padding="md" className="space-y-3">
                                <div className="flex items-center justify-between">
                                  <span className="text-[14px] font-semibold" style={{ color: 'var(--cs-glass-fg)' }}>Thin Tier</span>
                                  <Badge appearance="glass" size="sm">16px</Badge>
                                </div>
                                <Button variant="glass" size="sm">Inspect Thin</Button>
                              </Card>
                            ),
                            onOpenFullDocs: () => onNavigateItem('foundations', 'material'),
                          })
                        }
                      />
                      <Card glass="thin" padding="md" className="space-y-3 h-full">
                        <div className="flex items-center justify-between">
                          <span className="text-[14px] font-semibold" style={{ color: 'var(--cs-glass-fg)' }}>Thin Tier</span>
                          <Badge appearance="glass" size="sm">16px</Badge>
                        </div>
                        <p className="text-[12.5px] m-0 leading-relaxed" style={{ color: 'var(--cs-glass-fg-muted)' }}>
                          Airy translucent tint for floating pills, chips, and subtle HUD overlays.
                        </p>
                        <Button variant="glass" size="sm">Inspect Thin</Button>
                      </Card>
                    </div>

                    <div className="relative group">
                      <InspectBadge
                        label="Inspect Regular Glass Card code"
                        onClick={() =>
                          openInspector({
                            id: 'overview-glass-regular',
                            title: 'Glass Card · Regular Tier',
                            category: 'Materials',
                            summary: 'Balanced 24px optical blur with specular bevel rim for navigation bars and cards.',
                            importCode: `import { Card, Badge, Button } from '@cornerstone/design-system';`,
                            usageCode: `<Card glass="regular" padding="md" className="space-y-3">\n  <div className="flex items-center justify-between">\n    <span>Regular Tier</span>\n    <Badge appearance="glass" size="sm" dot>24px</Badge>\n  </div>\n  <Button variant="glass" size="sm">Inspect Regular</Button>\n</Card>`,
                            renderPreview: () => (
                              <Card glass="regular" padding="md" className="space-y-3">
                                <div className="flex items-center justify-between">
                                  <span className="text-[14px] font-semibold" style={{ color: 'var(--cs-glass-fg)' }}>Regular Tier</span>
                                  <Badge appearance="glass" size="sm" dot>24px</Badge>
                                </div>
                                <Button variant="glass" size="sm">Inspect Regular</Button>
                              </Card>
                            ),
                            onOpenFullDocs: () => onNavigateItem('foundations', 'material'),
                          })
                        }
                      />
                      <Card glass="regular" padding="md" className="space-y-3 h-full">
                        <div className="flex items-center justify-between">
                          <span className="text-[14px] font-semibold" style={{ color: 'var(--cs-glass-fg)' }}>Regular Tier</span>
                          <Badge appearance="glass" size="sm" dot>24px</Badge>
                        </div>
                        <p className="text-[12.5px] m-0 leading-relaxed" style={{ color: 'var(--cs-glass-fg-muted)' }}>
                          Balanced optical blur with specular bevel rim for navigation bars and cards.
                        </p>
                        <Button variant="glass" size="sm">Inspect Regular</Button>
                      </Card>
                    </div>

                    <div className="relative group">
                      <InspectBadge
                        label="Inspect Thick Glass Card code"
                        onClick={() =>
                          openInspector({
                            id: 'overview-glass-thick',
                            title: 'Glass Card · Thick Tier',
                            category: 'Materials',
                            summary: 'High-legibility 40px frosted sheet built for dense reading surfaces and popovers.',
                            importCode: `import { Card, Badge, Button } from '@cornerstone/design-system';`,
                            usageCode: `<Card glass="thick" padding="md" className="space-y-3">\n  <div className="flex items-center justify-between">\n    <span>Thick Tier</span>\n    <Badge appearance="glass" size="sm">40px</Badge>\n  </div>\n  <Button variant="glow" size="sm">Apply System</Button>\n</Card>`,
                            renderPreview: () => (
                              <Card glass="thick" padding="md" className="space-y-3">
                                <div className="flex items-center justify-between">
                                  <span className="text-[14px] font-semibold" style={{ color: 'var(--cs-glass-fg)' }}>Thick Tier</span>
                                  <Badge appearance="glass" size="sm">40px</Badge>
                                </div>
                                <Button variant="glow" size="sm">Apply System</Button>
                              </Card>
                            ),
                            onOpenFullDocs: () => onNavigateItem('foundations', 'material'),
                          })
                        }
                      />
                      <Card glass="thick" padding="md" className="space-y-3 h-full">
                        <div className="flex items-center justify-between">
                          <span className="text-[14px] font-semibold" style={{ color: 'var(--cs-glass-fg)' }}>Thick Tier</span>
                          <Badge appearance="glass" size="sm">40px</Badge>
                        </div>
                        <p className="text-[12.5px] m-0 leading-relaxed" style={{ color: 'var(--cs-glass-fg-muted)' }}>
                          High-legibility frosted sheet built for dense reading surfaces and popovers.
                        </p>
                        <Button variant="glow" size="sm">Apply System</Button>
                      </Card>
                    </div>
                  </div>
                </div>
              )}

              {stageTab === 'primitives' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                  <Card padding="lg" className="lg:col-span-7 space-y-5">
                    <div>
                      <div className="text-[15px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>Primitive Color Scales</div>
                      <div className="text-[12.5px]" style={{ color: 'var(--cs-label-secondary)' }}>Aliased into Light &amp; Dark semantic variables</div>
                    </div>
                    <div className="space-y-4">
                      {PRIMITIVE_RAMPS.map((ramp) => (
                        <div key={ramp.name} className="space-y-1.5">
                          <div className="text-[11.5px] font-semibold uppercase tracking-wider" style={{ color: 'var(--cs-label-secondary)' }}>
                            {ramp.name}
                          </div>
                          <div className="grid grid-cols-6 gap-2">
                            {ramp.steps.map((s) => (
                              <div
                                key={s.label}
                                className="h-12 rounded-xl p-2 flex flex-col justify-end font-mono text-[10.5px] font-semibold border border-black/5"
                                style={{ backgroundColor: s.hex, color: s.fg }}
                              >
                                {s.label}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>

                  <Card padding="lg" className="lg:col-span-5 flex flex-col justify-between gap-4">
                    <div>
                      <div className="text-[15px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>Type &amp; Spacing Hierarchy</div>
                      <div className="text-[12.5px]" style={{ color: 'var(--cs-label-secondary)' }}>Inter Variable v4.1 · 4px Base Grid</div>
                    </div>
                    <div className="space-y-3 border-t pt-4" style={{ borderColor: 'var(--cs-border-1)' }}>
                      <div className="flex items-baseline justify-between">
                        <span className="text-[28px] font-bold tracking-tight" style={{ color: 'var(--cs-label-primary)' }}>Display</span>
                        <span className="font-mono text-[11px]" style={{ color: 'var(--cs-label-secondary)' }}>48px / -0.03em</span>
                      </div>
                      <div className="flex items-baseline justify-between">
                        <span className="text-[20px] font-semibold tracking-tight" style={{ color: 'var(--cs-label-primary)' }}>Heading</span>
                        <span className="font-mono text-[11px]" style={{ color: 'var(--cs-label-secondary)' }}>24px / -0.02em</span>
                      </div>
                      <div className="flex items-baseline justify-between">
                        <span className="text-[14px]" style={{ color: 'var(--cs-label-secondary)' }}>Body Regular</span>
                        <span className="font-mono text-[11px]" style={{ color: 'var(--cs-label-secondary)' }}>15px / 1.6</span>
                      </div>
                    </div>
                    <Button variant="secondary" size="sm" trailingIcon={<ArrowRight className="h-3.5 w-3.5" />} onClick={() => onNavigateItem('foundations', 'typography')}>
                      Inspect Typography
                    </Button>
                  </Card>
                </div>
              )}

              {stageTab === 'patterns' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="relative group lg:col-span-6">
                    <InspectBadge
                      label="Inspect Accordion Pattern code"
                      onClick={() =>
                        openInspector({
                          id: 'overview-accordion',
                          title: 'Accordion Pattern',
                          category: 'Patterns',
                          summary: 'Expandable disclosure list using Cornerstone fill surface and motion tokens.',
                          importCode: `import { Accordion } from '@cornerstone/design-system';`,
                          usageCode: `<Accordion\n  variant="fill"\n  defaultOpen={['p1']}\n  items={[\n    { id: 'p1', title: 'How are tokens synced with Figma?', content: 'Every variable carries Light/Dark values.' },\n    { id: 'p2', title: 'Custom brand accents?', content: 'Switch accents via setCornerstoneAccent().' },\n  ]}\n/>`,
                          renderPreview: () => (
                            <Accordion
                              variant="fill"
                              defaultOpen={['p1']}
                              items={[
                                { id: 'p1', title: 'How are tokens synced with Figma?', content: 'Every variable carries exact Light/Dark values and WEB var(--cs-*) code syntax.' },
                                { id: 'p2', title: 'Does Cornerstone support custom brand accents?', content: 'Yes — switch any accent via setCornerstoneAccent() or the floating radial dock.' },
                              ]}
                            />
                          ),
                          onOpenFullDocs: () => onNavigateItem('components', 'accordion'),
                        })
                      }
                    />
                    <Card padding="lg" className="space-y-4">
                      <div className="text-[15px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>Accordion Pattern</div>
                      <Accordion
                        variant="fill"
                        defaultOpen={['p1']}
                        items={[
                          {
                            id: 'p1',
                            title: 'How are tokens synced with Figma?',
                            content: 'Every variable carries exact Light/Dark values and WEB var(--cs-*) code syntax.',
                          },
                          {
                            id: 'p2',
                            title: 'Does Cornerstone support custom brand accents?',
                            content: 'Yes — switch any accent via setCornerstoneAccent() or the floating radial dock.',
                          },
                        ]}
                      />
                    </Card>
                  </div>

                  <div className="relative group lg:col-span-6">
                    <InspectBadge
                      label="Inspect Auth & Form Pattern code"
                      onClick={() =>
                        openInspector({
                          id: 'overview-auth-form',
                          title: 'Auth & Form Pattern',
                          category: 'Patterns',
                          summary: 'Accessible form pattern combining TextField validation and primary Button.',
                          importCode: `import { TextField, Button } from '@cornerstone/design-system';`,
                          usageCode: `<div className="space-y-3">\n  <TextField label="Work Email" type="email" defaultValue="team@cornerstone.dev" />\n  <Button variant="primary" className="w-full">Continue with Email</Button>\n</div>`,
                          renderPreview: () => (
                            <div className="space-y-3">
                              <TextField label="Work Email" type="email" defaultValue="team@cornerstone.dev" />
                              <Button variant="primary" className="w-full">Continue with Email</Button>
                            </div>
                          ),
                          onOpenFullDocs: () => onNavigateItem('patterns', 'forms'),
                        })
                      }
                    />
                    <Card padding="lg" className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="text-[15px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>Auth &amp; Form Pattern</div>
                        <Button variant="ghost" size="sm" onClick={() => onNavigateItem('patterns', 'forms')}>Open Forms</Button>
                      </div>
                      <div className="space-y-3">
                        <TextField label="Work Email" type="email" defaultValue="team@cornerstone.dev" />
                        <Button variant="primary" className="w-full">Continue with Email</Button>
                      </div>
                    </Card>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          2. CLEAN SYSTEM INDEX (01 - 04) + LIVE PIPELINE
      ==================================================================== */}
      <RevealSection className="max-w-[1240px] mx-auto px-6 sm:px-8 py-20 sm:py-24 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="text-[12px] font-bold uppercase tracking-[0.08em]" style={{ color: 'var(--cs-label-accent)' }}>
              Architecture
            </div>
            <h2 className="text-[30px] sm:text-[36px] font-bold tracking-[-0.025em] leading-[1.15] m-0" style={{ color: 'var(--cs-label-primary)' }}>
              Four layers, one coherent language.
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed max-w-md m-0" style={{ color: 'var(--cs-label-secondary)' }}>
            From raw color ramps to composed multi-step patterns, every layer builds strictly on the one beneath it.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border rounded-2xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x" style={{ borderColor: 'var(--cs-border-1)' }}>
          {[
            {
              num: '01',
              tab: 'foundations' as const,
              title: 'Foundations',
              count: `${counts.foundations} pages`,
              desc: 'Color primitives, Light/Dark tokens, typography, shadows, gradients, materials, and physics motion.',
            },
            {
              num: '02',
              tab: 'components' as const,
              title: 'Components',
              count: `${counts.components} pages`,
              desc: 'Accessible buttons, inputs, popovers, accordions, badges, dialogs, and controls with state matrices.',
            },
            {
              num: '03',
              tab: 'patterns' as const,
              title: 'Patterns',
              count: `${counts.patterns} pages`,
              desc: 'Forms, calendars, color pickers, notifications, mega menus, video players, and section layouts.',
            },
            {
              num: '04',
              tab: 'misc' as const,
              title: 'Brand & Utilities',
              count: `${counts.misc} pages`,
              desc: 'App store badges, avatars, country flags, loading indicators, and status badges.',
            },
          ].map((item) => (
            <button
              key={item.num}
              type="button"
              onClick={() => onNavigateTab(item.tab)}
              className="group text-left p-7 flex flex-col justify-between gap-8 cursor-pointer transition-colors hover:bg-[var(--cs-layer-primary-1-default)]"
              style={{ borderColor: 'var(--cs-border-1)' }}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[12px] font-semibold" style={{ color: 'var(--cs-label-accent)' }}>{item.num}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-50 transition-all group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: 'var(--cs-label-primary)' }} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-[18px] font-bold tracking-tight m-0" style={{ color: 'var(--cs-label-primary)' }}>
                    {item.title}
                  </h3>
                  <p className="text-[13.5px] leading-[1.6] m-0" style={{ color: 'var(--cs-label-secondary)' }}>
                    {item.desc}
                  </p>
                </div>
              </div>
              <div className="text-[12px] font-semibold" style={{ color: 'var(--cs-label-primary)' }}>
                {item.count} →
              </div>
            </button>
          ))}
        </div>
      </RevealSection>

      {/* ====================================================================
          3. GETTING STARTED (ENGINEERS · DESIGNERS · AI AGENTS)
      ==================================================================== */}
      <section
        id="cs-getting-started"
        className="border-y scroll-mt-16"
        style={{ borderColor: 'var(--cs-border-1)', backgroundColor: 'var(--cs-background-1)' }}
      >
        <div className="max-w-[1240px] mx-auto px-6 sm:px-8 py-20 sm:py-24 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="text-[12px] font-bold uppercase tracking-[0.08em]" style={{ color: 'var(--cs-label-accent)' }}>
                Getting Started
              </div>
              <h2 className="text-[30px] sm:text-[36px] font-bold tracking-[-0.025em] leading-[1.15] m-0" style={{ color: 'var(--cs-label-primary)' }}>
                Built for every discipline on your team
              </h2>
            </div>
            <SegmentedControl
              size="md"
              value={onboardTab}
              onChange={(v) => setOnboardTab(v as typeof onboardTab)}
              options={[
                { value: 'engineers', label: 'Engineers' },
                { value: 'designers', label: 'Designers' },
                { value: 'ai', label: 'AI Agents' },
              ]}
            />
          </div>

          <div key={onboardTab} className="cs-animate-page">
            {onboardTab === 'engineers' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-6">
                  {[
                    {
                      step: '01',
                      title: 'Import semantic tokens once',
                      desc: 'Load Cornerstone CSS custom properties at your application root to enable instant Light, Dark, and Brand Accent switching.',
                    },
                    {
                      step: '02',
                      title: 'Compose with strict React primitives',
                      desc: 'Every component handles focus rings, ARIA roles, reduced motion, and optical states out of the box.',
                    },
                    {
                      step: '03',
                      title: 'Re-theme dynamically at runtime',
                      desc: 'Use setCornerstoneTheme() and setCornerstoneAccent() to preview or ship multi-brand experiences with zero CSS rebuilds.',
                    },
                  ].map((s) => (
                    <div key={s.step} className="flex gap-4">
                      <span className="font-mono text-[12px] font-bold pt-1 shrink-0" style={{ color: 'var(--cs-label-accent)' }}>
                        {s.step}
                      </span>
                      <div className="space-y-1">
                        <h3 className="text-[15.5px] font-bold m-0" style={{ color: 'var(--cs-label-primary)' }}>{s.title}</h3>
                        <p className="text-[13.5px] leading-[1.6] m-0" style={{ color: 'var(--cs-label-secondary)' }}>{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="lg:col-span-7 space-y-4">
                  <CodeSnippet
                    language="bash"
                    code={`npm install @cornerstone/design-system lucide-react`}
                  />
                  <CodeSnippet
                    language="tsx"
                    code={`import '@cornerstone/design-system/tokens.css';
import { Button, Card, Badge, setCornerstoneAccent } from '@cornerstone/design-system';

export function FeatureCard() {
  return (
    <Card glass="regular" padding="lg">
      <Badge appearance="glass" dot>Ready</Badge>
      <h3>Zero hardcoded styles</h3>
      <Button variant="glow" onClick={() => setCornerstoneAccent('purple')}>
        Apply Theme
      </Button>
    </Card>
  );
}`}
                  />
                </div>
              </div>
            )}

            {onboardTab === 'designers' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    icon: <Figma className="h-5 w-5" />,
                    title: 'Enable the Figma Library',
                    desc: 'Connect the Cornerstone Design System library to access Light & Dark Theme variables, Glass tokens, and full component variant sets.',
                    action: 'Inspect Color Tokens',
                    onClick: () => onNavigateItem('foundations', 'color'),
                  },
                  {
                    icon: <Sparkles className="h-5 w-5" />,
                    title: 'Use Optical Effect Styles',
                    desc: 'Apply Glass/Thin, Glass/Regular, Glass/Thick, Button/Glow, and Button/Gradient styles backed by Theme Light/Dark variables.',
                    action: 'Explore Materials',
                    onClick: () => onNavigateItem('foundations', 'material'),
                  },
                  {
                    icon: <CheckCircle2 className="h-5 w-5" />,
                    title: 'Zero-Drift Handoff',
                    desc: 'Every variable includes its exact var(--cs-*) WEB code syntax so Dev Mode translates cleanly to production code.',
                    action: 'Browse Components',
                    onClick: () => onNavigateTab('components'),
                  },
                ].map((d) => (
                  <Card key={d.title} padding="lg" className="flex flex-col justify-between gap-6">
                    <div className="space-y-3">
                      <span
                        className="h-10 w-10 rounded-xl inline-flex items-center justify-center"
                        style={{ backgroundColor: 'var(--cs-layer-accent-1-default)', color: 'var(--cs-label-accent)' }}
                      >
                        {d.icon}
                      </span>
                      <h3 className="text-[16px] font-bold m-0" style={{ color: 'var(--cs-label-primary)' }}>{d.title}</h3>
                      <p className="text-[13.5px] leading-[1.6] m-0" style={{ color: 'var(--cs-label-secondary)' }}>{d.desc}</p>
                    </div>
                    <div>
                      <Button variant="secondary" size="sm" trailingIcon={<ArrowRight className="h-3.5 w-3.5" />} onClick={d.onClick}>
                        {d.action}
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}

            {onboardTab === 'ai' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 space-y-4">
                  <Badge tone="purple" dot>AI-Ready Specification</Badge>
                  <h3 className="text-[24px] font-bold tracking-tight m-0" style={{ color: 'var(--cs-label-primary)' }}>
                    Machine-readable contracts for coding agents
                  </h3>
                  <p className="text-[14.5px] leading-[1.6] m-0" style={{ color: 'var(--cs-label-secondary)' }}>
                    Cornerstone ships with structured JSON token graphs, component API schemas, and installed Antigravity guardrails so AI agents compose UI strictly from Cornerstone primitives.
                  </p>
                  <Button variant="accent" size="sm" trailingIcon={<ArrowRight className="h-3.5 w-3.5" />} onClick={() => onNavigateTab('ai')}>
                    Open AI Integration Guide
                  </Button>
                </div>
                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {[
                    { name: 'ai/tokens.json', note: 'Complete Light & Dark token graph' },
                    { name: 'ai/components.json', note: 'Component props & variant contracts' },
                    { name: 'llms.txt', note: 'Concise LLM index & usage rules' },
                    { name: 'SKILL.md', note: 'Global Antigravity design skill' },
                  ].map((f) => (
                    <Card key={f.name} padding="md" className="space-y-1">
                      <div className="flex items-center gap-1.5 font-mono text-[12px] font-semibold" style={{ color: 'var(--cs-label-accent)' }}>
                        <Cpu className="h-3.5 w-3.5" />
                        {f.name}
                      </div>
                      <div className="text-[12.5px]" style={{ color: 'var(--cs-label-secondary)' }}>{f.note}</div>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ====================================================================
          4. ACCESSIBILITY, MOTION & CRAFT PRINCIPLES + INTERACTIVE SPRING
      ==================================================================== */}
      <RevealSection className="max-w-[1240px] mx-auto px-6 sm:px-8 py-20 sm:py-24 space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <ShieldCheck className="h-5 w-5" />,
              title: 'Accessible by default',
              desc: 'WCAG AA/AAA contrast across Light, Dark, and Glass tiers, dual-ring keyboard focus halos, and native prefers-reduced-transparency / prefers-reduced-motion fallbacks.',
            },
            {
              icon: <Eye className="h-5 w-5" />,
              title: 'True Light & Dark parity',
              desc: 'Every surface, border, directional beak, and shadow adapts automatically between Light and Dark themes without contrast regressions.',
            },
            {
              icon: <Sparkles className="h-5 w-5" />,
              title: 'Physics-driven motion',
              desc: '28 cubic-bezier curves and 10 damped harmonic springs power every drawer, segmented indicator, accordion, and radial dock transition.',
            },
          ].map((p) => (
            <div key={p.title} className="space-y-3">
              <span
                className="h-10 w-10 rounded-xl inline-flex items-center justify-center"
                style={{ backgroundColor: 'var(--cs-layer-accent-1-default)', color: 'var(--cs-label-accent)' }}
              >
                {p.icon}
              </span>
              <h3 className="text-[17px] font-bold tracking-tight m-0" style={{ color: 'var(--cs-label-primary)' }}>{p.title}</h3>
              <p className="text-[14px] leading-[1.65] m-0" style={{ color: 'var(--cs-label-secondary)' }}>{p.desc}</p>
            </div>
          ))}
        </div>

        {/* Live Animated Token Pipeline & Interactive Spring Demo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <Card padding="lg" className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--cs-label-accent)' }}>Live Sync Architecture</div>
              <h3 className="text-[19px] font-bold tracking-tight m-0" style={{ color: 'var(--cs-label-primary)' }}>
                From Figma variable to production DOM in real time
              </h3>
            </div>
            <div className="flex items-center justify-between gap-3 py-3 overflow-x-auto">
              {[
                { label: 'Figma Variables', sub: '262 Theme Tokens' },
                { label: 'CSS Variables', sub: 'var(--cs-*)' },
                { label: 'React Primitives', sub: `${counts.components} Components` },
              ].map((node, idx) => (
                <React.Fragment key={node.label}>
                  <div
                    className="px-4 py-3 rounded-2xl border shrink-0 space-y-0.5"
                    style={{ backgroundColor: 'var(--cs-background-1)', borderColor: 'var(--cs-border-1)' }}
                  >
                    <div className="text-[13px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>{node.label}</div>
                    <div className="text-[11px] font-mono" style={{ color: 'var(--cs-label-secondary)' }}>{node.sub}</div>
                  </div>
                  {idx < 2 && (
                    <svg width="48" height="14" viewBox="0 0 48 14" className="shrink-0" aria-hidden="true">
                      <line
                        x1="2" y1="7" x2="46" y2="7"
                        stroke="var(--cs-button-accent-fill-default)"
                        strokeWidth="2"
                        strokeDasharray="5 5"
                        className="cs-dash-flow"
                      />
                    </svg>
                  )}
                </React.Fragment>
              ))}
            </div>
          </Card>

          <Card padding="lg" className="lg:col-span-5 flex flex-col justify-between gap-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--cs-label-accent)' }}>Interactive Spring</div>
                <h3 className="text-[19px] font-bold tracking-tight m-0" style={{ color: 'var(--cs-label-primary)' }}>
                  Tactile Physics Curve
                </h3>
              </div>
              <Button size="sm" variant="secondary" onClick={() => setSpringActive((s) => !s)}>
                Trigger Spring
              </Button>
            </div>
            <div
              className="relative h-14 rounded-2xl border px-2 flex items-center overflow-hidden"
              style={{ backgroundColor: 'var(--cs-background-1)', borderColor: 'var(--cs-border-1)' }}
            >
              <div
                className="h-10 px-4 rounded-xl inline-flex items-center text-[12px] font-semibold text-white"
                style={{
                  backgroundColor: 'var(--cs-button-accent-fill-default)',
                  transform: springActive ? 'translateX(145px) scale(1.04)' : 'translateX(0px) scale(1)',
                  transition: 'transform 540ms cubic-bezier(0.34, 1.56, 0.64, 1)',
                  boxShadow: 'var(--cs-shadow-sm)',
                }}
              >
                Spring 1.0
              </div>
            </div>
          </Card>
        </div>

        {/* Closing CTA */}
        <div
          className="rounded-3xl border p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          style={{
            borderColor: 'var(--cs-border-1)',
            backgroundColor: 'var(--cs-background-1)',
          }}
        >
          <div className="space-y-2 max-w-xl">
            <h2 className="text-[26px] sm:text-[32px] font-bold tracking-[-0.025em] m-0" style={{ color: 'var(--cs-label-primary)' }}>
              Start building with Cornerstone.
            </h2>
            <p className="text-[15px] m-0" style={{ color: 'var(--cs-label-secondary)' }}>
              Explore {counts.components} components, {counts.patterns} patterns, and {counts.foundations} foundations with live examples and copy-ready code.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button
              variant="gradient"
              size="lg"
              trailingIcon={<ArrowRight className="h-4 w-4" />}
              onClick={() => onNavigateTab('components')}
            >
              Explore Components
            </Button>
            <Button variant="secondary" size="lg" onClick={() => onNavigateTab('foundations')}>
              View Foundations
            </Button>
          </div>
        </div>

        {/* Feedback & Support */}
        <div
          className="rounded-3xl border p-8 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
          style={{
            borderColor: 'var(--cs-border-1)',
            backgroundColor: 'var(--cs-background-base)',
          }}
        >
          <div className="md:col-span-8 space-y-3">
            <Badge tone="blue">Feedback & Support</Badge>
            <h3 className="text-[22px] sm:text-[26px] font-bold tracking-[-0.02em] m-0" style={{ color: 'var(--cs-label-primary)' }}>
              Questions, feedback, or custom requests?
            </h3>
            <p className="text-[14.5px] leading-relaxed m-0 max-w-xl" style={{ color: 'var(--cs-label-secondary)' }}>
              Reach out directly for design system questions, feedback, or collaboration. If Cornerstone helps your workflow, you can also support ongoing updates via PayPal.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="mailto:doj82@icloud.com"
                className="inline-flex items-center gap-2 h-10 px-4 rounded-xl text-[13.5px] font-semibold border transition-colors hover:opacity-90"
                style={{
                  borderColor: 'var(--cs-border-1)',
                  backgroundColor: 'var(--cs-background-1)',
                  color: 'var(--cs-label-primary)',
                }}
              >
                <Mail className="h-4 w-4" />
                <span>doj82@icloud.com</span>
              </a>
              <a
                href="https://github.com/shizzleone/CornerStone/issues"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl text-[13.5px] font-medium border transition-colors hover:opacity-85"
                style={{
                  borderColor: 'var(--cs-border-1)',
                  color: 'var(--cs-label-secondary)',
                }}
              >
                <span>GitHub Issues</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col items-center md:items-end">
            <div
              className="rounded-2xl border p-4 flex flex-col items-center gap-2.5 text-center"
              style={{
                borderColor: 'var(--cs-border-1)',
                backgroundColor: 'var(--cs-background-1)',
              }}
            >
              <img
                src={`${import.meta.env.BASE_URL}images/paypal-qr.png`}
                alt="PayPal QR Code to support Cornerstone Design System"
                className="h-36 w-36 rounded-xl object-contain bg-white p-1"
              />
              <span className="text-[12px] font-medium" style={{ color: 'var(--cs-label-secondary)' }}>
                Scan with PayPal to support
              </span>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* ====================================================================
          5. EDITORIAL FOOTER
      ==================================================================== */}
      <footer className="border-t" style={{ borderColor: 'var(--cs-border-1)', backgroundColor: 'var(--cs-background-base)' }}>
        <div className="max-w-[1240px] mx-auto px-6 sm:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <CornerstoneWordmark height={20} color="var(--cs-label-primary)" />
            <p className="text-[12.5px] m-0" style={{ color: 'var(--cs-label-secondary)' }}>
              Cornerstone Design System ·{' '}
              <a href="mailto:doj82@icloud.com" className="underline underline-offset-2 hover:text-[var(--cs-label-primary)]">
                doj82@icloud.com
              </a>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-[13px] font-medium" style={{ color: 'var(--cs-label-secondary)' }}>
            <button type="button" onClick={() => onNavigateTab('foundations')} className="cursor-pointer hover:text-[var(--cs-label-primary)]">Foundations</button>
            <button type="button" onClick={() => onNavigateTab('components')} className="cursor-pointer hover:text-[var(--cs-label-primary)]">Components</button>
            <button type="button" onClick={() => onNavigateTab('patterns')} className="cursor-pointer hover:text-[var(--cs-label-primary)]">Patterns</button>
            <button type="button" onClick={() => onNavigateTab('misc')} className="cursor-pointer hover:text-[var(--cs-label-primary)]">Utilities</button>
            <button type="button" onClick={() => onNavigateTab('ai')} className="cursor-pointer hover:text-[var(--cs-label-primary)]">AI Spec</button>
          </div>
        </div>
      </footer>
    </div>
  );
};
