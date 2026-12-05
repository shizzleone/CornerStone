import React from 'react';
import { Sparkles, Bell, Search, Download, Check, Layers, Settings, Shield } from 'lucide-react';
import type { ComponentDocEntry } from './types';
import { MyLogoFoundationPage } from './miscShowcases';
import {
  ColorFoundationPage,
  EffectsFoundationPage,
  GradientsFoundationPage,
} from './foundationColorEffectsGradients';
import {
  GridSpacingFoundationPage,
  MaterialFoundationPage,
  MotionFoundationPage,
  TypographyFoundationPage,
  UtilitiesFoundationPage,
} from './foundationMotionAndSystem';

export const ALL_FOUNDATION_DOCS: ComponentDocEntry[] = [
  {
    slug: 'color',
    name: 'Color',
    figmaPage: 'Color',
    category: 'Display',
    summary: 'Complete Figma Color Notes (WCAG 2.1 contrast ratios, selection criteria, principles, and usage guidelines), 168 Primitive swatches across 16 families, and 238 Light & Dark semantic Theme tokens.',
    whenToUse: 'Always reference semantic var(--cs-*) variables (background, layer, border, label, utility) so Light and Dark themes work automatically.',
    importCode: `import '@cornerstone/design-system/tokens.css';`,
    usageCode: `.surface {
  background-color: var(--cs-background-base);
  border: 1px solid var(--cs-border-1);
  color: var(--cs-label-primary);
}`,
    tokensUsed: ['--cs-background-base', '--cs-background-1', '--cs-label-primary', '--cs-button-accent-fill-default', '--cs-border-1'],
    props: [
      { name: 'data-theme', type: "'light' | 'dark'", defaultVal: "'light'", description: 'Set on <html> via setCornerstoneTheme().' },
      { name: 'Primitives', type: '168 Swatches', defaultVal: '25..1000', description: 'Neutral, Gray, Taupe, Green, Mint, Teal, Cyan, Blue, Cornerstone Blue, Indigo, Purple, Rose, Red, Orange, Yellow, Brown.' },
    ],
    Preview: () => <ColorFoundationPage />,
  },
  {
    slug: 'effects',
    name: 'Effects',
    figmaPage: 'Effects',
    category: 'Display',
    summary: 'Complete Figma Shadow Notes (7 elevation drop shadows xs–2xl with CSS, usage guidelines & best practices), Background Blur Notes (6 backdrop-filter levels 8px–256px), and Focus/Border/Tab effect styles.',
    whenToUse: 'Use xs/sm for interactive controls, md for cards, lg for popovers/dropdowns, xl/2xl for dialogs, and backdrop blurs for translucent chrome.',
    importCode: `/* Available globally via tokens.css */`,
    usageCode: `.elevated-panel {
  box-shadow: var(--cs-shadow-lg);
  backdrop-filter: blur(var(--cs-blur-sm));
}`,
    tokensUsed: ['--cs-shadow-xs', '--cs-shadow-sm', '--cs-shadow-md', '--cs-shadow-lg', '--cs-shadow-xl', '--cs-shadow-2xl', '--cs-blur-sm'],
    props: [
      { name: '--cs-shadow-*', type: 'xs | sm | md | menu | lg | xl | 2xl', defaultVal: 'none', description: 'Drop shadow elevation scale from Figma Shadow Notes.' },
      { name: '--cs-blur-*', type: 'xs (8px) .. 2xl (256px)', defaultVal: '16px', description: 'Backdrop blur radius from Figma Background Blur Notes.' },
    ],
    Preview: () => <EffectsFoundationPage />,
  },
  {
    slug: 'gradients',
    name: 'Gradients',
    figmaPage: 'Gradients',
    category: 'Display',
    summary: 'All 40 exact Figma Linear Gradients (Grade Grey through Sin City) with hex stops and one-click CSS copy, plus all 9 Figma Mesh Gradient collections (108 variants).',
    whenToUse: 'Use sparingly for hero banners, featured media covers, atmospheric cards, and promotional highlights.',
    importCode: `/* Copy exact linear or mesh gradient CSS directly from any card */`,
    usageCode: `.hero-wash {
  background: linear-gradient(135deg, #66afff, #bf75e5, #ff8983); /* Bluemix */
}`,
    tokensUsed: ['--cs-button-accent-fill-default', '--cs-utility-purple-color', '--cs-utility-teal-color', '--cs-utility-orange-color'],
    props: [
      { name: 'Linear Gradients', type: '40 Figma Presets', defaultVal: '135deg', description: 'Exact color stops extracted from Figma Linear Gradient frame.' },
      { name: 'Mesh Gradients', type: '9 Figma Collections', defaultVal: 'Multi-radial', description: 'Visian, Palltone, Blurring, Flame, Beach, Delirium, Hard-Pink, Soft-Pink, Grintone.' },
    ],
    Preview: () => <GradientsFoundationPage />,
  },
  {
    slug: 'grid-and-spacing',
    name: 'Grid & Spacing',
    figmaPage: 'Grid & Spacing',
    category: 'Layout',
    summary: 'Complete Figma 8-Point Grid System documentation, 18-step spatial scale (spacing-0 0px through spacing-17 256px), Corner Radius & Gap tokens, and interactive 12/8/4-column Responsive Layout Grid.',
    whenToUse: 'Use consistent spacing, gap, and corner radius tokens across all cards, forms, and responsive page layouts.',
    importCode: `/* Spacing & Radius CSS variables */`,
    usageCode: `.card-layout {
  padding: var(--cs-space-xlarge);
  gap: var(--cs-space-medium);
  border-radius: var(--cs-radius-large);
}`,
    tokensUsed: ['--cs-space-small', '--cs-space-medium', '--cs-space-large', '--cs-space-xlarge', '--cs-radius-large'],
    props: [
      { name: 'Spacing Scale', type: 'spacing-0 (0px) .. spacing-17 (256px)', defaultVal: '8pt grid', description: '18-step spatial increment scale.' },
      { name: 'Responsive Grids', type: '1232px / 834px / 390px', defaultVal: '12 / 8 / 4 col', description: 'Desktop, Tablet, and Mobile layout grids.' },
    ],
    Preview: () => <GridSpacingFoundationPage />,
  },
  {
    slug: 'icons',
    name: 'Icons',
    figmaPage: 'Icons',
    category: 'Display',
    summary: 'Crisp 1.5–2px stroke vector iconography powered by Lucide React, inheriting currentColor from Cornerstone label tokens.',
    whenToUse: 'Use 14–16px icons inside buttons, inputs, and navigation items; 20–24px inside feature tiles.',
    importCode: `import { Sparkles, Bell, Search, Download } from 'lucide-react';`,
    usageCode: `<Search className="h-4 w-4" style={{ color: 'var(--cs-label-secondary)' }} />`,
    tokensUsed: ['--cs-icon-primary', '--cs-label-secondary', '--cs-label-accent'],
    props: [{ name: 'size / className', type: 'h-4 w-4 (16px)', defaultVal: '16px', description: 'Standard UI icon sizing.' }],
    Preview: () => (
      <div className="flex flex-wrap gap-4">
        {[Sparkles, Bell, Search, Download, Check, Layers, Settings, Shield].map((Icon, i) => (
          <span key={i} className="h-11 w-11 rounded-xl border flex items-center justify-center" style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)' }}>
            <Icon className="h-5 w-5" />
          </span>
        ))}
      </div>
    ),
  },
  {
    slug: 'material',
    name: 'Material',
    figmaPage: 'Material',
    category: 'Display',
    summary: 'Five Figma translucent glass material tiers (Ultra Thin, Thin, Regular, Thick, Chrome) across Light and Dark modes.',
    whenToUse: 'Use for sticky headers, floating toolbars, frosted cards, and dimming overlays.',
    importCode: `/* Backdrop blur + translucent surface tokens */`,
    usageCode: `.glass-surface {
  background: rgba(255, 255, 255, 0.68);
  backdrop-filter: blur(var(--cs-blur-sm));
  border: 1px solid rgba(255, 255, 255, 0.55);
}`,
    tokensUsed: ['--cs-blur-xs', '--cs-blur-sm', '--cs-blur-md', '--cs-field-2'],
    props: [{ name: 'Material Tiers', type: 'Ultra Thin | Thin | Regular | Thick | Chrome', defaultVal: 'Regular', description: 'Translucent vibrancy & blur tiers.' }],
    Preview: () => <MaterialFoundationPage />,
  },
  {
    slug: 'motion',
    name: 'Motion',
    figmaPage: 'Motion',
    category: 'Display',
    summary: 'Complete Figma Easing Graphs catalog (credited to easing.dev — Alex & Lochie): all 28 Cubic-Bezier curves and 10 Physics Spring presets with SVG curve graphs, parameters, CSS snippets, and live animated previews.',
    whenToUse: 'Use Quick Out / Snappy Out for crisp UI transitions, Swift / Snap springs for tactile micro-interactions, and In Out curves for smooth state choreography.',
    importCode: `/* Copy any cubic-bezier or spring timing directly from the Easing Graphs below */`,
    usageCode: `.tactile-transition {
  transition-timing-function: cubic-bezier(0.19, 1.00, 0.22, 1.00); /* Snappy Out */
  transition-duration: 240ms;
}`,
    tokensUsed: ['--cs-transition-fast', '--cs-transition-base', '--cs-transition-slow'],
    props: [
      { name: 'Cubic-Bezier Curves', type: '28 Easing Graphs', defaultVal: 'x1, y1, x2, y2', description: 'Anticipate, Quick Out, Overshoot Out, Swift Out, Snappy Out, Quad/Cubic/Quart/Quint/Expo/Circ, In/Out/Linear.' },
      { name: 'Physics Springs', type: '10 Spring Presets', defaultVal: 'Mass / Stiffness / Damping', description: 'Bouyant, Elegant, Bob, Fling, Swift, Float, Slow, Snap, Stern, Boingoingoing.' },
    ],
    Preview: () => <MotionFoundationPage />,
  },
  {
    slug: 'my-logo',
    name: 'My Logo',
    figmaPage: 'My Logo',
    category: 'Display',
    summary: 'Exact Cornerstone vector logo extracted from Figma across all 7 official scale lockups (16px, 20px, 24px, 30px, 40px, 60px, 80px) on Light, Dark, and Brand Blue surfaces.',
    whenToUse: 'Use consistently across application headers, sidebars, documentation covers, and favicons.',
    importCode: `import { CornerstoneExactLogo } from '@cornerstone/design-system';`,
    usageCode: `<CornerstoneExactLogo height={40} />`,
    tokensUsed: ['--cs-label-primary', '--cs-label-white', '--cs-button-accent-fill-default'],
    props: [
      { name: 'height', type: '16 | 20 | 24 | 30 | 40 | 60 | 80', defaultVal: '40', description: 'Matches all 7 Figma Logo scale sizes.' },
      { name: 'color', type: 'string', defaultVal: "'currentColor'", description: 'Logo fill color.' },
    ],
    Preview: () => <MyLogoFoundationPage />,
  },
  {
    slug: 'typography',
    name: 'Typography',
    figmaPage: 'Typography',
    category: 'Display',
    summary: 'Modular type scale across 15 styles (Display 1 to Note) in Regular & Bold, powered by --cs-font-sans and the live 10-font switcher.',
    whenToUse: 'Apply .cs-type-* utility classes for headings, titles, body copy, and captions to maintain exact Figma rhythm.',
    importCode: `/* Typography utility classes in tokens.css */`,
    usageCode: `<h1 className="cs-type-h1">Business overview</h1>
<p className="cs-type-body-s">Track your revenue and customers.</p>`,
    tokensUsed: ['--cs-font-sans', '--cs-font-mono'],
    props: [
      { name: 'Typeface', type: 'Variable Sans', defaultVal: 'Inter (10 live options)', description: 'Primary sans-serif font token (--cs-font-sans).' },
      { name: '.cs-type-*', type: 'display-1..3, h1..3, title-1..3, body-l/m/s, caption, subheadline, note', defaultVal: 'body-m', description: '15 exact Figma text styles.' },
    ],
    Preview: () => <TypographyFoundationPage />,
  },
  {
    slug: 'utilities',
    name: 'Utilities',
    figmaPage: 'Utilities',
    category: 'Display',
    summary: 'Complete Figma Utilities catalog: Divider variants (Default, Strong, Accent, Colored), Section Dividers (Base, Light, Gray, Dark), Slot placeholders, Doc annotations, Spacers, and semantic focus rings.',
    whenToUse: 'Use structural dividers, section bands, and .cs-focusable helpers to keep layout rhythm and accessibility consistent.',
    importCode: `/* Utility classes & semantic tones in tokens.css */`,
    usageCode: `<button className="cs-focusable">Accessible focus ring</button>`,
    tokensUsed: ['--cs-focus-ring', '--cs-border-1', '--cs-border-3', '--cs-button-accent-fill-default'],
    props: [{ name: '.cs-focusable', type: 'CSS class', defaultVal: '2px accent ring', description: 'Applies :focus-visible ring.' }],
    Preview: () => <UtilitiesFoundationPage />,
  },
];
