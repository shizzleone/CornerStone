import React, { useState } from 'react';
import { Copy, Trash2, Folder, FileCode, Download, Home, Compass, Sparkles, Bell, Settings } from 'lucide-react';
import {
  Button,
  ListMenu,
  ListTree,
  PageControl,
  Pagination,
  Popover,
  PopoverCard,
  ProgressBar,
  ProgressIndicator,
  Radio,
  RadioGroup,
  RangeSlider,
  SegmentedControl,
  SelectInput,
  Slider,
  Stepper,
  Switch,
  Tag,
  TextArea,
  TextField,
  Toast,
  Toolbar,
  Tooltip,
  TooltipBubble,
} from '../../components';
import type { ComponentDocEntry } from './types';

export const COMPONENT_DOCS_PART_2: ComponentDocEntry[] = [
  {
    slug: 'list-menu',
    name: 'List Menu',
    figmaPage: 'List Menu',
    category: 'Overlays',
    summary: 'Elevated action menu supporting icons, keyboard shortcuts, dividers, and destructive items.',
    whenToUse: 'Use inside dropdown menus, context menus, and overflow action popovers.',
    importCode: `import { ListMenu } from '@cornerstone/design-system';`,
    usageCode: `import { ListMenu } from '@cornerstone/design-system';
import { Copy, Trash2 } from 'lucide-react';

export function ActionsMenu() {
  return (
    <ListMenu
      selectedId="copy"
      items={[
        { id: 'copy', label: 'Copy token name', icon: <Copy className="h-3.5 w-3.5" />, shortcut: '⌘C' },
        { id: 'delete', label: 'Delete override', icon: <Trash2 className="h-3.5 w-3.5" />, destructive: true, dividerBefore: true },
      ]}
    />
  );
}`,
    tokensUsed: ['--cs-background-base', '--cs-border-1', '--cs-shadow-lg', '--cs-label-error'],
    props: [
      { name: 'items', type: 'ListMenuItem[]', defaultVal: 'required', description: 'Menu items with optional icon, shortcut, dividerBefore, destructive.' },
      { name: 'selectedId', type: 'string', defaultVal: 'undefined', description: 'Highlights active item with a checkmark.' },
      { name: 'onSelect', type: '(id: string) => void', defaultVal: 'undefined', description: 'Selection callback.' },
    ],
    Preview: () => {
      const [sel, setSel] = useState('copy');
      return (
        <ListMenu
          selectedId={sel}
          onSelect={setSel}
          items={[
            { id: 'copy', label: 'Copy token name', icon: <Copy className="h-3.5 w-3.5" />, shortcut: '⌘C' },
            { id: 'export', label: 'Export JSON', icon: <Download className="h-3.5 w-3.5" />, shortcut: '⌘E' },
            { id: 'delete', label: 'Remove override', icon: <Trash2 className="h-3.5 w-3.5" />, destructive: true, dividerBefore: true },
          ]}
        />
      );
    },
  },
  {
    slug: 'list-tree',
    name: 'List Tree',
    figmaPage: 'List Tree',
    category: 'Navigation',
    summary: 'Expandable hierarchical tree view for file explorers, nested categories, and layer panels.',
    whenToUse: 'Use when displaying multi-level parent/child hierarchies.',
    importCode: `import { ListTree } from '@cornerstone/design-system';`,
    usageCode: `import { ListTree } from '@cornerstone/design-system';
import { Folder, FileCode } from 'lucide-react';

export function ComponentTree() {
  return (
    <ListTree
      selectedId="button"
      nodes={[
        {
          id: 'src',
          label: 'src/components',
          icon: <Folder className="h-3.5 w-3.5" />,
          children: [
            { id: 'button', label: 'Button.tsx', icon: <FileCode className="h-3.5 w-3.5" /> },
            { id: 'card', label: 'Card.tsx', icon: <FileCode className="h-3.5 w-3.5" /> },
          ],
        },
      ]}
    />
  );
}`,
    tokensUsed: ['--cs-layer-accent-1-default', '--cs-label-accent', '--cs-label-primary'],
    props: [
      { name: 'nodes', type: 'TreeNode[]', defaultVal: 'required', description: 'Recursive array of { id, label, icon?, children? }.' },
      { name: 'selectedId', type: 'string', defaultVal: 'undefined', description: 'Currently active node ID.' },
      { name: 'onSelect', type: '(id: string) => void', defaultVal: 'undefined', description: 'Called when any node is clicked.' },
    ],
    Preview: () => {
      const [sel, setSel] = useState('button');
      return (
        <div className="max-w-xs w-full">
          <ListTree
            selectedId={sel}
            onSelect={setSel}
            nodes={[
              {
                id: 'src',
                label: 'src/components',
                icon: <Folder className="h-3.5 w-3.5" />,
                children: [
                  { id: 'button', label: 'Button.tsx', icon: <FileCode className="h-3.5 w-3.5" /> },
                  { id: 'card', label: 'Card.tsx', icon: <FileCode className="h-3.5 w-3.5" /> },
                  { id: 'inputs', label: 'Inputs.tsx', icon: <FileCode className="h-3.5 w-3.5" /> },
                ],
              },
            ]}
          />
        </div>
      );
    },
  },
  {
    slug: 'page-control',
    name: 'Page Control',
    figmaPage: 'Page Control',
    category: 'Navigation',
    summary: 'Interactive dot indicator bar with expanding pill for the active slide or onboarding step.',
    whenToUse: 'Use beneath carousels, feature tours, and multi-step onboarding modals.',
    importCode: `import { PageControl } from '@cornerstone/design-system';`,
    usageCode: `import { useState } from 'react';
import { PageControl } from '@cornerstone/design-system';

export function CarouselDots() {
  const [idx, setIdx] = useState(1);
  return <PageControl total={5} current={idx} onChange={setIdx} />;
}`,
    tokensUsed: ['--cs-button-accent-fill-default', '--cs-layer-primary-2-default'],
    props: [
      { name: 'total', type: 'number', defaultVal: 'required', description: 'Total number of dots.' },
      { name: 'current', type: 'number', defaultVal: 'required', description: 'Zero-based active index.' },
      { name: 'onChange', type: '(index: number) => void', defaultVal: 'undefined', description: 'Click handler for jumping to a slide.' },
    ],
    Preview: () => {
      const slides = [
        { src: './images/blog-cover.jpg', caption: 'Minimalist Studio Architecture' },
        { src: './images/ecommerce-product.jpg', caption: 'Cornerstone Studio ANC' },
        { src: './images/video-poster.jpg', caption: 'Workspace Design Display' },
        { src: './images/avatar-maya.jpg', caption: 'Design Systems Team' },
      ];
      const [idx, setIdx] = useState(0);
      const step = (dir: -1 | 1) => setIdx((i) => (i + dir + slides.length) % slides.length);
      return (
        <div className="flex flex-col items-center gap-3 w-full max-w-md">
          <div className="relative w-full h-52 rounded-2xl overflow-hidden border" style={{ borderColor: 'var(--cs-border-1)' }}>
            <div
              className="cs-carousel-track"
              style={{ transform: `translateX(-${idx * 100}%)` }}
            >
              {slides.map((s, sIdx) => (
                <div key={s.src} className="cs-carousel-slide relative">
                  <img
                    src={s.src}
                    alt={s.caption}
                    className="w-full h-full object-cover object-top"
                    style={{ transform: sIdx === idx ? 'scale(1)' : 'scale(1.06)' }}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/65 to-transparent text-white text-[13px] font-medium">
                    {s.caption}
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => step(-1)}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full flex items-center justify-center bg-black/45 text-white cursor-pointer transition-all hover:scale-110 hover:bg-black/65"
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => step(1)}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full flex items-center justify-center bg-black/45 text-white cursor-pointer transition-all hover:scale-110 hover:bg-black/65"
            >
              ›
            </button>
          </div>
          <PageControl total={slides.length} current={idx} onChange={setIdx} />
        </div>
      );
    },
  },
  {
    slug: 'pagination',
    name: 'Pagination',
    figmaPage: 'Pagination',
    category: 'Navigation',
    summary: 'Numbered or compact table pagination with circular previous/next controls.',
    whenToUse: 'Use below data tables (like Recent Transactions) and paginated search results.',
    importCode: `import { Pagination } from '@cornerstone/design-system';`,
    usageCode: `import { useState } from 'react';
import { Pagination } from '@cornerstone/design-system';

export function TablePager() {
  const [page, setPage] = useState(2);
  return <Pagination page={page} totalPages={5} onPageChange={setPage} />;
}`,
    tokensUsed: ['--cs-button-accent-fill-default', '--cs-background-base', '--cs-border-1'],
    props: [
      { name: 'page', type: 'number', defaultVal: 'required', description: 'Current 1-based page number.' },
      { name: 'totalPages', type: 'number', defaultVal: 'required', description: 'Total available pages.' },
      { name: 'onPageChange', type: '(page: number) => void', defaultVal: 'required', description: 'Page change callback.' },
      { name: 'compact', type: 'boolean', defaultVal: 'false', description: 'Displays "Page N" + prev/next only.' },
    ],
    Preview: () => {
      const [page, setPage] = useState(2);
      return (
        <div className="space-y-4">
          <Pagination page={page} totalPages={5} onPageChange={setPage} />
          <Pagination page={page} totalPages={5} onPageChange={setPage} compact />
        </div>
      );
    },
  },
  {
    slug: 'popover',
    name: 'Popover',
    figmaPage: 'Popover',
    category: 'Overlays',
    summary: 'Theme-adaptive rounded popover with directional beak across all 8 Figma alignments, supporting Default (Light/Dark), Inverse, and Liquid Glass variants.',
    whenToUse: 'Use for guided product tips, contextual confirmations, and anchored action callouts.',
    importCode: `import { Popover, PopoverCard } from '@cornerstone/design-system';`,
    usageCode: `import { Button, Popover } from '@cornerstone/design-system';

export function GuidedPopover() {
  return (
    <Popover
      title="Title here"
      description="Description"
      alignment="top-left"
      variant="default"
      primaryLabel="Continue"
      secondaryLabel="Dismiss"
      trigger={<Button variant="secondary">Open Popover</Button>}
    />
  );
}`,
    codeVariants: [
      {
        id: 'default',
        label: 'Theme Default',
        code: `import { Button, Popover } from '@cornerstone/design-system';

export function GuidedPopover() {
  return (
    <Popover
      title="Theme Default"
      description="Follows Light & Dark mode automatically."
      alignment="top-left"
      variant="default"
      primaryLabel="Continue"
      secondaryLabel="Dismiss"
      trigger={<Button variant="secondary">Open Popover</Button>}
    />
  );
}`,
      },
      {
        id: 'inverse',
        label: 'Inverse',
        code: `import { Button, Popover } from '@cornerstone/design-system';

export function InversePopover() {
  return (
    <Popover
      title="Inverse Surface"
      description="High-contrast inverted surface in both themes."
      alignment="top-center"
      variant="inverse"
      primaryLabel="Got it"
      secondaryLabel="Later"
      trigger={<Button variant="primary">Open Inverse Popover</Button>}
    />
  );
}`,
      },
      {
        id: 'glass',
        label: 'Liquid Glass',
        code: `import { Button, Popover } from '@cornerstone/design-system';

export function GlassPopover() {
  return (
    <Popover
      title="Liquid Glass"
      description="Frosted translucent popover with specular rim."
      alignment="top-center"
      variant="glass"
      primaryLabel="Apply"
      secondaryLabel="Close"
      trigger={<Button variant="glass">Open Glass Popover</Button>}
    />
  );
}`,
      },
    ],
    tokensUsed: ['--cs-background-1', '--cs-border-1', '--cs-label-primary', '--cs-label-secondary', '--cs-radius-large', '--cs-shadow-xl'],
    props: [
      { name: 'alignment', type: "'top-left' | 'top-center' | 'top-right' | 'center-left' | 'center-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'", defaultVal: "'top-left'", description: 'Matches all 8 Figma beak alignments.' },
      { name: 'variant', type: "'default' | 'inverse' | 'glass'", defaultVal: "'default'", description: 'Adapts to Light/Dark theme, inverted high-contrast surface, or Liquid Glass.' },
      { name: 'title / description', type: 'string', defaultVal: "'Title here' / 'Description'", description: 'Popover copy.' },
      { name: 'primaryLabel / secondaryLabel', type: 'string', defaultVal: "'Button'", description: 'Dual action button labels.' },
    ],
    Preview: () => (
      <div className="flex flex-col items-center gap-6 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 place-items-center">
          <PopoverCard alignment="top-left" variant="default" title="Theme Default" description="Follows Light & Dark mode automatically." />
          <PopoverCard alignment="top-center" variant="inverse" title="Inverse Surface" description="High-contrast inverted surface in both themes." />
          <PopoverCard alignment="top-right" variant="default" title="Top Right Beak" description="Hairline border + soft ambient shadow." />
        </div>
        <Popover
          title="Live Popover"
          description="Click outside or press Esc to close."
          alignment="top-center"
          primaryLabel="Got it"
          secondaryLabel="Later"
          trigger={<Button variant="accent">Toggle Interactive Popover</Button>}
        />
      </div>
    ),
  },
  {
    slug: 'progress-bar',
    name: 'Progress Bar',
    figmaPage: 'Progress Bar',
    category: 'Feedback',
    summary: 'Linear determinate progress track with optional label, percentage readout, and semantic tone.',
    whenToUse: 'Use for uploads, onboarding completion, quota usage, and build verification status.',
    importCode: `import { ProgressBar } from '@cornerstone/design-system';`,
    usageCode: `import { ProgressBar } from '@cornerstone/design-system';

export function StorageUsage() {
  return (
    <div className="space-y-3">
      <ProgressBar value={78} label="Token coverage" showPercent tone="accent" />
      <ProgressBar value={100} label="Build verification" showPercent tone="green" />
    </div>
  );
}`,
    tokensUsed: ['--cs-button-accent-fill-default', '--cs-utility-green-color', '--cs-layer-primary-1-default'],
    props: [
      { name: 'value', type: 'number', defaultVal: 'required', description: 'Current progress value.' },
      { name: 'max', type: 'number', defaultVal: '100', description: 'Maximum value.' },
      { name: 'tone', type: "'accent' | 'green' | 'yellow' | 'red'", defaultVal: "'accent'", description: 'Bar fill color.' },
      { name: 'showPercent', type: 'boolean', defaultVal: 'false', description: 'Shows calculated percentage.' },
    ],
    Preview: () => {
      const [pct, setPct] = useState(72);
      return (
        <div className="space-y-4 w-full max-w-md">
          <ProgressBar value={pct} label="Token coverage" showPercent tone="accent" />
          <ProgressBar value={100} label="Build verification" showPercent tone="green" />
          <ProgressBar value={Math.max(10, pct - 30)} label="Storage quota" showPercent tone="yellow" />
          <div className="flex items-center gap-2 pt-1">
            <Button size="sm" variant="secondary" onClick={() => setPct((v) => Math.max(0, v - 15))}>-15%</Button>
            <Button size="sm" variant="accent" onClick={() => setPct((v) => Math.min(100, v + 15))}>+15%</Button>
            <Button size="sm" variant="ghost" onClick={() => setPct(72)}>Reset</Button>
          </div>
        </div>
      );
    },
  },
  {
    slug: 'progress-indicator',
    name: 'Progress Indicator',
    figmaPage: 'Progress Indicator',
    category: 'Feedback',
    summary: 'Multi-step workflow Progress Indicator matching Figma Horizontal and Vertical layouts with Done (blue check), Active (blue ring + dot), and Inactive states.',
    whenToUse: 'Use in multi-step onboarding, checkout flows, and setup wizards.',
    importCode: `import { ProgressIndicator } from '@cornerstone/design-system';`,
    usageCode: `import { ProgressIndicator } from '@cornerstone/design-system';

export function CheckoutSteps() {
  return (
    <ProgressIndicator
      layout="horizontal"
      steps={[
        { id: '1', title: 'Step one', subtitle: 'Account details', state: 'done' },
        { id: '2', title: 'Step two', subtitle: 'Billing setup', state: 'active' },
        { id: '3', title: 'Step three', subtitle: 'Confirmation', state: 'inactive' },
      ]}
    />
  );
}`,
    tokensUsed: ['--cs-button-accent-fill-default', '--cs-border-1', '--cs-label-primary', '--cs-label-tertiary'],
    props: [
      { name: 'steps', type: 'ProgressStepItem[]', defaultVal: 'required', description: 'Array of { id, title, subtitle?, state: "done" | "active" | "inactive" }.' },
      { name: 'layout', type: "'horizontal' | 'vertical'", defaultVal: "'horizontal'", description: 'Matches Figma Horizontal and Vertical layouts.' },
      { name: 'onStepClick', type: '(id: string) => void', defaultVal: 'undefined', description: 'Optional click handler for jumping between steps.' },
    ],
    Preview: () => {
      const [activeIdx, setActiveIdx] = useState(1);
      const makeSteps = (idx: number) => [
        { id: '0', title: 'Step one', subtitle: 'Account details', state: (idx > 0 ? 'done' : idx === 0 ? 'active' : 'inactive') as 'done' | 'active' | 'inactive' },
        { id: '1', title: 'Step two', subtitle: 'Workspace setup', state: (idx > 1 ? 'done' : idx === 1 ? 'active' : 'inactive') as 'done' | 'active' | 'inactive' },
        { id: '2', title: 'Step three', subtitle: 'Launch app', state: (idx > 2 ? 'done' : idx === 2 ? 'active' : 'inactive') as 'done' | 'active' | 'inactive' },
      ];
      return (
        <div className="space-y-8 w-full max-w-xl">
          <ProgressIndicator layout="horizontal" steps={makeSteps(activeIdx)} onStepClick={(id) => setActiveIdx(Number(id))} />
          <div className="flex justify-center">
            <ProgressIndicator layout="vertical" steps={makeSteps(activeIdx)} onStepClick={(id) => setActiveIdx(Number(id))} />
          </div>
        </div>
      );
    },
  },
  {
    slug: 'radio',
    name: 'Radio',
    figmaPage: 'Radio',
    category: 'Selection',
    summary: 'Mutually exclusive radio button and RadioGroup with vertical or horizontal layouts.',
    whenToUse: 'Use when the user must choose exactly one option from 2–5 visible choices.',
    importCode: `import { Radio, RadioGroup } from '@cornerstone/design-system';`,
    usageCode: `import { useState } from 'react';
import { RadioGroup } from '@cornerstone/design-system';

export function PlanSelector() {
  const [plan, setPlan] = useState('pro');
  return (
    <RadioGroup
      value={plan}
      onChange={setPlan}
      options={[
        { value: 'starter', label: 'Starter', description: 'Personal prototypes' },
        { value: 'pro', label: 'Pro', description: 'Production apps & teams' },
      ]}
    />
  );
}`,
    tokensUsed: ['--cs-button-accent-fill-default', '--cs-border-2', '--cs-background-base'],
    props: [
      { name: 'options', type: 'Array<{ value, label, description?, disabled? }>', defaultVal: 'required', description: 'Options for RadioGroup.' },
      { name: 'value', type: 'string', defaultVal: 'required', description: 'Currently selected value.' },
      { name: 'onChange', type: '(value: string) => void', defaultVal: 'required', description: 'Selection handler.' },
      { name: 'direction', type: "'vertical' | 'horizontal'", defaultVal: "'vertical'", description: 'Layout axis.' },
    ],
    Preview: () => {
      const [plan, setPlan] = useState('pro');
      return (
        <div className="space-y-4">
          <RadioGroup
            value={plan}
            onChange={setPlan}
            options={[
              { value: 'starter', label: 'Starter', description: 'Personal prototypes' },
              { value: 'pro', label: 'Pro', description: 'Production apps & teams' },
              { value: 'enterprise', label: 'Enterprise', description: 'Custom SSO & SLAs' },
            ]}
          />
          <Radio checked={false} disabled onChange={() => {}} label="Legacy (Disabled)" />
        </div>
      );
    },
  },
  {
    slug: 'segmented-control',
    name: 'Segmented Control',
    figmaPage: 'Segmented Control',
    category: 'Selection',
    summary: 'Pill-shaped multi-option switcher with gliding active indicator across Default, Accent, and Primary tones.',
    whenToUse: 'Use for switching between 2–4 mutually exclusive view modes.',
    importCode: `import { SegmentedControl } from '@cornerstone/design-system';`,
    usageCode: `import { useState } from 'react';
import { SegmentedControl } from '@cornerstone/design-system';

export function CadenceSwitch() {
  const [cadence, setCadence] = useState('month');
  return (
    <div className="flex flex-col gap-3">
      <SegmentedControl tone="accent" value={cadence} onChange={setCadence} options={[{ value: 'day', label: 'Daily' }, { value: 'week', label: 'Weekly' }, { value: 'month', label: 'Monthly' }]} />
      <SegmentedControl tone="primary" value={cadence} onChange={setCadence} options={[{ value: 'day', label: 'Daily' }, { value: 'week', label: 'Weekly' }, { value: 'month', label: 'Monthly' }]} />
    </div>
  );
}`,
    tokensUsed: ['--cs-button-accent-fill-default', '--cs-background-primary', '--cs-layer-primary-1-default', '--cs-radius-full'],
    props: [
      { name: 'tone', type: "'default' | 'accent' | 'primary'", defaultVal: "'default'", description: 'Gliding active pill color.' },
      { name: 'options', type: 'Array<{ value, label, icon? }>', defaultVal: 'required', description: 'Segment definitions.' },
      { name: 'value', type: 'string', defaultVal: 'required', description: 'Active segment value.' },
      { name: 'onChange', type: '(value: string) => void', defaultVal: 'required', description: 'Selection handler.' },
      { name: 'size', type: "'sm' | 'md'", defaultVal: "'md'", description: 'Control height & text scale.' },
    ],
    Preview: () => {
      const [val, setVal] = useState('month');
      const opts = [
        { value: 'day', label: 'Daily' },
        { value: 'week', label: 'Weekly' },
        { value: 'month', label: 'Monthly' },
      ];
      return (
        <div className="flex flex-col items-center gap-4">
          <SegmentedControl tone="accent" value={val} onChange={setVal} options={opts} />
          <SegmentedControl tone="primary" value={val} onChange={setVal} options={opts} />
          <SegmentedControl tone="default" value={val} onChange={setVal} options={opts} />
        </div>
      );
    },
  },
  {
    slug: 'select-input',
    name: 'Select Input',
    figmaPage: 'Select Input',
    category: 'Inputs',
    summary: 'Custom Cornerstone Select dropdown matching Figma White, Gray, and High Contrast styles with elevated floating List Item menu and all 7 states.',
    whenToUse: 'Use for choosing one value from a curated list with full Cornerstone dropdown styling.',
    importCode: `import { SelectInput } from '@cornerstone/design-system';`,
    usageCode: `import { SelectInput } from '@cornerstone/design-system';

export function EnvSelect() {
  return (
    <SelectInput
      label="Environment"
      styleVariant="white"
      defaultValue="prod"
      options={[
        { value: 'prod', label: 'Production' },
        { value: 'staging', label: 'Staging' },
        { value: 'dev', label: 'Development' },
      ]}
    />
  );
}`,
    tokensUsed: ['--cs-background-base', '--cs-layer-primary-1-default', '--cs-border-1', '--cs-border-accent', '--cs-shadow-lg'],
    props: [
      { name: 'styleVariant', type: "'white' | 'gray' | 'high-contrast'", defaultVal: "'white'", description: 'Matches all 3 Figma Select styles.' },
      { name: 'state', type: "'default' | 'hover' | 'active' | 'error' | 'loading' | 'disabled' | 'read-only'", defaultVal: "'default'", description: 'Matches all 7 Figma Select states.' },
      { name: 'options', type: 'SelectOption[]', defaultVal: 'required', description: 'Array of { value, label, disabled? }.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", defaultVal: "'md'", description: 'Input height scale.' },
    ],
    Preview: () => (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl">
        <SelectInput
          label="White Style"
          styleVariant="white"
          defaultValue="prod"
          options={[
            { value: 'prod', label: 'Production' },
            { value: 'staging', label: 'Staging' },
            { value: 'dev', label: 'Development' },
          ]}
        />
        <SelectInput
          label="Gray Style"
          styleVariant="gray"
          placeholder="Select option"
          options={[
            { value: 'a', label: 'List Item 1' },
            { value: 'b', label: 'List Item 2' },
            { value: 'c', label: 'List Item 3' },
          ]}
        />
        <SelectInput
          label="High Contrast"
          styleVariant="high-contrast"
          defaultValue="b"
          options={[
            { value: 'a', label: 'List Item 1' },
            { value: 'b', label: 'List Item 2' },
            { value: 'c', label: 'List Item 3' },
          ]}
        />
      </div>
    ),
  },
  {
    slug: 'slider',
    name: 'Slider',
    figmaPage: 'Slider',
    category: 'Inputs',
    summary: 'Single-value Slider and dual-handle RangeSlider with accent fill track, bordered thumbs, and live numeric readout.',
    whenToUse: 'Use single Slider for opacity/zoom/volume and RangeSlider for price or date-range filters.',
    importCode: `import { Slider, RangeSlider } from '@cornerstone/design-system';`,
    usageCode: `import { useState } from 'react';
import { Slider, RangeSlider } from '@cornerstone/design-system';

export function Sliders() {
  const [val, setVal] = useState(64);
  const [range, setRange] = useState<[number, number]>([20, 80]);
  return (
    <div className="space-y-5">
      <Slider label="Opacity" value={val} onChange={setVal} />
      <RangeSlider label="Price Range" value={range} onChange={setRange} formatValue={(v) => '$' + v} />
    </div>
  );
}`,
    tokensUsed: ['--cs-button-accent-fill-default', '--cs-layer-primary-2-default', '--cs-shadow-sm'],
    props: [
      { name: 'Slider.value', type: 'number', defaultVal: 'required', description: 'Current single numeric value.' },
      { name: 'RangeSlider.value', type: '[number, number]', defaultVal: 'required', description: 'Dual-handle [min, max] tuple.' },
      { name: 'min / max / step', type: 'number', defaultVal: '0 / 100 / 1', description: 'Range bounds and increment.' },
    ],
    Preview: () => {
      const [val, setVal] = useState(64);
      const [range, setRange] = useState<[number, number]>([20, 80]);
      return (
        <div className="space-y-6 max-w-md w-full">
          <Slider label="Single Slider · Opacity" value={val} onChange={setVal} />
          <RangeSlider label="Range Slider · Price Filter" value={range} onChange={setRange} formatValue={(v) => `$${v}`} />
        </div>
      );
    },
  },
  {
    slug: 'stepper',
    name: 'Stepper',
    figmaPage: 'Stepper',
    category: 'Inputs',
    summary: 'Cornerstone Stepper with two soft pill − / + buttons flanking a centered tabular value across Small, Medium, and Large sizes.',
    whenToUse: 'Use for seat counts, item quantities, or compact integer settings.',
    importCode: `import { Stepper } from '@cornerstone/design-system';`,
    usageCode: `import { useState } from 'react';
import { Stepper } from '@cornerstone/design-system';

export function SeatCounter() {
  const [seats, setSeats] = useState(1);
  return <Stepper size="md" value={seats} onChange={setSeats} min={0} max={20} />;
}`,
    tokensUsed: ['--cs-layer-primary-1-default', '--cs-label-primary', '--cs-radius-full'],
    props: [
      { name: 'size', type: "'sm' | 'md' | 'lg'", defaultVal: "'md'", description: 'Matches Figma Small, Medium, Large.' },
      { name: 'value', type: 'number', defaultVal: 'required', description: 'Current count.' },
      { name: 'onChange', type: '(value: number) => void', defaultVal: 'required', description: 'Called on increment/decrement.' },
      { name: 'min / max / step', type: 'number', defaultVal: '0 / 99 / 1', description: 'Bounds and step size.' },
    ],
    Preview: () => {
      const [s1, setS1] = useState(1);
      const [s2, setS2] = useState(2);
      const [s3, setS3] = useState(4);
      return (
        <div className="flex flex-wrap items-center gap-8">
          <div className="flex flex-col items-center gap-2">
            <span className="text-[11px] uppercase font-semibold" style={{ color: 'var(--cs-label-secondary)' }}>Small</span>
            <Stepper size="sm" value={s1} onChange={setS1} min={0} max={20} />
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="text-[11px] uppercase font-semibold" style={{ color: 'var(--cs-label-secondary)' }}>Medium</span>
            <Stepper size="md" value={s2} onChange={setS2} min={0} max={20} />
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="text-[11px] uppercase font-semibold" style={{ color: 'var(--cs-label-secondary)' }}>Large</span>
            <Stepper size="lg" value={s3} onChange={setS3} min={0} max={20} />
          </div>
        </div>
      );
    },
  },
  {
    slug: 'switch-toggle',
    name: 'Switch / Toggle',
    figmaPage: 'Switch/Toggle',
    category: 'Selection',
    summary: 'Immediate on/off boolean toggle supporting Accent and Primary Cornerstone tracks.',
    whenToUse: 'Use for settings that take effect immediately without requiring a separate Save click.',
    importCode: `import { Switch } from '@cornerstone/design-system';`,
    usageCode: `import { useState } from 'react';
import { Switch } from '@cornerstone/design-system';

export function FeatureFlags() {
  const [enabled, setEnabled] = useState(true);
  return <Switch checked={enabled} onChange={setEnabled} label="Dark mode sync" tone="accent" />;
}`,
    tokensUsed: ['--cs-toggle-base-active-accent', '--cs-toggle-base-active-primary', '--cs-toggle-base-default', '--cs-toggle-knob'],
    props: [
      { name: 'checked', type: 'boolean', defaultVal: 'required', description: 'Controlled on/off state.' },
      { name: 'onChange', type: '(checked: boolean) => void', defaultVal: 'required', description: 'Toggle handler.' },
      { name: 'tone', type: "'accent' | 'primary'", defaultVal: "'accent'", description: 'Active track color token.' },
      { name: 'label', type: 'string', defaultVal: 'undefined', description: 'Optional clickable label.' },
    ],
    Preview: () => {
      const [a, setA] = useState(true);
      const [b, setB] = useState(false);
      return (
        <div className="flex flex-wrap gap-6">
          <Switch checked={a} onChange={setA} label="Accent Toggle" tone="accent" />
          <Switch checked={b} onChange={setB} label="Primary Toggle" tone="primary" />
        </div>
      );
    },
  },
  {
    slug: 'tag',
    name: 'Tag',
    figmaPage: 'Tag',
    category: 'Display',
    summary: 'Pill-shaped Tag across Light, Solid, Outline, and Disabled styles with optional Count badge and Close (×) button.',
    whenToUse: 'Use for active search filters, multi-select chips, and categorized item counts.',
    importCode: `import { Tag } from '@cornerstone/design-system';`,
    usageCode: `import { Tag } from '@cornerstone/design-system';

export function TagVariants() {
  return (
    <div className="flex flex-wrap gap-2">
      <Tag tone="green">Tag here</Tag>
      <Tag tone="blue" count={12}>Tokens</Tag>
      <Tag tone="purple" removable onRemove={() => {}}>Dismissible</Tag>
      <Tag tone="red" appearance="solid" count={4} removable onRemove={() => {}}>Errors</Tag>
    </div>
  );
}`,
    tokensUsed: ['--cs-utility-*-background', '--cs-utility-*-label', '--cs-utility-*-color', '--cs-radius-full'],
    props: [
      { name: 'tone', type: 'SemanticTone', defaultVal: "'gray'", description: 'Semantic color family.' },
      { name: 'appearance', type: "'light' | 'solid' | 'outline'", defaultVal: "'light'", description: 'Matches Figma Light, Solid, Outline.' },
      { name: 'count', type: 'number | string', defaultVal: 'undefined', description: 'Optional count pill inside tag.' },
      { name: 'removable', type: 'boolean', defaultVal: 'false', description: 'Shows dismiss × button.' },
      { name: 'disabled', type: 'boolean', defaultVal: 'false', description: 'Muted disabled state.' },
    ],
    Preview: () => {
      const [tags, setTags] = useState([
        { id: '1', label: 'Design Tokens', tone: 'green' as const, count: 238 },
        { id: '2', label: 'Components', tone: 'blue' as const, count: 38 },
        { id: '3', label: 'Patterns', tone: 'purple' as const, count: 20 },
        { id: '4', label: 'Alerts', tone: 'red' as const, count: 5 },
      ]);
      return (
        <div className="flex flex-col items-center gap-4">
          <div className="flex flex-wrap justify-center gap-2">
            {tags.map((t) => (
              <Tag key={t.id} tone={t.tone} count={t.count} removable onRemove={() => setTags((prev) => prev.filter((x) => x.id !== t.id))}>
                {t.label}
              </Tag>
            ))}
            {tags.length === 0 && (
              <Button size="sm" variant="secondary" onClick={() => setTags([
                { id: '1', label: 'Design Tokens', tone: 'green', count: 238 },
                { id: '2', label: 'Components', tone: 'blue', count: 38 },
                { id: '3', label: 'Patterns', tone: 'purple', count: 20 },
                { id: '4', label: 'Alerts', tone: 'red', count: 5 },
              ])}>
                Reset tags
              </Button>
            )}
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            <Tag tone="blue" appearance="solid" count={12} removable>Solid + Count + Close</Tag>
            <Tag tone="orange" appearance="outline" count={3} removable>Outline + Count + Close</Tag>
            <Tag tone="gray" disabled count={0}>Disabled</Tag>
          </div>
        </div>
      );
    },
  },
  {
    slug: 'text-area',
    name: 'Text Area',
    figmaPage: 'Text Area',
    category: 'Inputs',
    summary: 'Multi-line text input with label, helper text, and error validation state.',
    whenToUse: 'Use for descriptions, release notes, comments, or long-form feedback.',
    importCode: `import { TextArea } from '@cornerstone/design-system';`,
    usageCode: `import { TextArea } from '@cornerstone/design-system';

export function NotesField() {
  return (
    <TextArea
      label="Release notes"
      rows={4}
      placeholder="Summarize changes in this release..."
      helperText="Supports plain text and markdown"
    />
  );
}`,
    tokensUsed: ['--cs-background-base', '--cs-border-1', '--cs-border-error', '--cs-radius-small'],
    props: [
      { name: 'label', type: 'string', defaultVal: 'undefined', description: 'Field label.' },
      { name: 'helperText', type: 'string', defaultVal: 'undefined', description: 'Supporting guidance below the field.' },
      { name: 'error', type: 'string', defaultVal: 'undefined', description: 'Validation error message.' },
      { name: 'rows', type: 'number', defaultVal: '4', description: 'Initial visible text rows.' },
    ],
    Preview: () => (
      <div className="max-w-md w-full">
        <TextArea label="Release notes" rows={3} placeholder="Describe what changed in this version..." helperText="Visible to workspace members" />
      </div>
    ),
  },
  {
    slug: 'text-field',
    name: 'Text Field',
    figmaPage: 'Text Field',
    category: 'Inputs',
    summary: 'Single-line text input with optional leading/trailing icons, helper text, error state, and pill or rounded shape.',
    whenToUse: 'Use for all standard form fields: names, emails, URLs, and inline filters.',
    importCode: `import { TextField } from '@cornerstone/design-system';`,
    usageCode: `import { TextField } from '@cornerstone/design-system';

export function WorkspaceInputs() {
  return (
    <div className="space-y-3">
      <TextField label="Workspace name" placeholder="Acme Analytics" helperText="Shown in top navigation" />
      <TextField label="Work email" defaultValue="invalid@" error="Please enter a valid email address" />
    </div>
  );
}`,
    tokensUsed: ['--cs-background-base', '--cs-border-1', '--cs-border-error', '--cs-label-primary', '--cs-radius-small'],
    props: [
      { name: 'label', type: 'string', defaultVal: 'undefined', description: 'Accessible field label.' },
      { name: 'helperText', type: 'string', defaultVal: 'undefined', description: 'Hint text shown beneath input.' },
      { name: 'error', type: 'string', defaultVal: 'undefined', description: 'Error text and red border state.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", defaultVal: "'md'", description: 'Height scale (32px, 40px, 48px).' },
      { name: 'shape', type: "'rounded' | 'pill'", defaultVal: "'rounded'", description: 'Corner radius style.' },
    ],
    Preview: () => (
      <div className="space-y-3 max-w-md w-full">
        <TextField label="Workspace name" placeholder="Acme Analytics" helperText="Used across navigation and exports" />
        <TextField label="Work email" defaultValue="invalid@" error="Please enter a valid work email" />
      </div>
    ),
  },
  {
    slug: 'toast',
    name: 'Toast',
    figmaPage: 'Toast',
    category: 'Feedback',
    summary: 'Elevated notification banner accounting for all 8 Cornerstone Figma states: Default, Information, Error, Warning, Success, Loading, Inverse, and Avatar.',
    whenToUse: 'Use to confirm background actions, show live sync progress, or surface user activity notifications.',
    importCode: `import { Toast } from '@cornerstone/design-system';`,
    usageCode: `import { Toast } from '@cornerstone/design-system';

export function AllToasts() {
  return (
    <div className="space-y-3">
      <Toast state="default" title="Changes saved" description="Synced with Cornerstone tokens." onDismiss={() => {}} />
      <Toast state="information" title="New update available" description="Cornerstone v1.1 is ready." onDismiss={() => {}} />
      <Toast state="error" title="Upload failed" description="Check permissions and try again." onDismiss={() => {}} />
      <Toast state="warning" title="Storage almost full" description="90% of workspace quota used." onDismiss={() => {}} />
      <Toast state="success" title="Export completed" description="Report saved as CSV." onDismiss={() => {}} />
      <Toast state="loading" title="Publishing library..." description="Syncing 238 variables." onDismiss={() => {}} />
      <Toast state="inverse" title="Copied to clipboard" description="var(--cs-background-base)" onDismiss={() => {}} />
      <Toast state="avatar" title="Maya Lin commented" description="Looks crisp in Dark Mode!" onDismiss={() => {}} />
    </div>
  );
}`,
    tokensUsed: ['--cs-background-base', '--cs-background-primary', '--cs-border-1', '--cs-shadow-lg', '--cs-utility-*-color'],
    props: [
      { name: 'state', type: "'default' | 'information' | 'error' | 'warning' | 'success' | 'loading' | 'inverse' | 'avatar'", defaultVal: "'default'", description: 'Matches all 8 Figma Toast states.' },
      { name: 'title', type: 'string', defaultVal: 'required', description: 'Primary notification headline.' },
      { name: 'description', type: 'string', defaultVal: 'undefined', description: 'Optional message body.' },
      { name: 'avatarSrc', type: 'string', defaultVal: "'./images/avatar-maya.jpg'", description: 'Portrait URL for avatar state.' },
      { name: 'onDismiss', type: '() => void', defaultVal: 'undefined', description: 'Shows dismiss × button when provided.' },
    ],
    Preview: () => {
      const allToasts = [
        { id: 'default', state: 'default' as const, title: 'Default Toast', description: 'Electric blue confirmation icon.' },
        { id: 'information', state: 'information' as const, title: 'Information Toast', description: 'Neutral informational status.' },
        { id: 'error', state: 'error' as const, title: 'Error Toast', description: 'Something went wrong during sync.' },
        { id: 'warning', state: 'warning' as const, title: 'Warning Toast', description: 'Approaching API rate limit.' },
        { id: 'success', state: 'success' as const, title: 'Success Toast', description: 'Report exported as CSV.' },
        { id: 'loading', state: 'loading' as const, title: 'Loading Toast', description: 'Publishing design tokens...' },
        { id: 'inverse', state: 'inverse' as const, title: 'Inverse Toast', description: 'High-contrast dark surface.' },
        { id: 'avatar', state: 'avatar' as const, title: 'Maya Lin replied', description: 'Love the new component states!' },
      ];
      const [dismissed, setDismissed] = useState<string[]>([]);
      const visible = allToasts.filter((t) => !dismissed.includes(t.id));
      return (
        <div className="space-y-3 w-full">
          {dismissed.length > 0 && (
            <div className="flex justify-end">
              <Button size="sm" variant="secondary" onClick={() => setDismissed([])}>
                Restore dismissed ({dismissed.length})
              </Button>
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full">
            {visible.map((t) => (
              <Toast
                key={t.id}
                state={t.state}
                title={t.title}
                description={t.description}
                onDismiss={() => setDismissed((prev) => [...prev, t.id])}
              />
            ))}
          </div>
        </div>
      );
    },
  },
  {
    slug: 'toolbar',
    name: 'Toolbar',
    figmaPage: 'Toolbar',
    category: 'Actions',
    summary: 'Pill-shaped 5-icon navigation/command bar matching Figma’s Accent, Primary, and Secondary types across Light, Fill, Outline, and Hazy styles.',
    whenToUse: 'Use for floating canvas tools, view switchers, or compact multi-tool action bars.',
    importCode: `import { Toolbar } from '@cornerstone/design-system';`,
    usageCode: `import { useState } from 'react';
import { Toolbar } from '@cornerstone/design-system';
import { Home, Compass, Sparkles, Bell, Settings } from 'lucide-react';

export function FloatingToolBar() {
  const [active, setActive] = useState('1');
  const items = [
    { id: '1', label: 'Home', icon: <Home className="h-4 w-4" /> },
    { id: '2', label: 'Explore', icon: <Compass className="h-4 w-4" /> },
    { id: '3', label: 'AI', icon: <Sparkles className="h-4 w-4" /> },
    { id: '4', label: 'Alerts', icon: <Bell className="h-4 w-4" /> },
    { id: '5', label: 'Settings', icon: <Settings className="h-4 w-4" /> },
  ];
  return <Toolbar type="accent" variant="fill" items={items} activeId={active} onSelect={setActive} />;
}`,
    tokensUsed: ['--cs-button-accent-fill-default', '--cs-background-primary', '--cs-background-base', '--cs-radius-full', '--cs-blur-sm'],
    props: [
      { name: 'type', type: "'accent' | 'primary' | 'secondary'", defaultVal: "'accent'", description: 'Figma toolbar color family.' },
      { name: 'variant', type: "'light' | 'fill' | 'outline' | 'hazy'", defaultVal: "'light'", description: 'Figma toolbar surface style.' },
      { name: 'items', type: 'ToolbarItem[]', defaultVal: 'undefined', description: 'Array of { id, label, icon } buttons.' },
      { name: 'activeId', type: 'string', defaultVal: 'undefined', description: 'Active pill button ID (1–5).' },
    ],
    Preview: () => {
      const [active, setActive] = useState('3');
      const items = [
        { id: '1', label: 'Home', icon: <Home className="h-4 w-4" /> },
        { id: '2', label: 'Explore', icon: <Compass className="h-4 w-4" /> },
        { id: '3', label: 'Sparkles', icon: <Sparkles className="h-4 w-4" /> },
        { id: '4', label: 'Notifications', icon: <Bell className="h-4 w-4" /> },
        { id: '5', label: 'Settings', icon: <Settings className="h-4 w-4" /> },
      ];
      return (
        <div className="flex flex-col items-center gap-4">
          <div className="flex flex-wrap justify-center gap-3">
            <Toolbar type="accent" variant="light" items={items} activeId={active} onSelect={setActive} />
            <Toolbar type="accent" variant="fill" items={items} activeId={active} onSelect={setActive} />
            <Toolbar type="accent" variant="outline" items={items} activeId={active} onSelect={setActive} />
            <Toolbar type="accent" variant="hazy" items={items} activeId={active} onSelect={setActive} />
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Toolbar type="primary" variant="light" items={items} activeId={active} onSelect={setActive} />
            <Toolbar type="primary" variant="fill" items={items} activeId={active} onSelect={setActive} />
            <Toolbar type="primary" variant="outline" items={items} activeId={active} onSelect={setActive} />
            <Toolbar type="secondary" variant="hazy" items={items} activeId={active} onSelect={setActive} />
          </div>
        </div>
      );
    },
  },
  {
    slug: 'tooltip',
    name: 'Tooltip',
    figmaPage: 'Tooltip',
    category: 'Overlays',
    summary: 'High-contrast dark rounded bubble with directional pointer beak across all 9 Figma alignments.',
    whenToUse: 'Use to label icon-only buttons or provide brief contextual hints on hover or focus.',
    importCode: `import { Tooltip, TooltipBubble } from '@cornerstone/design-system';`,
    usageCode: `import { Button, Tooltip } from '@cornerstone/design-system';
import { Download } from 'lucide-react';

export function DownloadWithTip() {
  return (
    <Tooltip content="Export tokens" alignment="bottom-center">
      <Button variant="secondary" leadingIcon={<Download className="h-4 w-4" />}>
        Hover or focus me
      </Button>
    </Tooltip>
  );
}`,
    tokensUsed: ['--cs-background-primary', '--cs-label-inverse', '--cs-radius-small', '--cs-shadow-md'],
    props: [
      { name: 'content', type: 'string', defaultVal: 'required', description: 'Short single-line tooltip copy.' },
      { name: 'alignment', type: "'top-left' | 'top-center' | 'top-right' | 'left-center' | 'center' | 'right-center' | 'bottom-left' | 'bottom-center' | 'bottom-right'", defaultVal: "'bottom-center'", description: 'Matches all 9 Figma beak alignments.' },
      { name: 'alwaysVisible', type: 'boolean', defaultVal: 'false', description: 'Keeps bubble visible for documentation or onboarding.' },
    ],
    Preview: () => (
      <div className="space-y-6 flex flex-col items-center">
        <div className="grid grid-cols-3 gap-5 place-items-center">
          <TooltipBubble content="Top Left" alignment="top-left" />
          <TooltipBubble content="Top Center" alignment="top-center" />
          <TooltipBubble content="Top Right" alignment="top-right" />
          <TooltipBubble content="Left Center" alignment="left-center" />
          <TooltipBubble content="Center" alignment="center" />
          <TooltipBubble content="Right Center" alignment="right-center" />
          <TooltipBubble content="Bottom Left" alignment="bottom-left" />
          <TooltipBubble content="Bottom Center" alignment="bottom-center" />
          <TooltipBubble content="Bottom Right" alignment="bottom-right" />
        </div>
        <Tooltip content="Interactive hover tooltip" alignment="bottom-center">
          <Button variant="secondary" leadingIcon={<Download className="h-4 w-4" />}>Hover or focus me</Button>
        </Tooltip>
      </div>
    ),
  },
];
