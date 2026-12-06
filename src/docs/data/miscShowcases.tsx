import React, { useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Ban,
  Bell,
  Camera,
  Check,
  CheckCheck,
  CheckCircle2,
  Clock,
  Edit2,
  HelpCircle,
  Info,
  MessageSquare,
  Moon,
  ShieldCheck,
  Sparkles,
  Star,
  UserPlus,
  X,
} from 'lucide-react';
import { Badge, Button, Card, SegmentedControl } from '../../components';
import { Avatar } from '../../misc';

/* ============================================================================
   1. EXACT CORNERSTONE LOGO FROM FIGMA (11649:39673)
============================================================================ */
export const CornerstoneExactLogo: React.FC<{ height?: number; className?: string; color?: string }> = ({
  height = 40,
  className,
  color = 'currentColor',
}) => {
  const width = Math.round((488 / 80) * height);
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 488 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Cornerstone Logo"
    >
      <path
        d="M18.5714 0H65.7143L80 14.2857V31.4286H48.5714V17.1429H34.2857V31.4286H18.5714V45.7143H34.2857V64.2857H48.5714V45.7143H80V65.7143L65.7143 80H18.5714C8.31429 80 0 71.6857 0 61.4286V18.5714C0 8.31429 8.31429 0 18.5714 0Z"
        fill={color}
      />
      <path
        d="M135.878 51.3369C131.603 55.7053 128.028 57.3694 123.052 57.3694C113.451 57.3694 105.672 49.4648 105.672 39.896C105.672 35.7357 107.284 31.298 109.947 28.2471C113.1 24.5721 117.586 22.6306 122.842 22.6306C128.869 22.6306 132.934 24.5721 136.438 29.0791H147.161C145.129 24.6414 143.307 22.2146 139.802 19.3717C135.037 15.558 128.939 13.4779 122.632 13.4779C107.984 13.4779 96 25.3348 96 39.8266C96 54.6652 108.125 66.5221 123.263 66.5221C133.915 66.5221 143.096 60.6977 147.161 51.3369H135.878ZM169.345 26.3056C158.061 26.3056 148.81 35.389 148.81 46.4138C148.81 57.5081 158.061 66.5221 169.415 66.5221C180.698 66.5221 190.09 57.5081 190.09 46.6912C190.09 35.2503 181.049 26.3056 169.345 26.3056ZM169.415 34.7649C175.652 34.7649 180.698 39.9653 180.698 46.4138C180.698 52.8624 175.652 58.0628 169.485 58.0628C163.178 58.0628 158.202 52.8624 158.202 46.2752C158.202 39.9653 163.248 34.7649 169.415 34.7649ZM193.491 65.6207H202.812V44.2643C202.602 38.5785 205.545 35.389 211.152 35.1809V26.3056H210.451C206.456 26.3056 204.494 27.415 202.041 30.9513V27.207H193.491V65.6207ZM214.063 65.6207H223.384V47.5233C223.384 42.3922 223.734 40.1733 224.926 38.3012C226.397 36.013 228.78 34.7649 231.794 34.7649C234.247 34.7649 236.139 35.597 237.4 37.1918C238.662 38.8559 239.223 41.6988 239.223 46.8299V65.6207H248.544V45.0271C248.544 38.1625 247.843 34.8342 245.74 31.8527C243.217 28.2471 239.012 26.3056 233.616 26.3056C229.131 26.3056 226.117 27.5537 222.683 30.8819V27.207H214.063V65.6207ZM292.734 50.5048C293.014 49.1181 293.084 48.286 293.084 46.8992C293.084 35.0423 284.604 26.3056 273.04 26.3056C261.617 26.3056 252.576 35.2503 252.576 46.5525C252.576 57.7854 261.757 66.5221 273.601 66.5221C279.979 66.5221 284.955 64.2339 289.019 59.5882C290.491 57.7854 291.472 56.1906 292.103 54.2491H281.941C279.558 57.0227 277.245 58.0628 273.391 58.0628C267.854 58.0628 263.789 55.1505 262.668 50.5048H292.734ZM262.387 42.3922C263.859 37.3998 267.644 34.7649 273.18 34.7649C278.927 34.7649 282.712 37.4691 283.903 42.3922H262.387ZM297.256 65.6207H306.577V44.2643C306.367 38.5785 309.311 35.389 314.917 35.1809V26.3056H314.217C310.222 26.3056 308.259 27.415 305.807 30.9513V27.207H297.256V65.6207ZM315.375 53.4171C315.796 57.1614 316.426 59.1722 317.968 61.183C320.491 64.5113 324.906 66.5221 329.602 66.5221C337.381 66.5221 343.479 60.767 343.479 53.4171C343.479 47.5926 340.535 44.5417 332.686 42.1842C328.831 41.0054 328.831 41.0054 327.92 40.5894C326.799 40.0347 326.098 39.1333 326.098 37.9545C326.098 36.1517 327.64 34.7649 329.672 34.7649C331.635 34.7649 332.896 35.805 333.317 37.8158H342.427C342.287 34.5569 341.516 32.6154 339.624 30.5352C337.171 27.831 333.527 26.3056 329.672 26.3056C322.383 26.3056 316.777 31.4366 316.777 38.0238C316.777 43.6403 319.79 46.8299 327.57 49.3954C331.074 50.5742 331.424 50.7129 332.405 51.3369C333.527 52.0303 334.158 53.0704 334.158 54.3185C334.158 56.468 332.405 58.0628 329.953 58.0628C327.219 58.0628 325.677 56.676 324.766 53.4171H315.375ZM348.211 65.6207H357.533V35.597H363.139V27.207H357.533V14.3793H348.211V27.207H343.656V35.597H348.211V65.6207ZM384.832 26.3056C373.549 26.3056 364.298 35.389 364.298 46.4138C364.298 57.5081 373.549 66.5221 384.902 66.5221C396.186 66.5221 405.577 57.5081 405.577 46.6912C405.577 35.2503 396.536 26.3056 384.832 26.3056ZM384.902 34.7649C391.14 34.7649 396.186 39.9653 396.186 46.4138C396.186 52.8624 391.14 58.0628 384.973 58.0628C378.665 58.0628 373.689 52.8624 373.689 46.2752C373.689 39.9653 378.735 34.7649 384.902 34.7649ZM408.978 65.6207H418.299V47.5233C418.299 42.3922 418.65 40.1733 419.841 38.3012C421.313 36.013 423.696 34.7649 426.71 34.7649C429.162 34.7649 431.055 35.597 432.316 37.1918C433.578 38.8559 434.138 41.6988 434.138 46.8299V65.6207H443.46V45.0271C443.46 38.1625 442.759 34.8342 440.656 31.8527C438.133 28.2471 433.928 26.3056 428.532 26.3056C424.046 26.3056 421.033 27.5537 417.599 30.8819V27.207H408.978V65.6207ZM487.65 50.5048C487.93 49.1181 488 48.286 488 46.8992C488 35.0423 479.52 26.3056 467.956 26.3056C456.532 26.3056 447.491 35.2503 447.491 46.5525C447.491 57.7854 456.672 66.5221 468.517 66.5221C474.894 66.5221 479.87 64.2339 483.935 59.5882C485.407 57.7854 486.388 56.1906 487.019 54.2491H476.857C474.474 57.0227 472.161 58.0628 468.306 58.0628C462.77 58.0628 458.705 55.1505 457.584 50.5048H487.65ZM457.303 42.3922C458.775 37.3998 462.56 34.7649 468.096 34.7649C473.843 34.7649 477.628 37.4691 478.819 42.3922H457.303Z"
        fill={color}
      />
    </svg>
  );
};

export const MyLogoFoundationPage: React.FC = () => {
  const [surface, setSurface] = useState<'light' | 'dark' | 'accent'>('light');
  const sizes = [16, 20, 24, 30, 40, 60, 80];
  const bg = surface === 'dark' ? '#141414' : surface === 'accent' ? '#004cff' : '#ffffff';
  const fg = surface === 'light' ? '#171717' : '#ffffff';

  return (
    <div className="space-y-8 w-full text-left">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SegmentedControl
          size="sm"
          value={surface}
          onChange={(v) => setSurface(v as typeof surface)}
          options={[
            { value: 'light', label: 'Light Surface' },
            { value: 'dark', label: 'Dark Surface' },
            { value: 'accent', label: 'Brand Blue' },
          ]}
        />
        <span className="text-[12px]" style={{ color: 'var(--cs-label-secondary)' }}>
          7 Exact Figma Scale Lockups (16px → 80px)
        </span>
      </div>

      {/* Exact Figma 7-Size Scale Ladder */}
      <div
        className="p-8 rounded-3xl border space-y-6 overflow-x-auto transition-colors"
        style={{ backgroundColor: bg, borderColor: 'var(--cs-border-1)' }}
      >
        {sizes.map((sz) => (
          <div key={sz} className="flex items-center gap-6">
            <span
              className="w-16 text-[11px] font-mono shrink-0"
              style={{ color: surface === 'light' ? 'var(--cs-label-tertiary)' : 'rgba(255,255,255,0.6)' }}
            >
              Size={sz}
            </span>
            <CornerstoneExactLogo height={sz} color={fg} />
          </div>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
   2. DEDICATED NOTIFICATIONS PAGE (Interactive Feed + Floating Push Cards)
============================================================================ */
interface NotifItem {
  id: string;
  type: 'invite' | 'comment' | 'system' | 'security';
  title: string;
  body: string;
  time: string;
  unread: boolean;
  avatar?: string;
  actioned?: string;
}

const INITIAL_NOTIFS: NotifItem[] = [
  {
    id: 'n1',
    type: 'invite',
    title: 'Maya Lin invited you to Cornerstone 1.0',
    body: 'You were granted editor access to the Tokens & Components workspace.',
    time: '2m ago',
    unread: true,
    avatar: './images/avatar-maya.jpg',
  },
  {
    id: 'n2',
    type: 'comment',
    title: 'Alex Rivera mentioned you in Motion Curves',
    body: '"The new Boingoingoing physics spring feels awesome on mobile sheets!"',
    time: '18m ago',
    unread: true,
    avatar: './images/avatar-alex.jpg',
  },
  {
    id: 'n3',
    type: 'system',
    title: 'Design tokens published (v2.4.0)',
    body: '238 Light & Dark semantic variables synced cleanly with zero breaking changes.',
    time: '1h ago',
    unread: false,
  },
  {
    id: 'n4',
    type: 'security',
    title: 'New sign-in detected on macOS',
    body: 'Signed in via Chrome from Chicago, IL. Review active sessions if unexpected.',
    time: '3h ago',
    unread: false,
  },
];

export const NotificationsShowcase: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'unread' | 'mentions'>('all');
  const [items, setItems] = useState<NotifItem[]>(INITIAL_NOTIFS);

  const unreadCount = items.filter((i) => i.unread).length;
  const visible = items.filter((i) => {
    if (filter === 'unread') return i.unread;
    if (filter === 'mentions') return i.type === 'comment' || i.type === 'invite';
    return true;
  });

  const markAllRead = () => setItems((prev) => prev.map((i) => ({ ...i, unread: false })));
  const dismiss = (id: string) => setItems((prev) => prev.filter((i) => i.id !== id));
  const respond = (id: string, status: string) =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, unread: false, actioned: status } : i)));

  return (
    <div className="space-y-8 w-full text-left">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interactive Notification Center Panel */}
        <Card padding="none" className="lg:col-span-7 overflow-hidden" style={{ borderRadius: 'var(--cs-radius-xlarge)', boxShadow: 'var(--cs-shadow-lg)' }}>
          <div className="p-4 sm:p-5 border-b flex flex-wrap items-center justify-between gap-3" style={{ borderColor: 'var(--cs-border-1)' }}>
            <div className="flex items-center gap-2.5">
              <Bell className="h-4 w-4" style={{ color: 'var(--cs-label-primary)' }} />
              <span className="text-[15px] font-bold">Notifications</span>
              {unreadCount > 0 && <Badge tone="blue">{unreadCount} new</Badge>}
            </div>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="ghost" leadingIcon={<CheckCheck className="h-3.5 w-3.5" />} onClick={markAllRead}>
                Mark all read
              </Button>
              {items.length < INITIAL_NOTIFS.length && (
                <Button size="sm" variant="secondary" onClick={() => setItems(INITIAL_NOTIFS)}>Reset</Button>
              )}
            </div>
          </div>

          <div className="px-4 py-2.5 border-b" style={{ borderColor: 'var(--cs-border-1)', backgroundColor: 'var(--cs-background-1)' }}>
            <SegmentedControl
              size="sm"
              value={filter}
              onChange={(v) => setFilter(v as typeof filter)}
              options={[
                { value: 'all', label: `All (${items.length})` },
                { value: 'unread', label: `Unread (${unreadCount})` },
                { value: 'mentions', label: 'Mentions & Invites' },
              ]}
            />
          </div>

          <div className="divide-y" style={{ borderColor: 'var(--cs-border-1)' }}>
            {visible.length === 0 ? (
              <div className="p-10 text-center space-y-2">
                <CheckCircle2 className="h-7 w-7 mx-auto opacity-40" />
                <div className="text-[14px] font-semibold">You&apos;re all caught up!</div>
                <div className="text-[12.5px]" style={{ color: 'var(--cs-label-secondary)' }}>No notifications match this filter.</div>
              </div>
            ) : (
              visible.map((n) => (
                <div
                  key={n.id}
                  onClick={() => {
                    if (n.unread) {
                      setItems((prev) => prev.map((it) => (it.id === n.id ? { ...it, unread: false } : it)));
                    }
                  }}
                  className={`group p-4 flex items-start gap-3 cursor-pointer transition-all duration-150 ${
                    n.unread
                      ? 'bg-[var(--cs-layer-accent-1-default)] hover:bg-[var(--cs-layer-accent-2-default)]'
                      : 'hover:bg-[var(--cs-layer-primary-1-default)]'
                  }`}
                >
                  <div className="relative shrink-0 mt-0.5">
                    {n.avatar ? (
                      <Avatar name={n.title} src={n.avatar} size="sm" />
                    ) : (
                      <span
                        className="h-9 w-9 rounded-full inline-flex items-center justify-center"
                        style={{
                          backgroundColor: n.type === 'security' ? 'var(--cs-utility-orange-background)' : 'var(--cs-utility-green-background)',
                          color: n.type === 'security' ? 'var(--cs-utility-orange-label)' : 'var(--cs-utility-green-label)',
                        }}
                      >
                        {n.type === 'security' ? <ShieldCheck className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
                      </span>
                    )}
                    {n.unread && (
                      <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white" style={{ backgroundColor: '#004cff' }} />
                    )}
                  </div>
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-[13.5px] font-semibold leading-snug" style={{ color: 'var(--cs-label-primary)' }}>{n.title}</div>
                      <span className="text-[11px] shrink-0" style={{ color: 'var(--cs-label-tertiary)' }}>{n.time}</span>
                    </div>
                    <p className="text-[12.5px] leading-relaxed m-0" style={{ color: 'var(--cs-label-secondary)' }}>{n.body}</p>
                    {n.type === 'invite' && !n.actioned && (
                      <div className="flex items-center gap-2 pt-1" onClick={(e) => e.stopPropagation()}>
                        <Button size="sm" variant="accent" leadingIcon={<UserPlus className="h-3.5 w-3.5" />} onClick={() => respond(n.id, 'Accepted')}>
                          Accept
                        </Button>
                        <Button size="sm" variant="secondary" onClick={() => respond(n.id, 'Declined')}>
                          Decline
                        </Button>
                      </div>
                    )}
                    {n.actioned && (
                      <Badge tone={n.actioned === 'Accepted' ? 'green' : 'gray'}>{n.actioned}</Badge>
                    )}
                  </div>
                  <button
                    type="button"
                    aria-label="Dismiss notification"
                    onClick={(e) => {
                      e.stopPropagation();
                      dismiss(n.id);
                    }}
                    className="h-7 w-7 rounded-full inline-flex items-center justify-center opacity-35 group-hover:opacity-100 hover:bg-[var(--cs-layer-primary-2-default)] transition-all cursor-pointer shrink-0"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>
        </Card>

        {/* Live Push Notification Cards */}
        <div className="lg:col-span-5 space-y-4">
          <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--cs-label-secondary)' }}>
            Floating Push Notifications
          </div>
          {[
            { icon: <MessageSquare className="h-4 w-4" />, tone: '#004cff', title: 'New message from Daniel', desc: 'Updated the Color Picker 12×10 grid to match Figma.', time: 'Just now' },
            { icon: <CheckCircle2 className="h-4 w-4" />, tone: '#2a9f47', title: 'Build deployed cleanly', desc: 'Cornerstone Design System production bundle passed.', time: '4m ago' },
          ].map((p) => (
            <div
              key={p.title}
              className="group p-4 rounded-2xl border flex items-start gap-3 cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:border-[var(--cs-border-3)]"
              style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)', boxShadow: 'var(--cs-shadow-md)' }}
            >
              <span className="h-9 w-9 rounded-xl inline-flex items-center justify-center text-white shrink-0 transition-transform duration-200 group-hover:scale-105" style={{ backgroundColor: p.tone }}>
                {p.icon}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-[13.5px] font-bold truncate">{p.title}</div>
                  <span className="text-[11px] shrink-0" style={{ color: 'var(--cs-label-tertiary)' }}>{p.time}</span>
                </div>
                <p className="text-[12.5px] mt-0.5 m-0" style={{ color: 'var(--cs-label-secondary)' }}>{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   3. BRAND LOGOS SHOWCASE — All 47 Figma Categories + High-Res Figma Sheets
============================================================================ */
const BRAND_CATEGORIES = [
  'Social Media Platform', 'Productivity & Collaboration', 'Tech Software', 'Atlassian Apps',
  'Job Posting', 'Food & Beverage', 'Video Conference', 'Communications', 'Cars & Automotive',
  'Food Delivery', 'Logistics & Delivery', 'Banks', 'Space & Aerospace', 'Online Payments',
  'Fintech', 'Payment Processors', 'Financial Services', 'Cryptocurrency Exchange', 'AI',
  'Health & Wellness', 'Fashion', 'Email Marketing', 'Telecommunications', 'Travel & Hospitality',
  'Entertainment & Media', 'Music', 'Cloud & Hosting', 'Mobiles & Electronics', 'Education & Learning',
  'Retail & E-Commerce', 'Industry & Energy', 'Browser', 'CRM & Customer Support', 'Storage',
  'Coding & Dev Management', 'Search Engine', 'Website Builder', 'Insurance & Health',
  'Transportation & Mobility', 'Design Tools', 'Microsoft Apps', 'Low-Code Development',
  'Analytics & Monitoring', 'Documentation', 'Tech Companies', 'Google Apps', 'Apple Apps', 'Coding Language',
];

export const BrandLogosShowcase: React.FC = () => {
  const [sheet, setSheet] = useState<'tech' | 'ai' | 'social'>('tech');
  return (
    <div className="space-y-8 w-full text-left">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SegmentedControl
          size="sm"
          value={sheet}
          onChange={(v) => setSheet(v as typeof sheet)}
          options={[
            { value: 'tech', label: 'Tech Companies' },
            { value: 'ai', label: 'AI Brands' },
            { value: 'social', label: 'Social Media' },
          ]}
        />
        <Badge tone="blue">48 Brand Categories in Figma</Badge>
      </div>

      <Card padding="lg" className="space-y-4" style={{ borderRadius: 'var(--cs-radius-xlarge)' }}>
        <div className="text-[13px] font-semibold" style={{ color: 'var(--cs-label-secondary)' }}>
          Exact Figma Brand Logo Sheet ({sheet === 'tech' ? 'Tech Companies' : sheet === 'ai' ? 'AI' : 'Social Media Platform'})
        </div>
        <div className="rounded-2xl border p-4 overflow-x-auto flex justify-center" style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)' }}>
          <img
            src={sheet === 'tech' ? './images/figma/brands-tech.png' : sheet === 'ai' ? './images/figma/brands-ai.png' : './images/figma/brands-social.png'}
            alt="Figma Brand Logos"
            className="max-w-full h-auto rounded-lg"
          />
        </div>
      </Card>

      <div className="space-y-2.5">
        <div className="text-[12px] font-bold uppercase tracking-wider" style={{ color: 'var(--cs-label-secondary)' }}>
          Complete Figma Brand Logo Sections ({BRAND_CATEGORIES.length})
        </div>
        <div className="flex flex-wrap gap-1.5">
          {BRAND_CATEGORIES.map((cat) => (
            <span
              key={cat}
              className="px-2.5 py-1 rounded-full text-[11.5px] font-medium border"
              style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)', color: 'var(--cs-label-primary)' }}
            >
              {cat}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   4. CRYPTO SHOWCASE — All 807 Exact Figma Crypto Icons
============================================================================ */
export const CryptoShowcase: React.FC = () => (
  <div className="space-y-6 w-full text-left">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="text-[14px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>
        Complete Figma Crypto Icons Set (807 Token Icons · Size=24)
      </div>
      <Badge tone="blue">807 Assets</Badge>
    </div>
    <div className="rounded-2xl border p-4 overflow-hidden" style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)' }}>
      <img src="./images/figma/crypto-icons.png" alt="All 807 Figma Crypto Icons" className="w-full h-auto rounded-lg" />
    </div>
  </div>
);

/* ============================================================================
   5. EMOJI SHOWCASE — All 27 Core Figma Emojis + 14 Stencil Sets (1,682 Total)
============================================================================ */
const CORE_FIGMA_EMOJIS = [
  { name: 'Heart red', glyph: '❤️' }, { name: 'Shakas', glyph: '🤙' }, { name: 'High Five', glyph: '🙌' },
  { name: 'Thumbs up', glyph: '👍' }, { name: 'Excited', glyph: '🤩' }, { name: 'Slight smile', glyph: '🙂' },
  { name: 'Flower', glyph: '🌸' }, { name: 'Lovely Smile', glyph: '🥰' }, { name: 'Okay', glyph: '👌' },
  { name: 'Frog', glyph: '🐸' }, { name: 'Thumbs down', glyph: '👎' }, { name: 'Angry', glyph: '😠' },
  { name: 'Eyes', glyph: '👀' }, { name: 'Fire', glyph: '🔥' }, { name: 'Heart orange', glyph: '🧡' },
  { name: 'Heart yellow', glyph: '💛' }, { name: 'Heart green', glyph: '💚' }, { name: 'Heart blue', glyph: '💙' },
  { name: 'Heart purple', glyph: '💜' }, { name: 'Heart black', glyph: '🖤' }, { name: 'Heart white', glyph: '🤍' },
  { name: 'Sweat smile', glyph: '😅' }, { name: 'Wrong', glyph: '❌' }, { name: 'Check', glyph: '✅' },
  { name: 'Wink', glyph: '😉' }, { name: 'Gift', glyph: '🎁' },
];

const EMOJI_STENCILS = [
  { name: 'Smileys & People', count: 124 }, { name: 'Hands', count: 46 }, { name: 'Symbols', count: 304 },
  { name: 'Flags', count: 255 }, { name: 'Objects', count: 215 }, { name: 'Places', count: 44 },
  { name: 'Travel & Places', count: 67 }, { name: 'Activity', count: 90 }, { name: 'Food & Drink', count: 128 },
  { name: 'Nature', count: 83 }, { name: 'Animals', count: 128 }, { name: 'Utilities', count: 46 },
  { name: 'People', count: 106 }, { name: 'Body Parts', count: 19 },
];

export const EmojiShowcase: React.FC = () => {
  const [copied, setCopied] = useState<string | null>(null);
  return (
    <div className="space-y-8 w-full text-left">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-[14px] font-bold">Core Figma Emoji Set (27 Interactive · Click to Copy)</div>
        {copied ? <Badge tone="green">Copied {copied}</Badge> : <Badge tone="blue">1,682 Total Stencil Emojis</Badge>}
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-9 gap-2.5">
        {CORE_FIGMA_EMOJIS.map((e) => (
          <button
            key={e.name}
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(e.glyph);
              setCopied(`${e.glyph} ${e.name}`);
              window.setTimeout(() => setCopied(null), 1600);
            }}
            className="p-2.5 rounded-xl border flex flex-col items-center gap-1 cursor-pointer transition-transform hover:-translate-y-0.5 hover:shadow-sm"
            style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)' }}
          >
            <span className="text-[24px] leading-none">{e.glyph}</span>
            <span className="text-[10px] truncate w-full text-center" style={{ color: 'var(--cs-label-secondary)' }}>{e.name}</span>
          </button>
        ))}
      </div>

      <Card padding="md" className="space-y-3" style={{ borderRadius: 'var(--cs-radius-large)' }}>
        <div className="text-[12px] font-semibold" style={{ color: 'var(--cs-label-secondary)' }}>Exact Figma Core Emoji Component Set</div>
        <div className="p-4 rounded-xl border inline-block" style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)' }}>
          <img src="./images/figma/emojis-core.png" alt="Figma Core Emojis" className="h-auto max-w-full" />
        </div>
      </Card>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
        {EMOJI_STENCILS.map((s) => (
          <div key={s.name} className="p-3 rounded-xl border" style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)' }}>
            <div className="text-[12px] font-semibold truncate">{s.name}</div>
            <div className="text-[11px] font-mono mt-0.5" style={{ color: 'var(--cs-label-accent)' }}>{s.count} icons</div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
   6. FLAGS SHOWCASE — All 796 Exact Figma Country Flags (199 Countries)
============================================================================ */
export const FlagsShowcase: React.FC = () => (
  <div className="space-y-6 w-full text-left">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="text-[14px] font-bold">Complete Figma Country Flags Icons (796 Variants · Size 15 &amp; 24 · Round On/Off)</div>
      <Badge tone="blue">199 Countries</Badge>
    </div>
    <div className="rounded-2xl border p-4 overflow-hidden" style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)' }}>
      <img src="./images/figma/country-flags.png" alt="All 796 Figma Country Flags" className="w-full h-auto rounded-lg" />
    </div>
  </div>
);

/* ============================================================================
   7. LOADING SHOWCASE — All 4 Exact Figma Loading Styles & Sizes Animated Live
============================================================================ */
export const LoadingShowcase: React.FC = () => {
  const [tone, setTone] = useState<'accent' | 'primary' | 'secondary' | 'oncolor'>('accent');
  const circleSizes = [
    { label: 'Huge-88', px: 88, stroke: 6 },
    { label: 'Large-50', px: 50, stroke: 4.5 },
    { label: 'Medium-32', px: 32, stroke: 3.5 },
    { label: 'Small-24', px: 24, stroke: 3 },
    { label: 'Small-20', px: 20, stroke: 2.5 },
    { label: 'Small-16', px: 16, stroke: 2 },
  ];

  const strokeColor =
    tone === 'accent'
      ? '#004cff'
      : tone === 'primary'
        ? 'var(--cs-label-primary)'
        : tone === 'secondary'
          ? 'var(--cs-label-secondary)'
          : '#ffffff';

  return (
    <div className="space-y-8 w-full text-left">
      {/* 1. Loading / Circle (6 sizes × 4 styles) */}
      <Card padding="lg" className="space-y-5" style={{ borderRadius: 'var(--cs-radius-xlarge)' }}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[16px] font-bold">Loading / Circle (6 Sizes × 4 Styles)</div>
            <div className="text-[12.5px]" style={{ color: 'var(--cs-label-secondary)' }}>Huge-88, Large-50, Medium-32, Small-24, Small-20, Small-16</div>
          </div>
          <SegmentedControl
            size="sm"
            value={tone}
            onChange={(v) => setTone(v as typeof tone)}
            options={[
              { value: 'accent', label: 'Accent' },
              { value: 'primary', label: 'Primary' },
              { value: 'secondary', label: 'Secondary' },
              { value: 'oncolor', label: 'On color' },
            ]}
          />
        </div>

        <div
          className="p-6 rounded-2xl border flex flex-wrap items-end justify-around gap-6 transition-colors"
          style={{
            backgroundColor: tone === 'oncolor' ? '#004cff' : 'var(--cs-background-1)',
            borderColor: 'var(--cs-border-1)',
          }}
        >
          {circleSizes.map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-2.5">
              <svg
                width={s.px}
                height={s.px}
                viewBox="0 0 50 50"
                className="animate-spin"
                style={{ animationDuration: '900ms' }}
              >
                <circle cx="25" cy="25" r="20" fill="none" stroke={strokeColor} strokeOpacity="0.2" strokeWidth={s.stroke} />
                <path
                  d="M25 5 A20 20 0 0 1 45 25"
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={s.stroke}
                  strokeLinecap="round"
                />
              </svg>
              <span className="text-[11px] font-mono" style={{ color: tone === 'oncolor' ? 'rgba(255,255,255,0.85)' : 'var(--cs-label-secondary)' }}>
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </Card>

      {/* 2. Loading macOS + Typing + Dots */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Loading macOS (8-blade radial) */}
        <Card padding="lg" className="space-y-4" style={{ borderRadius: 'var(--cs-radius-xlarge)' }}>
          <div className="text-[15px] font-bold">Loading macOS (Large &amp; Small)</div>
          <div className="flex items-center gap-6 py-3">
            {[
              { size: 30, label: 'Large (30px)' },
              { size: 22, label: 'Small (22px)' },
            ].map((m) => (
              <div key={m.label} className="flex items-center gap-2">
                <svg width={m.size} height={m.size} viewBox="0 0 24 24" className="animate-spin" style={{ animationDuration: '1s', animationTimingFunction: 'steps(8, end)' }}>
                  {Array.from({ length: 8 }).map((_, i) => (
                    <rect
                      key={i}
                      x="11"
                      y="2"
                      width="2"
                      height="5.5"
                      rx="1"
                      fill="var(--cs-label-primary)"
                      opacity={0.2 + (i / 8) * 0.8}
                      transform={`rotate(${i * 45} 12 12)`}
                    />
                  ))}
                </svg>
                <span className="text-[12px] font-medium" style={{ color: 'var(--cs-label-secondary)' }}>Loading...</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Typing (3-dot chat indicator) */}
        <Card padding="lg" className="space-y-4" style={{ borderRadius: 'var(--cs-radius-xlarge)' }}>
          <div className="text-[15px] font-bold">Typing (3-Phase)</div>
          <div className="py-3 flex items-center gap-4">
            <div className="px-4 py-2.5 rounded-2xl inline-flex items-center gap-1.5" style={{ backgroundColor: 'var(--cs-layer-primary-1-default)' }}>
              {[0, 150, 300].map((delay) => (
                <span
                  key={delay}
                  className="h-2 w-2 rounded-full animate-bounce"
                  style={{ backgroundColor: 'var(--cs-label-secondary)', animationDelay: `${delay}ms` }}
                />
              ))}
            </div>
            <span className="text-[12px]" style={{ color: 'var(--cs-label-secondary)' }}>Chat typing bubble</span>
          </div>
        </Card>

        {/* Dots (7-Position Wave) */}
        <Card padding="lg" className="space-y-4" style={{ borderRadius: 'var(--cs-radius-xlarge)' }}>
          <div className="text-[15px] font-bold">Dots (Wave)</div>
          <div className="py-4 flex items-center gap-2">
            {[0, 120, 240, 360].map((delay) => (
              <span
                key={delay}
                className="h-2.5 w-2.5 rounded-full animate-pulse"
                style={{ backgroundColor: '#004cff', animationDelay: `${delay}ms` }}
              />
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

/* ============================================================================
   8. PAYMENT CARDS SHOWCASE — All 114 Exact Figma Payment Methods (38 × 3 Sizes)
============================================================================ */
export const PaymentCardsShowcase: React.FC = () => (
  <div className="space-y-6 w-full text-left">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="text-[14px] font-bold">
        All 114 Figma Payment Method Cards (38 Networks × Small, Medium, Large)
      </div>
      <Badge tone="blue">38 Networks</Badge>
    </div>
    <div className="rounded-2xl border p-5 overflow-hidden" style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)' }}>
      <img src="./images/figma/payment-cards.png" alt="All 114 Figma Payment Method Cards" className="w-full h-auto rounded-lg" />
    </div>
  </div>
);

/* ============================================================================
   9. STATUS SHOWCASE — All 161 Status Variants + 33 Star Rating Variants
============================================================================ */
export const StatusShowcase: React.FC = () => {
  const [starColor, setStarColor] = useState<'yellow' | 'primary' | 'accent'>('yellow');
  const [fillPct, setFillPct] = useState(70);
  const starHex = starColor === 'yellow' ? '#ffcc00' : starColor === 'accent' ? '#004cff' : 'var(--cs-label-primary)';

  const statusChips = [
    { label: 'Verified', bg: '#004cff', fg: '#fff', icon: <Check className="h-3.5 w-3.5" /> },
    { label: 'Online', bg: '#34c759', fg: '#fff', icon: null },
    { label: 'Offline', bg: '#999999', fg: '#fff', icon: null },
    { label: 'Away', bg: '#ff9500', fg: '#fff', icon: <Clock className="h-3.5 w-3.5" /> },
    { label: 'Busy', bg: '#ff3b30', fg: '#fff', icon: null },
    { label: 'Blocked', bg: '#ff3b30', fg: '#fff', icon: <Ban className="h-3.5 w-3.5" /> },
    { label: 'Do Not Disturb', bg: '#af52de', fg: '#fff', icon: <Moon className="h-3.5 w-3.5" /> },
    { label: 'Success', bg: '#2a9f47', fg: '#fff', icon: <Check className="h-3.5 w-3.5" /> },
    { label: 'Warning', bg: '#ff9500', fg: '#fff', icon: <AlertTriangle className="h-3.5 w-3.5" /> },
    { label: 'Alert', bg: '#ff3b30', fg: '#fff', icon: <AlertCircle className="h-3.5 w-3.5" /> },
    { label: 'Info', bg: '#808080', fg: '#fff', icon: <Info className="h-3.5 w-3.5" /> },
    { label: 'Help', bg: '#808080', fg: '#fff', icon: <HelpCircle className="h-3.5 w-3.5" /> },
    { label: 'Edit', bg: '#171717', fg: '#fff', icon: <Edit2 className="h-3.5 w-3.5" /> },
    { label: 'Camera', bg: '#171717', fg: '#fff', icon: <Camera className="h-3.5 w-3.5" /> },
  ];

  return (
    <div className="space-y-8 w-full text-left">
      {/* Complete Figma 161-variant Status Sheet */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-[14px] font-bold">Exact Figma Status Matrix (23 Types × 7 Sizes: 32px → 8px)</div>
          <Badge tone="blue">161 Variants</Badge>
        </div>
        <div className="rounded-2xl border p-4 overflow-hidden" style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)' }}>
          <img src="./images/figma/status-icons.png" alt="All 161 Figma Status Variants" className="w-full h-auto rounded-lg" />
        </div>
      </div>

      {/* Live Tokenized Status Chips */}
      <div className="flex flex-wrap gap-2.5">
        {statusChips.map((st) => (
          <div
            key={st.label}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[12px] font-medium"
            style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)' }}
          >
            <span className="h-5 w-5 rounded-full inline-flex items-center justify-center" style={{ backgroundColor: st.bg, color: st.fg }}>
              {st.icon}
            </span>
            <span>{st.label}</span>
          </div>
        ))}
      </div>

      {/* Figma Star Rating Component Set (3 Colors × 0%..100%) */}
      <Card padding="lg" className="space-y-4" style={{ borderRadius: 'var(--cs-radius-xlarge)' }}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[15px] font-bold">Star Rating (33 Figma Variants · 0%–100% Fill)</div>
            <div className="text-[12px]" style={{ color: 'var(--cs-label-secondary)' }}>Color = Yellow, Primary, Accent · 10% incremental fill steps</div>
          </div>
          <SegmentedControl
            size="sm"
            value={starColor}
            onChange={(v) => setStarColor(v as typeof starColor)}
            options={[
              { value: 'yellow', label: 'Yellow' },
              { value: 'primary', label: 'Primary' },
              { value: 'accent', label: 'Accent' },
            ]}
          />
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-1.5">
            {[0, 20, 40, 60, 80].map((start) => {
              const starFill = Math.max(0, Math.min(100, ((fillPct - start) / 20) * 100));
              return (
                <div key={start} className="relative h-6 w-6">
                  <Star className="h-6 w-6 opacity-20" style={{ color: starHex }} />
                  <div className="absolute inset-0 overflow-hidden" style={{ width: `${starFill}%` }}>
                    <Star className="h-6 w-6 fill-current" style={{ color: starHex }} />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex items-center gap-3 flex-1 min-w-[200px]">
            <input
              type="range"
              min={0}
              max={100}
              step={10}
              value={fillPct}
              onChange={(e) => setFillPct(Number(e.target.value))}
              className="flex-1 cursor-pointer"
            />
            <span className="text-[12.5px] font-mono font-semibold w-12 tabular-nums">{fillPct}%</span>
          </div>
        </div>
      </Card>
    </div>
  );
};
