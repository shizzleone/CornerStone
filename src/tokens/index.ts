// Auto-generated from Figma Cornerstone Design System variables
import tokensData from '../../ai/tokens.json';

export const tokens = tokensData;

export const csVar = (figmaName: string): string =>
  `var(--cs-${figmaName
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')})`;

export type CornerstoneThemeMode = 'light' | 'dark';
export type CornerstoneSurfaceMode = 'regular' | 'glass';
export type CornerstoneDensity = 'high' | 'medium' | 'low';
export type CornerstoneAccentColor = 'blue' | 'indigo' | 'purple' | 'emerald' | 'teal' | 'rose' | 'orange';

export const CORNERSTONE_DENSITIES: ReadonlyArray<{ id: CornerstoneDensity; label: string; hint: string }> = [
  { id: 'high', label: 'High', hint: 'Compact' },
  { id: 'medium', label: 'Medium', hint: 'Default' },
  { id: 'low', label: 'Low', hint: 'Spacious' },
];

export function setCornerstoneDensity(density: CornerstoneDensity): void {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-density', density);
  }
}

export function getCornerstoneDensity(): CornerstoneDensity {
  if (typeof document !== 'undefined') {
    const val = document.documentElement.getAttribute('data-density') as CornerstoneDensity | null;
    if (val === 'high' || val === 'medium' || val === 'low') return val;
  }
  return 'medium';
}
export type CornerstoneFontId =
  | 'inter'
  | 'plus-jakarta'
  | 'dm-sans'
  | 'space-grotesk'
  | 'manrope'
  | 'outfit'
  | 'poppins'
  | 'ibm-plex'
  | 'rubik'
  | 'lora';

export const CORNERSTONE_FONTS: ReadonlyArray<{
  id: CornerstoneFontId;
  label: string;
  category: string;
  stack: string;
}> = [
  { id: 'inter', label: 'Inter', category: 'Default UI Sans', stack: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" },
  { id: 'plus-jakarta', label: 'Plus Jakarta Sans', category: 'Modern SaaS', stack: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif" },
  { id: 'dm-sans', label: 'DM Sans', category: 'Geometric Clean', stack: "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif" },
  { id: 'space-grotesk', label: 'Space Grotesk', category: 'Tech Display', stack: "'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif" },
  { id: 'manrope', label: 'Manrope', category: 'Crisp UI Sans', stack: "'Manrope', -apple-system, BlinkMacSystemFont, sans-serif" },
  { id: 'outfit', label: 'Outfit', category: 'Rounded Geometric', stack: "'Outfit', -apple-system, BlinkMacSystemFont, sans-serif" },
  { id: 'poppins', label: 'Poppins', category: 'Expressive Sans', stack: "'Poppins', -apple-system, BlinkMacSystemFont, sans-serif" },
  { id: 'ibm-plex', label: 'IBM Plex Sans', category: 'Technical Enterprise', stack: "'IBM Plex Sans', -apple-system, BlinkMacSystemFont, sans-serif" },
  { id: 'rubik', label: 'Rubik', category: 'Friendly Rounded', stack: "'Rubik', -apple-system, BlinkMacSystemFont, sans-serif" },
  { id: 'lora', label: 'Lora', category: 'Editorial Serif', stack: "'Lora', Georgia, Cambria, serif" },
];

export function setCornerstoneFont(fontId: CornerstoneFontId): void {
  if (typeof document !== 'undefined') {
    const font = CORNERSTONE_FONTS.find((f) => f.id === fontId) ?? CORNERSTONE_FONTS[0];
    document.documentElement.style.setProperty('--cs-font-sans', font.stack);
    document.documentElement.style.setProperty('--font-sans', font.stack);
    document.documentElement.setAttribute('data-font', font.id);
  }
}

export function getCornerstoneFont(): CornerstoneFontId {
  if (typeof document !== 'undefined') {
    const val = document.documentElement.getAttribute('data-font') as CornerstoneFontId | null;
    if (val && CORNERSTONE_FONTS.some((f) => f.id === val)) return val;
  }
  return 'inter';
}

export const CORNERSTONE_ACCENTS: ReadonlyArray<{ id: CornerstoneAccentColor; label: string; hex: string }> = [
  { id: 'blue', label: 'Cornerstone Blue', hex: '#004cff' },
  { id: 'indigo', label: 'Indigo', hex: '#5856d6' },
  { id: 'purple', label: 'Purple', hex: '#9333ea' },
  { id: 'emerald', label: 'Emerald', hex: '#16a34a' },
  { id: 'teal', label: 'Teal', hex: '#0891b2' },
  { id: 'rose', label: 'Rose', hex: '#e11d48' },
  { id: 'orange', label: 'Orange', hex: '#ea580c' },
];

export function setCornerstoneAccent(accent: CornerstoneAccentColor): void {
  if (typeof document !== 'undefined') {
    if (accent === 'blue') {
      document.documentElement.removeAttribute('data-accent');
    } else {
      document.documentElement.setAttribute('data-accent', accent);
    }
  }
}

export function getCornerstoneAccent(): CornerstoneAccentColor {
  if (typeof document !== 'undefined') {
    const val = document.documentElement.getAttribute('data-accent') as CornerstoneAccentColor | null;
    if (val && CORNERSTONE_ACCENTS.some((a) => a.id === val)) return val;
  }
  return 'blue';
}

export function setCornerstoneTheme(mode: CornerstoneThemeMode): void {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', mode);
  }
}

export function getCornerstoneTheme(): CornerstoneThemeMode {
  if (typeof document !== 'undefined') {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }
  return 'light';
}

export function setCornerstoneSurface(surface: CornerstoneSurfaceMode): void {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-surface', surface);
  }
}

export function getCornerstoneSurface(): CornerstoneSurfaceMode {
  if (typeof document !== 'undefined') {
    return document.documentElement.getAttribute('data-surface') === 'glass' ? 'glass' : 'regular';
  }
  return 'regular';
}
