import React from 'react';
import { AppStoreBadge, Avatar, AvatarGroup } from '../../misc';
import type { ComponentDocEntry } from './types';
import {
  FlagsShowcase,
  LoadingShowcase,
  StatusShowcase,
} from './miscShowcases';

export const ALL_MISC_DOCS: ComponentDocEntry[] = [
  {
    slug: 'app-store-badge',
    name: 'App Store Badge',
    figmaPage: 'App Store Badge',
    category: 'Display',
    summary: 'Download badges for Apple App Store and Google Play using Cornerstone inverse surface tokens.',
    whenToUse: 'Use in landing page hero sections, footers, and mobile app promotion banners.',
    importCode: `import { AppStoreBadge } from '@cornerstone/design-system';`,
    usageCode: `import { AppStoreBadge } from '@cornerstone/design-system';

export function StoreLinks() {
  return (
    <div className="flex gap-3">
      <AppStoreBadge store="apple" />
      <AppStoreBadge store="google" />
    </div>
  );
}`,
    tokensUsed: ['--cs-background-primary', '--cs-label-inverse', '--cs-radius-small'],
    props: [{ name: 'store', type: "'apple' | 'google'", defaultVal: "'apple'", description: 'Target store badge.' }],
    Preview: () => (
      <div className="flex flex-wrap gap-3">
        <AppStoreBadge store="apple" />
        <AppStoreBadge store="google" />
      </div>
    ),
  },
  {
    slug: 'avatar',
    name: 'Avatar',
    figmaPage: 'Avatar',
    category: 'Display',
    summary: 'Circular user avatar with initials fallback, presence status dot, and stacked AvatarGroup.',
    whenToUse: 'Use in comments, team lists, sidebar footers, and activity logs.',
    importCode: `import { Avatar, AvatarGroup } from '@cornerstone/design-system';`,
    usageCode: `import { Avatar, AvatarGroup } from '@cornerstone/design-system';

export function TeamAvatars() {
  return (
    <div className="flex items-center gap-4">
      <Avatar name="Daniel Johnson" size="md" status="online" />
      <AvatarGroup names={['Daniel Johnson', 'Maya Lin', 'Alex Rivera', 'Sam Chen', 'Taylor Park']} />
    </div>
  );
}`,
    tokensUsed: ['--cs-layer-accent-1-default', '--cs-label-accent', '--cs-utility-green-color'],
    props: [
      { name: 'name', type: 'string', defaultVal: 'required', description: 'User name (used for alt text and initials).' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", defaultVal: "'md'", description: 'Avatar diameter.' },
      { name: 'status', type: "'online' | 'away' | 'busy' | 'offline'", defaultVal: 'undefined', description: 'Presence dot.' },
    ],
    Preview: () => (
      <div className="flex flex-wrap items-center gap-4">
        <Avatar name="Daniel Johnson" src="./images/avatar-daniel.jpg" size="sm" status="online" />
        <Avatar name="Maya Lin" src="./images/avatar-maya.jpg" size="md" status="away" />
        <Avatar name="Alex Rivera" src="./images/avatar-alex.jpg" size="lg" status="busy" />
        <AvatarGroup names={['Daniel Johnson', 'Maya Lin', 'Alex Rivera', 'Sam Chen', 'Taylor Park']} />
      </div>
    ),
  },
  {
    slug: 'flags',
    name: 'Flags',
    figmaPage: 'Flags',
    category: 'Display',
    summary: 'All 796 exact Figma Country Flag Icons (199 countries × Size 15 & 24 × Round On/Off).',
    whenToUse: 'Use in locale switchers, phone number inputs, shipping forms, and regional analytics.',
    importCode: `import { FlagBadge } from '@cornerstone/design-system';`,
    usageCode: `<FlagBadge emoji="🇺🇸" country="United States" code="US" />`,
    tokensUsed: ['--cs-background-base', '--cs-border-1', '--cs-radius-small'],
    props: [{ name: 'Variants', type: '796 Flag Icons (199 Countries)', defaultVal: 'Size=15/24', description: 'Round & Rectangular flag icons from Figma.' }],
    Preview: () => <FlagsShowcase />,
  },
  {
    slug: 'loading',
    name: 'Loading',
    figmaPage: 'Loading',
    category: 'Feedback',
    summary: 'All 4 exact Figma Loading families animated live: Loading / Circle (6 sizes Huge-88 to Small-16 × 4 styles), Loading macOS (Large & Small 8-blade), Typing (3-phase), and Dots.',
    whenToUse: 'Use while fetching async data, streaming AI responses, or loading page regions.',
    importCode: `import { Loading } from '@cornerstone/design-system';`,
    usageCode: `<Loading variant="spinner" />`,
    tokensUsed: ['--cs-button-accent-fill-default', '--cs-label-primary', '--cs-label-secondary'],
    props: [
      { name: 'Circle Sizes', type: 'Huge-88 | Large-50 | Medium-32 | Small-24/20/16', defaultVal: 'Medium-32', description: 'Exact Figma circle spinner sizes.' },
      { name: 'Types', type: 'Circle | macOS | Typing | Dots', defaultVal: 'Circle', description: 'All 4 Figma Loading component sets.' },
    ],
    Preview: () => <LoadingShowcase />,
  },
  {
    slug: 'status',
    name: 'Status',
    figmaPage: 'Status',
    category: 'Feedback',
    summary: 'All 161 exact Figma Status variants (23 types: Verified, Online, Offline, Away, Busy, Blocked, Success, Warning, Alert, Info, Edit, Camera, Loading × 7 sizes 32px–8px) plus all 33 Star Rating variants (0%–100%).',
    whenToUse: 'Use on avatars, profile badges, system health indicators, and interactive review ratings.',
    importCode: `import { StatusIndicator } from '@cornerstone/design-system';`,
    usageCode: `<StatusIndicator status="online" label="All systems operational" />`,
    tokensUsed: ['--cs-utility-green-color', '--cs-utility-orange-color', '--cs-utility-red-color', '--cs-button-accent-fill-default'],
    props: [
      { name: 'Status Matrix', type: '23 Types × 7 Sizes (32px..8px)', defaultVal: '161 Variants', description: 'Complete Figma Status component set.' },
      { name: 'Star Ratings', type: 'Yellow | Primary | Accent × 0%..100%', defaultVal: '33 Variants', description: 'Interactive 10%-step star fill component.' },
    ],
    Preview: () => <StatusShowcase />,
  },
];
