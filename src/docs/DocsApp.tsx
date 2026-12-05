import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Palette,
  Box,
  LayoutGrid,
  Sparkles,
  Bot,
  Sun,
  Moon,
  Layers,
  ChevronDown,
  ChevronRight,
  Pipette,
  Grip,
  Type,
  Check,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { Button } from '../components';
import { SearchField } from '../patterns';
import { BrandLogo } from '../misc';
import {
  setCornerstoneTheme,
  setCornerstoneAccent,
  setCornerstoneFont,
  setCornerstoneDensity,
  CORNERSTONE_ACCENTS,
  CORNERSTONE_FONTS,
  CORNERSTONE_DENSITIES,
  type CornerstoneThemeMode,
  type CornerstoneAccentColor,
  type CornerstoneFontId,
  type CornerstoneDensity,
} from '../tokens';
import { SectionDirectory } from './sections/ComponentsSection';
import { ComponentDetailPage } from './sections/ComponentDetailPage';
import { OverviewLandingPage } from './sections/OverviewLandingPage';
import { AiIntegrationPage } from './sections/AiIntegrationPage';
import { CodeInspectorProvider } from './components/CodeInspectorDrawer';
import { ALL_COMPONENT_DOCS } from './data/componentDocs';
import { ALL_PATTERN_DOCS } from './data/patternDocs';
import { ALL_MISC_DOCS } from './data/miscDocs';
import { ALL_FOUNDATION_DOCS } from './data/foundationDocs';
import type { ComponentDocEntry } from './data/types';

type DocTab = 'overview' | 'foundations' | 'misc' | 'components' | 'patterns' | 'ai';
type TreeSection = 'foundations' | 'misc' | 'components' | 'patterns';

const TREE_SECTIONS: Record<TreeSection, { label: string; items: ComponentDocEntry[]; icon: React.ReactNode }> = {
  foundations: { label: 'Foundation', items: ALL_FOUNDATION_DOCS, icon: <Palette className="h-4 w-4" /> },
  misc: { label: 'Miscellaneous', items: ALL_MISC_DOCS, icon: <Sparkles className="h-4 w-4" /> },
  components: { label: 'Components', items: ALL_COMPONENT_DOCS, icon: <Box className="h-4 w-4" /> },
  patterns: { label: 'Patterns', items: ALL_PATTERN_DOCS, icon: <LayoutGrid className="h-4 w-4" /> },
};

function parseHash(): { tab: DocTab; slug: string | null } {
  const hash = window.location.hash.replace(/^#/, '');
  for (const sec of ['foundations', 'misc', 'components', 'patterns'] as TreeSection[]) {
    if (hash.startsWith(`${sec}/`)) {
      const slug = hash.slice(sec.length + 1);
      if (TREE_SECTIONS[sec].items.some((i) => i.slug === slug)) {
        return { tab: sec, slug };
      }
    }
  }
  const validTabs: DocTab[] = ['overview', 'foundations', 'misc', 'components', 'patterns', 'ai'];
  if (validTabs.includes(hash as DocTab)) {
    return { tab: hash as DocTab, slug: null };
  }
  return { tab: 'overview', slug: null };
}

export const DocsApp: React.FC = () => {
  const initial = parseHash();
  const [activeTab, setActiveTab] = useState<DocTab>(initial.tab);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(initial.slug);
  const [expanded, setExpanded] = useState<Record<TreeSection, boolean>>({
    foundations: false,
    misc: false,
    components: true,
    patterns: true,
  });
  const [theme, setTheme] = useState<CornerstoneThemeMode>(() => {
    try {
      const saved = window.localStorage.getItem('cs-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {}
    return 'dark';
  });
  const [accent, setAccent] = useState<CornerstoneAccentColor>('blue');
  const [font, setFont] = useState<CornerstoneFontId>('inter');
  const [density, setDensity] = useState<CornerstoneDensity>('medium');
  const [dockExpanded, setDockExpanded] = useState(false);
  const [dockOpen, setDockOpen] = useState(false);
  const [fontMenuOpen, setFontMenuOpen] = useState(false);
  const [hoveredAccent, setHoveredAccent] = useState<CornerstoneAccentColor | null>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!dockExpanded && !dockOpen && !fontMenuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (dockRef.current && !dockRef.current.contains(e.target as Node)) {
        setDockOpen(false);
        setFontMenuOpen(false);
        setHoveredAccent(null);
        setDockExpanded(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDockOpen(false);
        setFontMenuOpen(false);
        setHoveredAccent(null);
        setDockExpanded(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [dockExpanded, dockOpen, fontMenuOpen]);

  useEffect(() => {
    setCornerstoneTheme(theme);
    try {
      window.localStorage.setItem('cs-theme', theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    setCornerstoneAccent(accent);
  }, [accent]);

  useEffect(() => {
    setCornerstoneFont(font);
  }, [font]);

  useEffect(() => {
    setCornerstoneDensity(density);
  }, [density]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab, selectedSlug]);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHash();
      setActiveTab(parsed.tab);
      setSelectedSlug(parsed.slug);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTab = (tab: DocTab) => {
    setActiveTab(tab);
    setSelectedSlug(null);
    window.location.hash = tab;
    if (tab in TREE_SECTIONS) {
      setExpanded((prev) => ({ ...prev, [tab as TreeSection]: true }));
    }
  };

  const navigateItem = (section: TreeSection, slug: string) => {
    setActiveTab(section);
    setSelectedSlug(slug);
    setExpanded((prev) => ({ ...prev, [section]: true }));
    window.location.hash = `${section}/${slug}`;
  };

  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'));

  const isTreeSection = (t: DocTab): t is TreeSection => t in TREE_SECTIONS;
  const activeTreeConfig = isTreeSection(activeTab) ? TREE_SECTIONS[activeTab] : null;
  const selectedEntry =
    activeTreeConfig && selectedSlug
      ? activeTreeConfig.items.find((i) => i.slug === selectedSlug)
      : undefined;

  const simpleNavBtn = (id: DocTab, label: string, icon: React.ReactNode) => {
    const active = activeTab === id && !selectedSlug;
    return (
      <button
        key={id}
        type="button"
        onClick={() => navigateTab(id)}
        className="cs-focusable flex items-center gap-2.5 px-3 py-2 text-[14px] font-medium text-left cursor-pointer transition-colors w-full"
        style={{
          borderRadius: 'var(--cs-radius-small)',
          backgroundColor: active ? 'var(--cs-layer-accent-1-default)' : 'transparent',
          color: active ? 'var(--cs-label-accent)' : 'var(--cs-label-primary)',
        }}
      >
        {icon}
        <span className="truncate">{label}</span>
      </button>
    );
  };

  const renderTreeSection = (sec: TreeSection) => {
    const cfg = TREE_SECTIONS[sec];
    const filteredItems = cfg.items;
    const isOpen = expanded[sec];
    const isSectionActive = activeTab === sec;

    return (
      <div key={sec} className="pt-0.5">
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => navigateTab(sec)}
            className="cs-focusable flex-1 flex items-center justify-between gap-2 px-3 py-2 text-[14px] font-medium text-left cursor-pointer transition-colors"
            style={{
              borderRadius: 'var(--cs-radius-small)',
              backgroundColor: isSectionActive && !selectedSlug ? 'var(--cs-layer-accent-1-default)' : 'transparent',
              color: isSectionActive ? 'var(--cs-label-accent)' : 'var(--cs-label-primary)',
            }}
          >
            <span className="flex items-center gap-2.5 truncate">
              {cfg.icon}
              <span className="truncate">{cfg.label}</span>
            </span>
            <span className="text-[11px] font-semibold opacity-70">{cfg.items.length}</span>
          </button>
          <button
            type="button"
            aria-label={isOpen ? `Collapse ${cfg.label}` : `Expand ${cfg.label}`}
            onClick={() => setExpanded((prev) => ({ ...prev, [sec]: !prev[sec] }))}
            className="p-1.5 rounded-md cursor-pointer hover:bg-[var(--cs-layer-primary-1-default)]"
            style={{ color: 'var(--cs-label-secondary)' }}
          >
            {isOpen ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
          </button>
        </div>

        {isOpen && (
          <div className="mt-1 pl-2 space-y-0.5">
            {(() => {
              const cats = Array.from(new Set(filteredItems.map((i) => i.category)));
              const showGroupHeaders = sec === 'components' && cats.length > 2;
              const renderBtn = (item: ComponentDocEntry) => {
                const isActive = isSectionActive && selectedSlug === item.slug;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => navigateItem(sec, item.slug)}
                    className="cs-focusable relative flex w-full items-center justify-between gap-2 px-3 py-1.5 rounded-lg text-[13px] text-left cursor-pointer transition-all hover:bg-[var(--cs-layer-primary-1-default)]"
                    style={{
                      fontWeight: isActive ? 600 : 450,
                      backgroundColor: isActive ? 'var(--cs-layer-accent-1-default)' : 'transparent',
                      color: isActive ? 'var(--cs-label-accent)' : 'var(--cs-label-secondary)',
                    }}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-1.5 bottom-1.5 w-[2.5px] rounded-full"
                        style={{ backgroundColor: 'var(--cs-button-accent-fill-default)' }}
                      />
                    )}
                    <span className="truncate">{item.name}</span>
                  </button>
                );
              };
              if (!showGroupHeaders) {
                return filteredItems.map(renderBtn);
              }
              return cats.map((cat) => (
                <div key={cat} className="pt-3 first:pt-1 space-y-0.5">
                  <div
                    className="px-3 pb-1 text-[10px] font-bold uppercase tracking-[0.09em]"
                    style={{ color: 'var(--cs-label-tertiary)' }}
                  >
                    {cat}
                  </div>
                  {filteredItems.filter((i) => i.category === cat).map(renderBtn)}
                </div>
              ));
            })()}
          </div>
        )}
      </div>
    );
  };

  return (
    <CodeInspectorProvider>
    <div className="cs-app-shell min-h-screen transition-colors duration-300" style={{ backgroundColor: 'var(--cs-background-1)', color: 'var(--cs-label-primary)' }}>
      {activeTab === 'overview' ? (
        <OverviewLandingPage
          counts={{
            foundations: ALL_FOUNDATION_DOCS.length,
            misc: ALL_MISC_DOCS.length,
            components: ALL_COMPONENT_DOCS.length,
            patterns: ALL_PATTERN_DOCS.length,
          }}
          theme={theme}
          onToggleTheme={toggleTheme}
          onNavigateTab={(tab) => navigateTab(tab)}
          onNavigateItem={(sec, slug) => navigateItem(sec, slug)}
        />
      ) : (
      <div className="min-h-screen flex">
      {/* Full Figma-Mirroring Sidebar */}
      <aside
        className="cs-shell-sidebar hidden md:flex sticky top-0 h-screen w-[280px] shrink-0 border-r flex-col justify-between transition-colors duration-300"
        style={{
          backgroundColor: 'var(--cs-background-base)',
          borderColor: 'var(--cs-border-1)',
        }}
      >
        <div className="p-4 border-b" style={{ borderColor: 'var(--cs-border-1)' }}>
          <button
            type="button"
            onClick={() => navigateTab('overview')}
            className="w-full text-left cursor-pointer transition-opacity hover:opacity-85"
            title="Back to Cornerstone Landing Page"
          >
            <BrandLogo name="Cornerstone" subtitle="Design System" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {simpleNavBtn('overview', 'Cover / Overview', <Layers className="h-4 w-4" />)}
          {renderTreeSection('foundations')}
          {renderTreeSection('misc')}
          {renderTreeSection('components')}
          {renderTreeSection('patterns')}
          <div className="my-2 h-px" style={{ backgroundColor: 'var(--cs-border-1)' }} />
          {simpleNavBtn('ai', 'AI Integration', <Bot className="h-4 w-4" />)}
        </nav>

        <div
          className="px-4 py-3 border-t flex items-center justify-between text-[11px]"
          style={{ borderColor: 'var(--cs-border-1)', color: 'var(--cs-label-tertiary)' }}
        >
          <span className="font-medium">Cornerstone v1.0</span>
          <span className="font-mono">37 components</span>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        {/* Top utility bar */}
        <header
          className="cs-shell-header sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 px-6 py-3.5 border-b transition-colors duration-300"
          style={{
            backgroundColor: 'var(--cs-background-base)',
            borderColor: 'var(--cs-border-1)',
          }}
        >
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="md:hidden">
              <BrandLogo name="Cornerstone" compact />
            </span>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            {isTreeSection(activeTab) && !selectedSlug && (
              <SearchField
                value={search}
                onChange={setSearch}
                placeholder={`Filter ${TREE_SECTIONS[activeTab].label.toLowerCase()}...`}
                className="w-56"
              />
            )}
            <div
              className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg border text-[12px]"
              style={{
                backgroundColor: 'var(--cs-background-1)',
                borderColor: 'var(--cs-border-1)',
                color: 'var(--cs-label-primary)',
              }}
              title="Switch global component density (High, Medium, Low)"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--cs-label-secondary)' }} />
              <select
                aria-label="Global density"
                value={density}
                onChange={(e) => setDensity(e.target.value as CornerstoneDensity)}
                className="bg-transparent outline-none cursor-pointer text-[12px] font-medium pr-1"
                style={{ color: 'var(--cs-label-primary)' }}
              >
                {CORNERSTONE_DENSITIES.map((d) => (
                  <option key={d.id} value={d.id} style={{ backgroundColor: 'var(--cs-background-base)', color: 'var(--cs-label-primary)' }}>
                    Density: {d.label}
                  </option>
                ))}
              </select>
            </div>
            <div
              className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg border text-[12px]"
              style={{
                backgroundColor: 'var(--cs-background-1)',
                borderColor: 'var(--cs-border-1)',
                color: 'var(--cs-label-primary)',
              }}
              title="Switch global font family across all components"
            >
              <Type className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--cs-label-secondary)' }} />
              <select
                aria-label="Global font family"
                value={font}
                onChange={(e) => setFont(e.target.value as CornerstoneFontId)}
                className="bg-transparent outline-none cursor-pointer text-[12px] font-medium pr-1"
                style={{ color: 'var(--cs-label-primary)' }}
              >
                {CORNERSTONE_FONTS.map((f) => (
                  <option key={f.id} value={f.id} style={{ backgroundColor: 'var(--cs-background-base)', color: 'var(--cs-label-primary)' }}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>
            <Button size="sm" variant="secondary" onClick={toggleTheme} leadingIcon={theme === 'light' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}>
              {theme === 'light' ? 'Dark' : 'Light'}
            </Button>
          </div>
        </header>

        {/* Main Content */}
        <main key={`${activeTab}-${selectedSlug ?? 'root'}`} className="cs-animate-page flex-1 p-6 md:p-8 max-w-[1360px] w-full mx-auto">
          {activeTreeConfig && selectedEntry && isTreeSection(activeTab) && (
            <ComponentDetailPage
              sectionLabel={activeTreeConfig.label}
              items={activeTreeConfig.items}
              component={selectedEntry}
              onSelectComponent={(slug) => navigateItem(activeTab, slug)}
              onBackToAll={() => navigateTab(activeTab)}
            />
          )}

          {activeTreeConfig && !selectedEntry && isTreeSection(activeTab) && (
            <SectionDirectory
              eyebrow={`Cornerstone 1.0 · ${activeTreeConfig.label}`}
              title={`${activeTreeConfig.label}`}
              description={`Browse all ${activeTreeConfig.items.length} ${activeTreeConfig.label.toLowerCase()} with live interactive previews, Light & Dark theming, and copy-ready TypeScript examples.`}
              items={activeTreeConfig.items}
              filter={search}
              onSelect={(slug) => navigateItem(activeTab, slug)}
            />
          )}

          {activeTab === 'ai' && <AiIntegrationPage />}
        </main>
      </div>
      </div>
      )}

      {/* Floating Radial Color & Theme Dock (Bottom-Right, collapsible) */}
      <div ref={dockRef} className="fixed bottom-6 right-10 z-50">
        {/* Radial Color Swatch Arc orbiting the Eyedropper */}
        <div className="relative flex flex-col items-center">
          {/* Floating hover label pill */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-[108px] right-0 whitespace-nowrap px-2.5 py-1 rounded-full text-[11px] font-semibold text-white border transition-all duration-150"
            style={{
              backgroundColor: 'rgba(20, 22, 28, 0.92)',
              borderColor: 'rgba(255, 255, 255, 0.16)',
              boxShadow: '0 8px 20px rgba(0,0,0,0.32)',
              opacity: dockOpen && hoveredAccent ? 1 : 0,
              transform: dockOpen && hoveredAccent ? 'translateY(0px) scale(1)' : 'translateY(4px) scale(0.92)',
            }}
          >
            {CORNERSTONE_ACCENTS.find((a) => a.id === hoveredAccent)?.label ?? ''}
          </div>

          {CORNERSTONE_ACCENTS.map((item, idx) => {
            // Arc to the top-left of the Eyedropper (-215deg to -75deg) at r=72px so swatches never clip off the right edge
            const total = CORNERSTONE_ACCENTS.length;
            const angleDeg = -215 + (idx / (total - 1)) * 140;
            const rad = (angleDeg * Math.PI) / 180;
            const radius = 72;
            const tx = Math.cos(rad) * radius;
            const ty = Math.sin(rad) * radius;
            const active = accent === item.id;
            const isHovered = hoveredAccent === item.id;
            const staggerDelay = dockOpen ? idx * 28 : (total - 1 - idx) * 20;

            return (
              <div
                key={item.id}
                className="absolute top-[26px] left-1/2 -ml-[12px] -mt-[12px] h-6 w-6"
                style={{
                  transform: dockOpen
                    ? `translate(${tx}px, ${ty}px) scale(1) rotate(0deg)`
                    : 'translate(0px, 8px) scale(0.25) rotate(-24deg)',
                  opacity: dockOpen ? 1 : 0,
                  pointerEvents: dockOpen ? 'auto' : 'none',
                  transitionProperty: 'transform, opacity',
                  transitionDuration: dockOpen ? '340ms' : '220ms',
                  transitionDelay: `${staggerDelay}ms`,
                  transitionTimingFunction: dockOpen
                    ? 'cubic-bezier(0.34, 1.56, 0.64, 1)'
                    : 'cubic-bezier(0.55, 0.06, 0.68, 0.19)',
                }}
              >
                <button
                  type="button"
                  aria-label={`Accent: ${item.label}`}
                  title={item.label}
                  onMouseEnter={() => setHoveredAccent(item.id)}
                  onMouseLeave={() => setHoveredAccent((cur) => (cur === item.id ? null : cur))}
                  onFocus={() => setHoveredAccent(item.id)}
                  onBlur={() => setHoveredAccent((cur) => (cur === item.id ? null : cur))}
                  onClick={() => {
                    setAccent(item.id);
                    setHoveredAccent(null);
                    setDockOpen(false);
                  }}
                  className="h-full w-full rounded-full cursor-pointer transition-all duration-150 active:scale-90"
                  style={{
                    backgroundColor: item.hex,
                    transform: isHovered ? 'scale(1.24)' : active ? 'scale(1.10)' : 'scale(1)',
                    boxShadow: isHovered
                      ? `0 0 0 2.5px var(--cs-background-base), 0 0 0 4.5px ${item.hex}, 0 0 22px ${item.hex}, 0 10px 22px rgba(0,0,0,0.34)`
                      : active
                        ? `0 0 0 2.5px var(--cs-background-base), 0 0 0 4.5px ${item.hex}, 0 8px 18px rgba(0,0,0,0.28)`
                        : '0 6px 16px rgba(0,0,0,0.24), inset 0 1px 1.5px rgba(255,255,255,0.45)',
                  }}
                />
              </div>
            );
          })}

          {/* Floating Font Picker Popover (10 Live Fonts) */}
          {fontMenuOpen && (
            <div
              role="dialog"
              aria-label="Choose global font family"
              className="absolute right-16 bottom-0 w-64 rounded-2xl border p-2 z-20"
              style={{
                backgroundColor: theme === 'dark' ? 'rgba(26, 28, 36, 0.96)' : 'rgba(23, 23, 25, 0.96)',
                borderColor: 'rgba(255, 255, 255, 0.14)',
                backdropFilter: 'blur(20px) saturate(180%)',
                WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                boxShadow: '0 20px 44px -8px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
              }}
            >
              <div className="px-2.5 py-1.5 flex items-center justify-between border-b border-white/10 mb-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-white/70">System Font (10)</span>
                <span className="text-[10px] text-white/50">Live preview</span>
              </div>
              <div className="max-h-72 overflow-y-auto space-y-0.5 pr-0.5">
                {CORNERSTONE_FONTS.map((f) => {
                  const active = font === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => {
                        setFont(f.id);
                        setFontMenuOpen(false);
                      }}
                      className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl text-left cursor-pointer transition-colors hover:bg-white/10"
                      style={{
                        backgroundColor: active ? 'rgba(255, 255, 255, 0.14)' : 'transparent',
                        fontFamily: f.stack,
                      }}
                    >
                      <div className="min-w-0">
                        <div className="text-[13px] font-semibold text-white truncate">{f.label}</div>
                        <div className="text-[10.5px] text-white/55 truncate">{f.category}</div>
                      </div>
                      {active && <Check className="h-3.5 w-3.5 text-white shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Vertical Floating Pill (Collapsible with spring, staggered items, & subtle breathing idle cue) */}
          <motion.div
            layout
            transition={{ type: 'spring', stiffness: 420, damping: 30, mass: 0.8 }}
            className="relative z-10 flex flex-col items-center p-1.5 rounded-full border"
            style={{
              backgroundColor: theme === 'dark' ? 'rgba(26, 28, 36, 0.92)' : 'rgba(23, 23, 25, 0.94)',
              borderColor: 'rgba(255, 255, 255, 0.14)',
              backdropFilter: 'blur(20px) saturate(180%)',
              WebkitBackdropFilter: 'blur(20px) saturate(180%)',
              boxShadow: '0 16px 36px -6px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.16)',
            }}
          >
            {!dockExpanded && (
              <>
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-1 rounded-full"
                  animate={{
                    scale: [0.95, 1.45],
                    opacity: [0.85, 0],
                  }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    ease: 'easeOut',
                  }}
                  style={{
                    border: `2px solid ${CORNERSTONE_ACCENTS.find((a) => a.id === accent)?.hex ?? '#004cff'}`,
                  }}
                />
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full"
                  animate={{
                    scale: [1, 1.18, 1],
                    opacity: [0.45, 0.8, 0.45],
                  }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{
                    boxShadow: `0 0 18px 2px ${CORNERSTONE_ACCENTS.find((a) => a.id === accent)?.hex ?? '#004cff'}`,
                  }}
                />
              </>
            )}
            <AnimatePresence initial={false}>
              {dockExpanded && (
                <motion.div
                  key="dock-items"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{
                    opacity: 1,
                    height: 'auto',
                    transition: { type: 'spring', stiffness: 420, damping: 30, mass: 0.75 },
                  }}
                  exit={{
                    opacity: 0,
                    height: 0,
                    transition: { duration: 0.18, ease: [0.4, 0, 1, 1] },
                  }}
                  className="overflow-hidden flex flex-col items-center"
                >
                  <div className="flex flex-col items-center gap-1.5 pb-1.5">
                    {/* Top: Eyedropper Accent Picker Trigger */}
                    <motion.button
                      type="button"
                      initial={{ opacity: 0, y: 12, scale: 0.6 }}
                      animate={{ opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 460, damping: 24, delay: 0.09 } }}
                      exit={{ opacity: 0, y: 8, scale: 0.6, transition: { duration: 0.1 } }}
                      onClick={() => {
                        setFontMenuOpen(false);
                        setDockOpen((o) => !o);
                      }}
                      aria-label="Choose global accent color"
                      aria-expanded={dockOpen}
                      title="Choose accent color"
                      className="relative h-10 w-10 rounded-full inline-flex items-center justify-center text-white cursor-pointer transition-colors hover:bg-white/15 active:scale-95"
                      style={{
                        backgroundColor: dockOpen ? 'rgba(255, 255, 255, 0.18)' : 'rgba(255, 255, 255, 0.08)',
                        boxShadow: dockOpen ? 'inset 0 0 0 1.5px rgba(255,255,255,0.28)' : 'inset 0 0 0 1px rgba(255,255,255,0.12)',
                      }}
                    >
                      <Pipette className="h-[18px] w-[18px]" />
                      <span
                        className="absolute bottom-1.5 right-1.5 h-2 w-2 rounded-full ring-1 ring-black/60"
                        style={{ backgroundColor: CORNERSTONE_ACCENTS.find((a) => a.id === accent)?.hex ?? '#004cff' }}
                      />
                    </motion.button>

                    {/* Font Switcher Trigger */}
                    <motion.button
                      type="button"
                      initial={{ opacity: 0, y: 12, scale: 0.6 }}
                      animate={{ opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 460, damping: 24, delay: 0.06 } }}
                      exit={{ opacity: 0, y: 8, scale: 0.6, transition: { duration: 0.1 } }}
                      onClick={() => {
                        setDockOpen(false);
                        setFontMenuOpen((o) => !o);
                      }}
                      aria-label="Choose global font family"
                      aria-expanded={fontMenuOpen}
                      title={`Font: ${CORNERSTONE_FONTS.find((f) => f.id === font)?.label ?? 'Inter'}`}
                      className="h-10 w-10 rounded-full inline-flex items-center justify-center text-white/80 hover:text-white hover:bg-white/12 cursor-pointer transition-colors active:scale-95"
                      style={{
                        backgroundColor: fontMenuOpen ? 'rgba(255, 255, 255, 0.18)' : 'transparent',
                      }}
                    >
                      <Type className="h-[18px] w-[18px]" />
                    </motion.button>

                    {/* Directory / Overview Grid */}
                    <motion.button
                      type="button"
                      initial={{ opacity: 0, y: 12, scale: 0.6 }}
                      animate={{ opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 460, damping: 24, delay: 0.03 } }}
                      exit={{ opacity: 0, y: 8, scale: 0.6, transition: { duration: 0.1 } }}
                      onClick={() => {
                        setDockOpen(false);
                        setFontMenuOpen(false);
                        setDockExpanded(false);
                        navigateTab('components');
                      }}
                      aria-label="Browse all components"
                      title="All components"
                      className="h-10 w-10 rounded-full inline-flex items-center justify-center text-white/80 hover:text-white hover:bg-white/12 cursor-pointer transition-colors active:scale-95"
                    >
                      <Grip className="h-[18px] w-[18px]" />
                    </motion.button>

                    {/* Light / Dark Theme Toggle */}
                    <motion.button
                      type="button"
                      initial={{ opacity: 0, y: 12, scale: 0.6 }}
                      animate={{ opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 460, damping: 24, delay: 0 } }}
                      exit={{ opacity: 0, y: 8, scale: 0.6, transition: { duration: 0.1 } }}
                      onClick={toggleTheme}
                      aria-label={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
                      title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
                      className="h-10 w-10 rounded-full inline-flex items-center justify-center text-white/80 hover:text-white hover:bg-white/12 cursor-pointer transition-colors active:scale-95"
                    >
                      {theme === 'light' ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Compact Dock Toggle Button (Sliders when collapsed, X when expanded) */}
            <motion.button
              type="button"
              animate={!dockExpanded ? { scale: [1, 1.05, 1] } : { scale: 1 }}
              transition={
                !dockExpanded
                  ? { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
                  : { duration: 0.2 }
              }
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                if (dockExpanded) {
                  setDockOpen(false);
                  setFontMenuOpen(false);
                  setHoveredAccent(null);
                }
                setDockExpanded((v) => !v);
              }}
              aria-label={dockExpanded ? 'Collapse theme controls' : 'Open theme & typography controls'}
              aria-expanded={dockExpanded}
              title={dockExpanded ? 'Close controls' : 'Theme, Font & Accent'}
              className="relative h-10 w-10 rounded-full inline-flex items-center justify-center text-white cursor-pointer transition-colors hover:bg-white/15"
              style={{
                backgroundColor: dockExpanded ? 'rgba(255, 255, 255, 0.14)' : 'rgba(255, 255, 255, 0.08)',
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                {dockExpanded ? (
                  <motion.span
                    key="close-icon"
                    initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
                    transition={{ duration: 0.15 }}
                    className="inline-flex items-center justify-center"
                  >
                    <X className="h-[18px] w-[18px]" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="sliders-icon"
                    initial={{ opacity: 0, rotate: 90, scale: 0.6 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: -90, scale: 0.6 }}
                    transition={{ duration: 0.15 }}
                    className="inline-flex items-center justify-center"
                  >
                    <SlidersHorizontal className="h-[18px] w-[18px]" />
                    <span
                      className="absolute bottom-1.5 right-1.5 h-2 w-2 rounded-full ring-1 ring-black/60"
                      style={{ backgroundColor: CORNERSTONE_ACCENTS.find((a) => a.id === accent)?.hex ?? '#004cff' }}
                    />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </div>
    </CodeInspectorProvider>
  );
};
