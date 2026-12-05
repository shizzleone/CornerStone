import React, { useState } from 'react';
import { Home, BarChart3, Search, User, Layers, Settings } from 'lucide-react';
import { Button, Card, TextField } from '../../components';
import {
  ActionSheet,
  AlertDialog,
  AreaChart,
  BarChart,
  BasicCard,
  BlogCard,
  CodeSnippet,
  ColorPicker,
  CommandSearch,
  DatePicker,
  DonutChart,
  DropdownMenu,
  EcommerceCard,
  FloatingActionSheet,
  FormLayout,
  GridLayout,
  MobileTabBar,
  SearchField,
  SectionBase,
  Sidebar,
  TeamMemberCard,
  TopNav,
  VideoPlayer,
} from '../../patterns';
import {
  AppStoreBadge,
  Avatar,
  AvatarGroup,
  Bezel,
  BrandLogo,
  CryptoBadge,
  EmojiBadge,
  FileTypeIcon,
  FlagBadge,
  Loading,
  PaymentCard,
  PressLogo,
  ProfileImage,
  Shape,
  SocialIcon,
  StatusIndicator,
  TextSelection,
} from '../../misc';

export const PatternsSection: React.FC = () => {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [alertOpen, setAlertOpen] = useState(false);
  const [pickedColor, setPickedColor] = useState('#004cff');
  const [pickedDate, setPickedDate] = useState('2026-12-02');
  const [mobileTab, setMobileTab] = useState('home');
  const [sideNav, setSideNav] = useState('overview');
  const [searchQ, setSearchQ] = useState('');

  return (
    <div className="space-y-10">
      <SectionBase
        eyebrow="Patterns · All 21 Figma Pattern Pages Accounted For"
        title="Composed UI Patterns"
        description="Production-ready multi-component patterns built exclusively from Cornerstone primitives."
      >
        <div className="space-y-6">
          {/* TopNav */}
          <TopNav
            brand={<BrandLogo name="Cornerstone" subtitle="Design System" />}
            links={[
              { label: 'Overview', active: true },
              { label: 'Components' },
              { label: 'Tokens' },
              { label: 'Pricing' },
            ]}
            actions={
              <>
                <Button size="sm" variant="secondary">Sign in</Button>
                <Button size="sm" variant="accent">Get started</Button>
              </>
            }
          />

          {/* Content Cards: Basic, Blog, Ecommerce, Team Member */}
          <GridLayout columns={4} gap="md">
            <BasicCard title="Monthly recurring revenue" metric="$128,430" trend="+12.8% vs last month" />
            <BlogCard
              tag="Design Systems"
              title="Eliminating Hardcoded UI"
              excerpt="How semantic token contracts keep AI-generated apps visually consistent."
              author="Maya Lin"
              date="Dec 2, 2026"
            />
            <EcommerceCard title="Cornerstone Pro Kit" category="UI License" price="$149" />
            <TeamMemberCard name="Alex Rivera" role="Principal Designer" department="Systems" />
          </GridLayout>

          {/* Data Display: Charts, Code Snippet, Video Player */}
          <GridLayout columns={2} gap="md">
            <Card>
              <h3 className="text-[15px] font-semibold mb-2">Charts (Area, Bar, Donut)</h3>
              <AreaChart data={[14, 19, 16, 24, 28, 34, 38]} height={160} />
              <BarChart items={[{ label: 'Mon', value: 40 }, { label: 'Tue', value: 65 }, { label: 'Wed', value: 52 }, { label: 'Thu', value: 84 }, { label: 'Fri', value: 76 }]} />
            </Card>
            <div className="space-y-4">
              <CodeSnippet
                language="tsx"
                code={`import { Button, Card, Badge } from '@cornerstone/design-system';

export function MetricsHeader() {
  return (
    <Card>
      <Badge tone="green" dot>Live</Badge>
      <Button variant="accent">Export report</Button>
    </Card>
  );
}`}
              />
              <VideoPlayer />
            </div>
          </GridLayout>

          {/* Pickers & Search */}
          <GridLayout columns={2} gap="md">
            <Card className="space-y-4">
              <h3 className="text-[15px] font-semibold">Pickers & Search Field</h3>
              <SearchField value={searchQ} onChange={setSearchQ} placeholder="Search invoices, customers..." />
              <div className="flex flex-wrap gap-4">
                <ColorPicker value={pickedColor} onChange={setPickedColor} />
                <DatePicker value={pickedDate} onChange={setPickedDate} />
              </div>
            </Card>
            <CommandSearch
              items={[
                { id: '1', group: 'Component', label: 'Button', shortcut: ['G', 'B'] },
                { id: '2', group: 'Pattern', label: 'Business Analytics Dashboard', shortcut: ['G', 'A'] },
                { id: '3', group: 'Token', label: 'background/base', shortcut: ['G', 'T'] },
              ]}
            />
          </GridLayout>

          {/* Overlays, Menus, Floating Action Sheet & Forms */}
          <GridLayout columns={2} gap="md">
            <Card className="space-y-4">
              <h3 className="text-[15px] font-semibold">Sheets, Alerts & Menus</h3>
              <div className="flex flex-wrap gap-2.5">
                <Button variant="secondary" onClick={() => setSheetOpen(true)}>Action Sheet</Button>
                <Button variant="destructive" appearance="light" onClick={() => setAlertOpen(true)}>Alert Dialog</Button>
                <DropdownMenu
                  label="Context Menu"
                  items={[
                    { id: 'dup', label: 'Duplicate' },
                    { id: 'exp', label: 'Export tokens' },
                    { id: 'del', label: 'Delete', destructive: true, dividerBefore: true },
                  ]}
                />
              </div>
              <FloatingActionSheet
                count={4}
                actions={[
                  { label: 'Export', variant: 'inverse', onClick: () => {} },
                  { label: 'Delete', variant: 'destructive', onClick: () => {} },
                ]}
              />
              <MobileTabBar
                activeId={mobileTab}
                onChange={setMobileTab}
                items={[
                  { id: 'home', label: 'Home', icon: <Home className="h-4 w-4" /> },
                  { id: 'stats', label: 'Analytics', icon: <BarChart3 className="h-4 w-4" /> },
                  { id: 'search', label: 'Search', icon: <Search className="h-4 w-4" /> },
                  { id: 'profile', label: 'Profile', icon: <User className="h-4 w-4" /> },
                ]}
              />
              <ActionSheet
                open={sheetOpen}
                onClose={() => setSheetOpen(false)}
                title="Component Actions"
                actions={[
                  { label: 'Copy TSX Snippet', onClick: () => {} },
                  { label: 'Inspect Figma Tokens', onClick: () => {} },
                  { label: 'Reset Overrides', destructive: true, onClick: () => {} },
                ]}
              />
              <AlertDialog
                open={alertOpen}
                onClose={() => setAlertOpen(false)}
                onConfirm={() => {}}
                title="Reset custom theme overrides?"
                description="All local overrides will revert to Cornerstone Figma defaults."
                confirmLabel="Reset theme"
              />
            </Card>

            <FormLayout title="Workspace Settings" description="Pattern: Forms">
              <TextField label="Application Name" defaultValue="Cornerstone Studio" />
              <TextField label="Primary Domain" defaultValue="app.cornerstone.dev" />
            </FormLayout>
          </GridLayout>

          {/* Sidebar Preview */}
          <Card padding="none" className="overflow-hidden flex">
            <Sidebar
              activeId={sideNav}
              onSelect={setSideNav}
              items={[
                { id: 'overview', label: 'Overview', icon: <Layers className="h-4 w-4" /> },
                { id: 'analytics', label: 'Analytics', icon: <BarChart3 className="h-4 w-4" />, badge: 4 },
                { id: 'settings', label: 'Settings', icon: <Settings className="h-4 w-4" /> },
              ]}
            />
            <div className="p-6 flex-1 flex items-center justify-center">
              <DonutChart
                size={140}
                slices={[
                  { label: 'Direct', value: 45, color: 'var(--cs-utility-blue-color)' },
                  { label: 'Organic', value: 35, color: 'var(--cs-utility-green-color)' },
                  { label: 'Referral', value: 20, color: 'var(--cs-utility-orange-color)' },
                ]}
              />
            </div>
          </Card>
        </div>
      </SectionBase>
    </div>
  );
};

export const MiscSection: React.FC = () => (
  <SectionBase
    eyebrow="Miscellaneous · All 16 Figma Misc Pages Accounted For"
    title="Brand, Media, Status & Utility Primitives"
    description="Avatars, device bezels, payment badges, flags, file types, loading indicators, shapes, and status dots."
  >
    <GridLayout columns={2} gap="md">
      <Card className="space-y-4">
        <h3 className="text-[14px] font-semibold">Avatar, Profile Image & Status</h3>
        <div className="flex flex-wrap items-center gap-4">
          <Avatar name="Daniel Johnson" size="md" status="online" />
          <AvatarGroup names={['Daniel Johnson', 'Maya Lin', 'Alex Rivera', 'Sam Chen', 'Taylor Park']} />
          <ProfileImage name="Daniel Johnson" role="Design Systems Lead" />
        </div>
        <div className="flex flex-wrap gap-4 pt-2">
          <StatusIndicator state="operational" />
          <StatusIndicator state="degraded" />
          <StatusIndicator state="outage" />
          <StatusIndicator state="maintenance" />
        </div>
      </Card>

      <Card className="space-y-4">
        <h3 className="text-[14px] font-semibold">Brand Logos, App Store & Press</h3>
        <div className="flex flex-wrap items-center gap-4">
          <BrandLogo name="Cornerstone" subtitle="v1.0" />
          <AppStoreBadge store="apple" />
          <AppStoreBadge store="google" />
        </div>
        <div className="flex flex-wrap items-center gap-5 pt-1">
          <PressLogo publication="TechCrunch" />
          <PressLogo publication="The Verge" />
          <PressLogo publication="FastCompany" />
        </div>
      </Card>

      <Card className="space-y-4">
        <h3 className="text-[14px] font-semibold">File Types, Crypto, Payment & Flags</h3>
        <div className="flex flex-wrap gap-3">
          <FileTypeIcon type="pdf" label="spec.pdf" />
          <FileTypeIcon type="code" label="tokens.css" />
          <FileTypeIcon type="image" label="hero.png" />
          <FileTypeIcon type="sheet" label="metrics.csv" />
        </div>
        <div className="flex flex-wrap gap-2">
          <CryptoBadge symbol="BTC" price="$94,200" />
          <CryptoBadge symbol="ETH" price="$3,410" />
          <PaymentCard brand="Visa" last4="4242" />
          <PaymentCard brand="Apple Pay" last4="8891" />
        </div>
        <div className="flex flex-wrap gap-2">
          <FlagBadge emoji="🇺🇸" country="United States" code="US" />
          <FlagBadge emoji="🇬🇧" country="United Kingdom" code="UK" />
          <FlagBadge emoji="🇯🇵" country="Japan" code="JP" />
        </div>
      </Card>

      <Card className="space-y-4">
        <h3 className="text-[14px] font-semibold">Loading, Shapes, Emoji, Social & Selection</h3>
        <div className="flex flex-wrap items-center gap-5">
          <Loading variant="spinner" />
          <Loading variant="dots" />
          <Shape kind="circle" />
          <Shape kind="squircle" />
          <Shape kind="diamond" />
          <Shape kind="pill" />
        </div>
        <Loading variant="skeleton" />
        <div className="flex flex-wrap items-center gap-2">
          <EmojiBadge emoji="🚀" label="Shipped" count={14} />
          <SocialIcon network="Figma" />
          <SocialIcon network="GitHub" />
          <SocialIcon network="X" />
        </div>
        <p className="text-[13px]">
          Inline <TextSelection>highlighted text selection</TextSelection> using semantic highlight tokens.
        </p>
      </Card>

      <div className="lg:col-span-2">
        <Bezel device="browser" title="cornerstone.design/preview">
          <div className="flex items-center justify-between">
            <BrandLogo name="Device Bezel Frame" subtitle="Browser / Laptop / Mobile container" />
            <Button size="sm" variant="accent">Launch preview</Button>
          </div>
        </Bezel>
      </div>
    </GridLayout>
  </SectionBase>
);
