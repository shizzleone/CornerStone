import React, { useState } from 'react';
import { Plus, Download, Sparkles, Settings, Bell, ArrowUpRight, Mail } from 'lucide-react';
import {
  Accordion,
  AspectRatio,
  Badge,
  Breadcrumb,
  Button,
  ButtonGroup,
  ButtonTab,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  ColorSelector,
  ComboBox,
  Dialog,
  DigitEntry,
  DimmingOverlay,
  FileDrop,
  InfoLabel,
  InlineMessage,
  Link,
  ListItem,
  SegmentedControl,
} from '../../components';
import type { ComponentDocEntry } from './types';

export const COMPONENT_DOCS_PART_1: ComponentDocEntry[] = [
  {
    slug: 'accordion',
    name: 'Accordion',
    figmaPage: 'Accordion',
    category: 'Display',
    summary: 'All 4 Cornerstone Figma Accordion styles (Subtle, Line, Fill, onColor) across 3 sizes (Small, Medium, Large) and Left/Right chevron placements.',
    whenToUse: 'Use Subtle for clean borderless FAQs, Line for structured settings, Fill for soft card rows, and onColor on dark surfaces.',
    whenToUseList: [
      'To organize related content within expandable groups, categories, or FAQ sections.',
      'To reduce scrolling and overall page length when displaying all content upfront is not critical.',
      'When screen real estate is constrained (choose Subtle, Line, Fill, or onColor based on surface contrast).',
    ],
    whenNotToUse: [
      'To replace grouped or expandable rows inside structured data grids or tables.',
      'When users must compare content across multiple sections simultaneously without toggling.',
    ],
    importCode: `import { Accordion } from '@cornerstone/design-system';`,
    usageCode: `import { Accordion } from '@cornerstone/design-system';

export function FaqAccordion() {
  return (
    <Accordion
      variant="fill"
      size="md"
      chevronPosition="right"
      defaultOpen={['start']}
      items={[
        { id: 'start', title: 'How do I get started?', content: 'Just reach out via our contact form. We will schedule a quick intro call.' },
        { id: 'tokens', title: 'How do Light & Dark tokens work?', content: 'All surfaces and labels read from var(--cs-*) custom properties.' },
      ]}
    />
  );
}`,
    tokensUsed: ['--cs-background-base', '--cs-background-1', '--cs-border-1', '--cs-label-primary', '--cs-label-secondary'],
    props: [
      { name: 'variant', type: "'subtle' | 'line' | 'fill' | 'onColor'", defaultVal: "'line'", description: 'Matches all 4 Figma Accordion styles.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", defaultVal: "'md'", description: 'Small, Medium, or Large typographic scale.' },
      { name: 'chevronPosition', type: "'left' | 'right'", defaultVal: "'right'", description: 'Places chevron before the title or on the right edge.' },
      { name: 'multiple / defaultOpen', type: 'boolean / string[]', defaultVal: 'false / []', description: 'Controls multi-expand and initial open panels.' },
    ],
    Preview: () => {
      const [chevron, setChevron] = useState<'left' | 'right'>('left');
      const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md');
      const sampleItems = [
        { id: 'start', title: 'How do I get started?', content: 'Just reach out via our contact form. We will schedule a quick intro call to understand your needs and propose next steps.' },
        { id: 'tokens', title: 'How do Light & Dark tokens work?', content: 'All surfaces, borders, and labels read from var(--cs-*) custom properties and switch automatically via data-theme.' },
        { id: 'a11y', title: 'Is keyboard navigation supported?', content: 'Every disclosure header is a native button with aria-expanded and Cornerstone focus rings.' },
      ];

      return (
        <div className="space-y-6 w-full text-left">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <SegmentedControl
                size="sm"
                value={chevron}
                onChange={(v) => setChevron(v as 'left' | 'right')}
                options={[
                  { value: 'left', label: 'Chevron = Left' },
                  { value: 'right', label: 'Chevron = Right' },
                ]}
              />
              <SegmentedControl
                size="sm"
                value={size}
                onChange={(v) => setSize(v as 'sm' | 'md' | 'lg')}
                options={[
                  { value: 'sm', label: 'Small' },
                  { value: 'md', label: 'Medium' },
                  { value: 'lg', label: 'Large' },
                ]}
              />
            </div>
            <span className="text-[12px]" style={{ color: 'var(--cs-label-secondary)' }}>4 Figma Styles: Subtle · Line · Fill · onColor</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {([
              { id: 'subtle', label: 'Style = Subtle' },
              { id: 'line', label: 'Style = Line' },
              { id: 'fill', label: 'Style = Fill' },
              { id: 'onColor', label: 'Style = onColor' },
            ] as const).map((st) => (
              <div key={st.id} className="space-y-2">
                <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--cs-label-secondary)' }}>
                  {st.label}
                </div>
                <div
                  className={st.id === 'onColor' ? '' : 'p-4 rounded-2xl border'}
                  style={st.id === 'onColor' ? undefined : { backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)' }}
                >
                  <Accordion variant={st.id} size={size} chevronPosition={chevron} defaultOpen={['start']} items={sampleItems} />
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    },
  },
  {
    slug: 'badge',
    name: 'Badge',
    figmaPage: 'Badge',
    category: 'Display',
    summary: 'All 63 Cornerstone Figma Badge variants: 7 semantic states (Info, Success, Error, Warning, Neutral, Primary, Disabled) × 3 styles (Solid, Light, Outline) × 3 sizes (Small, Medium, Large).',
    whenToUse: 'Use Solid for high-emphasis status pills, Light for soft contextual indicators, and Outline for subtle metadata tags.',
    importCode: `import { Badge } from '@cornerstone/design-system';`,
    usageCode: `import { Badge } from '@cornerstone/design-system';

export function StatusBadges() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge tone="blue" appearance="solid">Info Solid</Badge>
      <Badge tone="green" appearance="light">Success Light</Badge>
      <Badge tone="red" appearance="outline">Error Outline</Badge>
      <Badge tone="yellow" appearance="solid">Warning Solid</Badge>
      <Badge tone="primary" appearance="solid">Primary Solid</Badge>
    </div>
  );
}`,
    tokensUsed: ['--cs-utility-*-background', '--cs-utility-*-label', '--cs-utility-*-color', '--cs-radius-full'],
    codeVariants: [
      {
        id: 'regular',
        label: 'Regular (Solid · Light · Outline)',
        code: `import { Badge } from '@cornerstone/design-system';

export function StatusBadges() {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <Badge tone="blue" appearance="solid">Info</Badge>
      <Badge tone="green" appearance="light" dot>Active</Badge>
      <Badge tone="purple" appearance="outline">Beta</Badge>
    </div>
  );
}`,
      },
      {
        id: 'glass',
        label: 'Liquid Glass',
        code: `import { Badge } from '@cornerstone/design-system';

export function GlassBadges() {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <Badge appearance="glass" size="sm">Featured</Badge>
      <Badge appearance="glass" size="md" dot>Live Preview</Badge>
      <Badge appearance="glass" size="lg">Cornerstone 1.0</Badge>
    </div>
  );
}`,
      },
    ],
    props: [
      { name: 'tone', type: "'blue' | 'green' | 'red' | 'yellow' | 'gray' | 'primary' | 'orange' | 'purple' | 'teal' | 'rose'", defaultVal: "'gray'", description: 'Semantic state color.' },
      { name: 'appearance', type: "'solid' | 'light' | 'outline'", defaultVal: "'light'", description: 'Matches all 3 Figma Badge styles.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", defaultVal: "'md'", description: 'Small, Medium, or Large pill sizing.' },
      { name: 'disabled / dot', type: 'boolean', defaultVal: 'false', description: 'Disabled state or leading status dot.' },
    ],
    Preview: () => {
      const [sizeFilter, setSizeFilter] = useState<'all' | 'sm' | 'md' | 'lg'>('all');
      const sizes: Array<'sm' | 'md' | 'lg'> = sizeFilter === 'all' ? ['sm', 'md', 'lg'] : [sizeFilter];
      const rows: Array<{ label: string; tone: 'blue' | 'green' | 'red' | 'yellow' | 'gray' | 'primary'; disabled?: boolean }> = [
        { label: 'Info', tone: 'blue' },
        { label: 'Success', tone: 'green' },
        { label: 'Error', tone: 'red' },
        { label: 'Warning', tone: 'yellow' },
        { label: 'Neutral', tone: 'gray' },
        { label: 'Primary', tone: 'primary' },
        { label: 'Disabled', tone: 'gray', disabled: true },
      ];

      return (
        <div className="space-y-6 w-full text-left">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <SegmentedControl
              size="sm"
              value={sizeFilter}
              onChange={(v) => setSizeFilter(v as typeof sizeFilter)}
              options={[
                { value: 'all', label: 'All 3 Sizes (63)' },
                { value: 'sm', label: 'Small' },
                { value: 'md', label: 'Medium' },
                { value: 'lg', label: 'Large' },
              ]}
            />
            <span className="text-[12px]" style={{ color: 'var(--cs-label-secondary)' }}>
              7 States × 3 Styles (Solid · Light · Outline) × 3 Sizes
            </span>
          </div>

          <div className="space-y-4">
            <div className="hidden md:grid grid-cols-12 gap-4 px-4 text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--cs-label-tertiary)' }}>
              <div className="col-span-2">State</div>
              <div className="col-span-3">Solid</div>
              <div className="col-span-3">Light</div>
              <div className="col-span-4">Outline</div>
            </div>
            {rows.map((row) => (
              <div
                key={row.label}
                className="p-4 rounded-2xl border grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)' }}
              >
                <div className="md:col-span-2 text-[13px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>
                  {row.label}
                </div>
                {(['solid', 'light', 'outline'] as const).map((app, idx) => (
                  <div key={app} className={idx === 2 ? 'md:col-span-4 flex flex-col items-start gap-2' : 'md:col-span-3 flex flex-col items-start gap-2'}>
                    {sizes.map((sz) => (
                      <Badge key={sz} tone={row.tone} appearance={app} size={sz} disabled={row.disabled}>
                        Discover what&apos;s new
                      </Badge>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Glassmorphism Badge Showcase — Light & Dark Modes */}
          <div className="space-y-2.5 pt-2">
            <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--cs-label-secondary)' }}>
              Liquid Glass
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div
                data-glass-mode="light"
                className="relative p-6 rounded-2xl overflow-hidden flex flex-col gap-3 border"
                style={{
                  borderColor: 'var(--cs-border-1)',
                  background: 'radial-gradient(circle at 18% 22%, #93c5fd 0%, transparent 55%), radial-gradient(circle at 82% 28%, #c4b5fd 0%, transparent 52%), radial-gradient(circle at 50% 90%, #fed7aa 0%, #eff6ff 68%)',
                }}
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-900/70">Light Glass</span>
                <div className="flex flex-wrap items-center gap-2.5">
                  <Badge appearance="glass" size="sm">Featured</Badge>
                  <Badge appearance="glass" size="md" dot>Live Preview</Badge>
                  <Badge appearance="glass" size="lg">Cornerstone 1.0</Badge>
                </div>
              </div>
              <div
                data-glass-mode="dark"
                className="relative p-6 rounded-2xl overflow-hidden flex flex-col gap-3 border"
                style={{
                  borderColor: 'var(--cs-border-1)',
                  background: 'radial-gradient(circle at 20% 20%, rgba(56,189,248,0.28) 0%, transparent 52%), radial-gradient(circle at 85% 75%, rgba(139,92,246,0.32) 0%, transparent 55%), #060715',
                }}
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-white/65">Dark Glass</span>
                <div className="flex flex-wrap items-center gap-2.5">
                  <Badge appearance="glass" size="sm">Featured</Badge>
                  <Badge appearance="glass" size="md" dot>Live Preview</Badge>
                  <Badge appearance="glass" size="lg">Cornerstone 1.0</Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    },
  },
  {
    slug: 'breadcrumb',
    name: 'Breadcrumb',
    figmaPage: 'Breadcrumb',
    category: 'Navigation',
    summary: 'Hierarchical path trail showing the user’s location inside an application or workspace.',
    whenToUse: 'Use at the top of detail views, settings pages, and analytics workspaces.',
    importCode: `import { Breadcrumb } from '@cornerstone/design-system';`,
    usageCode: `import { Breadcrumb } from '@cornerstone/design-system';

export function PagePath() {
  return (
    <Breadcrumb
      items={[
        { label: 'Workspace', onClick: () => {} },
        { label: 'Analytics', onClick: () => {} },
        { label: 'Revenue' },
      ]}
    />
  );
}`,
    tokensUsed: ['--cs-label-primary', '--cs-label-secondary', '--cs-label-tertiary'],
    props: [
      { name: 'items', type: 'BreadcrumbItem[]', defaultVal: 'required', description: 'Ordered trail items; the final item renders as current.' },
      { name: 'separator', type: "'slash' | 'chevron'", defaultVal: "'slash'", description: 'Visual divider between levels.' },
    ],
    Preview: () => (
      <div className="space-y-3">
        <Breadcrumb items={[{ label: 'Workspace' }, { label: 'Analytics' }, { label: 'Business overview' }]} />
        <Breadcrumb separator="chevron" items={[{ label: 'Cornerstone' }, { label: 'Components' }, { label: 'Breadcrumb' }]} />
      </div>
    ),
  },
  {
    slug: 'buttons',
    name: 'Buttons',
    figmaPage: 'Buttons',
    category: 'Actions',
    summary: 'Primary, accent, secondary, destructive, ghost, icon-only, and tokenized DesignCode-inspired Glow, Shiny, Gradient, and Liquid Glass buttons.',
    whenToUse: 'Use `accent` for the single highest-priority CTA per view, `secondary` for supporting actions, and `destructive` for irreversible actions.',
    importCode: `import { Button } from '@cornerstone/design-system';`,
    usageCode: `import { Button } from '@cornerstone/design-system';
import { Download, Plus } from 'lucide-react';

export function ActionRow() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="accent" leadingIcon={<Download className="h-4 w-4" />}>
        Export report
      </Button>
      <Button variant="primary">Save changes</Button>
      <Button variant="secondary">Cancel</Button>
      <Button variant="destructive">Delete</Button>
      <Button variant="accent" iconOnly aria-label="Add">
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  );
}`,
    codeVariants: [
      {
        id: 'regular',
        label: 'Regular',
        code: `import { Button } from '@cornerstone/design-system';
import { Download, Plus } from 'lucide-react';

export function ActionRow() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="accent" leadingIcon={<Download className="h-4 w-4" />}>
        Export report
      </Button>
      <Button variant="primary">Save changes</Button>
      <Button variant="secondary">Cancel</Button>
      <Button variant="destructive">Delete</Button>
      <Button variant="accent" iconOnly aria-label="Add">
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  );
}`,
      },
      {
        id: 'glass',
        label: 'Liquid Glass',
        code: `import { Button } from '@cornerstone/design-system';
import { ArrowUpRight, Plus, Sparkles } from 'lucide-react';

export function GlassButtons() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="glass" size="sm">Preview</Button>
      <Button variant="glass" size="md" leadingIcon={<Sparkles className="h-4 w-4" />}>
        Browse templates
      </Button>
      <Button variant="glass" size="lg" trailingIcon={<ArrowUpRight className="h-4 w-4" />}>
        Subscribe
      </Button>
      <Button variant="glass" iconOnly aria-label="Add">
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  );
}`,
      },
      {
        id: 'optical',
        label: 'Glow · Shiny · Gradient',
        code: `import { Button } from '@cornerstone/design-system';
import { ArrowUpRight, Sparkles } from 'lucide-react';

export function FancyButtons() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="glow" leadingIcon={<Sparkles className="h-4 w-4" />}>
        Glow CTA
      </Button>
      <Button variant="shiny" trailingIcon={<ArrowUpRight className="h-4 w-4" />}>
        Shiny Sweep
      </Button>
      <Button variant="gradient" leadingIcon={<Sparkles className="h-4 w-4" />}>
        Gradient Pro
      </Button>
    </div>
  );
}`,
      },
    ],
    tokensUsed: ['--cs-button-accent-fill-default', '--cs-button-primary-fill-default', '--cs-button-destructive-fill-default', '--cs-border-1', '--cs-radius-full'],
    props: [
      { name: 'variant', type: "'accent' | 'primary' | 'secondary' | 'destructive' | 'inverse' | 'ghost' | 'glass' | 'glow' | 'shiny' | 'gradient'", defaultVal: "'primary'", description: 'Semantic or tokenized optical emphasis level.' },
      { name: 'appearance', type: "'fill' | 'light' | 'outline' | 'subtle'", defaultVal: "'fill'", description: 'Surface treatment for the chosen variant.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", defaultVal: "'md'", description: 'Height and padding scale (32px, 40px, 48px).' },
      { name: 'shape', type: "'pill' | 'rounded' | 'square'", defaultVal: "'pill'", description: 'Border radius token.' },
      { name: 'loading', type: 'boolean', defaultVal: 'false', description: 'Disables button and shows inline spinner.' },
    ],
    Preview: () => (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <Button variant="accent" leadingIcon={<Download className="h-4 w-4" />}>Export report</Button>
          <Button variant="primary">Primary Fill</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="accent" appearance="light">Accent Light</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="ghost">Ghost</Button>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Button size="sm" variant="accent">Small</Button>
          <Button size="md" variant="accent">Medium</Button>
          <Button size="lg" variant="accent">Large</Button>
          <Button variant="secondary" shape="rounded">Rounded</Button>
          <Button variant="accent" loading>Saving</Button>
          <Button variant="accent" iconOnly aria-label="Add"><Plus className="h-4 w-4" /></Button>
        </div>

        {/* Glow, Shiny & Gradient Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Button variant="glow" size="md" leadingIcon={<Sparkles className="h-4 w-4" />}>Glow CTA</Button>
          <Button variant="shiny" size="md" trailingIcon={<ArrowUpRight className="h-4 w-4" />}>Shiny Sweep</Button>
          <Button variant="gradient" size="md" leadingIcon={<Sparkles className="h-4 w-4" />}>Gradient Pro</Button>
          <Button variant="glow" size="sm">Glow Small</Button>
          <Button variant="shiny" size="sm">Shiny Small</Button>
          <Button variant="gradient" size="sm">Gradient Small</Button>
        </div>
        {/* Adaptive Liquid Glass Buttons — Light & Dark Modes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div
            data-glass-mode="light"
            className="relative p-6 rounded-3xl overflow-hidden space-y-4 border"
            style={{
              borderColor: 'var(--cs-border-1)',
              background: 'radial-gradient(circle at 12% 18%, #60a5fa 0%, transparent 48%), radial-gradient(circle at 88% 22%, #a78bfa 0%, transparent 50%), radial-gradient(circle at 48% 92%, #fbcfe8 0%, #f1f5f9 70%)',
            }}
          >
            <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-900/70">
              Light Glass
            </span>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="glass" size="sm">Preview</Button>
              <Button variant="glass" size="md" leadingIcon={<Sparkles className="h-4 w-4" />}>Browse templates</Button>
              <Button variant="glass" size="lg" trailingIcon={<ArrowUpRight className="h-4 w-4" />}>Subscribe</Button>
              <Button variant="glass" iconOnly aria-label="Add glass light"><Plus className="h-4 w-4" /></Button>
            </div>
          </div>

          <div
            data-glass-mode="dark"
            className="relative p-6 rounded-3xl overflow-hidden space-y-4 border"
            style={{
              borderColor: 'var(--cs-border-1)',
              background: 'radial-gradient(circle at 15% 20%, rgba(59,130,246,0.34) 0%, transparent 50%), radial-gradient(circle at 85% 80%, rgba(168,85,247,0.34) 0%, transparent 52%), #060715',
            }}
          >
            <span className="block text-[11px] font-bold uppercase tracking-wider text-white/65">
              Dark Glass
            </span>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="glass" size="sm">High Intensity</Button>
              <Button variant="glass" size="md" leadingIcon={<Sparkles className="h-4 w-4" />}>Order Now</Button>
              <Button variant="glass" size="lg" trailingIcon={<ArrowUpRight className="h-4 w-4" />}>Explore</Button>
              <Button variant="glass" iconOnly aria-label="Add glass dark"><Plus className="h-4 w-4" /></Button>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    slug: 'button-tab',
    name: 'Button Tab',
    figmaPage: 'Button Tab',
    category: 'Navigation',
    summary: 'Horizontal tab strip supporting underline or pill active states and optional count badges.',
    whenToUse: 'Use to switch between closely related views within the same page or card.',
    importCode: `import { ButtonTab } from '@cornerstone/design-system';`,
    usageCode: `import { useState } from 'react';
import { ButtonTab } from '@cornerstone/design-system';

export function ViewTabs() {
  const [tab, setTab] = useState('overview');
  return (
    <ButtonTab
      value={tab}
      onChange={setTab}
      items={[
        { id: 'overview', label: 'Overview' },
        { id: 'tokens', label: 'Tokens', badge: 238 },
        { id: 'code', label: 'Code' },
      ]}
    />
  );
}`,
    tokensUsed: ['--cs-border-1', '--cs-border-accent', '--cs-label-primary', '--cs-label-secondary'],
    props: [
      { name: 'items', type: 'ButtonTabItem[]', defaultVal: 'required', description: 'Tab items with { id, label, icon?, badge?, disabled? }.' },
      { name: 'value', type: 'string', defaultVal: 'required', description: 'Currently active tab ID.' },
      { name: 'onChange', type: '(id: string) => void', defaultVal: 'required', description: 'Called when a tab is clicked.' },
      { name: 'variant', type: "'underline' | 'pill'", defaultVal: "'underline'", description: 'Indicator style.' },
    ],
    Preview: () => {
      const [tab, setTab] = useState('overview');
      return (
        <div className="space-y-4 w-full">
          <ButtonTab
            value={tab}
            onChange={setTab}
            items={[
              { id: 'overview', label: 'Overview' },
              { id: 'tokens', label: 'Tokens', badge: 238 },
              { id: 'code', label: 'Code' },
            ]}
          />
          <ButtonTab
            variant="pill"
            value={tab}
            onChange={setTab}
            items={[
              { id: 'overview', label: 'Overview' },
              { id: 'tokens', label: 'Tokens', badge: 238 },
              { id: 'code', label: 'Code' },
            ]}
          />
        </div>
      );
    },
  },
  {
    slug: 'button-group',
    name: 'Button Group',
    figmaPage: 'Button Group',
    category: 'Actions',
    summary: 'Groups related buttons either with uniform spacing or attached seamlessly in a single pill.',
    whenToUse: 'Use for timeframe toggles (Day / Week / Month) or grouped toolbar commands.',
    importCode: `import { Button, ButtonGroup } from '@cornerstone/design-system';`,
    usageCode: `import { Button, ButtonGroup } from '@cornerstone/design-system';

export function TimeframeGroup() {
  return (
    <ButtonGroup attached>
      <Button variant="secondary">Day</Button>
      <Button variant="secondary">Week</Button>
      <Button variant="accent">Month</Button>
    </ButtonGroup>
  );
}`,
    tokensUsed: ['--cs-radius-full', '--cs-border-1'],
    props: [
      { name: 'attached', type: 'boolean', defaultVal: 'false', description: 'Joins child buttons with shared borders and outer pill corners.' },
    ],
    Preview: () => {
      const [range, setRange] = useState('month');
      return (
        <ButtonGroup attached>
          {(['day', 'week', 'month'] as const).map((r) => (
            <Button key={r} variant={range === r ? 'accent' : 'secondary'} onClick={() => setRange(r)}>
              {r[0].toUpperCase() + r.slice(1)}
            </Button>
          ))}
        </ButtonGroup>
      );
    },
  },
  {
    slug: 'cards',
    name: 'Cards',
    figmaPage: 'Cards',
    category: 'Layout',
    summary: 'Composable surface container with CardHeader, CardTitle, CardDescription, CardContent, and CardFooter.',
    whenToUse: 'Use to group metrics, charts, settings forms, and content summaries on background-1 canvases.',
    importCode: `import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@cornerstone/design-system';`,
    usageCode: `import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Badge, Button } from '@cornerstone/design-system';

export function PlanCard() {
  return (
    <Card elevated>
      <CardHeader>
        <div>
          <CardTitle>Pro Workspace</CardTitle>
          <CardDescription>Full Cornerstone token sync</CardDescription>
        </div>
        <Badge tone="green">Active</Badge>
      </CardHeader>
      <CardContent>Unlimited apps and automatic Light/Dark themes.</CardContent>
      <CardFooter>
        <Button size="sm" variant="secondary">Manage</Button>
        <Button size="sm" variant="accent">Upgrade</Button>
      </CardFooter>
    </Card>
  );
}`,
    codeVariants: [
      {
        id: 'regular',
        label: 'Regular (Elevated)',
        code: `import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Badge, Button } from '@cornerstone/design-system';

export function PlanCard() {
  return (
    <Card elevated>
      <CardHeader>
        <div>
          <CardTitle>Pro Workspace</CardTitle>
          <CardDescription>Full Cornerstone token sync</CardDescription>
        </div>
        <Badge tone="green">Active</Badge>
      </CardHeader>
      <CardContent>Unlimited apps and automatic Light/Dark themes.</CardContent>
      <CardFooter>
        <Button size="sm" variant="secondary">Manage</Button>
        <Button size="sm" variant="accent">Upgrade</Button>
      </CardFooter>
    </Card>
  );
}`,
      },
      {
        id: 'glass',
        label: 'Liquid Glass (Thin · Regular · Thick)',
        code: `import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Badge, Button } from '@cornerstone/design-system';

export function GlassCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      <Card glass="thin" padding="md">
        <CardHeader>
          <CardTitle>Thin Glass</CardTitle>
          <Badge appearance="glass" size="sm">16px blur</Badge>
        </CardHeader>
        <CardContent>Airy translucent glass card.</CardContent>
      </Card>

      <Card glass="regular" padding="md">
        <CardHeader>
          <CardTitle>Regular Glass</CardTitle>
          <Badge appearance="glass" size="sm" dot>24px blur</Badge>
        </CardHeader>
        <CardContent>Adapts automatically to Light &amp; Dark mode.</CardContent>
        <CardFooter>
          <Button size="sm" variant="glass">Inspect</Button>
        </CardFooter>
      </Card>

      <Card glass="thick" padding="md">
        <CardHeader>
          <CardTitle>Thick Glass</CardTitle>
          <Badge appearance="glass" size="sm">40px blur</Badge>
        </CardHeader>
        <CardContent>High-legibility frosted glass sheet.</CardContent>
      </Card>
    </div>
  );
}`,
      },
    ],
    tokensUsed: ['--cs-background-base', '--cs-border-1', '--cs-radius-large', '--cs-shadow-md'],
    props: [
      { name: 'elevated', type: 'boolean', defaultVal: 'false', description: 'Applies Cornerstone shadow-md elevation.' },
      { name: 'glass', type: "boolean | 'thin' | 'regular' | 'thick'", defaultVal: 'false', description: 'Applies frosted glassmorphism material with specular border.' },
      { name: 'padding', type: "'none' | 'sm' | 'md' | 'lg'", defaultVal: "'md'", description: 'Internal content spacing.' },
    ],
    Preview: () => (
      <div className="space-y-6 w-full">
        <Card elevated className="max-w-md w-full mx-auto">
          <CardHeader>
            <div>
              <CardTitle>Pro Workspace</CardTitle>
              <CardDescription>16px radius · border-1 hairline · shadow-md</CardDescription>
            </div>
            <Badge tone="green">Active</Badge>
          </CardHeader>
          <CardContent>
            <p className="text-[13px]" style={{ color: 'var(--cs-label-secondary)' }}>
              Composable surface container for dashboards, forms, and workflows.
            </p>
          </CardContent>
          <CardFooter>
            <Button size="sm" variant="secondary">Manage</Button>
            <Button size="sm" variant="accent">Upgrade</Button>
          </CardFooter>
        </Card>

        {/* Adaptive Liquid Glass Card Showcase — Light Mode (Frosted Snow) */}
        <div
          data-glass-mode="light"
          className="relative p-7 rounded-3xl overflow-hidden space-y-4 border"
          style={{
            borderColor: 'var(--cs-border-1)',
            background: 'radial-gradient(circle at 12% 16%, #60a5fa 0%, transparent 45%), radial-gradient(circle at 86% 24%, #818cf8 0%, transparent 48%), radial-gradient(circle at 35% 88%, #fed7aa 0%, #f1f5f9 68%)',
          }}
        >
          <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-900/70">
            Light Glass
          </span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <Card glass="thin" padding="md">
              <CardHeader>
                <div>
                  <CardTitle style={{ color: 'var(--cs-glass-fg)' }}>UI Templates</CardTitle>
                  <CardDescription style={{ color: 'var(--cs-glass-fg-muted)' }}>Thin · 16px blur · 48% snow</CardDescription>
                </div>
                <Badge appearance="glass" size="sm">New</Badge>
              </CardHeader>
              <CardContent>
                <p className="text-[12.5px] m-0 leading-relaxed" style={{ color: 'var(--cs-glass-fg-muted)' }}>
                  Airy translucent card that lets ambient mesh color breathe through while keeping dark ink crisp.
                </p>
              </CardContent>
              <CardFooter>
                <Button size="sm" variant="glass" trailingIcon={<ArrowUpRight className="h-3.5 w-3.5" />}>Browse</Button>
              </CardFooter>
            </Card>

            <Card glass="regular" padding="md">
              <CardHeader>
                <div>
                  <CardTitle style={{ color: 'var(--cs-glass-fg)' }}>Smart Cards</CardTitle>
                  <CardDescription style={{ color: 'var(--cs-glass-fg-muted)' }}>Regular · 24px blur · 64% snow</CardDescription>
                </div>
                <Badge appearance="glass" size="sm" dot>Active</Badge>
              </CardHeader>
              <CardContent>
                <div className="text-[28px] font-bold tracking-tight" style={{ color: 'var(--cs-glass-fg)' }}>$49 <span className="text-[13px] font-normal line-through opacity-50">$99</span></div>
                <p className="text-[12px] mt-1 m-0" style={{ color: 'var(--cs-glass-fg-muted)' }}>One-time access · 300+ components</p>
              </CardContent>
              <CardFooter>
                <Button size="sm" variant="glass">Buy now</Button>
              </CardFooter>
            </Card>

            <Card glass="thick" padding="md">
              <CardHeader>
                <div>
                  <CardTitle style={{ color: 'var(--cs-glass-fg)' }}>Notifications</CardTitle>
                  <CardDescription style={{ color: 'var(--cs-glass-fg-muted)' }}>Thick · 40px blur · 80% snow</CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-[12.5px] m-0 leading-relaxed" style={{ color: 'var(--cs-glass-fg-muted)' }}>
                  High-legibility frosted sheet ideal for menus, popovers, and dense reading surfaces.
                </p>
              </CardContent>
              <CardFooter>
                <Button size="sm" variant="glass">Mark all read</Button>
              </CardFooter>
            </Card>
          </div>
        </div>

        {/* Adaptive Liquid Glass Card Showcase — Dark Mode (Obsidian Inner Glow) */}
        <div
          data-glass-mode="dark"
          className="relative p-7 rounded-3xl overflow-hidden space-y-4 border"
          style={{
            borderColor: 'var(--cs-border-1)',
            background: 'radial-gradient(circle at 18% 15%, rgba(59,130,246,0.28) 0%, transparent 45%), radial-gradient(circle at 82% 85%, rgba(168,85,247,0.24) 0%, transparent 48%), #07080d',
          }}
        >
          <span className="block text-[11px] font-bold uppercase tracking-wider text-white/65">
            Dark Glass
          </span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <Card glass="thin" padding="md">
              <CardHeader>
                <div>
                  <CardTitle style={{ color: 'var(--cs-glass-fg)' }}>Energy Usage</CardTitle>
                  <CardDescription style={{ color: 'var(--cs-glass-fg-muted)' }}>Thin · 16px blur · top glow</CardDescription>
                </div>
                <span className="text-[11px] font-mono" style={{ color: 'var(--cs-glass-fg-muted)' }}>9:41 AM</span>
              </CardHeader>
              <CardContent>
                <div className="text-[28px] font-bold tracking-tight" style={{ color: 'var(--cs-glass-fg)' }}>2.1 kW</div>
                <p className="text-[12px] mt-1 m-0" style={{ color: 'var(--cs-glass-fg-muted)' }}>48 kWh · $5.20 estimated cost</p>
              </CardContent>
            </Card>

            <Card glass="regular" padding="md">
              <CardHeader>
                <div>
                  <CardTitle style={{ color: 'var(--cs-glass-fg)' }}>Weekly Challenge</CardTitle>
                  <CardDescription style={{ color: 'var(--cs-glass-fg-muted)' }}>Regular · 24px blur · top glow</CardDescription>
                </div>
                <Badge appearance="glass" size="sm">82%</Badge>
              </CardHeader>
              <CardContent>
                <p className="text-[12.5px] m-0 leading-relaxed" style={{ color: 'var(--cs-glass-fg-muted)' }}>
                  Run for 30 minutes, then complete a lower body session.
                </p>
                <div className="mt-3 h-2 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#38bdf8] to-[#3b82f6]" />
                </div>
              </CardContent>
            </Card>

            <Card glass="thick" padding="md">
              <CardHeader>
                <div>
                  <CardTitle style={{ color: 'var(--cs-glass-fg)' }}>Cardio Sessions</CardTitle>
                  <CardDescription style={{ color: 'var(--cs-glass-fg-muted)' }}>Thick · 40px blur · high contrast</CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-[12.5px] m-0 leading-relaxed" style={{ color: 'var(--cs-glass-fg-muted)' }}>
                  Heart-pumping workouts designed to increase endurance and burn calories.
                </p>
              </CardContent>
              <CardFooter>
                <Button size="sm" variant="glass">High Intensity</Button>
                <Button size="sm" variant="accent">Share</Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    ),
  },
  {
    slug: 'checkbox',
    name: 'Checkbox',
    figmaPage: 'Checkbox',
    category: 'Selection',
    summary: 'Binary or indeterminate selection control with optional label and helper description.',
    whenToUse: 'Use for multi-select lists, consent agreements, and bulk table row selection.',
    importCode: `import { Checkbox } from '@cornerstone/design-system';`,
    usageCode: `import { useState } from 'react';
import { Checkbox } from '@cornerstone/design-system';

export function TokenGuardrails() {
  const [checked, setChecked] = useState(true);
  return (
    <div className="flex flex-col gap-3">
      <Checkbox
        checked={checked}
        onChange={setChecked}
        label="Enforce design tokens"
        description="Block hardcoded hex colors during AI generation"
      />
      <Checkbox checked={false} indeterminate onChange={() => {}} label="Partial selection" />
    </div>
  );
}`,
    tokensUsed: ['--cs-button-accent-fill-default', '--cs-border-2', '--cs-radius-xsmall'],
    props: [
      { name: 'checked', type: 'boolean', defaultVal: 'required', description: 'Controlled checked state.' },
      { name: 'onChange', type: '(checked: boolean) => void', defaultVal: 'required', description: 'Change handler.' },
      { name: 'indeterminate', type: 'boolean', defaultVal: 'false', description: 'Renders mixed/partial dash indicator.' },
      { name: 'label', type: 'string', defaultVal: 'undefined', description: 'Primary clickable label.' },
      { name: 'description', type: 'string', defaultVal: 'undefined', description: 'Secondary explanatory text.' },
    ],
    Preview: () => {
      const [c1, setC1] = useState(true);
      const [c2, setC2] = useState(false);
      return (
        <div className="flex flex-col gap-3">
          <Checkbox checked={c1} onChange={setC1} label="Enforce design tokens" description="Block raw hex codes during AI generation" />
          <Checkbox checked={c2} onChange={setC2} label="Auto-sync Figma variables" />
          <Checkbox checked={false} indeterminate onChange={() => {}} label="Partial selection state" />
        </div>
      );
    },
  },
  {
    slug: 'color-selector',
    name: 'Color Selector',
    figmaPage: 'Color Selector',
    category: 'Selection',
    summary: 'Circular swatch picker for choosing brand accents, tag colors, or chart series.',
    whenToUse: 'Use when the user selects from a curated palette of Cornerstone colors.',
    importCode: `import { ColorSelector } from '@cornerstone/design-system';`,
    usageCode: `import { useState } from 'react';
import { ColorSelector } from '@cornerstone/design-system';

export function AccentSwatches() {
  const [color, setColor] = useState('#004cff');
  return <ColorSelector value={color} onChange={setColor} />;
}`,
    tokensUsed: ['--cs-border-accent', '--cs-background-base'],
    props: [
      { name: 'value', type: 'string', defaultVal: 'required', description: 'Currently selected hex color.' },
      { name: 'onChange', type: '(color: string) => void', defaultVal: 'required', description: 'Called when a swatch is clicked.' },
      { name: 'colors', type: 'string[]', defaultVal: 'Cornerstone 8-color ramp', description: 'Custom swatch hex list.' },
    ],
    Preview: () => {
      const [color, setColor] = useState('#004cff');
      return (
        <div className="space-y-3">
          <ColorSelector value={color} onChange={setColor} />
          <div className="text-[12px]" style={{ color: 'var(--cs-label-secondary)' }}>Selected swatch: <code>{color}</code></div>
        </div>
      );
    },
  },
  {
    slug: 'combobox',
    name: 'ComboBox',
    figmaPage: 'ComboBox',
    category: 'Inputs',
    summary: 'Searchable autocomplete dropdown with keyboard-friendly filtering and clear action.',
    whenToUse: 'Use when choosing from a medium or large list of options where typing to filter saves time.',
    importCode: `import { ComboBox } from '@cornerstone/design-system';`,
    usageCode: `import { useState } from 'react';
import { ComboBox } from '@cornerstone/design-system';

export function FontSelector() {
  const [value, setValue] = useState('inter');
  return (
    <ComboBox
      label="Typeface"
      value={value}
      onChange={setValue}
      options={[
        { value: 'inter', label: 'Inter (Cornerstone Default)' },
        { value: 'geist', label: 'Geist Sans' },
        { value: 'mono', label: 'JetBrains Mono' },
      ]}
    />
  );
}`,
    tokensUsed: ['--cs-background-base', '--cs-border-1', '--cs-border-accent', '--cs-shadow-lg'],
    props: [
      { name: 'options', type: 'SelectOption[]', defaultVal: 'required', description: 'Filterable list of { value, label } items.' },
      { name: 'value', type: 'string', defaultVal: 'undefined', description: 'Controlled selected value.' },
      { name: 'onChange', type: '(val: string) => void', defaultVal: 'undefined', description: 'Called on option selection or clear.' },
      { name: 'label', type: 'string', defaultVal: 'undefined', description: 'Field label.' },
    ],
    Preview: () => {
      const [val, setVal] = useState('inter');
      return (
        <div className="max-w-sm w-full">
          <ComboBox
            label="Typeface"
            value={val}
            onChange={setVal}
            options={[
              { value: 'inter', label: 'Inter (Cornerstone Default)' },
              { value: 'geist', label: 'Geist Sans' },
              { value: 'mono', label: 'JetBrains Mono' },
            ]}
          />
        </div>
      );
    },
  },
  {
    slug: 'dialog',
    name: 'Dialog',
    figmaPage: 'Dialog',
    category: 'Overlays',
    summary: 'Accessible modal dialog rendered over a blurred DimmingOverlay with header, body, and footer slots.',
    whenToUse: 'Use for focused tasks, confirmations, or multi-field workflows that require user attention before returning.',
    importCode: `import { Dialog } from '@cornerstone/design-system';`,
    usageCode: `import { useState } from 'react';
import { Button, Dialog, InlineMessage } from '@cornerstone/design-system';

export function PublishDialog() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="accent" onClick={() => setOpen(true)}>Open Dialog</Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Publish Cornerstone v1.0?"
        description="Updated tokens will be available across all apps."
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
            <Button variant="accent" onClick={() => setOpen(false)}>Publish</Button>
          </>
        }
      >
        <InlineMessage tone="info">Zero breaking token changes detected.</InlineMessage>
      </Dialog>
    </>
  );
}`,
    tokensUsed: ['--cs-background-base', '--cs-border-1', '--cs-radius-large', '--cs-shadow-xl', '--cs-miscellaneous-others-overlay'],
    props: [
      { name: 'open', type: 'boolean', defaultVal: 'required', description: 'Controls modal visibility.' },
      { name: 'onClose', type: '() => void', defaultVal: 'required', description: 'Invoked on backdrop click or close icon.' },
      { name: 'title', type: 'string', defaultVal: 'required', description: 'Modal heading.' },
      { name: 'description', type: 'string', defaultVal: 'undefined', description: 'Optional subtitle.' },
      { name: 'footer', type: 'ReactNode', defaultVal: 'undefined', description: 'Right-aligned action row.' },
    ],
    Preview: () => {
      const [open, setOpen] = useState(false);
      return (
        <div>
          <Button variant="accent" onClick={() => setOpen(true)}>Open Live Dialog</Button>
          <Dialog
            open={open}
            onClose={() => setOpen(false)}
            title="Publish Cornerstone v1.0?"
            description="Your updated tokens and components will be available across all connected apps."
            footer={
              <>
                <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
                <Button variant="accent" onClick={() => setOpen(false)}>Publish</Button>
              </>
            }
          >
            <InlineMessage tone="info">Zero breaking changes detected in token definitions.</InlineMessage>
          </Dialog>
        </div>
      );
    },
  },
  {
    slug: 'digit-entry',
    name: 'Digit Entry',
    figmaPage: 'Digit Entry',
    category: 'Inputs',
    summary: 'Segmented single-digit OTP / PIN verification input with automatic focus advance and backspace navigation.',
    whenToUse: 'Use for 2FA verification codes, SMS passcodes, and PIN confirmations.',
    importCode: `import { DigitEntry } from '@cornerstone/design-system';`,
    usageCode: `import { useState } from 'react';
import { DigitEntry } from '@cornerstone/design-system';

export function VerifyCode() {
  const [code, setCode] = useState('482');
  return <DigitEntry label="6-digit verification code" length={6} value={code} onChange={setCode} />;
}`,
    tokensUsed: ['--cs-background-base', '--cs-border-1', '--cs-border-accent', '--cs-radius-small'],
    props: [
      { name: 'length', type: 'number', defaultVal: '6', description: 'Number of digit boxes.' },
      { name: 'value', type: 'string', defaultVal: 'required', description: 'Current numeric string.' },
      { name: 'onChange', type: '(value: string) => void', defaultVal: 'required', description: 'Updated numeric string.' },
      { name: 'label', type: 'string', defaultVal: 'undefined', description: 'Optional field label.' },
    ],
    Preview: () => {
      const [code, setCode] = useState('482');
      return <DigitEntry label="Verification code" length={6} value={code} onChange={setCode} />;
    },
  },
  {
    slug: 'dimming-overlay',
    name: 'Dimming Overlay',
    figmaPage: 'Dimming Overlay',
    category: 'Overlays',
    summary: 'Full-viewport scrim with optional backdrop blur used behind modals, drawers, and sheets.',
    whenToUse: 'Use to focus user attention on a foreground surface and capture outside dismissal clicks.',
    importCode: `import { DimmingOverlay } from '@cornerstone/design-system';`,
    usageCode: `import { useState } from 'react';
import { Button, Card, DimmingOverlay } from '@cornerstone/design-system';

export function ScrimDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>Show Overlay</Button>
      <DimmingOverlay open={open} onClick={() => setOpen(false)}>
        <Card onClick={(e) => e.stopPropagation()}>Focused content</Card>
      </DimmingOverlay>
    </>
  );
}`,
    tokensUsed: ['--cs-miscellaneous-others-overlay', '--cs-blur-xs'],
    props: [
      { name: 'open', type: 'boolean', defaultVal: 'required', description: 'Whether the overlay is mounted.' },
      { name: 'blur', type: 'boolean', defaultVal: 'true', description: 'Applies Cornerstone backdrop blur.' },
      { name: 'onClick', type: '() => void', defaultVal: 'undefined', description: 'Handler for clicking the backdrop.' },
    ],
    Preview: () => {
      const [open, setOpen] = useState(false);
      return (
        <div>
          <Button variant="secondary" onClick={() => setOpen(true)}>Preview Dimming Overlay</Button>
          <DimmingOverlay open={open} onClick={() => setOpen(false)}>
            <Card className="max-w-xs text-center" onClick={(e) => e.stopPropagation()}>
              <p className="text-[14px] font-medium mb-3">Backdrop blur + scrim active</p>
              <Button size="sm" variant="accent" onClick={() => setOpen(false)}>Dismiss</Button>
            </Card>
          </DimmingOverlay>
        </div>
      );
    },
  },
  {
    slug: 'file-drop',
    name: 'File Drop',
    figmaPage: 'File Drop',
    category: 'Inputs',
    summary: 'Drag-and-drop upload zone with click-to-browse fallback and active drag state styling.',
    whenToUse: 'Use for uploading images, CSV exports, PDF specs, or design assets.',
    importCode: `import { FileDrop } from '@cornerstone/design-system';`,
    usageCode: `import { FileDrop } from '@cornerstone/design-system';

export function AssetUploader() {
  return (
    <FileDrop
      accept=".png,.jpg,.pdf,.svg"
      onFiles={(files) => console.log(files)}
    />
  );
}`,
    tokensUsed: ['--cs-background-1', '--cs-border-2', '--cs-border-accent', '--cs-layer-accent-1-default', '--cs-radius-large'],
    props: [
      { name: 'onFiles', type: '(files: File[]) => void', defaultVal: 'undefined', description: 'Callback receiving dropped or chosen File list.' },
      { name: 'accept', type: 'string', defaultVal: 'undefined', description: 'MIME types or file extensions.' },
      { name: 'label', type: 'string', defaultVal: "'Drop files here or click to browse'", description: 'Primary dropzone prompt.' },
      { name: 'hint', type: 'string', defaultVal: "'PNG, JPG, PDF, SVG up to 10 MB'", description: 'Supported formats hint.' },
    ],
    Preview: () => <FileDrop className="max-w-md w-full" />,
  },
  {
    slug: 'info-label',
    name: 'Info Label',
    figmaPage: 'Info Label',
    category: 'Display',
    summary: 'Cornerstone Label across 4 Figma sizes (xSmall, Small, Medium, Large) paired with the circular ? Help icon and animated beak tooltip.',
    whenToUse: 'Use above inputs or metrics when an optional contextual help tooltip clarifies the field.',
    importCode: `import { InfoLabel } from '@cornerstone/design-system';`,
    usageCode: `import { InfoLabel } from '@cornerstone/design-system';

export function FieldHeading() {
  return (
    <div className="flex flex-col gap-3">
      <InfoLabel label="Workspace API Key" size="md" required hint="Scoped to read-only token manifests" />
      <InfoLabel label="Help Active State" size="md" active hint="Write text" />
    </div>
  );
}`,
    tokensUsed: ['--cs-label-secondary', '--cs-layer-primary-3-default', '--cs-layer-primary-5-default', '--cs-background-primary'],
    props: [
      { name: 'label', type: 'string', defaultVal: 'required', description: 'Visible label text.' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", defaultVal: "'md'", description: 'Matches Figma xSmall, Small, Medium, Large.' },
      { name: 'hint', type: 'string', defaultVal: 'undefined', description: 'Tooltip copy revealed on hover/click of the ? badge.' },
      { name: 'active', type: 'boolean', defaultVal: 'false', description: 'Forces the Help tooltip open (Figma Active=True).' },
      { name: 'required', type: 'boolean', defaultVal: 'false', description: 'Appends semantic error asterisk.' },
    ],
    Preview: () => (
      <div className="flex flex-col gap-6 pt-6">
        <div className="flex flex-wrap items-center gap-6">
          <InfoLabel label="xSmall Label" size="xs" hint="Extra small helper" />
          <InfoLabel label="Small Label" size="sm" hint="Small helper" />
          <InfoLabel label="Medium Label" size="md" hint="Hover or click me" />
          <InfoLabel label="Large Label" size="lg" hint="Large helper" />
        </div>
        <div className="flex flex-wrap items-center gap-8 pt-2">
          <InfoLabel label="Help Inactive" size="md" hint="Click or hover to reveal" />
          <InfoLabel label="Help Active" size="md" active hint="Write text" />
        </div>
      </div>
    ),
  },
  {
    slug: 'inline-message',
    name: 'Inline Message',
    figmaPage: 'Inline Message',
    category: 'Feedback',
    summary: 'Contextual in-flow callout banner for info, success, warning, and error states.',
    whenToUse: 'Use inside forms, dialogs, or settings cards to communicate persistent status or validation context.',
    importCode: `import { InlineMessage } from '@cornerstone/design-system';`,
    usageCode: `import { InlineMessage } from '@cornerstone/design-system';

export function SystemCallouts() {
  return (
    <div className="space-y-2.5">
      <InlineMessage tone="info" title="Synced">Connected to Figma Cornerstone file.</InlineMessage>
      <InlineMessage tone="success">All 238 Theme tokens verified.</InlineMessage>
      <InlineMessage tone="warning">Dark mode preview active.</InlineMessage>
      <InlineMessage tone="error">Missing required environment variable.</InlineMessage>
    </div>
  );
}`,
    tokensUsed: ['--cs-utility-*-background', '--cs-utility-*-label', '--cs-utility-*-color', '--cs-radius-medium'],
    props: [
      { name: 'tone', type: "'info' | 'success' | 'warning' | 'error'", defaultVal: "'info'", description: 'Semantic tone and icon.' },
      { name: 'title', type: 'string', defaultVal: 'undefined', description: 'Optional bold lead-in heading.' },
    ],
    Preview: () => (
      <div className="space-y-2.5 w-full">
        <InlineMessage tone="info" title="Figma Synced">All 238 Light &amp; Dark Theme tokens are up to date.</InlineMessage>
        <InlineMessage tone="success">Zero TypeScript or token errors found.</InlineMessage>
        <InlineMessage tone="warning">Some legacy overrides are scheduled for removal.</InlineMessage>
        <InlineMessage tone="error">Unable to publish without a version tag.</InlineMessage>
      </div>
    ),
  },
  {
    slug: 'link',
    name: 'Link',
    figmaPage: 'Link',
    category: 'Navigation',
    summary: 'Accessible inline or standalone anchor styled with Cornerstone accent, primary, or subtle label tokens.',
    whenToUse: 'Use for navigation to documentation, external references, and inline actions.',
    importCode: `import { Link } from '@cornerstone/design-system';`,
    usageCode: `import { Link } from '@cornerstone/design-system';

export function DocsLinks() {
  return (
    <div className="flex gap-5">
      <Link href="#foundations" variant="accent">Accent Link</Link>
      <Link href="#components" variant="primary" underline="always">Primary Underlined</Link>
      <Link href="#ai" variant="subtle">Subtle Link</Link>
    </div>
  );
}`,
    tokensUsed: ['--cs-label-accent', '--cs-label-primary', '--cs-label-secondary'],
    props: [
      { name: 'variant', type: "'accent' | 'primary' | 'subtle'", defaultVal: "'accent'", description: 'Text color token.' },
      { name: 'underline', type: "'always' | 'hover' | 'none'", defaultVal: "'hover'", description: 'Underline behavior.' },
    ],
    Preview: () => (
      <div className="flex flex-wrap items-center gap-6 text-[14px]">
        <Link href="#foundations" variant="accent">Accent Link <ArrowUpRight className="h-3.5 w-3.5" /></Link>
        <Link href="#components" variant="primary" underline="always">Primary Underlined</Link>
        <Link href="#ai" variant="subtle">Subtle Secondary Link</Link>
      </div>
    ),
  },
  {
    slug: 'list-item',
    name: 'List Item',
    figmaPage: 'List Item',
    category: 'Display',
    summary: 'Flexible row primitive with leading icon/avatar, title + subtitle, trailing metadata, and selected state.',
    whenToUse: 'Use inside sidebars, notification feeds, settings lists, and selectable item collections.',
    importCode: `import { ListItem } from '@cornerstone/design-system';`,
    usageCode: `import { ListItem, Badge } from '@cornerstone/design-system';
import { Bell } from 'lucide-react';

export function NotificationRow() {
  return (
    <ListItem
      title="Design tokens updated"
      subtitle="Synced from Figma 2 minutes ago"
      leading={<Bell className="h-4 w-4" />}
      trailing={<Badge tone="blue" size="sm">New</Badge>}
      selected
    />
  );
}`,
    tokensUsed: ['--cs-layer-accent-1-default', '--cs-label-accent', '--cs-label-primary', '--cs-label-secondary', '--cs-radius-small'],
    props: [
      { name: 'title', type: 'string', defaultVal: 'required', description: 'Primary row text.' },
      { name: 'subtitle', type: 'string', defaultVal: 'undefined', description: 'Secondary supporting line.' },
      { name: 'leading', type: 'ReactNode', defaultVal: 'undefined', description: 'Left slot (icon, avatar, status).' },
      { name: 'trailing', type: 'ReactNode', defaultVal: 'undefined', description: 'Right slot (badge, shortcut, chevron).' },
      { name: 'selected', type: 'boolean', defaultVal: 'false', description: 'Applies accent tint highlight.' },
    ],
    Preview: () => {
      const [sel, setSel] = useState('tokens');
      return (
        <div className="w-full max-w-md space-y-1">
          <ListItem title="Design tokens" subtitle="238 Light/Dark variables" leading={<Bell className="h-4 w-4" />} trailing={<Badge tone="blue" size="sm">Synced</Badge>} selected={sel === 'tokens'} onClick={() => setSel('tokens')} />
          <ListItem title="Weekly digest" subtitle="Sent every Monday at 9 AM" leading={<Mail className="h-4 w-4" />} selected={sel === 'mail'} onClick={() => setSel('mail')} />
        </div>
      );
    },
  },
];
