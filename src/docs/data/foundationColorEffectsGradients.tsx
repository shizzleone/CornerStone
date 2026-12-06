import React, { useMemo, useState } from 'react';
import { Check, Copy, Search } from 'lucide-react';
import { Badge, Card, SegmentedControl } from '../../components';
import { tokens } from '../../tokens';

/* ============================================================================
   Shared Copy Helper
============================================================================ */
function useCopyToast() {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = (text: string, label?: string) => {
    navigator.clipboard?.writeText(text);
    setCopied(label ?? text);
    window.setTimeout(() => setCopied(null), 1800);
  };
  return { copied, copy };
}

/* ============================================================================
   1. COLOR PAGE — Exact Figma Color Notes, Contrast Ratios & Full Primitives
============================================================================ */
const PRIMARY_500_SWATCHES = [
  { name: 'White', step: '0', hex: '#FFFFFF', contrast: 'AAA 21:1' },
  { name: 'Black', step: '0', hex: '#000000', contrast: 'AAA 21:1' },
  { name: 'Gray', step: '500', hex: '#808080', contrast: 'AA 6.4:1' },
  { name: 'Green', step: '500', hex: '#34C759', contrast: 'AA 5.1:1' },
  { name: 'Mint', step: '500', hex: '#00C7BE', contrast: 'AA 4.9:1' },
  { name: 'Teal', step: '500', hex: '#30B0C7', contrast: 'AA 5.2:1' },
  { name: 'Cyan', step: '500', hex: '#32ADE6', contrast: 'AA 5.0:1' },
  { name: 'Blue', step: '500', hex: '#007AFF', contrast: 'AA 4.6:1' },
  { name: 'Cornerstone Blue', step: '500', hex: '#004CFF', contrast: 'AA 6.2:1' },
  { name: 'Indigo', step: '500', hex: '#5856D6', contrast: 'AA 5.8:1' },
  { name: 'Purple', step: '500', hex: '#AF52DE', contrast: 'AA 4.7:1' },
  { name: 'Rose', step: '500', hex: '#FF2D55', contrast: 'AA 4.5:1' },
  { name: 'Red', step: '500', hex: '#FF3B30', contrast: 'AA 4.6:1' },
  { name: 'Orange', step: '500', hex: '#FF9500', contrast: 'AA 4.8:1' },
  { name: 'Yellow', step: '500', hex: '#FFCC00', contrast: 'AAA 13.8:1' },
  { name: 'Brown', step: '500', hex: '#A2845E', contrast: 'AA 4.5:1' },
];

const FAMILY_DESCRIPTIONS: Record<string, string> = {
  base: 'Essential for creating a clean and balanced look, neutral colors serve as the foundation of your design. Ideal for backgrounds, text, and elements that need to be subtle yet visible.',
  gray: 'Shades of gray provide depth and sophistication. Perfect for secondary text, borders, and subtle backgrounds.',
  taupe: 'A neutral, earthy shade that provides a warm, grounded feeling. Ideal for backgrounds and to create a sense of stability.',
  green: 'Symbolizing growth and harmony, green adds a refreshing touch. Use for success messages, highlights, and positive indicators.',
  mint: 'Fresh and crisp, mint complements green for calm status accents, badges, and subtle telemetry highlights.',
  teal: 'Balanced and modern, teal bridges blue and green for analytical accents, tags, and data series.',
  cyan: 'Bright and energetic, cyan works well for informational highlights, links, and active indicators.',
  blue: 'Trustworthy and crisp, blue anchors interactive states, charts, and informational alerts.',
  csblue: 'Signature Cornerstone electric blue (#004CFF) — the primary brand accent for high-priority CTAs and focus states.',
  indigo: 'Deep and expressive, indigo elevates brand moments, charts, and premium feature badges.',
  purple: 'Creative and distinctive, purple highlights AI features, editorial accents, and secondary visual series.',
  rose: 'Vibrant and expressive, rose adds emphasis to promotional highlights, reactions, and energetic UI moments.',
  red: 'High-visibility semantic red reserved for destructive actions, validation errors, and critical alerts.',
  orange: 'Warm and attention-grabbing, orange communicates warnings, pending states, and high-energy accents.',
  yellow: 'Luminous and unmistakable, yellow signals cautions, ratings, and highlighted callouts.',
  brown: 'Warm organic earth tones ideal for secondary editorial tags and grounded neutral accents.',
};

function isLightHex(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length < 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.62;
}

function estimateWcag(hex: string): string {
  const clean = hex.replace('#', '');
  if (clean.length < 6) return 'AA';
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  const L = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  const vsWhite = (1.05) / (L + 0.05);
  const vsBlack = (L + 0.05) / 0.05;
  const best = Math.max(vsWhite, vsBlack);
  const grade = best >= 7 ? 'AAA' : 'AA';
  return `${grade} ${best.toFixed(1)}:1`;
}

const FIGMA_PRIMITIVE_RAMPS: Record<string, Array<{ step: string; hex: string }>> = {
  base: [
    { step: 'White 0', hex: '#FFFFFF' },
    { step: 'Black 0', hex: '#000000' },
  ],
  gray: [
    { step: '25', hex: '#FAFAFA' },
    { step: '50', hex: '#F2F2F2' },
    { step: '100', hex: '#E5E5E5' },
    { step: '200', hex: '#CCCCCC' },
    { step: '300', hex: '#B2B2B2' },
    { step: '400', hex: '#999999' },
    { step: '500', hex: '#808080' },
    { step: '600', hex: '#666666' },
    { step: '700', hex: '#4D4D4D' },
    { step: '800', hex: '#2E2D2D' },
    { step: '900', hex: '#111111' },
    { step: '950', hex: '#0D0D0D' },
    { step: '1000', hex: '#060606' },
  ],
  taupe: [
    { step: '25', hex: '#F2F1F0' },
    { step: '50', hex: '#E4E3E1' },
    { step: '100', hex: '#C9C6C4' },
    { step: '200', hex: '#AFAAA6' },
    { step: '400', hex: '#8F8984' },
    { step: '600', hex: '#66615C' },
    { step: '800', hex: '#3D3A37' },
  ],
  csblue: [
    { step: '50', hex: '#E5EDFF' },
    { step: '100', hex: '#B8CEFF' },
    { step: '200', hex: '#8AAEFF' },
    { step: '400', hex: '#3370FF' },
    { step: '500', hex: '#004CFF' },
    { step: '600', hex: '#003DCC' },
    { step: '800', hex: '#002680' },
  ],
  blue: [
    { step: '50', hex: '#E5F2FF' },
    { step: '100', hex: '#99CAFF' },
    { step: '300', hex: '#66AFFF' },
    { step: '400', hex: '#3395FF' },
    { step: '500', hex: '#007AFF' },
    { step: '700', hex: '#0062CC' },
    { step: '900', hex: '#003166' },
  ],
  green: [
    { step: '25', hex: '#EBF9EE' },
    { step: '50', hex: '#D6F4DE' },
    { step: '200', hex: '#AEE9BD' },
    { step: '500', hex: '#34C759' },
    { step: '600', hex: '#2A9F47' },
    { step: '700', hex: '#1F7735' },
    { step: '900', hex: '#0C2618' },
  ],
  teal: [
    { step: '50', hex: '#EAF7F9' },
    { step: '100', hex: '#D6EFF4' },
    { step: '300', hex: '#83D0DD' },
    { step: '500', hex: '#30B0C7' },
    { step: '600', hex: '#268D9F' },
    { step: '900', hex: '#122327' },
  ],
  purple: [
    { step: '50', hex: '#F5EAFA' },
    { step: '100', hex: '#DFBAF2' },
    { step: '300', hex: '#CF97EB' },
    { step: '400', hex: '#BF75E5' },
    { step: '500', hex: '#AF52DE' },
    { step: '600', hex: '#8C42B2' },
    { step: '700', hex: '#693185' },
    { step: '800', hex: '#462159' },
  ],
  rose: [
    { step: '50', hex: '#FFEAEE' },
    { step: '200', hex: '#FFABBB' },
    { step: '300', hex: '#FF8199' },
    { step: '400', hex: '#FF5777' },
    { step: '500', hex: '#FF2D55' },
    { step: '600', hex: '#CC2444' },
    { step: '800', hex: '#661222' },
  ],
  red: [
    { step: '50', hex: '#FFEBEA' },
    { step: '200', hex: '#FF8983' },
    { step: '400', hex: '#FF6259' },
    { step: '500', hex: '#FF3B30' },
    { step: '600', hex: '#CC2F26' },
    { step: '700', hex: '#99231D' },
    { step: '900', hex: '#330C0A' },
  ],
  orange: [
    { step: '50', hex: '#FFF4E5' },
    { step: '400', hex: '#FFA01A' },
    { step: '500', hex: '#FF9500' },
    { step: '600', hex: '#E58600' },
    { step: '700', hex: '#995900' },
    { step: '800', hex: '#663C00' },
    { step: '900', hex: '#331E00' },
  ],
  yellow: [
    { step: '50', hex: '#FFFAE5' },
    { step: '400', hex: '#FFD11A' },
    { step: '500', hex: '#FFCC00' },
    { step: '600', hex: '#E5B800' },
  ],
};

export const ColorFoundationPage: React.FC = () => {
  const { copied, copy } = useCopyToast();
  const [query, setQuery] = useState('');
  const [section, setSection] = useState<'all' | 'notes' | 'primitives' | 'semantic'>('all');

  const primitiveFamilies = useMemo(() => {
    return Object.entries(FIGMA_PRIMITIVE_RAMPS)
      .map(([fam, items]) => [fam, items.map((it) => ({ key: `${fam}-${it.step}`, ...it }))] as const)
      .filter(([fam, items]) => {
        if (!query.trim()) return true;
        const q = query.toLowerCase();
        return fam.includes(q) || items.some((i) => i.key.toLowerCase().includes(q) || i.hex.toLowerCase().includes(q));
      });
  }, [query]);

  const totalPrimitives = useMemo(
    () => Object.values(FIGMA_PRIMITIVE_RAMPS).reduce((acc, arr) => acc + arr.length, 0),
    []
  );

  const semanticEntries = useMemo(() => {
    return Object.entries(tokens.theme.light)
      .filter(([, v]) => typeof v === 'string' && v.startsWith('#'))
      .filter(([k, v]) => !query.trim() || k.toLowerCase().includes(query.toLowerCase()) || String(v).toLowerCase().includes(query.toLowerCase()))
      .slice(0, 48);
  }, [query]);

  return (
    <div className="space-y-12 w-full text-left">
      {/* Top filter & copy toast */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <SegmentedControl
          size="sm"
          value={section}
          onChange={(v) => setSection(v as 'all' | 'notes' | 'primitives' | 'semantic')}
          options={[
            { value: 'all', label: 'All Color Docs' },
            { value: 'notes', label: 'Color Notes' },
            { value: 'primitives', label: 'Primitive Ramps' },
            { value: 'semantic', label: 'Semantic Tokens' },
          ]}
        />
        <div className="flex items-center gap-3">
          {copied && (
            <span className="cs-animate-pop inline-flex items-center gap-1.5 text-[12px] font-medium px-3 py-1 rounded-full" style={{ backgroundColor: 'var(--cs-utility-green-background)', color: 'var(--cs-utility-green-label)' }}>
              <Check className="h-3.5 w-3.5" /> Copied {copied}
            </span>
          )}
          <div className="relative">
            <Search className="h-3.5 w-3.5 absolute left-3 top-1/2 -translate-y-1/2 opacity-50" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter colors or hex..."
              className="h-9 pl-8 pr-3 text-[12.5px] rounded-full border outline-none"
              style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)', color: 'var(--cs-label-primary)' }}
            />
          </div>
        </div>
      </div>

      {/* SECTION 1: FIGMA COLOR NOTES */}
      {(section === 'all' || section === 'notes') && (
        <div className="space-y-8">
          <Card padding="lg" className="space-y-6" style={{ borderRadius: 'var(--cs-radius-xlarge)' }}>
            <div className="space-y-2 max-w-3xl">
              <Badge tone="blue">Figma Color Notes</Badge>
              <h3 className="text-[28px] font-bold tracking-tight" style={{ color: 'var(--cs-label-primary)' }}>
                Cornerstone Design System Color Palette
              </h3>
              <p className="text-[14px] leading-relaxed" style={{ color: 'var(--cs-label-secondary)' }}>
                Our design system features a thoughtfully curated set of color styles, providing an ideal foundation for any brand or project. Color contrast is essential for ensuring legible text, and we prioritize accessibility in our color system by incorporating the latest WCAG 2.1 contrast ratios across both Light and Dark modes.
              </p>
            </div>

            {/* Overview + Selection Criteria */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4 border-t" style={{ borderColor: 'var(--cs-border-1)' }}>
              <div className="space-y-2.5">
                <h4 className="text-[18px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>Overview</h4>
                <p className="text-[13.5px] leading-relaxed" style={{ color: 'var(--cs-label-secondary)' }}>
                  The Cornerstone Design System color palette is a thoughtfully designed collection of colors aimed at providing flexibility, accessibility, and a unified visual identity. This palette includes a balanced mix of neutral tones, vibrant accents, and unique brand colors to meet diverse design requirements.
                </p>
              </div>
              <div className="space-y-3">
                <h4 className="text-[18px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>Color Selection Criteria</h4>
                <div className="space-y-2.5">
                  {[
                    { title: 'Visual Harmony', desc: 'We selected colors that work well together to create a balanced and aesthetically pleasing interface.' },
                    { title: 'Contrast & Accessibility', desc: 'Ensuring sufficient contrast ratios for readability and usability was a primary consideration, adhering to WCAG 2.1 AA/AAA guidelines.' },
                    { title: 'Versatility', desc: 'Each color is versatile enough to be used in different contexts — from backgrounds and layers to interactive accents and notifications.' },
                  ].map((c) => (
                    <div key={c.title} className="p-3 rounded-xl border" style={{ backgroundColor: 'var(--cs-background-1)', borderColor: 'var(--cs-border-1)' }}>
                      <div className="text-[13px] font-semibold" style={{ color: 'var(--cs-label-primary)' }}>{c.title}</div>
                      <div className="text-[12.5px] mt-0.5 leading-relaxed" style={{ color: 'var(--cs-label-secondary)' }}>{c.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Primary 500 Summary Strip from Figma Color Notes */}
            <div className="space-y-3 pt-4 border-t" style={{ borderColor: 'var(--cs-border-1)' }}>
              <h4 className="text-[18px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>Primary Colors (500 Base Anchors)</h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
                {PRIMARY_500_SWATCHES.map((s) => {
                  const light = isLightHex(s.hex);
                  return (
                    <button
                      key={s.name}
                      type="button"
                      onClick={() => copy(s.hex, `${s.name} (${s.hex})`)}
                      className="group text-left rounded-xl overflow-hidden border cursor-pointer transition-transform hover:-translate-y-0.5"
                      style={{ borderColor: 'var(--cs-border-1)', backgroundColor: 'var(--cs-background-base)' }}
                    >
                      <div
                        className="h-16 p-2 flex flex-col justify-between"
                        style={{ backgroundColor: s.hex, color: light ? '#171717' : '#ffffff' }}
                      >
                        <span className="text-[9.5px] font-semibold opacity-80">{s.contrast}</span>
                        <span className="text-[10px] font-mono opacity-85">{s.step}</span>
                      </div>
                      <div className="p-2">
                        <div className="text-[11.5px] font-semibold truncate" style={{ color: 'var(--cs-label-primary)' }}>{s.name}</div>
                        <div className="text-[10.5px] font-mono" style={{ color: 'var(--cs-label-secondary)' }}>{s.hex}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Accessibility, Principles, Usage & Conclusion */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t" style={{ borderColor: 'var(--cs-border-1)' }}>
              <div className="space-y-4">
                <div>
                  <h4 className="text-[16px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>Accessibility</h4>
                  <p className="text-[13px] leading-relaxed mt-1" style={{ color: 'var(--cs-label-secondary)' }}>
                    Ensuring accessibility in design is paramount to creating inclusive digital experiences. Our color palette is crafted with accessibility at its core, adhering to WCAG guidelines to provide sufficient contrast between text and backgrounds for users with visual impairments or color vision deficiencies.
                  </p>
                </div>
                <div>
                  <h4 className="text-[16px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>Color Principles</h4>
                  <p className="text-[13px] leading-relaxed mt-1" style={{ color: 'var(--cs-label-secondary)' }}>
                    Our color principles are grounded in consistency, contrast, and usability. Consistency ensures colors are used uniformly across the system, reinforcing brand identity and creating a cohesive visual language.
                  </p>
                </div>
                <div>
                  <h4 className="text-[16px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>Conclusion</h4>
                  <p className="text-[13px] leading-relaxed mt-1" style={{ color: 'var(--cs-label-secondary)' }}>
                    These colors can be combined to create gradients, shades, and tints, providing a wide range of design possibilities while keeping the brand&apos;s visual identity strong and recognizable across all touchpoints.
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <h4 className="text-[16px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>Usage Guidelines</h4>
                {[
                  { label: 'Backgrounds & Surfaces', text: 'Neutral colors like White, Black, and Gray shades provide clean, professional surfaces.' },
                  { label: 'Layering', text: 'Combine neutral backgrounds with surface layers and accent layers to establish clear elevation depth.' },
                  { label: 'Accents & Highlights', text: 'Use Cornerstone Blue (#004CFF) and semantic hues sparingly to guide focus to primary actions.' },
                  { label: 'Text and Icons', text: 'Always map text and icons to semantic label tokens (--cs-label-primary / secondary / tertiary).' },
                  { label: 'Notifications', text: 'Use Green (Success), Blue (Info), Orange (Warning), and Red (Alert/Error) consistently.' },
                ].map((u) => (
                  <div key={u.label} className="p-3 rounded-xl border" style={{ backgroundColor: 'var(--cs-background-1)', borderColor: 'var(--cs-border-1)' }}>
                    <div className="text-[12.5px] font-semibold" style={{ color: 'var(--cs-label-primary)' }}>{u.label}</div>
                    <div className="text-[12px] mt-0.5" style={{ color: 'var(--cs-label-secondary)' }}>{u.text}</div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* SECTION 2: FULL PRIMITIVE COLOR RAMPS WITH WCAG BADGES */}
      {(section === 'all' || section === 'primitives') && (
        <div className="space-y-8">
          <div className="space-y-1">
            <h3 className="text-[24px] font-bold tracking-tight" style={{ color: 'var(--cs-label-primary)' }}>
              Primitive Color Ramps ({totalPrimitives} Swatches)
            </h3>
            <p className="text-[13.5px]" style={{ color: 'var(--cs-label-secondary)' }}>
              Click any swatch card to copy its hex value. Each card displays its WCAG contrast ratio, shade step, and hex code matching Figma.
            </p>
          </div>

          <div className="space-y-10">
            {primitiveFamilies.map(([family, items]) => (
              <div key={family} className="space-y-3">
                <div className="space-y-1">
                  <h4 className="text-[18px] font-bold capitalize" style={{ color: 'var(--cs-label-primary)' }}>
                    {family === 'csblue' ? 'Cornerstone Blue' : family}
                  </h4>
                  {FAMILY_DESCRIPTIONS[family] && (
                    <p className="text-[13px] max-w-2xl" style={{ color: 'var(--cs-label-secondary)' }}>
                      {FAMILY_DESCRIPTIONS[family]}
                    </p>
                  )}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 gap-3">
                  {items.map((sw) => {
                    const light = isLightHex(sw.hex);
                    return (
                      <button
                        key={sw.key}
                        type="button"
                        onClick={() => copy(sw.hex, `${sw.key} (${sw.hex})`)}
                        className="group text-left rounded-xl overflow-hidden border cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-md"
                        style={{ borderColor: 'var(--cs-border-1)', backgroundColor: 'var(--cs-background-base)' }}
                      >
                        <div
                          className="h-20 p-2.5 flex flex-col justify-between"
                          style={{ backgroundColor: sw.hex, color: light ? '#171717' : '#ffffff' }}
                        >
                          <span className="text-[10px] font-semibold opacity-80">{estimateWcag(sw.hex)}</span>
                          <span className="text-[12px] font-bold opacity-95">{sw.step}</span>
                        </div>
                        <div className="p-2.5 flex items-center justify-between gap-1">
                          <code className="text-[11px] font-mono" style={{ color: 'var(--cs-label-primary)' }}>
                            {sw.hex.toUpperCase()}
                          </code>
                          <Copy className="h-3 w-3 opacity-0 group-hover:opacity-60 transition-opacity shrink-0" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 3: SEMANTIC THEME TOKENS (LIGHT + DARK PAIRS) */}
      {(section === 'all' || section === 'semantic') && (
        <div className="space-y-4">
          <div className="space-y-1">
            <h3 className="text-[24px] font-bold tracking-tight" style={{ color: 'var(--cs-label-primary)' }}>
              Semantic Theme Variables (Light &amp; Dark Modes)
            </h3>
            <p className="text-[13.5px]" style={{ color: 'var(--cs-label-secondary)' }}>
              Always use semantic CSS custom properties (`var(--cs-*)`) in components so Light and Dark themes switch automatically.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {semanticEntries.map(([name, lightHex]) => {
              const darkHex = (tokens.theme.dark as unknown as Record<string, string>)[name] ?? String(lightHex);
              const cssVar = `--cs-${name}`;
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => copy(`var(${cssVar})`, cssVar)}
                  className="p-3 rounded-xl border flex items-center justify-between gap-3 text-left cursor-pointer transition-colors hover:bg-[var(--cs-layer-primary-1-default)]"
                  style={{ borderColor: 'var(--cs-border-1)', backgroundColor: 'var(--cs-background-base)' }}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="flex -space-x-1.5 shrink-0">
                      <span className="h-7 w-7 rounded-full border" title={`Light: ${lightHex}`} style={{ backgroundColor: String(lightHex), borderColor: 'var(--cs-border-2)' }} />
                      <span className="h-7 w-7 rounded-full border" title={`Dark: ${darkHex}`} style={{ backgroundColor: String(darkHex), borderColor: 'var(--cs-border-2)' }} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[12px] font-semibold truncate" style={{ color: 'var(--cs-label-primary)' }}>{name}</div>
                      <code className="text-[10.5px] font-mono block truncate" style={{ color: 'var(--cs-label-secondary)' }}>{cssVar}</code>
                    </div>
                  </div>
                  <Copy className="h-3.5 w-3.5 opacity-45 shrink-0" />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   2. EFFECTS PAGE — Spacious Figma Shadow Notes, Background Blur & Borders
============================================================================ */
const SHADOW_SPECS = [
  {
    name: 'Shadows/xs',
    token: '--cs-shadow-xs',
    css: 'box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.05);',
    usage: 'Subtle elevation effects, such as on small buttons, chips, or icon controls.',
  },
  {
    name: 'Shadows/sm',
    token: '--cs-shadow-sm',
    css: 'box-shadow: 0px 1px 3px 0px rgba(0, 0, 0, 0.10), 0px 1px 2px 0px rgba(0, 0, 0, 0.06);',
    usage: 'Slightly more prominent elements like secondary buttons, cards, or input fields.',
  },
  {
    name: 'Shadows/md',
    token: '--cs-shadow-md',
    css: 'box-shadow: 0px 4px 8px -2px rgba(0, 0, 0, 0.10), 0px 2px 4px -2px rgba(0, 0, 0, 0.06);',
    usage: 'Primary cards, hovered tiles, and elevated interactive surfaces.',
  },
  {
    name: 'Shadows/Menu',
    token: '--cs-shadow-menu',
    css: 'box-shadow: 0px 2px 6px 0px rgba(0, 0, 0, 0.30);',
    usage: 'Crisp high-contrast floating menus and contextual toolbars.',
  },
  {
    name: 'Shadows/lg',
    token: '--cs-shadow-lg',
    css: 'box-shadow: 0px 12px 16px -4px rgba(0, 0, 0, 0.12), 0px 4px 6px -2px rgba(0, 0, 0, 0.03);',
    usage: 'Dropdowns, popovers, notifications, and floating pickers.',
  },
  {
    name: 'Shadows/xl',
    token: '--cs-shadow-xl',
    css: 'box-shadow: 0px 12px 24px -4px rgba(0, 0, 0, 0.12), 0px 2px 8px -4px rgba(0, 0, 0, 0.03);',
    usage: 'Modal dialogs, action sheets, and command palettes.',
  },
  {
    name: 'Shadows/2xl',
    token: '--cs-shadow-2xl',
    css: 'box-shadow: 0px 24px 48px -12px rgba(0, 0, 0, 0.40);',
    usage: 'Top-layer full-focus overlays and dramatic hero showcase cards.',
  },
];

const BLUR_SPECS = [
  { name: 'Background-Blur/xs', px: '8px', token: '--cs-blur-xs', usage: 'Subtle background blurring for small overlay elements or minor chrome.' },
  { name: 'Background-Blur/sm', px: '16px', token: '--cs-blur-sm', usage: 'Tooltips, sticky headers, and frosted floating pills.' },
  { name: 'Background-Blur/md', px: '32px', token: '--cs-blur-md', usage: 'Larger modals, pop-ups, and frosted glass cards.' },
  { name: 'Background-Blur/lg', px: '64px', token: '--cs-blur-lg', usage: 'Significant overlays, drawers, and full-pane backdrops.' },
  { name: 'Background-Blur/xl', px: '128px', token: '--cs-blur-xl', usage: 'Ambient blurred backgrounds and immersive media shells.' },
  { name: 'Background-Blur/2xl', px: '256px', token: '--cs-blur-2xl', usage: 'Maximum atmospheric diffusion for abstract hero washes.' },
];

export const EffectsFoundationPage: React.FC = () => {
  const { copied, copy } = useCopyToast();

  return (
    <div className="space-y-14 w-full text-left">
      {copied && (
        <div className="fixed bottom-6 right-6 z-50 cs-animate-pop inline-flex items-center gap-1.5 text-[12.5px] font-medium px-4 py-2 rounded-full shadow-lg" style={{ backgroundColor: 'var(--cs-background-primary)', color: 'var(--cs-label-white)' }}>
          <Check className="h-4 w-4" /> Copied {copied}
        </div>
      )}

      {/* PART 1: SHADOW NOTES & ELEVATION SCALE */}
      <div className="space-y-8">
        <div className="space-y-2 max-w-3xl">
          <Badge tone="blue">Shadow Notes</Badge>
          <h3 className="text-[28px] font-bold tracking-tight" style={{ color: 'var(--cs-label-primary)' }}>
            Shadow Styles &amp; Elevation Hierarchy
          </h3>
          <p className="text-[14px] leading-relaxed" style={{ color: 'var(--cs-label-secondary)' }}>
            Shadows are a powerful tool in the Cornerstone Design System to create depth and visual hierarchy. They help distinguish elevated surfaces from the canvas background and indicate interactive components.
          </p>
        </div>

        {/* Spacious Shadow Cards (never cramped) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SHADOW_SPECS.map((sh) => (
            <div
              key={sh.name}
              className="p-6 rounded-2xl border flex flex-col justify-between gap-5"
              style={{
                backgroundColor: 'var(--cs-background-base)',
                borderColor: 'var(--cs-border-1)',
                boxShadow: `var(${sh.token})`,
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-[16px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>{sh.name}</div>
                  <p className="text-[13px] mt-1 leading-relaxed" style={{ color: 'var(--cs-label-secondary)' }}>{sh.usage}</p>
                </div>
                <button
                  type="button"
                  onClick={() => copy(sh.css, sh.name)}
                  className="px-2.5 py-1.5 rounded-lg text-[11px] font-medium inline-flex items-center gap-1.5 cursor-pointer hover:opacity-80 shrink-0"
                  style={{ backgroundColor: 'var(--cs-layer-primary-1-default)', color: 'var(--cs-label-primary)' }}
                >
                  <Copy className="h-3 w-3" /> Copy CSS
                </button>
              </div>
              <pre
                className="p-3.5 rounded-xl text-[11.5px] font-mono overflow-x-auto m-0"
                style={{ backgroundColor: 'var(--cs-background-1)', color: 'var(--cs-label-primary)' }}
              >
                {`/* ${sh.name} */\n${sh.css}`}
              </pre>
            </div>
          ))}
        </div>

        {/* Shadow Usage Guidelines & Best Practices from Figma */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card padding="lg" className="space-y-3" style={{ borderRadius: 'var(--cs-radius-xlarge)' }}>
            <h4 className="text-[18px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>Shadow Usage Guidelines</h4>
            <ul className="space-y-2.5 text-[13px] leading-relaxed" style={{ color: 'var(--cs-label-secondary)' }}>
              <li><strong style={{ color: 'var(--cs-label-primary)' }}>Extra Small (xs):</strong> Subtle elevation effects, such as small buttons or icon pills.</li>
              <li><strong style={{ color: 'var(--cs-label-primary)' }}>Small (sm):</strong> Secondary buttons, form inputs, and resting cards.</li>
              <li><strong style={{ color: 'var(--cs-label-primary)' }}>Medium (md):</strong> Primary cards and interactive hover elevation.</li>
              <li><strong style={{ color: 'var(--cs-label-primary)' }}>Large (lg):</strong> Dropdowns, popovers, and toast notifications.</li>
              <li><strong style={{ color: 'var(--cs-label-primary)' }}>Extra Large (xl &amp; 2xl):</strong> Modal dialogs, drawers, and top-level sheets.</li>
            </ul>
          </Card>
          <Card padding="lg" className="space-y-3" style={{ borderRadius: 'var(--cs-radius-xlarge)' }}>
            <h4 className="text-[18px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>Shadow Best Practices</h4>
            <ul className="space-y-2.5 text-[13px] leading-relaxed" style={{ color: 'var(--cs-label-secondary)' }}>
              <li><strong style={{ color: 'var(--cs-label-primary)' }}>Consistency:</strong> Apply shadow sizes consistently across similar UI tiers to maintain a cohesive spatial model.</li>
              <li><strong style={{ color: 'var(--cs-label-primary)' }}>Performance:</strong> Be mindful of large animated drop shadows on lower-end devices.</li>
              <li><strong style={{ color: 'var(--cs-label-primary)' }}>Accessibility:</strong> Ensure shadows enhance separation without obscuring focus rings or reducing legibility.</li>
            </ul>
          </Card>
        </div>
      </div>

      {/* PART 2: BACKGROUND BLUR NOTES */}
      <div className="space-y-8 pt-6 border-t" style={{ borderColor: 'var(--cs-border-1)' }}>
        <div className="space-y-2 max-w-3xl">
          <Badge tone="purple">Background Blur Notes</Badge>
          <h3 className="text-[28px] font-bold tracking-tight" style={{ color: 'var(--cs-label-primary)' }}>
            Background Blur Scale (`backdrop-filter`)
          </h3>
          <p className="text-[14px] leading-relaxed" style={{ color: 'var(--cs-label-secondary)' }}>
            Background blurs are essential for creating depth and visual separation between foreground chrome and scrolling content behind it. Each level maps directly to Figma&apos;s `$Background-Blur/*` styles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLUR_SPECS.map((bl) => (
            <div
              key={bl.name}
              className="rounded-2xl overflow-hidden border flex flex-col"
              style={{ borderColor: 'var(--cs-border-1)', backgroundColor: 'var(--cs-background-base)' }}
            >
              <div className="relative h-44 p-5 flex items-center justify-center overflow-hidden">
                <img src="./images/blog-cover.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
                <div
                  className="relative z-10 w-full p-4 rounded-xl border text-center"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.32)',
                    borderColor: 'rgba(255, 255, 255, 0.45)',
                    backdropFilter: `blur(${bl.px})`,
                    color: '#ffffff',
                    textShadow: '0 1px 6px rgba(0,0,0,0.45)',
                  }}
                >
                  <div className="text-[15px] font-bold">{bl.name}</div>
                  <div className="text-[12px] font-mono opacity-95 mt-0.5">blur({bl.px})</div>
                </div>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <p className="text-[12.5px] leading-relaxed m-0" style={{ color: 'var(--cs-label-secondary)' }}>{bl.usage}</p>
                <div className="flex items-center justify-between gap-2 pt-2 border-t" style={{ borderColor: 'var(--cs-border-1)' }}>
                  <code className="text-[11px] font-mono" style={{ color: 'var(--cs-label-primary)' }}>backdrop-filter: blur({bl.px});</code>
                  <button
                    type="button"
                    onClick={() => copy(`backdrop-filter: blur(${bl.px});`, bl.name)}
                    className="h-7 w-7 rounded-lg inline-flex items-center justify-center cursor-pointer hover:bg-[var(--cs-layer-primary-1-default)]"
                    aria-label={`Copy ${bl.name}`}
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Blur Best Practices */}
        <Card padding="lg" className="grid grid-cols-1 md:grid-cols-3 gap-6" style={{ borderRadius: 'var(--cs-radius-xlarge)' }}>
          <div>
            <div className="text-[15px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>Consistency</div>
            <p className="text-[13px] mt-1 leading-relaxed m-0" style={{ color: 'var(--cs-label-secondary)' }}>Apply blur sizes consistently across similar overlay tiers to keep glass surfaces predictable.</p>
          </div>
          <div>
            <div className="text-[15px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>Performance</div>
            <p className="text-[13px] mt-1 leading-relaxed m-0" style={{ color: 'var(--cs-label-secondary)' }}>Reserve 64px–256px blurs for static ambient washes rather than rapidly scrolling full-screen regions.</p>
          </div>
          <div>
            <div className="text-[15px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>Layering &amp; Legibility</div>
            <p className="text-[13px] mt-1 leading-relaxed m-0" style={{ color: 'var(--cs-label-secondary)' }}>Always pair translucent blur surfaces with a subtle 1px border and sufficient foreground text contrast.</p>
          </div>
        </Card>
      </div>

      {/* PART 3: INNER BORDER, FOCUS & TAB EFFECT STYLES FROM FIGMA */}
      <div className="space-y-6 pt-6 border-t" style={{ borderColor: 'var(--cs-border-1)' }}>
        <div className="space-y-1">
          <h3 className="text-[22px] font-bold tracking-tight" style={{ color: 'var(--cs-label-primary)' }}>
            Focus Rings, Interactive Borders &amp; Tab Indicators
          </h3>
          <p className="text-[13.5px]" style={{ color: 'var(--cs-label-secondary)' }}>
            Extracted from Cornerstone&apos;s 99 Figma local effect styles for inner/outer focus rings, semantic error borders, and directional tab indicators.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { name: '$focus - outer', style: { boxShadow: '0 0 0 2px #0f62fe' }, desc: '2px outer electric focus ring' },
            { name: '$border-interactive', style: { boxShadow: 'inset 0 0 0 3px #0f62fe' }, desc: '3px active selection border' },
            { name: '$support-error', style: { boxShadow: 'inset 0 0 0 2px #da1e28' }, desc: '2px semantic error ring' },
            { name: '$Tabs/primary-bottom', style: { boxShadow: 'inset 0 -4px 0 0 #004eeb' }, desc: '4px bottom active tab bar' },
          ].map((eff) => (
            <div
              key={eff.name}
              className="p-5 rounded-xl space-y-1.5"
              style={{ backgroundColor: 'var(--cs-background-base)', ...eff.style }}
            >
              <div className="text-[13px] font-bold font-mono" style={{ color: 'var(--cs-label-primary)' }}>{eff.name}</div>
              <div className="text-[12px]" style={{ color: 'var(--cs-label-secondary)' }}>{eff.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   3. GRADIENTS PAGE — ALL 40 EXACT FIGMA LINEAR GRADIENTS + 9 MESH FAMILIES
============================================================================ */
const FIGMA_LINEAR_GRADIENTS: Array<{ name: string; stops: string[] }> = [
  { name: 'Grade Grey', stops: ['#e5e5e5', '#4d4d4d'] },
  { name: 'Empire State', stops: ['#2e2d2d', '#666666'] },
  { name: 'Bamboo Gate', stops: ['#ffd11a', '#2a9f47'] },
  { name: 'Brandenburg', stops: ['#2e2d2d', '#ff2d55'] },
  { name: 'Neon Lights', stops: ['#ff2d55', '#af52de'] },
  { name: 'La Vie en Rose', stops: ['#ffeaee', '#dfbaf2'] },
  { name: 'Desert Dunes', stops: ['#e5b800', '#995900'] },
  { name: 'Harbour Sunset', stops: ['#ffa01a', '#3395ff'] },
  { name: 'Carnival', stops: ['#ffd11a', '#ffa01a', '#34c759'] },
  { name: 'Desert Mirage', stops: ['#83d0dd', '#ffd11a'] },
  { name: 'Aurora Borealis', stops: ['#aee9bd', '#693185'] },
  { name: 'Canal Reflections', stops: ['#331e00', '#ffa01a'] },
  { name: 'Monsoon Magic', stops: ['#003166', '#ffd11a'] },
  { name: 'Table Mountain', stops: ['#663c00', '#99caff'] },
  { name: 'Piggy Pink', stops: ['#ffeaee', '#ff8199'] },
  { name: 'Cool Blues', stops: ['#d6eff4', '#268d9f'] },
  { name: 'MegaTron', stops: ['#d6f4de', '#ffd11a', '#ff6259'] },
  { name: 'Moonlit Asteroid', stops: ['#122327', '#268d9f'] },
  { name: 'Bluemix', stops: ['#66afff', '#bf75e5', '#ff8983'] },
  { name: 'Evening Sunshine', stops: ['#0062cc', '#cc2f26'] },
  { name: 'Dark Ocean', stops: ['#007aff', '#001833'] },
  { name: 'Cool Sky', stops: ['#e5f2ff', '#66afff', '#004999'] },
  { name: 'Yoda', stops: ['#ff5777', '#661222'] },
  { name: 'Memariani', stops: ['#693185', '#268d9f'] },
  { name: 'Amin', stops: ['#af52de', '#007aff'] },
  { name: 'Harvey', stops: ['#aee9bd', '#2e2d2d'] },
  { name: 'Neuromancer', stops: ['#dfbaf2', '#661222'] },
  { name: 'Azure Lane', stops: ['#cf97eb', '#66afff', '#83d0dd'] },
  { name: 'Witching Hour', stops: ['#cc2f26', '#330c0a'] },
  { name: 'Flare', stops: ['#ffa01a', '#ff6259'] },
  { name: 'Metapolis', stops: ['#1f7735', '#e58600'] },
  { name: 'Kyoo Pal', stops: ['#cc2f26', '#aee9bd'] },
  { name: 'Kye Tah', stops: ['#462159', '#ffd11a'] },
  { name: 'Kye Meh', stops: ['#8c42b2', '#34c759'] },
  { name: 'Viber', stops: ['#66afff', '#ff2d55'] },
  { name: 'Ultra Voilet', stops: ['#693185', '#ffabbb'] },
  { name: 'Burning Orange', stops: ['#cc2444', '#ffa01a'] },
  { name: 'Wiretap', stops: ['#8c42b2', '#cc2f26', '#e58600'] },
  { name: 'Summer Dog', stops: ['#aee9bd', '#eaf7f9'] },
  { name: 'Sin City', stops: ['#99231d', '#ff5777'] },
];

const FIGMA_MESH_COLLECTIONS: Array<{ name: string; count: number; css: string; desc: string }> = [
  {
    name: 'Visian',
    count: 10,
    desc: 'Luminous electric blue, cyan, and violet atmospheric mesh washes.',
    css: 'radial-gradient(at 15% 20%, #004cff 0px, transparent 55%), radial-gradient(at 85% 25%, #32ade6 0px, transparent 50%), radial-gradient(at 55% 90%, #af52de 0px, transparent 55%), #0c1428',
  },
  {
    name: 'Palltone',
    count: 10,
    desc: 'Soft pastel studio blends ideal for light-mode cards and subtle backgrounds.',
    css: 'radial-gradient(at 20% 25%, #e5f2ff 0px, transparent 55%), radial-gradient(at 80% 20%, #ffeaee 0px, transparent 55%), radial-gradient(at 50% 85%, #d6f4de 0px, transparent 55%), #f6f8ff',
  },
  {
    name: 'Blurring',
    count: 20,
    desc: 'Deep organic diffused gradients with high-contrast color blooms.',
    css: 'radial-gradient(at 20% 30%, #5856d6 0px, transparent 52%), radial-gradient(at 80% 70%, #00c7be 0px, transparent 52%), radial-gradient(at 70% 15%, #007aff 0px, transparent 48%), #111827',
  },
  {
    name: 'Flame',
    count: 8,
    desc: 'Warm ember reds, amber golds, and luminous orange highlights.',
    css: 'radial-gradient(at 15% 20%, #ffd11a 0px, transparent 50%), radial-gradient(at 80% 30%, #ff3b30 0px, transparent 55%), radial-gradient(at 45% 85%, #ffa01a 0px, transparent 55%), #330c0a',
  },
  {
    name: 'Beach',
    count: 10,
    desc: 'Coastal aqua, sunlit sand gold, and sky blue horizon tones.',
    css: 'radial-gradient(at 20% 20%, #83d0dd 0px, transparent 55%), radial-gradient(at 85% 30%, #ffd11a 0px, transparent 50%), radial-gradient(at 50% 90%, #3395ff 0px, transparent 55%), #eaf7f9',
  },
  {
    name: 'Delirium',
    count: 13,
    desc: 'High-energy neon magenta, electric indigo, and ultraviolet blends.',
    css: 'radial-gradient(at 15% 25%, #ff2d55 0px, transparent 52%), radial-gradient(at 85% 20%, #af52de 0px, transparent 52%), radial-gradient(at 50% 85%, #004cff 0px, transparent 55%), #1a0b2e',
  },
  {
    name: 'Hard-Pink',
    count: 13,
    desc: 'Bold rose, crimson, and orchid gradients for expressive hero cards.',
    css: 'radial-gradient(at 20% 20%, #ff2d55 0px, transparent 55%), radial-gradient(at 80% 80%, #ff8199 0px, transparent 55%), radial-gradient(at 75% 20%, #cc2444 0px, transparent 50%), #661222',
  },
  {
    name: 'Soft-Pink',
    count: 13,
    desc: 'Delicate blush, lavender mist, and rose quartz ambient meshes.',
    css: 'radial-gradient(at 20% 25%, #ffeaee 0px, transparent 55%), radial-gradient(at 80% 25%, #dfbaf2 0px, transparent 55%), radial-gradient(at 50% 85%, #ffabbb 0px, transparent 55%), #fff5f7',
  },
  {
    name: 'Grintone',
    count: 11,
    desc: 'Emerald, mint, and forest teal botanical mesh blends.',
    css: 'radial-gradient(at 15% 25%, #34c759 0px, transparent 52%), radial-gradient(at 85% 25%, #00c7be 0px, transparent 52%), radial-gradient(at 50% 85%, #1f7735 0px, transparent 55%), #0c2618',
  },
];

export const GradientsFoundationPage: React.FC = () => {
  const { copied, copy } = useCopyToast();
  const [tab, setTab] = useState<'all' | 'linear' | 'mesh'>('all');
  const [query, setQuery] = useState('');

  const filteredLinear = FIGMA_LINEAR_GRADIENTS.filter(
    (g) => !query.trim() || g.name.toLowerCase().includes(query.toLowerCase()) || g.stops.some((s) => s.includes(query.toLowerCase()))
  );

  return (
    <div className="space-y-12 w-full text-left">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <SegmentedControl
          size="sm"
          value={tab}
          onChange={(v) => setTab(v as 'all' | 'linear' | 'mesh')}
          options={[
            { value: 'all', label: 'All Gradients (49)' },
            { value: 'linear', label: 'Linear (40)' },
            { value: 'mesh', label: 'Mesh Collections (9)' },
          ]}
        />
        <div className="flex items-center gap-3">
          {copied && (
            <span className="cs-animate-pop inline-flex items-center gap-1.5 text-[12px] font-medium px-3 py-1 rounded-full" style={{ backgroundColor: 'var(--cs-utility-green-background)', color: 'var(--cs-utility-green-label)' }}>
              <Check className="h-3.5 w-3.5" /> Copied {copied}
            </span>
          )}
          <div className="relative">
            <Search className="h-3.5 w-3.5 absolute left-3 top-1/2 -translate-y-1/2 opacity-50" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 40 linear gradients..."
              className="h-9 pl-8 pr-3 text-[12.5px] rounded-full border outline-none"
              style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)', color: 'var(--cs-label-primary)' }}
            />
          </div>
        </div>
      </div>

      {/* ALL 40 FIGMA LINEAR GRADIENTS */}
      {(tab === 'all' || tab === 'linear') && (
        <div className="space-y-5">
          <div className="space-y-1">
            <h3 className="text-[24px] font-bold tracking-tight" style={{ color: 'var(--cs-label-primary)' }}>
              Linear Gradients ({filteredLinear.length} of 40)
            </h3>
            <p className="text-[13.5px]" style={{ color: 'var(--cs-label-secondary)' }}>
              Every linear gradient extracted directly from the Cornerstone Figma Gradients page with exact hex stops. Click any card to copy its CSS `linear-gradient(...)`.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredLinear.map((g) => {
              const css = `linear-gradient(135deg, ${g.stops.join(', ')})`;
              return (
                <button
                  key={g.name}
                  type="button"
                  onClick={() => copy(`background: ${css};`, g.name)}
                  className="group text-left rounded-2xl overflow-hidden border cursor-pointer transition-all hover:-translate-y-1 hover:shadow-lg"
                  style={{ borderColor: 'var(--cs-border-1)', backgroundColor: 'var(--cs-background-base)' }}
                >
                  <div className="h-28 w-full relative" style={{ background: css }}>
                    <span className="absolute top-2.5 right-2.5 px-2 py-1 rounded-full text-[10px] font-semibold bg-black/30 text-white backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1">
                      <Copy className="h-2.5 w-2.5" /> Copy CSS
                    </span>
                  </div>
                  <div className="p-3.5 space-y-2">
                    <div className="text-[14px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>{g.name}</div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {g.stops.map((hex) => (
                        <span
                          key={hex}
                          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono border"
                          style={{ borderColor: 'var(--cs-border-1)', backgroundColor: 'var(--cs-background-1)', color: 'var(--cs-label-secondary)' }}
                        >
                          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: hex }} />
                          {hex.toUpperCase()}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ALL 9 FIGMA MESH GRADIENT COLLECTIONS */}
      {(tab === 'all' || tab === 'mesh') && (
        <div className="space-y-5 pt-6 border-t" style={{ borderColor: 'var(--cs-border-1)' }}>
          <div className="space-y-1">
            <h3 className="text-[24px] font-bold tracking-tight" style={{ color: 'var(--cs-label-primary)' }}>
              Mesh Gradient Collections (9 Figma Families · 108 Variants)
            </h3>
            <p className="text-[13.5px]" style={{ color: 'var(--cs-label-secondary)' }}>
              Multi-point atmospheric mesh gradients matching all 9 Figma Mesh sets (`Visian`, `Palltone`, `Blurring`, `Flame`, `Beach`, `Delirium`, `Hard-Pink`, `Soft-Pink`, `Grintone`).
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FIGMA_MESH_COLLECTIONS.map((m) => (
              <button
                key={m.name}
                type="button"
                onClick={() => copy(`background: ${m.css};`, `${m.name} Mesh`)}
                className="group text-left rounded-2xl overflow-hidden border cursor-pointer transition-all hover:-translate-y-1 hover:shadow-lg"
                style={{ borderColor: 'var(--cs-border-1)', backgroundColor: 'var(--cs-background-base)' }}
              >
                <div className="h-36 w-full relative" style={{ background: m.css }}>
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold bg-black/35 text-white backdrop-blur-xs">
                    {m.count} Figma variants
                  </span>
                  <span className="absolute top-3 right-3 px-2 py-1 rounded-full text-[10px] font-semibold bg-black/35 text-white backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1">
                    <Copy className="h-2.5 w-2.5" /> Copy
                  </span>
                </div>
                <div className="p-4 space-y-1">
                  <div className="text-[15px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>Mesh / {m.name}</div>
                  <p className="text-[12.5px] leading-relaxed m-0" style={{ color: 'var(--cs-label-secondary)' }}>{m.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
