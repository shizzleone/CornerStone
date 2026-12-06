import React, { useState } from 'react';
import {
  Home,
  BarChart3,
  Search,
  User,
  Layers,
  Settings,
  Copy,
  Share2,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Check,
  CreditCard,
} from 'lucide-react';
import { Button, Card, Checkbox, DimmingOverlay, SegmentedControl, TextArea, TextField } from '../../components';
import {
  ActionSheetPanel,
  PaymentActionSheet,
  MediaActionSheet,
  AlertDialog,
  AreaChart,
  BarChart,
  BasicCard,
  CodeSnippet,
  ColorPicker,
  CommandSearch,
  DatePicker,
  DonutChart,
  FloatingActionSheet,
  MobileTabBar,
  SearchField,
  Sidebar,
  TeamMemberCard,
  TopNav,
} from '../../patterns';
import { Avatar, BrandLogo } from '../../misc';
import type { ComponentDocEntry } from './types';
import { BlogCardShowcase, ChartsShowcase, EcommerceCardShowcase, MenuShowcase, VideoPlayerShowcase } from './patternShowcases';
import { NotificationsShowcase } from './miscShowcases';

export const ALL_PATTERN_DOCS: ComponentDocEntry[] = [
  {
    slug: 'action-sheets-dialogue-menu',
    name: 'Action sheets / Dialogue Menu',
    figmaPage: 'Action sheets / Dialogue Menu',
    category: 'Overlays',
    summary: 'Softly rounded elevated sheet (32px radius) with left-aligned Heading title, × close icon, clean icon + label action rows, and a full-width pill dismiss button.',
    whenToUse: 'Use for contextual action lists, share/export menus, and focused mobile or desktop dialogue sheets.',
    importCode: `import { ActionSheet, ActionSheetPanel } from '@cornerstone/design-system';`,
    usageCode: `import { useState } from 'react';
import { ActionSheet, Button } from '@cornerstone/design-system';
import { Copy, Share2, Trash2 } from 'lucide-react';

export function SheetDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="accent" onClick={() => setOpen(true)}>Open Action Sheet</Button>
      <ActionSheet
        open={open}
        onClose={() => setOpen(false)}
        title="Heading title"
        cancelLabel="Cancel"
        actions={[
          { label: 'Copy link', icon: <Copy className="h-[18px] w-[18px]" />, onClick: () => {} },
          { label: 'Share workspace', icon: <Share2 className="h-[18px] w-[18px]" />, onClick: () => {} },
          { label: 'Delete item', icon: <Trash2 className="h-[18px] w-[18px]" />, destructive: true, onClick: () => {} },
        ]}
      />
    </>
  );
}`,
    tokensUsed: ['--cs-background-base', '--cs-layer-primary-1-default', '--cs-border-1', '--cs-radius-huge', '--cs-radius-full', '--cs-shadow-xl'],
    props: [
      { name: 'open', type: 'boolean', defaultVal: 'required', description: 'Controls overlay visibility (ActionSheet).' },
      { name: 'onClose', type: '() => void', defaultVal: 'required', description: 'Dismissal callback.' },
      { name: 'title', type: 'string', defaultVal: 'required', description: 'Left-aligned sheet heading.' },
      { name: 'actions', type: 'Array<{ label, icon?, destructive?, onClick? }>', defaultVal: 'required', description: 'Vertical icon + label action rows.' },
      { name: 'cancelLabel', type: 'string', defaultVal: "'Cancel'", description: 'Full-width pill footer button text.' },
    ],
    Preview: () => {
      const types: Array<{ id: 'payment' | 'media' | 'standard'; label: string }> = [
        { id: 'payment', label: 'Payment Sheet' },
        { id: 'media', label: 'Media / Onboarding' },
        { id: 'standard', label: 'Action Menu' },
      ];
      const [variant, setVariant] = useState<'payment' | 'media' | 'standard'>('payment');
      const [open, setOpen] = useState(false);
      const [feedback, setFeedback] = useState<string | null>(null);

      const currentIdx = types.findIndex((t) => t.id === variant);
      const cycle = (dir: -1 | 1) => {
        const next = (currentIdx + dir + types.length) % types.length;
        setVariant(types[next].id);
      };

      const actions = [
        { label: 'Copy link', icon: <Copy className="h-[18px] w-[18px]" />, onClick: () => setFeedback('Copied workspace link!') },
        { label: 'Share workspace', icon: <Share2 className="h-[18px] w-[18px]" />, onClick: () => setFeedback('Opened share sheet!') },
        { label: 'Delete item', icon: <Trash2 className="h-[18px] w-[18px]" />, destructive: true, onClick: () => setFeedback('Item deleted.') },
      ];

      const renderActiveSheet = (onDismiss?: () => void) => (
        <div key={variant} className="cs-animate-modal w-full flex justify-center">
          {variant === 'payment' && (
            <PaymentActionSheet
              onBack={() => cycle(-1)}
              onClose={onDismiss}
              onConfirm={(m) => {
                setFeedback(`Payment method confirmed: ${m.toUpperCase()}`);
                onDismiss?.();
              }}
            />
          )}
          {variant === 'media' && (
            <MediaActionSheet
              onAction={() => {
                setFeedback('Instant notifications enabled!');
                onDismiss?.();
              }}
            />
          )}
          {variant === 'standard' && (
            <ActionSheetPanel title="Heading title" actions={actions} cancelLabel="Cancel" onClose={onDismiss} />
          )}
        </div>
      );

      return (
        <div className="flex flex-col items-center gap-5 w-full">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <SegmentedControl
              size="sm"
              value={variant}
              onChange={(v) => setVariant(v as 'payment' | 'media' | 'standard')}
              options={types.map((t) => ({ value: t.id, label: t.label }))}
            />
            <Button variant="accent" size="sm" onClick={() => setOpen(true)}>
              Preview as Live Modal
            </Button>
          </div>

          {renderActiveSheet()}

          {feedback && (
            <div className="text-[12px] font-medium" style={{ color: 'var(--cs-label-accent)' }}>
              {feedback}
            </div>
          )}

          {/* Full interactive modal view with Prev/Next & type switcher */}
          <DimmingOverlay open={open} onClick={() => setOpen(false)}>
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex flex-col items-center gap-4 w-full max-w-[460px]"
            >
              <div
                className="cs-animate-pop flex items-center gap-2 p-1.5 border"
                style={{
                  backgroundColor: 'var(--cs-background-base)',
                  borderColor: 'var(--cs-border-1)',
                  borderRadius: 'var(--cs-radius-full)',
                  boxShadow: 'var(--cs-shadow-lg)',
                }}
              >
                <Button size="sm" variant="ghost" iconOnly aria-label="Previous sheet type" onClick={() => cycle(-1)}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <SegmentedControl
                  size="sm"
                  value={variant}
                  onChange={(v) => setVariant(v as 'payment' | 'media' | 'standard')}
                  options={types.map((t) => ({ value: t.id, label: t.label }))}
                />
                <Button size="sm" variant="ghost" iconOnly aria-label="Next sheet type" onClick={() => cycle(1)}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
              {renderActiveSheet(() => setOpen(false))}
            </div>
          </DimmingOverlay>
        </div>
      );
    },
  },
  {
    slug: 'alert-dialog-notification',
    name: 'Alerts',
    figmaPage: 'Alert Dialog / Notification',
    category: 'Overlays',
    summary: 'All 5 Cornerstone Figma Alert types (Default, Success, Check, Warning, Alert) across Onground and Elevated styles.',
    whenToUse: 'Use for inline or elevated system notifications, security callouts, and high-visibility status banners.',
    importCode: `import { AlertDialog } from '@cornerstone/design-system';`,
    usageCode: `import { AlertDialog } from '@cornerstone/design-system';

export function AlertBanners() {
  return (
    <div className="space-y-3">
      <AlertDialog type="default" heading="Heading title" />
      <AlertDialog type="success" elevated heading="Heading title" />
      <AlertDialog type="check" elevated heading="Heading title" />
      <AlertDialog type="warning" elevated heading="Heading title" />
      <AlertDialog type="alert" elevated heading="Heading title" />
    </div>
  );
}`,
    tokensUsed: ['--cs-background-1', '--cs-utility-green-background', '--cs-utility-blue-background', '--cs-utility-orange-background', '--cs-utility-red-background', '--cs-shadow-lg'],
    props: [
      { name: 'type', type: "'default' | 'success' | 'check' | 'warning' | 'alert'", defaultVal: "'default'", description: 'Matches all 5 Figma Alert Dialog types.' },
      { name: 'elevated', type: 'boolean', defaultVal: 'false', description: 'Switches between Onground (flat) and Elevated (shadow-lg).' },
      { name: 'heading / lead / sublead / description', type: 'string', defaultVal: 'Figma defaults', description: 'Structured notification copy.' },
      { name: 'onDismiss', type: '() => void', defaultVal: 'undefined', description: 'Close × button callback.' },
    ],
    Preview: () => {
      const [elevated, setElevated] = useState<'onground' | 'elevated'>('elevated');
      const allTypes = ['default', 'success', 'check', 'warning', 'alert'] as const;
      const [dismissed, setDismissed] = useState<string[]>([]);
      const visible = allTypes.filter((t) => !dismissed.includes(t));
      return (
        <div className="space-y-4 w-full max-w-2xl">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <SegmentedControl
              size="sm"
              value={elevated}
              onChange={(v) => setElevated(v as 'onground' | 'elevated')}
              options={[
                { value: 'onground', label: 'Onground (Flat)' },
                { value: 'elevated', label: 'Elevated (Shadow)' },
              ]}
            />
            {dismissed.length > 0 ? (
              <Button size="sm" variant="secondary" onClick={() => setDismissed([])}>
                Restore dismissed ({dismissed.length})
              </Button>
            ) : (
              <span className="text-[12px]" style={{ color: 'var(--cs-label-secondary)' }}>Click × to dismiss any alert</span>
            )}
          </div>
          <div className="space-y-3">
            {visible.map((t) => (
              <AlertDialog
                key={t}
                type={t}
                elevated={elevated === 'elevated'}
                heading="Heading title"
                onDismiss={() => setDismissed((prev) => [...prev, t])}
              />
            ))}
          </div>
        </div>
      );
    },
  },
  {
    slug: 'notifications',
    name: 'Notifications',
    figmaPage: 'Notifications',
    category: 'Overlays',
    summary: 'Interactive Notification Center feed with All / Unread / Mentions filters, Mark all read, interactive workspace invite actions, and floating push notification cards.',
    whenToUse: 'Use for real-time workspace activity feeds, mentions, invites, release announcements, and push notification banners.',
    importCode: `import { NotificationsShowcase } from '@cornerstone/design-system';`,
    usageCode: `<NotificationsShowcase />`,
    tokensUsed: ['--cs-background-base', '--cs-layer-accent-1-default', '--cs-border-1', '--cs-shadow-lg'],
    props: [
      { name: 'filters', type: "'all' | 'unread' | 'mentions'", defaultVal: "'all'", description: 'Filter notification feed tabs.' },
      { name: 'actions', type: 'Accept / Decline / Dismiss / Mark all read', defaultVal: 'Interactive', description: 'Built-in interactive notification row actions.' },
    ],
    Preview: () => <NotificationsShowcase />,
  },
  {
    slug: 'card-basic',
    name: 'Card: Basic',
    figmaPage: 'Card: Basic',
    category: 'Display',
    summary: 'KPI / metric summary card featuring title, tabular H3 figure, and semantic positive/negative trend.',
    whenToUse: 'Use in dashboard KPI strips such as Total Revenue, Active Customers, and Conversion Rate.',
    importCode: `import { BasicCard } from '@cornerstone/design-system';`,
    usageCode: `import { BasicCard } from '@cornerstone/design-system';

export function RevenueKpi() {
  return <BasicCard title="Total revenue" metric="$128,430" trend="+12.8% vs last month" positive />;
}`,
    tokensUsed: ['--cs-background-base', '--cs-border-1', '--cs-radius-large', '--cs-utility-green-label'],
    props: [
      { name: 'title', type: 'string', defaultVal: 'required', description: 'KPI label.' },
      { name: 'metric', type: 'string', defaultVal: 'undefined', description: 'Primary formatted value.' },
      { name: 'trend', type: 'string', defaultVal: 'undefined', description: 'Comparison delta string.' },
      { name: 'positive', type: 'boolean', defaultVal: 'true', description: 'Green or red trend color.' },
    ],
    Preview: () => (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-xl">
        <BasicCard title="Total revenue" metric="$128,430" trend="+12.8% vs last month" positive />
        <BasicCard title="Churn rate" metric="1.14%" trend="+0.2 pp vs last month" positive={false} />
      </div>
    ),
  },
  {
    slug: 'card-blog',
    name: 'Card: Blog',
    figmaPage: 'Card: Blog',
    category: 'Display',
    summary: 'All Figma Blog Card styles (Compact & Morphism) across Vertical & Horizontal orientations and Default / Hover / Pressed states.',
    whenToUse: 'Use in content hubs, changelogs, release notes, and editorial blogs.',
    importCode: `import { BlogCard } from '@cornerstone/design-system';`,
    usageCode: `import { BlogCard } from '@cornerstone/design-system';

export function FeaturedPost() {
  return (
    <BlogCard
      tag="Design Systems"
      title="Eliminating Hardcoded UI Across Products"
      excerpt="How semantic token contracts keep design and engineering visually unified."
      author="Maya Lin"
      date="Dec 2, 2026"
    />
  );
}`,
    tokensUsed: ['--cs-background-base', '--cs-border-1', '--cs-radius-xlarge', '--cs-shadow-md'],
    props: [
      { name: 'Style', type: "'compact' | 'morphism'", defaultVal: "'compact'", description: 'Inset-image Compact card or full-bleed dark-scrim Morphism card.' },
      { name: 'Layout', type: "'vertical' | 'horizontal'", defaultVal: "'vertical'", description: 'Card orientation.' },
      { name: 'State', type: "'default' | 'hover' | 'pressed'", defaultVal: "'default'", description: 'Interactive hover lift, image zoom, and pressed feedback.' },
    ],
    Preview: () => <BlogCardShowcase />,
  },
  {
    slug: 'card-ecommerce-item',
    name: 'Card: Ecommerce Item',
    figmaPage: 'Card: Ecommerce Item',
    category: 'Display',
    summary: 'Complete Figma Ecommerce Card suite: Item Card (Compact & Modern × Vertical & Horizontal with Best Seller badge, Heart wishlist, strikethrough pricing, and Add to cart CTA), Category Card (Morphism & Compact), and Item in a Cart (Desktop & Mobile).',
    whenToUse: 'Use in storefronts, product catalogs, category carousels, and shopping cart views.',
    importCode: `import { EcommerceCard } from '@cornerstone/design-system';`,
    usageCode: `import { EcommerceCard } from '@cornerstone/design-system';

export function ProductTile() {
  return <EcommerceCard title="UrbanEdge Men's T-Shirt Collection" category="Zara" price="$45.00" rating="4.9" />;
}`,
    tokensUsed: ['--cs-background-base', '--cs-background-1', '--cs-button-primary-fill-default', '--cs-utility-yellow-color'],
    props: [
      { name: 'Item Card Styles', type: "'compact' | 'modern'", defaultVal: "'compact'", description: 'Edge-to-edge Compact or inset-image Modern style.' },
      { name: 'Orientation', type: "'vertical' | 'horizontal'", defaultVal: "'vertical'", description: 'Vertical product tile or Horizontal list card.' },
      { name: 'Category & Cart', type: 'Morphism / Compact · Desktop / Mobile', defaultVal: 'Interactive', description: 'Includes interactive wishlist heart, quantity stepper, and Save/Remove actions.' },
    ],
    Preview: () => <EcommerceCardShowcase />,
  },
  {
    slug: 'card-team-member',
    name: 'Card: Team Member',
    figmaPage: 'Card: Team Member',
    category: 'Display',
    summary: 'All 4 Cornerstone Figma Team Member card styles (Modern, Compact, Brutalism, Morphism) across Vertical & Horizontal layouts and Light & Dark color modes.',
    whenToUse: 'Use in team rosters, leadership pages, org charts, and workspace member directories.',
    importCode: `import { TeamMemberCard } from '@cornerstone/design-system';`,
    usageCode: `import { TeamMemberCard } from '@cornerstone/design-system';

export function TeamRoster() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      <TeamMemberCard variant="modern" name="Noah Bennett" role="Lead Designer" avatarSrc="./images/avatar-alex.jpg" />
      <TeamMemberCard variant="compact" name="Maya Lin" role="Staff Engineer" avatarSrc="./images/avatar-maya.jpg" />
      <TeamMemberCard variant="brutalism" name="Daniel Johnson" role="Design Systems" avatarSrc="./images/avatar-daniel.jpg" />
      <TeamMemberCard variant="morphism" name="Alex Rivera" role="Creative Director" avatarSrc="./images/avatar-alex.jpg" />
    </div>
  );
}`,
    tokensUsed: ['--cs-background-base', '--cs-background-primary', '--cs-border-1', '--cs-radius-xlarge', '--cs-shadow-md'],
    props: [
      { name: 'variant', type: "'modern' | 'compact' | 'brutalism' | 'morphism'", defaultVal: "'modern'", description: 'Matches all 4 Figma Team Member card styles.' },
      { name: 'layout', type: "'vertical' | 'horizontal'", defaultVal: "'vertical'", description: 'Card orientation.' },
      { name: 'dark', type: 'boolean', defaultVal: 'false', description: 'Switches between Light and Dark surface styling.' },
      { name: 'name / role / email / bio', type: 'string', defaultVal: 'Figma defaults', description: 'Member identity and bio copy.' },
      { name: 'skills', type: 'string[]', defaultVal: "['Web development', 'UI/UX']", description: 'Skill pill tags.' },
      { name: 'avatarSrc', type: 'string', defaultVal: "'./images/avatar-alex.jpg'", description: 'Studio portrait image URL.' },
    ],
    Preview: () => {
      const [layout, setLayout] = useState<'vertical' | 'horizontal'>('vertical');
      const [tone, setTone] = useState<'light' | 'dark'>('light');
      const members: Array<{
        variant: 'modern' | 'compact' | 'brutalism' | 'morphism';
        label: string;
        name: string;
        role: string;
        email: string;
        avatarSrc: string;
        skills: string[];
      }> = [
        {
          variant: 'modern',
          label: 'Modern',
          name: 'Noah Bennett',
          role: 'Principal Designer',
          email: 'noah@cornerstone.dev',
          avatarSrc: './images/avatar-alex.jpg',
          skills: ['Design Systems', 'UI/UX'],
        },
        {
          variant: 'compact',
          label: 'Compact',
          name: 'Maya Lin',
          role: 'Staff Engineer',
          email: 'maya@cornerstone.dev',
          avatarSrc: './images/avatar-maya.jpg',
          skills: ['React', 'TypeScript'],
        },
        {
          variant: 'brutalism',
          label: 'Brutalism',
          name: 'Daniel Johnson',
          role: 'Product Architect',
          email: 'daniel@cornerstone.dev',
          avatarSrc: './images/avatar-daniel.jpg',
          skills: ['Tokens', 'Frontend'],
        },
        {
          variant: 'morphism',
          label: 'Morphism',
          name: 'Alex Rivera',
          role: 'Creative Director',
          email: 'alex@cornerstone.dev',
          avatarSrc: './images/avatar-alex.jpg',
          skills: ['Brand', 'Motion'],
        },
      ];

      return (
        <div className="space-y-6 w-full">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <SegmentedControl
                size="sm"
                value={layout}
                onChange={(v) => setLayout(v as 'vertical' | 'horizontal')}
                options={[
                  { value: 'vertical', label: 'Vertical' },
                  { value: 'horizontal', label: 'Horizontal' },
                ]}
              />
              <SegmentedControl
                size="sm"
                value={tone}
                onChange={(v) => setTone(v as 'light' | 'dark')}
                options={[
                  { value: 'light', label: 'Light Card' },
                  { value: 'dark', label: 'Dark Card' },
                ]}
              />
            </div>
            <span className="text-[12px]" style={{ color: 'var(--cs-label-secondary)' }}>
              4 Figma Styles: Modern · Compact · Brutalism · Morphism
            </span>
          </div>

          <div
            className={
              layout === 'vertical'
                ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 justify-items-center'
                : 'grid grid-cols-1 lg:grid-cols-2 gap-5 justify-items-center'
            }
          >
            {members.map((m) => (
              <div key={m.variant} className="space-y-2 w-full flex flex-col items-center">
                <span className="text-[11px] font-semibold uppercase tracking-wider self-start" style={{ color: 'var(--cs-label-secondary)' }}>
                  {m.label}
                </span>
                <TeamMemberCard
                  variant={m.variant}
                  layout={layout}
                  dark={tone === 'dark'}
                  name={m.name}
                  role={m.role}
                  email={m.email}
                  avatarSrc={m.avatarSrc}
                  skills={m.skills}
                />
              </div>
            ))}
          </div>
        </div>
      );
    },
  },
  {
    slug: 'charts',
    name: 'Charts',
    figmaPage: 'Charts',
    category: 'Display',
    summary: '42 industry shelves (366 live animated widgets in compact 196px bento grids) plus 20 standalone token-driven SVG chart primitives across Trends, Comparison, Distribution, Composition, and Flow.',
    whenToUse: 'Use for executive dashboards, analytics workspaces, funnel tracking, cohort heatmaps, and real-time KPI monitoring.',
    importCode: `import { AreaChart, MultiLineChart, SparklineCard, BarChart, StackedBarChart, GroupedBarChart, HorizontalBarChart, BulletChart, WaterfallChart, DonutChart, GaugeChart, TreemapChart, RadialRingChart, RadarChart, ScatterChart, HeatmapChart, HistogramChart, FunnelChart, SankeyChart, TimelineChart } from '@cornerstone/design-system';`,
    usageCode: `import { AreaChart, DonutChart, BarChart, SparklineCard } from '@cornerstone/design-system';

export function AnalyticsCharts() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <SparklineCard title="MRR" value="$84.2k" delta="+18.4%" data={[42, 48, 54, 68, 84]} />
      <AreaChart data={[18, 24, 20, 31, 38, 48, 54]} />
      <BarChart items={[{ label: 'Mon', value: 42 }, { label: 'Thu', value: 84 }]} />
      <DonutChart slices={[{ label: 'Direct', value: 60, color: 'var(--cs-button-accent-fill-default)' }, { label: 'Organic', value: 40, color: 'var(--cs-utility-green-color)' }]} />
    </div>
  );
}`,
    codeVariants: [
      {
        id: 'trends',
        label: 'Trends (Area · Line · Sparkline)',
        code: `import { AreaChart, MultiLineChart, SparklineCard } from '@cornerstone/design-system';

export function TrendCharts() {
  return (
    <div className="space-y-6">
      <SparklineCard title="MRR" value="$84.2k" delta="+18.4%" tone="green" data={[42, 48, 46, 54, 68, 84]} />
      <AreaChart data={[18, 24, 20, 31, 38, 48, 54]} labels={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul']} />
      <MultiLineChart
        labels={['W1', 'W2', 'W3', 'W4']}
        series={[
          { name: 'Desktop', data: [42, 54, 68, 86], color: 'var(--cs-button-accent-fill-default)' },
          { name: 'Mobile', data: [28, 36, 52, 70], color: 'var(--cs-utility-purple-color)' },
        ]}
      />
    </div>
  );
}`,
      },
      {
        id: 'comparison',
        label: 'Comparison (Bar · Stacked · Grouped · Bullet)',
        code: `import { BarChart, GroupedBarChart, HorizontalBarChart, BulletChart } from '@cornerstone/design-system';

export function ComparisonCharts() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <BarChart items={[{ label: 'Mon', value: 42 }, { label: 'Tue', value: 68 }, { label: 'Thu', value: 84 }]} />
      <GroupedBarChart
        categories={['Q1', 'Q2']}
        series={[
          { name: 'Web', color: 'var(--cs-button-accent-fill-default)', data: [48, 62] },
          { name: 'iOS', color: 'var(--cs-utility-purple-color)', data: [34, 48] },
        ]}
      />
      <HorizontalBarChart items={[{ label: 'Buttons', value: 94, formatted: '94%' }, { label: 'Cards', value: 86, formatted: '86%' }]} />
      <BulletChart items={[{ label: 'Design Coverage', actual: 94, target: 90 }]} />
    </div>
  );
}`,
      },
      {
        id: 'distribution',
        label: 'Distribution (Scatter · Heatmap · Radar · Histogram)',
        code: `import { ScatterChart, HeatmapChart, RadarChart, HistogramChart } from '@cornerstone/design-system';

export function DistributionCharts() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <ScatterChart points={[{ x: 20, y: 40, label: 'A' }, { x: 60, y: 80, label: 'B' }]} />
      <HistogramChart bins={[{ range: '0-20ms', count: 14 }, { range: '20-40ms', count: 38 }, { range: '40-60ms', count: 64 }]} />
      <RadarChart axes={['Speed', 'A11y', 'Tokens', 'Motion', 'Docs']} series={[{ name: 'Cornerstone', values: [94, 98, 100, 92, 96], color: 'var(--cs-button-accent-fill-default)' }]} />
    </div>
  );
}`,
      },
      {
        id: 'flow',
        label: 'Composition & Flow (Donut · Gauge · Treemap · Funnel · Sankey)',
        code: `import { DonutChart, GaugeChart, TreemapChart, FunnelChart, SankeyChart } from '@cornerstone/design-system';

export function FlowAndComposition() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <GaugeChart value={94} label="System Adoption" />
      <TreemapChart items={[{ label: 'Components', value: 44, color: 'var(--cs-button-accent-fill-default)' }, { label: 'Patterns', value: 26, color: 'var(--cs-utility-purple-color)' }]} />
      <FunnelChart stages={[{ label: 'Visited', value: 24800, pct: '100%' }, { label: 'Installed', value: 4850, pct: '20%' }]} />
      <SankeyChart />
    </div>
  );
}`,
      },
    ],
    tokensUsed: ['--cs-button-accent-fill-default', '--cs-layer-accent-1-default', '--cs-utility-*-color', '--cs-border-1'],
    props: [
      { name: 'Trends', type: 'AreaChart · MultiLineChart · SparklineCard', defaultVal: '—', description: 'Animated time-series splines, toggleable multi-series, and KPI sparklines.' },
      { name: 'Comparison', type: 'BarChart · StackedBarChart · GroupedBarChart · HorizontalBarChart · BulletChart', defaultVal: '—', description: 'Vertical, stacked, grouped, ranked horizontal, and target vs. actual bullet comparisons.' },
      { name: 'Distribution', type: 'ScatterChart · HeatmapChart · RadarChart · HistogramChart', defaultVal: '—', description: 'Interactive XY scatter plots, cohort activity heatmaps, multi-axis radar polygons, and frequency histograms.' },
      { name: 'Composition & Flow', type: 'DonutChart · GaugeChart · TreemapChart · FunnelChart · SankeyChart', defaultVal: '—', description: 'Part-to-whole rings, radial KPI gauges, proportional treemaps, conversion funnels, and Sankey flows.' },
    ],
    Preview: () => <ChartsShowcase />,
  },
  {
    slug: 'code-snippet',
    name: 'Code Snippet',
    figmaPage: 'Code Snippet',
    category: 'Display',
    summary: 'Monospace code block with language header bar and one-click clipboard copy feedback.',
    whenToUse: 'Use in documentation sites, API consoles, and developer onboarding screens.',
    importCode: `import { CodeSnippet } from '@cornerstone/design-system';`,
    usageCode: `import { CodeSnippet } from '@cornerstone/design-system';

export function InstallBlock() {
  return <CodeSnippet language="bash" code="npm install @cornerstone/design-system" />;
}`,
    tokensUsed: ['--cs-background-1', '--cs-border-1', '--cs-font-mono', '--cs-radius-medium'],
    props: [
      { name: 'code', type: 'string', defaultVal: 'required', description: 'Source code text.' },
      { name: 'language', type: 'string', defaultVal: "'tsx'", description: 'Header language label.' },
    ],
    Preview: () => (
      <div className="w-full max-w-lg">
        <CodeSnippet
          language="tsx"
          code={`import { Button, Badge } from '@cornerstone/design-system';

export function HeaderActions() {
  return <Button variant="accent">Deploy v1.0</Button>;
}`}
        />
      </div>
    ),
  },
  {
    slug: 'color-picker',
    name: 'Color Picker',
    figmaPage: 'Color Picker',
    category: 'Inputs',
    summary: 'Exact Figma Spectrum and Grid color pickers with × close button, eyedropper, rainbow Hue + Alpha sliders, HEX readout, and saveable Color Scheme swatches.',
    whenToUse: 'Use in theme editors, brand customization settings, and canvas inspectors.',
    importCode: `import { ColorPicker } from '@cornerstone/design-system';`,
    usageCode: `import { useState } from 'react';
import { ColorPicker } from '@cornerstone/design-system';

export function ThemeColor() {
  const [hex, setHex] = useState('#004cff');
  return (
    <div className="flex flex-wrap gap-6">
      <ColorPicker value={hex} onChange={setHex} defaultMode="spectrum" />
      <ColorPicker value={hex} onChange={setHex} defaultMode="grid" />
    </div>
  );
}`,
    tokensUsed: ['--cs-background-base', '--cs-background-1', '--cs-border-1', '--cs-font-mono', '--cs-shadow-lg'],
    props: [
      { name: 'value', type: 'string', defaultVal: 'required', description: 'Current hex color string.' },
      { name: 'onChange', type: '(hex: string) => void', defaultVal: 'required', description: 'Updated hex callback.' },
      { name: 'defaultMode', type: "'spectrum' | 'grid'", defaultVal: "'spectrum'", description: 'Initial picker view (click header dropdown to toggle).' },
      { name: 'onClose', type: '() => void', defaultVal: 'undefined', description: 'Close × button handler.' },
    ],
    Preview: () => {
      const [hex, setHex] = useState('#004cff');
      const [closedMsg, setClosedMsg] = useState<string | null>(null);
      return (
        <div className="space-y-5 w-full">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full border" style={{ borderColor: 'var(--cs-border-1)', backgroundColor: 'var(--cs-background-base)' }}>
              <span className="h-4 w-4 rounded-full border" style={{ backgroundColor: hex, borderColor: 'var(--cs-border-2)' }} />
              <span className="text-[12px] font-medium" style={{ color: 'var(--cs-label-secondary)' }}>Active swatch:</span>
              <code className="text-[12px] font-mono font-semibold" style={{ color: 'var(--cs-label-primary)' }}>{hex.toUpperCase()}</code>
            </div>
            {closedMsg ? (
              <span className="text-[12px] font-medium" style={{ color: 'var(--cs-label-accent)' }}>{closedMsg}</span>
            ) : (
              <span className="text-[12px]" style={{ color: 'var(--cs-label-secondary)' }}>Both pickers stay synced live · click Spectrum/Grid ▾ to switch</span>
            )}
          </div>
          <div className="flex flex-wrap items-start justify-center gap-6">
            <div className="space-y-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--cs-label-secondary)' }}>Spectrum Mode</span>
              <ColorPicker value={hex} onChange={setHex} defaultMode="spectrum" onClose={() => setClosedMsg('Spectrum picker × clicked')} />
            </div>
            <div className="space-y-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--cs-label-secondary)' }}>Grid Mode</span>
              <ColorPicker value={hex} onChange={setHex} defaultMode="grid" onClose={() => setClosedMsg('Grid picker × clicked')} />
            </div>
          </div>
        </div>
      );
    },
  },
  {
    slug: 'date-picker',
    name: 'Date Picker',
    figmaPage: 'Date Picker',
    category: 'Inputs',
    summary: 'All 3 Cornerstone Figma calendar Date Picker variants (Default, Large, Range) in both Primary and Accent tones.',
    whenToUse: 'Use Default for compact popover calendars, Large for touch/dialog scheduling, and Range for multi-month booking or analytics date ranges.',
    importCode: `import { DatePicker } from '@cornerstone/design-system';`,
    usageCode: `import { DatePicker } from '@cornerstone/design-system';

export function CalendarVariants() {
  return (
    <div className="flex flex-wrap gap-6">
      <DatePicker variant="default" tone="primary" />
      <DatePicker variant="large" tone="accent" />
      <DatePicker variant="range" tone="primary" />
    </div>
  );
}`,
    tokensUsed: ['--cs-background-1', '--cs-background-primary', '--cs-button-accent-fill-default', '--cs-border-1', '--cs-radius-xlarge'],
    props: [
      { name: 'variant', type: "'default' | 'large' | 'range'", defaultVal: "'default'", description: 'Matches all 3 Figma Date Picker types.' },
      { name: 'tone', type: "'primary' | 'accent'", defaultVal: "'primary'", description: 'Active day pill color (Primary dark or Accent blue).' },
      { name: 'onChange', type: '(date: string) => void', defaultVal: 'undefined', description: 'Callback when a day is selected.' },
    ],
    Preview: () => {
      const [tone, setTone] = useState<'primary' | 'accent'>('primary');
      return (
        <div className="space-y-6 w-full">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <SegmentedControl
              size="sm"
              value={tone}
              onChange={(v) => setTone(v as 'primary' | 'accent')}
              options={[
                { value: 'primary', label: 'Primary Tone' },
                { value: 'accent', label: 'Accent Tone' },
              ]}
            />
            <span className="text-[12px]" style={{ color: 'var(--cs-label-secondary)' }}>3 Figma Variants: Default · Large · Range</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
            <div className="space-y-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--cs-label-secondary)' }}>Default</span>
              <DatePicker variant="default" tone={tone} />
            </div>
            <div className="space-y-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--cs-label-secondary)' }}>Large</span>
              <DatePicker variant="large" tone={tone} />
            </div>
            <div className="space-y-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--cs-label-secondary)' }}>Range</span>
              <DatePicker variant="range" tone={tone} />
            </div>
          </div>
        </div>
      );
    },
  },
  {
    slug: 'command-search',
    name: 'Command Search',
    figmaPage: 'Command Search',
    category: 'Navigation',
    summary: '⌘K command palette with instant filtering, grouped results, and keyboard shortcut hints.',
    whenToUse: 'Use for global workspace search, quick navigation, and power-user command execution.',
    importCode: `import { CommandSearch } from '@cornerstone/design-system';`,
    usageCode: `import { CommandSearch } from '@cornerstone/design-system';

export function QuickJump() {
  return (
    <CommandSearch
      items={[
        { id: '1', group: 'Component', label: 'Buttons', shortcut: ['G', 'B'] },
        { id: '2', group: 'Pattern', label: 'Charts', shortcut: ['G', 'C'] },
      ]}
    />
  );
}`,
    tokensUsed: ['--cs-background-base', '--cs-border-1', '--cs-radius-large', '--cs-shadow-lg'],
    props: [
      { name: 'items', type: 'Array<{ id, label, group, shortcut? }>', defaultVal: 'required', description: 'Searchable command entries.' },
      { name: 'onSelect', type: '(id: string) => void', defaultVal: 'undefined', description: 'Selection handler.' },
    ],
    Preview: () => (
      <CommandSearch
        items={[
          { id: '1', group: 'Component', label: 'Buttons', shortcut: ['G', 'B'] },
          { id: '2', group: 'Pattern', label: 'Business Analytics Dashboard', shortcut: ['G', 'A'] },
          { id: '3', group: 'Token', label: 'background/base', shortcut: ['G', 'T'] },
        ]}
      />
    ),
  },
  {
    slug: 'forms',
    name: 'Forms',
    figmaPage: 'Forms',
    category: 'Layout',
    summary: 'Complete Figma form templates: Log In (with social OAuth & password toggle), Sign Up, Payment Details (with promo & totals), Edit Profile (with portrait), and Feedback (5 emoji moods).',
    whenToUse: 'Use as ready-made accessible form compositions backed by Cornerstone inputs, checkboxes, and rounded pill CTAs.',
    importCode: `import { FormLayout, TextField, TextArea, Checkbox, Button } from '@cornerstone/design-system';`,
    usageCode: `import { FormLayout, TextField } from '@cornerstone/design-system';

export function LoginForm() {
  return (
    <FormLayout title="Log In" description="Welcome back to Cornerstone." submitLabel="Log in">
      <TextField label="Email" placeholder="daniel@cornerstone.dev" />
      <TextField label="Password" type="password" placeholder="••••••••" />
    </FormLayout>
  );
}`,
    tokensUsed: ['--cs-background-base', '--cs-border-1', '--cs-radius-xlarge', '--cs-button-primary-fill-default', '--cs-button-accent-fill-default'],
    props: [
      { name: 'title', type: 'string', defaultVal: 'required', description: 'Form heading.' },
      { name: 'description', type: 'string', defaultVal: 'undefined', description: 'Form subtitle.' },
      { name: 'submitLabel', type: 'string', defaultVal: "'Save changes'", description: 'Primary submit button text.' },
      { name: 'onSubmit', type: '(e: FormEvent) => void', defaultVal: 'undefined', description: 'Submit handler.' },
    ],
    Preview: () => {
      const [formType, setFormType] = useState<'login' | 'signup' | 'payment' | 'profile' | 'feedback'>('login');
      const [showPw, setShowPw] = useState(false);
      const [remember, setRemember] = useState(true);
      const [hasPromo, setHasPromo] = useState(false);
      const [mood, setMood] = useState<number>(4);
      const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);

      const moods = [
        { score: 1, emoji: '😠', label: 'Terrible' },
        { score: 2, emoji: '😕', label: 'Poor' },
        { score: 3, emoji: '😐', label: 'Okay' },
        { score: 4, emoji: '🙂', label: 'Good' },
        { score: 5, emoji: '😍', label: 'Amazing' },
      ];

      const handleSubmit = (label: string) => (e: React.FormEvent) => {
        e.preventDefault();
        setSubmittedMsg(`${label} submitted successfully.`);
        window.setTimeout(() => setSubmittedMsg(null), 3000);
      };

      return (
        <div className="flex flex-col items-center gap-5 w-full">
          <SegmentedControl
            size="sm"
            value={formType}
            onChange={(v) => {
              setFormType(v as 'login' | 'signup' | 'payment' | 'profile' | 'feedback');
              setSubmittedMsg(null);
            }}
            options={[
              { value: 'login', label: 'Log In' },
              { value: 'signup', label: 'Sign Up' },
              { value: 'payment', label: 'Payment' },
              { value: 'profile', label: 'Edit Profile' },
              { value: 'feedback', label: 'Feedback' },
            ]}
          />

          <div key={formType} className="cs-animate-pop w-full flex justify-center">
            {formType === 'login' && (
              <Card padding="lg" className="w-full max-w-[420px] space-y-5" style={{ borderRadius: 'var(--cs-radius-xlarge)', boxShadow: 'var(--cs-shadow-md)' }}>
                <div className="space-y-1">
                  <h3 className="text-[22px] font-bold tracking-tight" style={{ color: 'var(--cs-label-primary)' }}>Log In</h3>
                  <p className="text-[13px]" style={{ color: 'var(--cs-label-secondary)' }}>Welcome back! Enter your credentials to continue.</p>
                </div>
                <form onSubmit={handleSubmit('Log In')} className="space-y-4">
                  <TextField label="Email address" type="email" defaultValue="daniel@cornerstone.dev" placeholder="you@company.com" />
                  <div className="relative">
                    <TextField
                      label="Password"
                      type={showPw ? 'text' : 'password'}
                      defaultValue="Cornerstone2026!"
                      placeholder="Enter your password"
                    />
                    <button
                      type="button"
                      aria-label={showPw ? 'Hide password' : 'Show password'}
                      onClick={() => setShowPw((p) => !p)}
                      className="absolute right-3 top-[34px] h-7 w-7 rounded-full inline-flex items-center justify-center cursor-pointer hover:bg-[var(--cs-layer-primary-1-default)]"
                      style={{ color: 'var(--cs-label-secondary)' }}
                    >
                      {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <Checkbox checked={remember} onChange={setRemember} label="Remember me" />
                    <button type="button" className="text-[12px] font-medium cursor-pointer hover:underline" style={{ color: 'var(--cs-label-accent)' }}>
                      Forgot password?
                    </button>
                  </div>
                  <Button type="submit" variant="primary" className="w-full">Log in</Button>
                </form>
                <div className="relative flex items-center justify-center">
                  <div className="w-full border-t" style={{ borderColor: 'var(--cs-border-1)' }} />
                  <span className="px-3 text-[11px] font-medium uppercase tracking-wider shrink-0" style={{ backgroundColor: 'var(--cs-background-base)', color: 'var(--cs-label-tertiary)' }}>
                    Or continue with
                  </span>
                  <div className="w-full border-t" style={{ borderColor: 'var(--cs-border-1)' }} />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    {
                      name: 'Google',
                      icon: (
                        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A10.96 10.96 0 0 0 1 12c0 1.77.42 3.45 1.18 4.93l3.66-2.84z" />
                          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                        </svg>
                      ),
                    },
                    {
                      name: 'GitHub',
                      icon: (
                        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
                        </svg>
                      ),
                    },
                    {
                      name: 'Apple',
                      icon: (
                        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                        </svg>
                      ),
                    },
                  ].map((provider) => (
                    <Button
                      key={provider.name}
                      variant="secondary"
                      size="sm"
                      leadingIcon={provider.icon}
                      onClick={() => setSubmittedMsg(`Signed in with ${provider.name}`)}
                    >
                      {provider.name}
                    </Button>
                  ))}
                </div>
                <p className="text-center text-[12px] m-0" style={{ color: 'var(--cs-label-secondary)' }}>
                  Don&apos;t have an account?{' '}
                  <button type="button" onClick={() => setFormType('signup')} className="font-semibold cursor-pointer hover:underline" style={{ color: 'var(--cs-label-accent)' }}>
                    Sign up
                  </button>
                </p>
              </Card>
            )}

            {formType === 'signup' && (
              <Card padding="lg" className="w-full max-w-[420px] space-y-5" style={{ borderRadius: 'var(--cs-radius-xlarge)', boxShadow: 'var(--cs-shadow-md)' }}>
                <div className="space-y-1">
                  <h3 className="text-[22px] font-bold tracking-tight" style={{ color: 'var(--cs-label-primary)' }}>Create Account</h3>
                  <p className="text-[13px]" style={{ color: 'var(--cs-label-secondary)' }}>Start building with the Cornerstone Design System.</p>
                </div>
                <form onSubmit={handleSubmit('Sign Up')} className="space-y-3.5">
                  <div className="grid grid-cols-2 gap-3">
                    <TextField label="First name" placeholder="Daniel" />
                    <TextField label="Last name" placeholder="Johnson" />
                  </div>
                  <TextField label="Work email" type="email" placeholder="daniel@cornerstone.dev" />
                  <TextField label="Password" type="password" placeholder="At least 8 characters" />
                  <Checkbox checked={remember} onChange={setRemember} label="I agree to the Terms & Privacy Policy" />
                  <Button type="submit" variant="primary" className="w-full">Create account</Button>
                </form>
                <p className="text-center text-[12px] m-0" style={{ color: 'var(--cs-label-secondary)' }}>
                  Already have an account?{' '}
                  <button type="button" onClick={() => setFormType('login')} className="font-semibold cursor-pointer hover:underline" style={{ color: 'var(--cs-label-accent)' }}>
                    Log in
                  </button>
                </p>
              </Card>
            )}

            {formType === 'payment' && (
              <Card padding="lg" className="w-full max-w-[440px] space-y-5" style={{ borderRadius: 'var(--cs-radius-xlarge)', boxShadow: 'var(--cs-shadow-md)' }}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-[20px] font-bold tracking-tight" style={{ color: 'var(--cs-label-primary)' }}>Payment Details</h3>
                    <p className="text-[12.5px] mt-0.5" style={{ color: 'var(--cs-label-secondary)' }}>Complete your Pro workspace upgrade.</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded border" style={{ borderColor: 'var(--cs-border-2)', color: 'var(--cs-label-primary)' }}>VISA</span>
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded border" style={{ borderColor: 'var(--cs-border-2)', color: 'var(--cs-label-primary)' }}>MC</span>
                  </div>
                </div>
                <form onSubmit={handleSubmit('Payment')} className="space-y-3.5">
                  <TextField label="Cardholder name" defaultValue="Daniel Johnson" />
                  <TextField label="Card number" defaultValue="4242 •••• •••• 4242" />
                  <div className="grid grid-cols-2 gap-3">
                    <TextField label="Expiration" defaultValue="08 / 28" />
                    <TextField label="CVC" defaultValue="424" />
                  </div>
                  <Checkbox checked={hasPromo} onChange={setHasPromo} label="I have a promo code" />
                  {hasPromo && (
                    <TextField label="Promo code" placeholder="CORNERSTONE20" />
                  )}
                  <div className="pt-3 border-t space-y-1.5 text-[13px]" style={{ borderColor: 'var(--cs-border-1)' }}>
                    <div className="flex justify-between" style={{ color: 'var(--cs-label-secondary)' }}>
                      <span>Subtotal</span>
                      <span className="tabular-nums">$129.00</span>
                    </div>
                    <div className="flex justify-between" style={{ color: 'var(--cs-label-secondary)' }}>
                      <span>Processing fees</span>
                      <span className="tabular-nums">$12.00</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t text-[15px] font-bold" style={{ borderColor: 'var(--cs-border-1)', color: 'var(--cs-label-primary)' }}>
                      <span>Total</span>
                      <span className="tabular-nums">$141.00</span>
                    </div>
                  </div>
                  <Button type="submit" variant="accent" className="w-full" leadingIcon={<CreditCard className="h-4 w-4" />}>
                    Pay $141.00
                  </Button>
                </form>
              </Card>
            )}

            {formType === 'profile' && (
              <Card padding="lg" className="w-full max-w-[460px] space-y-5" style={{ borderRadius: 'var(--cs-radius-xlarge)', boxShadow: 'var(--cs-shadow-md)' }}>
                <div>
                  <h3 className="text-[20px] font-bold tracking-tight" style={{ color: 'var(--cs-label-primary)' }}>Edit Profile</h3>
                  <p className="text-[12.5px] mt-0.5" style={{ color: 'var(--cs-label-secondary)' }}>Update your public Cornerstone workspace identity.</p>
                </div>
                <div className="flex items-center gap-4 pb-2 border-b" style={{ borderColor: 'var(--cs-border-1)' }}>
                  <Avatar name="Daniel Johnson" src="./images/avatar-daniel.jpg" size="lg" status="online" />
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="secondary">Change photo</Button>
                      <Button size="sm" variant="ghost">Remove</Button>
                    </div>
                    <div className="text-[11px]" style={{ color: 'var(--cs-label-tertiary)' }}>JPG or PNG up to 2MB. 400×400px recommended.</div>
                  </div>
                </div>
                <form onSubmit={handleSubmit('Profile update')} className="space-y-3.5">
                  <div className="grid grid-cols-2 gap-3">
                    <TextField label="First name" defaultValue="Daniel" />
                    <TextField label="Last name" defaultValue="Johnson" />
                  </div>
                  <TextField label="Email" type="email" defaultValue="daniel@cornerstone.dev" />
                  <TextArea label="Bio" rows={3} defaultValue="Design Systems Architect crafting accessible, token-driven interfaces." />
                  <div className="flex items-center justify-end gap-2 pt-2">
                    <Button type="button" variant="secondary">Cancel</Button>
                    <Button type="submit" variant="primary">Save changes</Button>
                  </div>
                </form>
              </Card>
            )}

            {formType === 'feedback' && (
              <Card padding="lg" className="w-full max-w-[420px] space-y-5" style={{ borderRadius: 'var(--cs-radius-xlarge)', boxShadow: 'var(--cs-shadow-md)' }}>
                <div className="text-center space-y-1">
                  <h3 className="text-[20px] font-bold tracking-tight" style={{ color: 'var(--cs-label-primary)' }}>Share your feedback</h3>
                  <p className="text-[13px]" style={{ color: 'var(--cs-label-secondary)' }}>How was your experience with Cornerstone?</p>
                </div>
                <form onSubmit={handleSubmit('Feedback')} className="space-y-4">
                  <div className="flex items-center justify-between gap-2 px-1">
                    {moods.map((m) => {
                      const active = mood === m.score;
                      return (
                        <button
                          key={m.score}
                          type="button"
                          onClick={() => setMood(m.score)}
                          className="flex flex-col items-center gap-1 p-2 rounded-2xl border cursor-pointer transition-all duration-200 hover:scale-105"
                          style={{
                            borderColor: active ? 'var(--cs-button-accent-fill-default)' : 'var(--cs-border-1)',
                            backgroundColor: active ? 'var(--cs-layer-accent-1-default)' : 'var(--cs-background-1)',
                            transform: active ? 'scale(1.08)' : undefined,
                          }}
                        >
                          <span className="text-[22px] leading-none">{m.emoji}</span>
                          <span className="text-[10px] font-semibold" style={{ color: active ? 'var(--cs-label-accent)' : 'var(--cs-label-secondary)' }}>
                            {m.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <TextArea label="Additional comments" rows={3} placeholder="Tell us what worked well or what we can improve..." />
                  <Button type="submit" variant="accent" className="w-full">Submit feedback</Button>
                </form>
              </Card>
            )}
          </div>

          {submittedMsg && (
            <div className="cs-animate-pop inline-flex items-center gap-1.5 text-[12px] font-medium px-3 py-1.5 rounded-full" style={{ backgroundColor: 'var(--cs-utility-green-background)', color: 'var(--cs-utility-green-label)' }}>
              <Check className="h-3.5 w-3.5" />
              {submittedMsg}
            </div>
          )}
        </div>
      );
    },
  },
  {
    slug: 'bottom-nav-tabbar-mobile',
    name: 'Bottom Nav / TabBar (Mobile)',
    figmaPage: 'Bottom Nav / TabBar (Mobile)',
    category: 'Navigation',
    summary: 'All 4 Cornerstone Figma mobile TabBar styles: Standard, Hybrid, Floating, and Experimental.',
    whenToUse: 'Use as primary top-level navigation in mobile web apps and responsive views.',
    importCode: `import { MobileTabBar } from '@cornerstone/design-system';`,
    usageCode: `import { useState } from 'react';
import { MobileTabBar } from '@cornerstone/design-system';
import { Home, BarChart3, Search, User } from 'lucide-react';

export function AppTabBar() {
  const [active, setActive] = useState('home');
  return (
    <MobileTabBar
      variant="floating"
      activeId={active}
      onChange={setActive}
      items={[
        { id: 'home', label: 'Home', icon: <Home className="h-4 w-4" /> },
        { id: 'stats', label: 'Analytics', icon: <BarChart3 className="h-4 w-4" /> },
        { id: 'search', label: 'Search', icon: <Search className="h-4 w-4" /> },
        { id: 'profile', label: 'Profile', icon: <User className="h-4 w-4" /> },
      ]}
    />
  );
}`,
    codeVariants: [
      {
        id: 'regular',
        label: 'Regular (Floating)',
        code: `import { useState } from 'react';
import { MobileTabBar } from '@cornerstone/design-system';
import { Home, BarChart3, Search, User } from 'lucide-react';

export function AppTabBar() {
  const [active, setActive] = useState('home');
  return (
    <MobileTabBar
      variant="floating"
      activeId={active}
      onChange={setActive}
      items={[
        { id: 'home', label: 'Home', icon: <Home className="h-4 w-4" /> },
        { id: 'stats', label: 'Analytics', icon: <BarChart3 className="h-4 w-4" /> },
        { id: 'search', label: 'Search', icon: <Search className="h-4 w-4" /> },
        { id: 'profile', label: 'Profile', icon: <User className="h-4 w-4" /> },
      ]}
    />
  );
}`,
      },
      {
        id: 'glass',
        label: 'Liquid Glass',
        code: `import { useState } from 'react';
import { MobileTabBar } from '@cornerstone/design-system';
import { Home, BarChart3, Search, User } from 'lucide-react';

export function GlassTabBar() {
  const [active, setActive] = useState('home');
  return (
    <MobileTabBar
      variant="floating"
      glass
      activeId={active}
      onChange={setActive}
      items={[
        { id: 'home', label: 'Home', icon: <Home className="h-4 w-4" /> },
        { id: 'stats', label: 'Analytics', icon: <BarChart3 className="h-4 w-4" /> },
        { id: 'search', label: 'Search', icon: <Search className="h-4 w-4" /> },
        { id: 'profile', label: 'Profile', icon: <User className="h-4 w-4" /> },
      ]}
    />
  );
}`,
      },
    ],
    tokensUsed: ['--cs-background-base', '--cs-background-primary', '--cs-border-1', '--cs-label-accent', '--cs-radius-full'],
    props: [
      { name: 'variant', type: "'standard' | 'hybrid' | 'floating' | 'experimental'", defaultVal: "'standard'", description: 'Matches all 4 Figma TabBar types.' },
      { name: 'items', type: 'Array<{ id, label, icon }>', defaultVal: 'required', description: 'Tab destinations.' },
      { name: 'activeId', type: 'string', defaultVal: 'required', description: 'Active tab ID.' },
      { name: 'onChange', type: '(id: string) => void', defaultVal: 'required', description: 'Tab click handler.' },
    ],
    Preview: () => {
      const [active, setActive] = useState('home');
      const items = [
        { id: 'home', label: 'Home', icon: <Home className="h-4 w-4" /> },
        { id: 'stats', label: 'Analytics', icon: <BarChart3 className="h-4 w-4" /> },
        { id: 'search', label: 'Search', icon: <Search className="h-4 w-4" /> },
        { id: 'profile', label: 'Profile', icon: <User className="h-4 w-4" /> },
      ];
      return (
        <div className="space-y-6 w-full max-w-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(['standard', 'hybrid', 'floating', 'experimental'] as const).map((v) => (
              <div key={v} className="space-y-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--cs-label-secondary)' }}>{v}</span>
                <MobileTabBar variant={v} activeId={active} onChange={setActive} items={items} />
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div
              data-glass-mode="light"
              className="relative p-6 rounded-3xl overflow-hidden space-y-3 border"
              style={{
                borderColor: 'var(--cs-border-1)',
                background: 'radial-gradient(circle at 18% 20%, #60a5fa 0%, transparent 50%), radial-gradient(circle at 82% 24%, #a78bfa 0%, transparent 50%), radial-gradient(circle at 50% 92%, #fed7aa 0%, #f1f5f9 72%)',
              }}
            >
              <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-900/75">Light Mode · Liquid Glass TabBar</span>
              <MobileTabBar variant="floating" glass activeId={active} onChange={setActive} items={items} />
            </div>
            <div
              data-glass-mode="dark"
              className="relative p-6 rounded-3xl overflow-hidden space-y-3 border"
              style={{
                borderColor: 'var(--cs-border-1)',
                background: 'radial-gradient(circle at 18% 20%, rgba(56,189,248,0.32) 0%, transparent 52%), radial-gradient(circle at 82% 80%, rgba(168,85,247,0.32) 0%, transparent 52%), #060715',
              }}
            >
              <span className="block text-[11px] font-bold uppercase tracking-wider text-white/70">Dark Mode · Liquid Glass TabBar</span>
              <MobileTabBar variant="floating" glass activeId={active} onChange={setActive} items={items} />
            </div>
          </div>
        </div>
      );
    },
  },
  {
    slug: 'video-player',
    name: 'Video Player',
    figmaPage: 'Video Player',
    category: 'Display',
    summary: 'Exact Figma Video Player across all 4 sizes (Full width, Large with Avatar Header + PiP, Medium, Small), plus standalone _Video Header (Simple & Advanced) and _Video progress (Simple & Advanced) bars.',
    whenToUse: 'Use Full width or Large for feature films and hero walkthroughs; use Medium and Small for inline previews and cards.',
    importCode: `import { VideoPlayer } from '@cornerstone/design-system';`,
    usageCode: `import { VideoPlayer } from '@cornerstone/design-system';

export function MediaShowcase() {
  return (
    <VideoPlayer
      size="large"
      headerVariant="advanced"
      variant="advanced"
      title="The Last Paint"
      subtitle="Documentary"
      authorName="Lara McKensy"
      authorRole="UX/UI Designer"
      durationSeconds={6267}
    />
  );
}`,
    tokensUsed: ['--cs-media-background-base', '--cs-border-1', '--cs-radius-large', '--cs-label-white'],
    props: [
      { name: 'size', type: "'full' | 'large' | 'medium' | 'small'", defaultVal: "'medium'", description: 'Matches all 4 Figma Video Player sizes.' },
      { name: 'headerVariant', type: "'simple' | 'advanced'", defaultVal: "'simple'", description: 'Simple title/subtitle header or Advanced avatar + PiP header.' },
      { name: 'variant', type: "'simple' | 'advanced'", defaultVal: "'simple'", description: 'Simple single-row or Advanced ±10s skip + captions progress bar.' },
      { name: 'durationSeconds', type: 'number', defaultVal: '6267', description: 'Total duration in seconds.' },
    ],
    Preview: () => <VideoPlayerShowcase />,
  },
  {
    slug: 'menu-context-dropdown-mega',
    name: 'Menu: Context / Dropdown / Mega',
    figmaPage: 'Menu: Context / Dropdown / Mega',
    category: 'Overlays',
    summary: 'Complete Figma menu catalog: all 9 Context Dropdown Menus (Basic, Nested Tools submenu, Group Configure/Developer, Contextual Popover, Profile Dashboard, Notifications 40%, Multi-Account with Dark Mode switch), Content-Rich & Feature-Packed Mega Menus, Dropdown Base (Light/OnColor), and Overlay Menu.',
    whenToUse: 'Use Dropdown Base for compact lists, Context Menus for account/toolbars, Mega Menus for multi-column navigation, and Overlay Menu for full-screen navigation.',
    importCode: `import { DropdownMenu } from '@cornerstone/design-system';`,
    usageCode: `import { DropdownMenu } from '@cornerstone/design-system';

export function RowActions() {
  return (
    <DropdownMenu
      label="Options"
      items={[
        { id: 'dup', label: 'Duplicate' },
        { id: 'exp', label: 'Export tokens' },
        { id: 'del', label: 'Delete', destructive: true, dividerBefore: true },
      ]}
    />
  );
}`,
    tokensUsed: ['--cs-background-base', '--cs-background-primary', '--cs-border-1', '--cs-shadow-lg', '--cs-radius-large'],
    props: [
      { name: 'Context Menus', type: '9 Figma Variants', defaultVal: 'Light + Beak', description: 'Basic, Nested, Group, Contextual Popover, Profile Dashboard, Notifications, Multi-Account.' },
      { name: 'Mega Menus', type: 'Content-Rich | Feature-Packed', defaultVal: 'Multi-column', description: 'Includes Customer Story 65X card and Hire Now! CTA panel.' },
    ],
    Preview: () => <MenuShowcase />,
  },
  {
    slug: 'sidebar-drawer-collapsible',
    name: 'Sidebar / Drawer / Collapsible',
    figmaPage: 'Sidebar / Drawer / Collapsible',
    category: 'Navigation',
    summary: 'Full-height vertical application sidebar with brand slot, nav items, badges, and footer utilities.',
    whenToUse: 'Use as primary navigation in SaaS dashboards, admin tools, and documentation apps.',
    importCode: `import { Sidebar } from '@cornerstone/design-system';`,
    usageCode: `import { useState } from 'react';
import { Sidebar } from '@cornerstone/design-system';
import { Layers, BarChart3, Settings } from 'lucide-react';

export function AppSidebar() {
  const [nav, setNav] = useState('overview');
  return (
    <Sidebar
      activeId={nav}
      onSelect={setNav}
      items={[
        { id: 'overview', label: 'Overview', icon: <Layers className="h-4 w-4" /> },
        { id: 'analytics', label: 'Analytics', icon: <BarChart3 className="h-4 w-4" />, badge: 4 },
        { id: 'settings', label: 'Settings', icon: <Settings className="h-4 w-4" /> },
      ]}
    />
  );
}`,
    tokensUsed: ['--cs-background-base', '--cs-border-1', '--cs-layer-accent-1-default', '--cs-label-accent'],
    props: [
      { name: 'items', type: 'SidebarNavItem[]', defaultVal: 'required', description: 'Primary nav items.' },
      { name: 'activeId', type: 'string', defaultVal: 'required', description: 'Currently selected item ID.' },
      { name: 'onSelect', type: '(id: string) => void', defaultVal: 'required', description: 'Navigation callback.' },
      { name: 'footerItems / footer', type: 'SidebarNavItem[] / ReactNode', defaultVal: 'undefined', description: 'Bottom-pinned links and profile slot.' },
    ],
    Preview: () => {
      const [nav, setNav] = useState('overview');
      const [collapsed, setCollapsed] = useState(false);
      return (
        <div className="border rounded-2xl overflow-hidden flex w-full max-w-lg h-64" style={{ borderColor: 'var(--cs-border-1)' }}>
          <Sidebar
            activeId={nav}
            onSelect={setNav}
            collapsed={collapsed}
            onToggleCollapse={() => setCollapsed((c) => !c)}
            items={[
              { id: 'overview', label: 'Overview', icon: <Layers className="h-4 w-4" /> },
              { id: 'analytics', label: 'Analytics', icon: <BarChart3 className="h-4 w-4" />, badge: 4 },
              { id: 'settings', label: 'Settings', icon: <Settings className="h-4 w-4" /> },
            ]}
          />
          <div className="flex-1 p-5 space-y-2 text-[13px]" style={{ color: 'var(--cs-label-secondary)' }}>
            <div>Active view: <strong style={{ color: 'var(--cs-label-primary)' }}>{nav}</strong></div>
            <div>State: <strong style={{ color: 'var(--cs-label-primary)' }}>{collapsed ? 'Collapsed Rail (72px)' : 'Expanded (240px)'}</strong></div>
          </div>
        </div>
      );
    },
  },
  {
    slug: 'search-field',
    name: 'Search Field',
    figmaPage: 'Search Field',
    category: 'Inputs',
    summary: 'Pill-shaped search input with leading magnifier icon matching the Business Analytics top bar.',
    whenToUse: 'Use in workspace headers, table toolbars, and directory filters.',
    importCode: `import { SearchField } from '@cornerstone/design-system';`,
    usageCode: `import { useState } from 'react';
import { SearchField } from '@cornerstone/design-system';

export function DashboardSearch() {
  const [query, setQuery] = useState('');
  return <SearchField value={query} onChange={setQuery} placeholder="Search dashboard" />;
}`,
    tokensUsed: ['--cs-background-base', '--cs-border-1', '--cs-radius-full'],
    props: [
      { name: 'value', type: 'string', defaultVal: 'required', description: 'Controlled search query.' },
      { name: 'onChange', type: '(value: string) => void', defaultVal: 'required', description: 'Query update handler.' },
      { name: 'placeholder', type: 'string', defaultVal: "'Search...'", description: 'Input placeholder.' },
    ],
    Preview: () => {
      const [q, setQ] = useState('');
      return <SearchField value={q} onChange={setQ} placeholder="Search dashboard" className="max-w-sm w-full" />;
    },
  },
  {
    slug: 'floating-action-sheet',
    name: 'Floating Action Sheet',
    figmaPage: 'Floating Action Sheet',
    category: 'Navigation',
    summary: 'Mobile floating bottom-sheet drawer matching Figma with top drag handle, user profile avatar header, close icon, and vertical icon navigation.',
    whenToUse: 'Use for mobile account drawers, quick workspace switchers, and floating navigation sheets.',
    importCode: `import { FloatingActionSheet } from '@cornerstone/design-system';`,
    usageCode: `import { FloatingActionSheet } from '@cornerstone/design-system';

export function MobileDrawerSheet() {
  return (
    <FloatingActionSheet
      userName="John Snow"
      userEmail="Johnsnow@voit.io"
      activeId="home"
    />
  );
}`,
    tokensUsed: ['--cs-background-base', '--cs-layer-primary-1-default', '--cs-border-1', '--cs-radius-huge', '--cs-shadow-xl'],
    props: [
      { name: 'userName / userEmail', type: 'string', defaultVal: "'John Snow'", description: 'Header user identity.' },
      { name: 'avatarSrc', type: 'string', defaultVal: "'./images/avatar-daniel.jpg'", description: 'Avatar image URL.' },
      { name: 'activeId', type: 'string', defaultVal: "'home'", description: 'Active navigation item ID.' },
    ],
    Preview: () => <FloatingActionSheet userName="John Snow" userEmail="Johnsnow@voit.io" />,
  },
  {
    slug: 'top-nav-header-website',
    name: 'Top Nav / Header (website)',
    figmaPage: 'Top Nav / Header (website)',
    category: 'Navigation',
    summary: 'Horizontal website navigation header with brand mark, primary links, and right-aligned CTA buttons.',
    whenToUse: 'Use at the top of marketing sites, documentation portals, and web apps without a sidebar.',
    importCode: `import { TopNav, Button, BrandLogo } from '@cornerstone/design-system';`,
    usageCode: `import { TopNav, Button, BrandLogo } from '@cornerstone/design-system';

export function SiteHeader() {
  return (
    <TopNav
      brand={<BrandLogo name="Cornerstone" subtitle="Design System" />}
      links={[
        { label: 'Overview', active: true },
        { label: 'Components' },
        { label: 'Pricing' },
      ]}
      actions={
        <>
          <Button size="sm" variant="secondary">Sign in</Button>
          <Button size="sm" variant="accent">Get started</Button>
        </>
      }
    />
  );
}`,
    codeVariants: [
      {
        id: 'regular',
        label: 'Regular',
        code: `import { TopNav, Button, BrandLogo } from '@cornerstone/design-system';

export function SiteHeader() {
  return (
    <TopNav
      variant="light"
      brand={<BrandLogo name="Cornerstone" subtitle="Design System" />}
      links={[
        { label: 'Overview', active: true },
        { label: 'Components' },
        { label: 'Pricing' },
      ]}
      actions={
        <>
          <Button size="sm" variant="secondary">Sign in</Button>
          <Button size="sm" variant="accent">Get started</Button>
        </>
      }
    />
  );
}`,
      },
      {
        id: 'glass',
        label: 'Liquid Glass',
        code: `import { TopNav, Button, BrandLogo } from '@cornerstone/design-system';

export function GlassHeader() {
  return (
    <TopNav
      variant="glass"
      brand={<BrandLogo name="Cornerstone" subtitle="Liquid Glass" />}
      links={[
        { label: 'Overview', active: true },
        { label: 'Components' },
        { label: 'Pricing' },
      ]}
      actions={
        <>
          <Button size="sm" variant="glass">Sign in</Button>
          <Button size="sm" variant="primary">Get started</Button>
        </>
      }
    />
  );
}`,
      },
    ],
    tokensUsed: ['--cs-background-base', '--cs-border-1', '--cs-radius-large', '--cs-label-accent'],
    props: [
      { name: 'brand', type: 'ReactNode', defaultVal: '<BrandLogo />', description: 'Left logo slot.' },
      { name: 'links', type: 'Array<{ label, active?, onClick? }>', defaultVal: 'required', description: 'Center/left nav links.' },
      { name: 'actions', type: 'ReactNode', defaultVal: 'undefined', description: 'Right CTA button group.' },
    ],
    Preview: () => (
      <div className="space-y-4 w-full">
        <TopNav
          variant="light"
          alignment="left"
          brand={<BrandLogo name="Cornerstone" subtitle="Light" />}
          links={[{ label: 'Overview', active: true }, { label: 'Components' }, { label: 'Pricing' }]}
          actions={<><Button size="sm" variant="secondary">Sign in</Button><Button size="sm" variant="accent">Get started</Button></>}
        />
        <TopNav
          variant="inverse"
          alignment="center"
          brand={<BrandLogo name="Cornerstone" compact />}
          links={[{ label: 'Overview', active: true }, { label: 'Components' }, { label: 'Pricing' }]}
          actions={<Button size="sm" variant="inverse">Get started</Button>}
        />
        <TopNav
          variant="oncolor"
          alignment="right"
          brand={<BrandLogo name="Cornerstone" compact />}
          links={[{ label: 'Overview', active: true }, { label: 'Components' }]}
          actions={<Button size="sm" variant="inverse">Launch</Button>}
        />
        <div className="space-y-4">
          <div
            data-glass-mode="light"
            className="relative p-6 rounded-3xl overflow-hidden space-y-3 border"
            style={{
              borderColor: 'var(--cs-border-1)',
              background: 'radial-gradient(circle at 12% 20%, #60a5fa 0%, transparent 46%), radial-gradient(circle at 85% 22%, #a78bfa 0%, transparent 50%), radial-gradient(circle at 48% 92%, #fed7aa 0%, #f1f5f9 72%)',
            }}
          >
            <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-900/70">Light Glass</span>
            <TopNav
              variant="glass"
              alignment="left"
              brand={<BrandLogo name="Cornerstone" subtitle="Light Glass" />}
              links={[{ label: 'Overview', active: true }, { label: 'Components' }, { label: 'Pricing' }]}
              actions={<><Button size="sm" variant="glass">Sign in</Button><Button size="sm" variant="primary">Get started</Button></>}
            />
          </div>
          <div
            data-glass-mode="dark"
            className="relative p-6 rounded-3xl overflow-hidden space-y-3 border"
            style={{
              borderColor: 'var(--cs-border-1)',
              background: 'radial-gradient(circle at 15% 20%, rgba(56,189,248,0.30) 0%, transparent 50%), radial-gradient(circle at 85% 80%, rgba(168,85,247,0.30) 0%, transparent 52%), #060715',
            }}
          >
            <span className="block text-[11px] font-bold uppercase tracking-wider text-white/65">Dark Glass</span>
            <TopNav
              variant="glass"
              alignment="left"
              brand={<BrandLogo name="Cornerstone" subtitle="Dark Glass" />}
              links={[{ label: 'Overview', active: true }, { label: 'Components' }, { label: 'Pricing' }]}
              actions={<><Button size="sm" variant="glass">Sign in</Button><Button size="sm" variant="accent">Get started</Button></>}
            />
          </div>
        </div>
      </div>
    ),
  },
];
