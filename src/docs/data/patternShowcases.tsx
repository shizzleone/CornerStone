import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  CreditCard,
  DollarSign,
  FileText,
  Fingerprint,
  Globe,
  Heart,
  HelpCircle,
  Home,
  Key,
  Link2,
  LogOut,
  MessageSquare,
  Moon,
  MoreVertical,
  PictureInPicture2,
  Play,
  PlusSquare,
  Rocket,
  RotateCcw,
  RotateCw,
  Settings,
  ShoppingCart,
  Sliders,
  Star,
  Store,
  Tag,
  Trophy,
  User,
  UserCircle,
  Users,
  Video,
  VolumeX,
  Wrench,
  Maximize,
  Minus,
  Plus,
  Trash2,
  GitBranch,
} from 'lucide-react';
import { Badge, Button, ButtonTab, Card, Checkbox, SegmentedControl, Switch } from '../../components';
import { cn } from '../../lib/cn';
import { InspectBadge, useCodeInspector } from '../components/CodeInspectorDrawer';
import { PanoraShelvesShowcase } from '../components/PanoraShelvesShowcase';
import { Avatar } from '../../misc';
import {
  AreaChart,
  BarChart,
  BulletChart,
  DonutChart,
  FunnelChart,
  GaugeChart,
  GroupedBarChart,
  HeatmapChart,
  HistogramChart,
  HorizontalBarChart,
  MultiLineChart,
  RadarChart,
  RadialRingChart,
  SankeyChart,
  ScatterChart,
  SparklineCard,
  StackedBarChart,
  TimelineChart,
  TreemapChart,
  VideoPlayer,
  WaterfallChart,
} from '../../patterns';

/* ============================================================================
   1. SECTION BASE SHOWCASE — All 7 Figma Families, Orientations & Devices
============================================================================ */
type SectionFamily = 'header' | 'hero' | 'image-text' | 'image-based' | 'carousel' | 'cards' | 'text';

export const SectionBaseShowcase: React.FC = () => {
  const [family, setFamily] = useState<SectionFamily>('header');
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');

  // Section Header Title exact Figma controls
  const [hdrSize, setHdrSize] = useState<'hero' | 'd1' | 'd2' | 'd3' | 'heading'>('d2');
  const [hdrLayout, setHdrLayout] = useState<'vertical' | 'horizontal'>('vertical');
  const [hdrAlign, setHdrAlign] = useState<'left' | 'center' | 'right'>('left');
  const [hdrOnColor, setHdrOnColor] = useState(false);

  // Per-family variant selectors
  const [heroDesign, setHeroDesign] = useState<'full-page' | 'full-medium' | 'full-thin' | 'default' | 'align-left' | 'align-right'>('default');
  const [imgTextDesign, setImgTextDesign] = useState<'image-right' | 'image-left' | 'image-top' | 'image-bottom' | '1-big-2-small' | '4-col'>('image-right');
  const [imgBasedDesign, setImgBasedDesign] = useState<'1-large' | '2-large' | '3-medium' | 'grid-4' | 'grid-6' | 'right-aligned'>('grid-4');
  const [carouselDesign, setCarouselDesign] = useState<'full-large' | 'full-medium' | 'square-medium' | 'align-left' | 'align-right'>('full-large');
  const [cardsDesign, setCardsDesign] = useState<'4-col' | 'grid-left' | 'list-right' | 'double-list'>('4-col');
  const [textDesign, setTextDesign] = useState<'news' | 'article' | 'grid' | 'table' | 'big-text' | 'text-only'>('news');
  const [slide, setSlide] = useState(0);
  const [glassMode, setGlassMode] = useState<'light' | 'dark'>('light');

  const isMob = device === 'mobile';
  const frameCls = isMob ? 'max-w-[393px] mx-auto' : 'w-full';

  const hdrSizeCls: Record<typeof hdrSize, string> = {
    hero: 'text-[42px] sm:text-[52px] font-bold leading-[1.06] tracking-tight',
    d1: 'text-[36px] sm:text-[44px] font-bold leading-[1.1] tracking-tight',
    d2: 'text-[28px] sm:text-[36px] font-bold leading-[1.15] tracking-tight',
    d3: 'text-[24px] sm:text-[28px] font-bold leading-[1.2] tracking-tight',
    heading: 'text-[20px] sm:text-[22px] font-bold leading-[1.25]',
  };

  const slides = [
    { title: 'Token-First Foundations', subtitle: '400+ synced Light & Dark variables from Figma.', img: './images/blog-cover.jpg' },
    { title: 'Precision Hardware Craft', subtitle: 'Tactile surfaces, subtle elevation, and fluid spring motion.', img: './images/ecommerce-product.jpg' },
    { title: 'Cinematic Media Patterns', subtitle: 'Ready-to-ship video players, carousels, and galleries.', img: './images/video-poster.jpg' },
  ];

  return (
    <div className="space-y-6 w-full text-left">
      {/* Top Family + Device Orientation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {([
            ['header', 'Section Header Title'],
            ['hero', 'Hero Base (6)'],
            ['image-text', 'Image + Text (6)'],
            ['image-based', 'Image-Based (6)'],
            ['carousel', 'Carousel Base (5)'],
            ['cards', 'Cards-Based (4)'],
            ['text', 'Text-Based (6)'],
          ] as const).map(([id, label]) => {
            const active = family === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setFamily(id)}
                className="px-3 py-1.5 rounded-full text-[12px] font-semibold cursor-pointer transition-colors"
                style={{
                  backgroundColor: active ? 'var(--cs-background-primary)' : 'var(--cs-background-base)',
                  color: active ? 'var(--cs-label-white)' : 'var(--cs-label-secondary)',
                  border: '1px solid var(--cs-border-1)',
                }}
              >
                {label}
              </button>
            );
          })}
        </div>

        {family !== 'header' && (
          <SegmentedControl
            size="sm"
            value={device}
            onChange={(v) => setDevice(v as 'desktop' | 'mobile')}
            options={[
              { value: 'desktop', label: 'Desktop (1232px)' },
              { value: 'mobile', label: 'Mobile (393px)' },
            ]}
          />
        )}
      </div>

      {/* 1. SECTION HEADER TITLE — Exact Figma Size × Orientation × Alignment × On Color */}
      {family === 'header' && (
        <div className="space-y-5">
          <Card padding="md" className="flex flex-wrap items-center gap-4" style={{ borderRadius: 'var(--cs-radius-large)' }}>
            <SegmentedControl
              size="sm"
              value={hdrSize}
              onChange={(v) => setHdrSize(v as typeof hdrSize)}
              options={[
                { value: 'hero', label: 'Hero' },
                { value: 'd1', label: 'Display 1' },
                { value: 'd2', label: 'Display 2' },
                { value: 'd3', label: 'Display 3' },
                { value: 'heading', label: 'Heading' },
              ]}
            />
            <SegmentedControl
              size="sm"
              value={hdrLayout}
              onChange={(v) => setHdrLayout(v as 'vertical' | 'horizontal')}
              options={[
                { value: 'vertical', label: 'Vertical' },
                { value: 'horizontal', label: 'Horizontal' },
              ]}
            />
            <SegmentedControl
              size="sm"
              value={hdrAlign}
              onChange={(v) => setHdrAlign(v as 'left' | 'center' | 'right')}
              options={[
                { value: 'left', label: 'Left' },
                { value: 'center', label: 'Center' },
                { value: 'right', label: 'Right' },
              ]}
            />
            <Switch checked={hdrOnColor} onChange={setHdrOnColor} label="On color" />
          </Card>

          <div
            className="p-8 sm:p-12 rounded-2xl border transition-colors"
            style={{
              backgroundColor: hdrOnColor ? '#004cff' : 'var(--cs-background-base)',
              color: hdrOnColor ? '#ffffff' : 'var(--cs-label-primary)',
              borderColor: hdrOnColor ? 'transparent' : 'var(--cs-border-1)',
            }}
          >
            <div
              className={
                hdrLayout === 'horizontal'
                  ? 'grid grid-cols-1 md:grid-cols-12 gap-8 items-end'
                  : `flex flex-col gap-4 ${hdrAlign === 'center' ? 'items-center text-center mx-auto max-w-2xl' : hdrAlign === 'right' ? 'items-end text-right ml-auto max-w-2xl' : 'items-start text-left max-w-2xl'}`
              }
            >
              <div className={hdrLayout === 'horizontal' ? 'md:col-span-7 space-y-2' : 'space-y-2'}>
                <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: hdrOnColor ? 'rgba(255,255,255,0.75)' : 'var(--cs-label-accent)' }}>
                  Section Eyebrow
                </div>
                <h2 className={hdrSizeCls[hdrSize]}>
                  Build cohesive layouts at every scale
                </h2>
              </div>
              <div className={hdrLayout === 'horizontal' ? 'md:col-span-5 space-y-4' : 'space-y-4'}>
                <p className="text-[14.5px] leading-relaxed m-0" style={{ color: hdrOnColor ? 'rgba(255,255,255,0.85)' : 'var(--cs-label-secondary)' }}>
                  Every Cornerstone Section Header supports 5 typographic scales, Vertical or Horizontal orientation, Left/Center/Right alignment, and On-Color dark/accent surfaces.
                </p>
                <div className={`flex flex-wrap gap-2.5 ${hdrLayout === 'vertical' && hdrAlign === 'center' ? 'justify-center' : hdrLayout === 'vertical' && hdrAlign === 'right' ? 'justify-end' : ''}`}>
                  <Button variant={hdrOnColor ? 'inverse' : 'primary'} size="sm">Primary Action</Button>
                  <Button variant="secondary" size="sm">Learn More</Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. HERO SECTION BASE — 6 Figma Designs × Desktop/Mobile */}
      {family === 'hero' && (
        <div className="space-y-4">
          <SegmentedControl
            size="sm"
            value={heroDesign}
            onChange={(v) => setHeroDesign(v as typeof heroDesign)}
            options={[
              { value: 'full-page', label: 'Full Page' },
              { value: 'full-medium', label: 'Full Medium' },
              { value: 'full-thin', label: 'Full Thin' },
              { value: 'default', label: 'Default' },
              { value: 'align-left', label: 'Align Left' },
              { value: 'align-right', label: 'Align Right' },
            ]}
          />
          <div className={frameCls}>
            <Card padding={heroDesign.startsWith('full') ? 'none' : 'lg'} className="overflow-hidden" style={{ borderRadius: 'var(--cs-radius-xlarge)' }}>
              {heroDesign === 'full-page' && (
                <div className="relative h-[380px] flex items-center justify-center text-center p-8 text-white">
                  <img src="./images/blog-cover.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/50" />
                  <div className="relative z-10 max-w-xl space-y-4">
                    <Badge tone="blue" style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: '#fff' }}>Full Page Hero</Badge>
                    <h2 className="text-[32px] font-bold leading-tight">Design systems built for modern teams</h2>
                    <p className="text-[14px] text-white/85">Full-bleed photographic canvas with centered Display typography and high-contrast CTAs.</p>
                    <div className="flex justify-center gap-2.5"><Button variant="accent" size="sm">Get Started</Button><Button variant="inverse" size="sm">Explore</Button></div>
                  </div>
                </div>
              )}
              {(heroDesign === 'full-medium' || heroDesign === 'full-thin') && (
                <div className="space-y-5">
                  <div className="p-6 sm:p-8 text-center max-w-xl mx-auto space-y-3">
                    <h2 className="text-[28px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>
                      {heroDesign === 'full-medium' ? 'Full Medium Hero' : 'Full Thin Hero'}
                    </h2>
                    <p className="text-[13.5px]" style={{ color: 'var(--cs-label-secondary)' }}>Centered editorial header paired with an edge-to-edge full-width media strip.</p>
                    <div className="flex justify-center gap-2"><Button variant="primary" size="sm">Start Free</Button><Button variant="secondary" size="sm">Watch Demo</Button></div>
                  </div>
                  <img src="./images/blog-cover.jpg" alt="" className={heroDesign === 'full-thin' ? 'w-full h-40 object-cover' : 'w-full h-64 object-cover'} />
                </div>
              )}
              {heroDesign === 'default' && (
                <div className="space-y-6 text-center">
                  <div className="max-w-xl mx-auto space-y-3">
                    <Badge tone="blue">Default Hero</Badge>
                    <h2 className="text-[30px] font-bold leading-tight" style={{ color: 'var(--cs-label-primary)' }}>Build consistent interfaces faster</h2>
                    <p className="text-[13.5px]" style={{ color: 'var(--cs-label-secondary)' }}>Contained rounded media frame below centered Display heading and dual actions.</p>
                    <div className="flex justify-center gap-2.5"><Button variant="primary" size="sm">Get Started</Button><Button variant="secondary" size="sm">Documentation</Button></div>
                  </div>
                  <img src="./images/blog-cover.jpg" alt="" className="w-full h-56 object-cover rounded-2xl border" style={{ borderColor: 'var(--cs-border-1)' }} />
                </div>
              )}
              {(heroDesign === 'align-left' || heroDesign === 'align-right') && (
                <div className={`grid gap-6 items-center ${isMob ? 'grid-cols-1' : 'grid-cols-2'}`}>
                  <div className={`space-y-3 ${heroDesign === 'align-right' && !isMob ? 'order-2' : ''}`}>
                    <Badge tone="blue">{heroDesign === 'align-left' ? 'Align Left' : 'Align Right'}</Badge>
                    <h2 className="text-[26px] font-bold leading-tight" style={{ color: 'var(--cs-label-primary)' }}>Split Hero Section Orientation</h2>
                    <p className="text-[13.5px]" style={{ color: 'var(--cs-label-secondary)' }}>Asymmetric 50/50 hero pairing structured copy on one side with studio photography on the other.</p>
                    <div className="flex gap-2"><Button variant="accent" size="sm">Get Started</Button><Button variant="secondary" size="sm">Learn More</Button></div>
                  </div>
                  <img src="./images/ecommerce-product.jpg" alt="" className="w-full h-60 object-cover rounded-2xl border" style={{ borderColor: 'var(--cs-border-1)' }} />
                </div>
              )}
            </Card>
          </div>
        </div>
      )}

      {/* 3. IMAGE + TEXT SECTION BASE — 6 Figma Orientations */}
      {family === 'image-text' && (
        <div className="space-y-4">
          <SegmentedControl
            size="sm"
            value={imgTextDesign}
            onChange={(v) => setImgTextDesign(v as typeof imgTextDesign)}
            options={[
              { value: 'image-right', label: 'Image Right' },
              { value: 'image-left', label: 'Image Left' },
              { value: 'image-top', label: 'Image Top' },
              { value: 'image-bottom', label: 'Image Bottom' },
              { value: '1-big-2-small', label: '1 Big 2 Small' },
              { value: '4-col', label: '4 Col' },
            ]}
          />
          <div className={frameCls}>
            <Card padding="lg" style={{ borderRadius: 'var(--cs-radius-xlarge)' }}>
              {(imgTextDesign === 'image-right' || imgTextDesign === 'image-left') && (
                <div className={`grid gap-6 items-center ${isMob ? 'grid-cols-1' : 'grid-cols-2'}`}>
                  <div className={`space-y-3 ${imgTextDesign === 'image-left' && !isMob ? 'order-2' : ''}`}>
                    <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--cs-label-accent)' }}>Image + Text</div>
                    <h3 className="text-[22px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>Zero drift from Figma to code</h3>
                    <p className="text-[13.5px] leading-relaxed" style={{ color: 'var(--cs-label-secondary)' }}>Swap orientation cleanly between Image Left and Image Right while keeping vertical rhythm intact.</p>
                    <Button size="sm" variant="accent">Inspect Tokens</Button>
                  </div>
                  <img src="./images/ecommerce-product.jpg" alt="" className="w-full h-56 object-cover rounded-2xl" />
                </div>
              )}
              {(imgTextDesign === 'image-top' || imgTextDesign === 'image-bottom') && (
                <div className="flex flex-col gap-5">
                  <div className={imgTextDesign === 'image-top' ? 'order-2 space-y-2' : 'order-1 space-y-2'}>
                    <h3 className="text-[22px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>
                      {imgTextDesign === 'image-top' ? 'Image Top Orientation' : 'Image Bottom Orientation'}
                    </h3>
                    <p className="text-[13.5px]" style={{ color: 'var(--cs-label-secondary)' }}>Stacked full-width editorial block with clean typography hierarchy.</p>
                  </div>
                  <img src="./images/blog-cover.jpg" alt="" className={`${imgTextDesign === 'image-top' ? 'order-1' : 'order-2'} w-full h-52 object-cover rounded-2xl`} />
                </div>
              )}
              {imgTextDesign === '1-big-2-small' && (
                <div className={`grid gap-4 ${isMob ? 'grid-cols-1' : 'grid-cols-3'}`}>
                  <div className={isMob ? 'space-y-2' : 'col-span-2 space-y-2'}>
                    <img src="./images/blog-cover.jpg" alt="" className="w-full h-60 object-cover rounded-2xl" />
                    <div className="text-[15px] font-bold">Primary Feature Story</div>
                    <p className="text-[12.5px] m-0" style={{ color: 'var(--cs-label-secondary)' }}>Lead editorial block paired with two compact side highlights.</p>
                  </div>
                  <div className="space-y-4">
                    {[
                      { img: './images/ecommerce-product.jpg', t: 'Hardware Craft' },
                      { img: './images/video-poster.jpg', t: 'Film & Motion' },
                    ].map((it) => (
                      <div key={it.t} className="space-y-1.5">
                        <img src={it.img} alt="" className="w-full h-24 object-cover rounded-xl" />
                        <div className="text-[13px] font-semibold">{it.t}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {imgTextDesign === '4-col' && (
                <div className={`grid gap-4 ${isMob ? 'grid-cols-1' : 'grid-cols-4'}`}>
                  {['Tokens', 'Primitives', 'Patterns', 'Motion'].map((t, i) => (
                    <div key={t} className="space-y-2">
                      <img src={i % 2 === 0 ? './images/blog-cover.jpg' : './images/ecommerce-product.jpg'} alt="" className="w-full h-28 object-cover rounded-xl" />
                      <div className="text-[13.5px] font-bold">{t}</div>
                      <p className="text-[12px] m-0" style={{ color: 'var(--cs-label-secondary)' }}>Structured 4-column image + caption grid.</p>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
        </div>
      )}

      {/* 4. IMAGE-BASED SECTION BASE — 6 Figma Gallery Variants */}
      {family === 'image-based' && (
        <div className="space-y-4">
          <SegmentedControl
            size="sm"
            value={imgBasedDesign}
            onChange={(v) => setImgBasedDesign(v as typeof imgBasedDesign)}
            options={[
              { value: '1-large', label: '1 Large' },
              { value: '2-large', label: '2 Large' },
              { value: '3-medium', label: '3 Medium' },
              { value: 'grid-4', label: 'Grid 4' },
              { value: 'grid-6', label: 'Grid 6' },
              { value: 'right-aligned', label: 'Right Aligned' },
            ]}
          />
          <div className={frameCls}>
            <Card padding="lg" className="space-y-4" style={{ borderRadius: 'var(--cs-radius-xlarge)' }}>
              {imgBasedDesign === '1-large' && <img src="./images/blog-cover.jpg" alt="" className="w-full h-64 object-cover rounded-2xl" />}
              {imgBasedDesign === '2-large' && (
                <div className={`grid gap-4 ${isMob ? 'grid-cols-1' : 'grid-cols-2'}`}>
                  <img src="./images/blog-cover.jpg" alt="" className="w-full h-56 object-cover rounded-2xl" />
                  <img src="./images/ecommerce-product.jpg" alt="" className="w-full h-56 object-cover rounded-2xl" />
                </div>
              )}
              {imgBasedDesign === '3-medium' && (
                <div className={`grid gap-4 ${isMob ? 'grid-cols-1' : 'grid-cols-3'}`}>
                  {['./images/blog-cover.jpg', './images/ecommerce-product.jpg', './images/video-poster.jpg'].map((src, i) => (
                    <img key={i} src={src} alt="" className="w-full h-44 object-cover rounded-2xl" />
                  ))}
                </div>
              )}
              {(imgBasedDesign === 'grid-4' || imgBasedDesign === 'grid-6') && (
                <div className={`grid gap-3 ${isMob ? 'grid-cols-2' : imgBasedDesign === 'grid-4' ? 'grid-cols-2' : 'grid-cols-3'}`}>
                  {Array.from({ length: imgBasedDesign === 'grid-4' ? 4 : 6 }).map((_, i) => (
                    <img key={i} src={['./images/blog-cover.jpg', './images/ecommerce-product.jpg', './images/video-poster.jpg'][i % 3]} alt="" className="w-full h-36 object-cover rounded-xl" />
                  ))}
                </div>
              )}
              {imgBasedDesign === 'right-aligned' && (
                <div className={`grid gap-4 items-center ${isMob ? 'grid-cols-1' : 'grid-cols-12'}`}>
                  <div className={isMob ? 'space-y-2' : 'col-span-4 space-y-2'}>
                    <h3 className="text-[20px] font-bold">Right Aligned Media</h3>
                    <p className="text-[13px]" style={{ color: 'var(--cs-label-secondary)' }}>Compact left anchor column with wide right-aligned gallery showcase.</p>
                  </div>
                  <div className={isMob ? '' : 'col-span-8'}>
                    <img src="./images/blog-cover.jpg" alt="" className="w-full h-56 object-cover rounded-2xl" />
                  </div>
                </div>
              )}
            </Card>
          </div>
        </div>
      )}

      {/* 5. CAROUSEL SECTION BASE */}
      {family === 'carousel' && (
        <div className="space-y-4">
          <SegmentedControl
            size="sm"
            value={carouselDesign}
            onChange={(v) => setCarouselDesign(v as typeof carouselDesign)}
            options={[
              { value: 'full-large', label: 'Full Large' },
              { value: 'full-medium', label: 'Full Medium' },
              { value: 'square-medium', label: 'Square Medium' },
              { value: 'align-left', label: 'Align Left' },
              { value: 'align-right', label: 'Align Right' },
            ]}
          />
          <div className={frameCls}>
            <Card padding="lg" className="space-y-4" style={{ borderRadius: 'var(--cs-radius-xlarge)' }}>
              <div className="flex items-center justify-between">
                <h3 className="text-[18px] font-bold">Carousel Section ({carouselDesign})</h3>
                <div className="flex gap-1.5">
                  <Button size="sm" variant="secondary" iconOnly aria-label="Prev" onClick={() => setSlide((s) => (s - 1 + slides.length) % slides.length)}><ChevronLeft className="h-4 w-4" /></Button>
                  <Button size="sm" variant="secondary" iconOnly aria-label="Next" onClick={() => setSlide((s) => (s + 1) % slides.length)}><ChevronRight className="h-4 w-4" /></Button>
                </div>
              </div>
              <div className="overflow-hidden rounded-2xl border" style={{ borderColor: 'var(--cs-border-1)' }}>
                <div className="cs-carousel-track" style={{ transform: `translateX(-${slide * 100}%)` }}>
                  {slides.map((sl) => (
                    <div key={sl.title} className={`w-full shrink-0 relative ${carouselDesign === 'full-large' ? 'h-64' : 'h-48'}`}>
                      <img src={sl.img} alt={sl.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                      <div className={`absolute bottom-4 inset-x-4 text-white ${carouselDesign === 'align-right' ? 'text-right' : 'text-left'}`}>
                        <div className="text-[18px] font-bold">{sl.title}</div>
                        <div className="text-[12.5px] opacity-85">{sl.subtitle}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* 6. CARDS-BASED SECTION BASE */}
      {family === 'cards' && (
        <div className="space-y-4">
          <SegmentedControl
            size="sm"
            value={cardsDesign}
            onChange={(v) => setCardsDesign(v as typeof cardsDesign)}
            options={[
              { value: '4-col', label: '4 Col Cards' },
              { value: 'grid-left', label: 'Grid Left Align' },
              { value: 'list-right', label: 'List Right Align' },
              { value: 'double-list', label: 'Double List Right' },
            ]}
          />
          <div className={frameCls}>
            <Card padding="lg" style={{ borderRadius: 'var(--cs-radius-xlarge)' }}>
              {cardsDesign === '4-col' && (
                <div className={`grid gap-4 ${isMob ? 'grid-cols-1' : 'grid-cols-4'}`}>
                  {['Design Tokens', 'Components', 'Patterns', 'Motion'].map((t) => (
                    <div key={t} className="p-4 rounded-xl border space-y-2" style={{ backgroundColor: 'var(--cs-background-1)', borderColor: 'var(--cs-border-1)' }}>
                      <div className="text-[14px] font-bold">{t}</div>
                      <p className="text-[12px] m-0" style={{ color: 'var(--cs-label-secondary)' }}>Token-driven card block matching Figma 4-column Cards Base.</p>
                    </div>
                  ))}
                </div>
              )}
              {cardsDesign !== '4-col' && (
                <div className={`grid gap-6 ${isMob ? 'grid-cols-1' : 'grid-cols-12'}`}>
                  <div className={isMob ? 'space-y-2' : 'col-span-4 space-y-2'}>
                    <h3 className="text-[20px] font-bold">Structured Cards Base</h3>
                    <p className="text-[13px]" style={{ color: 'var(--cs-label-secondary)' }}>Left-anchored section title paired with right-aligned feature cards.</p>
                  </div>
                  <div className={isMob ? 'space-y-3' : cardsDesign === 'list-right' ? 'col-span-8 space-y-3' : 'col-span-8 grid grid-cols-2 gap-3'}>
                    {['Semantic Theming', 'WCAG Accessibility', 'Spring Motion', 'AI Contracts'].map((t) => (
                      <div key={t} className="p-4 rounded-xl border" style={{ backgroundColor: 'var(--cs-background-1)', borderColor: 'var(--cs-border-1)' }}>
                        <div className="text-[13.5px] font-bold">{t}</div>
                        <div className="text-[12px] mt-0.5" style={{ color: 'var(--cs-label-secondary)' }}>Consistent rhythm and surface contrast.</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          </div>
        </div>
      )}

      {/* 7. TEXT-BASED SECTION BASE */}
      {family === 'text' && (
        <div className="space-y-4">
          <SegmentedControl
            size="sm"
            value={textDesign}
            onChange={(v) => setTextDesign(v as typeof textDesign)}
            options={[
              { value: 'news', label: 'News Style' },
              { value: 'article', label: 'Article Style' },
              { value: 'grid', label: 'Grid' },
              { value: 'table', label: 'Table Style' },
              { value: 'big-text', label: 'Big Text' },
              { value: 'text-only', label: 'Text Only' },
            ]}
          />
          <div className={frameCls}>
            <Card padding="lg" style={{ borderRadius: 'var(--cs-radius-xlarge)' }}>
              {textDesign === 'big-text' && (
                <p className="text-[26px] sm:text-[32px] font-bold leading-snug tracking-tight m-0" style={{ color: 'var(--cs-label-primary)' }}>
                  Cornerstone unifies typography, spacing, color, and motion into one living design language across every platform.
                </p>
              )}
              {textDesign === 'table' && (
                <div className="divide-y" style={{ borderColor: 'var(--cs-border-1)' }}>
                  {[
                    ['2026 · v2.0', 'Unified Figma Token Pipeline', 'Design Systems'],
                    ['2026 · v1.8', 'Interactive Physics Spring Graphs', 'Motion'],
                    ['2026 · v1.5', 'Full Dark & Light Semantic Parity', 'Theming'],
                  ].map(([date, title, tag]) => (
                    <div key={title} className="py-3 flex flex-wrap items-center justify-between gap-2 text-[13px]">
                      <span className="font-mono text-[12px]" style={{ color: 'var(--cs-label-tertiary)' }}>{date}</span>
                      <span className="font-semibold flex-1 px-4">{title}</span>
                      <Badge tone="blue">{tag}</Badge>
                    </div>
                  ))}
                </div>
              )}
              {(textDesign === 'news' || textDesign === 'article' || textDesign === 'grid' || textDesign === 'text-only') && (
                <div className={`grid gap-6 ${isMob || textDesign === 'article' || textDesign === 'text-only' ? 'grid-cols-1' : 'grid-cols-3'}`}>
                  {['Architectural Clarity', 'Composable Primitives', 'Predictable Rhythm'].slice(0, textDesign === 'article' || textDesign === 'text-only' ? 1 : 3).map((h) => (
                    <div key={h} className="space-y-2">
                      <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--cs-label-accent)' }}>{textDesign}</div>
                      <h3 className="text-[18px] font-bold">{h}</h3>
                      <p className="text-[13.5px] leading-relaxed m-0" style={{ color: 'var(--cs-label-secondary)' }}>
                        Editorial typographic sections designed for long-form reading, release notes, newsrooms, and multi-column specifications.
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
        </div>
      )}

      {/* 8. ADAPTIVE LIQUID GLASS HERO & BENTO SECTION (Light & Dark Mode) */}
      <div className="space-y-3 pt-4 border-t" style={{ borderColor: 'var(--cs-border-1)' }}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--cs-label-accent)' }}>
              Liquid Glass Composition
            </div>
            <h3 className="text-[16px] font-bold m-0" style={{ color: 'var(--cs-label-primary)' }}>
              Adaptive Glass Hero &amp; Bento Section (Light &amp; Dark Modes)
            </h3>
          </div>
          <SegmentedControl
            size="sm"
            value={glassMode}
            onChange={(v) => setGlassMode(v as 'light' | 'dark')}
            options={[
              { value: 'light', label: 'Light Mode Glass' },
              { value: 'dark', label: 'Dark Mode Glass' },
            ]}
          />
        </div>

        <div
          data-glass-mode={glassMode}
          className="relative p-7 sm:p-9 rounded-3xl overflow-hidden border transition-all duration-300"
          style={{
            borderColor: 'var(--cs-border-1)',
            background:
              glassMode === 'light'
                ? 'radial-gradient(circle at 12% 14%, #60a5fa 0%, transparent 45%), radial-gradient(circle at 86% 20%, #818cf8 0%, transparent 48%), radial-gradient(circle at 32% 88%, #fed7aa 0%, #f1f5f9 72%)'
                : 'radial-gradient(circle at 18% 16%, rgba(56,189,248,0.28) 0%, transparent 46%), radial-gradient(circle at 84% 82%, rgba(168,85,247,0.28) 0%, transparent 48%), #060715',
          }}
        >
          <div className={`grid gap-6 items-center ${isMob ? 'grid-cols-1' : 'grid-cols-12'}`}>
            <div className={isMob ? 'space-y-4' : 'col-span-5 space-y-4'}>
              <Badge appearance="glass" size="sm" dot>Cornerstone 1.0 · WCAG AAA</Badge>
              <h2
                className="text-[28px] sm:text-[32px] font-bold leading-[1.12] tracking-tight m-0"
                style={{ color: 'var(--cs-glass-fg)' }}
              >
                Build luminous interfaces in Light &amp; Dark mode
              </h2>
              <p className="text-[13.5px] leading-relaxed m-0" style={{ color: 'var(--cs-glass-fg-muted)' }}>
                Frosted snow glass with dark ink in Light Mode and obsidian inner-glow glass with crisp white ink in Dark Mode.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <Button variant="glass" size="md">Preview in Figma</Button>
                <Button variant="accent" size="md">Get Started</Button>
              </div>
            </div>

            <div className={isMob ? 'grid grid-cols-1 gap-4' : 'col-span-7 grid grid-cols-2 gap-4'}>
              <Card glass="regular" padding="md">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[12px] font-semibold" style={{ color: 'var(--cs-glass-fg-muted)' }}>Active Energy</span>
                  <Badge appearance="glass" size="sm">Live</Badge>
                </div>
                <div className="text-[28px] font-bold tracking-tight" style={{ color: 'var(--cs-glass-fg)' }}>2.1 kW</div>
                <p className="text-[12px] mt-1 m-0" style={{ color: 'var(--cs-glass-fg-muted)' }}>48 kWh · 45% of monthly goal</p>
                <div className="mt-3 h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--cs-glass-divider)' }}>
                  <div className="h-full w-3/5 rounded-full bg-gradient-to-r from-[#38bdf8] to-[#3b82f6]" />
                </div>
              </Card>

              <Card glass="thick" padding="md">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[12px] font-semibold" style={{ color: 'var(--cs-glass-fg-muted)' }}>All-Access Pass</span>
                  <Badge appearance="glass" size="sm">-50%</Badge>
                </div>
                <div className="text-[28px] font-bold tracking-tight" style={{ color: 'var(--cs-glass-fg)' }}>
                  $49 <span className="text-[13px] font-normal line-through opacity-50">$99</span>
                </div>
                <p className="text-[12px] mt-1 m-0" style={{ color: 'var(--cs-glass-fg-muted)' }}>38 components · 21 patterns · Tokens</p>
                <div className="mt-3">
                  <Button variant="glass" size="sm" className="w-full justify-center">Buy now</Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   2. VIDEO PLAYER SHOWCASE — All 4 Figma Sizes + _Video Header + _Video progress
============================================================================ */
export const VideoPlayerShowcase: React.FC = () => {
  const [sizeView, setSizeView] = useState<'all' | 'full' | 'large' | 'medium' | 'small'>('all');

  return (
    <div className="space-y-10 w-full text-left">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SegmentedControl
          size="sm"
          value={sizeView}
          onChange={(v) => setSizeView(v as typeof sizeView)}
          options={[
            { value: 'all', label: 'All Figma Sizes (4)' },
            { value: 'full', label: 'Full Width' },
            { value: 'large', label: 'Large (Avatar)' },
            { value: 'medium', label: 'Medium' },
            { value: 'small', label: 'Small' },
          ]}
        />
        <span className="text-[12px]" style={{ color: 'var(--cs-label-secondary)' }}>
          Exact Figma `_Video Header`, `_Video progress` &amp; 4 Sizes
        </span>
      </div>

      {/* 1. Full Width */}
      {(sizeView === 'all' || sizeView === 'full') && (
        <div className="space-y-2">
          <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--cs-label-secondary)' }}>
            Size = Full width (Edge-to-Edge · Simple Header &amp; Progress)
          </div>
          <VideoPlayer size="full" headerVariant="simple" variant="simple" title="The Last Paint" subtitle="Documentary" durationSeconds={6267} />
        </div>
      )}

      {/* 2. Large with Advanced Avatar Header + PiP */}
      {(sizeView === 'all' || sizeView === 'large') && (
        <div className="space-y-2 max-w-4xl">
          <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--cs-label-secondary)' }}>
            Size = Large (Advanced Header: Lara McKensy Avatar + PiP + ⋮ · Advanced Progress)
          </div>
          <VideoPlayer
            size="large"
            headerVariant="advanced"
            variant="advanced"
            title="The Last Paint"
            subtitle="Documentary"
            authorName="Lara McKensy"
            authorRole="UX/UI Designer"
            authorAvatarSrc="./images/avatar-maya.jpg"
            durationSeconds={6267}
          />
        </div>
      )}

      {/* 3. Medium & Small */}
      {(sizeView === 'all' || sizeView === 'medium' || sizeView === 'small') && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {(sizeView === 'all' || sizeView === 'medium') && (
            <div className="lg:col-span-8 space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--cs-label-secondary)' }}>
                Size = Medium (Simple Header &amp; Simple Progress)
              </div>
              <VideoPlayer size="medium" headerVariant="simple" variant="simple" title="The Last Paint" subtitle="Documentary" durationSeconds={6267} />
            </div>
          )}
          {(sizeView === 'all' || sizeView === 'small') && (
            <div className="lg:col-span-4 space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--cs-label-secondary)' }}>
                Size = Small (Compact Card)
              </div>
              <VideoPlayer size="small" headerVariant="simple" variant="simple" title="The Last Paint" subtitle="Documentary" durationSeconds={6267} />
            </div>
          )}
        </div>
      )}

      {/* Standalone Figma Sub-components: _Video Header & _Video progress */}
      <div className="space-y-4 pt-6 border-t" style={{ borderColor: 'var(--cs-border-1)' }}>
        <div className="text-[13px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>
          Figma Sub-Components (`_Video Header` &amp; `_Video progress`)
        </div>
        <div className="rounded-2xl p-5 space-y-5 text-white" style={{ backgroundColor: '#000000' }}>
          {/* Simple Header */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div>
              <div className="text-[15px] font-bold">The Last Paint</div>
              <div className="text-[12px] text-white/70">Documentary</div>
            </div>
            <span className="h-8 w-8 rounded-full bg-white/10 inline-flex items-center justify-center"><MoreVertical className="h-4 w-4" /></span>
          </div>
          {/* Advanced Header */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <img src="./images/avatar-maya.jpg" alt="Lara McKensy" className="h-9 w-9 rounded-full object-cover" />
              <div>
                <div className="text-[13px] font-semibold">Lara McKensy</div>
                <div className="text-[11px] text-white/70">UX/UI Designer</div>
              </div>
            </div>
            <div className="flex gap-2">
              <span className="h-8 w-8 rounded-full bg-white/10 inline-flex items-center justify-center"><PictureInPicture2 className="h-4 w-4" /></span>
              <span className="h-8 w-8 rounded-full bg-white/10 inline-flex items-center justify-center"><MoreVertical className="h-4 w-4" /></span>
            </div>
          </div>
          {/* Simple Progress Bar */}
          <div className="flex items-center gap-3 pb-4 border-b border-white/10">
            <Play className="h-3.5 w-3.5 fill-current shrink-0" />
            <div className="h-[2px] flex-1 bg-white/25 rounded-full overflow-hidden"><div className="h-full w-[38%] bg-white" /></div>
            <span className="text-[11px] tabular-nums text-white/80">13:59</span>
            <span className="h-7 w-7 rounded-full bg-white/10 inline-flex items-center justify-center"><VolumeX className="h-3.5 w-3.5" /></span>
            <span className="h-7 w-7 rounded-full bg-white/10 inline-flex items-center justify-center"><Maximize className="h-3.5 w-3.5" /></span>
          </div>
          {/* Advanced Progress Bar */}
          <div className="space-y-2.5">
            <div className="flex items-end justify-between">
              <div>
                <div className="text-[14px] font-bold">The Last Paint</div>
                <div className="text-[11px] text-white/70">Documentary</div>
              </div>
              <span className="text-[11px] tabular-nums text-white/80">13:59 / 1:44:27</span>
            </div>
            <div className="h-[2px] w-full bg-white/25 rounded-full overflow-hidden"><div className="h-full w-[38%] bg-white" /></div>
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-2">
                <span className="h-8 w-8 rounded-full inline-flex items-center justify-center"><Play className="h-3.5 w-3.5 fill-current" /></span>
                <span className="h-8 w-8 rounded-full bg-white/10 inline-flex items-center justify-center"><RotateCcw className="h-3.5 w-3.5" /></span>
                <span className="h-8 w-8 rounded-full bg-white/10 inline-flex items-center justify-center"><RotateCw className="h-3.5 w-3.5" /></span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-8 w-8 rounded-full bg-white/10 inline-flex items-center justify-center"><VolumeX className="h-3.5 w-3.5" /></span>
                <span className="h-8 w-8 rounded-full bg-white/10 inline-flex items-center justify-center"><MessageSquare className="h-3.5 w-3.5" /></span>
                <span className="h-8 w-8 rounded-full bg-white/10 inline-flex items-center justify-center"><Maximize className="h-3.5 w-3.5" /></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   6. EXTENSIVE CATEGORIZED CHARTS SHOWCASE (5 Categories · 17 Patterns)
============================================================================ */
type ChartCategory = 'all' | 'trends' | 'comparison' | 'distribution' | 'composition' | 'flow';

const ChartInspectWrap: React.FC<{
  id: string;
  title: string;
  category: string;
  componentName: string;
  usageCode: string;
  preview: () => React.ReactNode;
  className?: string;
  children: React.ReactNode;
}> = ({ id, title, category, componentName, usageCode, preview, className, children }) => {
  const { openInspector } = useCodeInspector();
  return (
    <div className={cn('relative group', className)}>
      <InspectBadge
        label={`Inspect ${title} code`}
        onClick={() =>
          openInspector({
            id,
            title,
            category,
            summary: `Token-driven ${componentName} from Cornerstone Charts.`,
            importCode: `import { ${componentName} } from '@cornerstone/design-system';`,
            usageCode,
            renderPreview: preview,
          })
        }
      />
      {children}
    </div>
  );
};

export const ChartsShowcase: React.FC = () => {
  const [suiteTab, setSuiteTab] = useState<'shelves' | 'primitives'>('shelves');
  const [cat, setCat] = useState<ChartCategory>('all');
  const [replayKey, setReplayKey] = useState(0);
  const show = (c: Exclude<ChartCategory, 'all'>) => cat === 'all' || cat === c;

  return (
    <div className="space-y-6 w-full text-left">
      <div className="border-b" style={{ borderColor: 'var(--cs-border-1)' }}>
        <ButtonTab
          value={suiteTab}
          onChange={(v) => setSuiteTab(v as 'shelves' | 'primitives')}
          className="w-auto border-b-0"
          items={[
            { id: 'shelves', label: '42 Shelves · 366 Live Widgets' },
            { id: 'primitives', label: '20 Core Chart Primitives' },
          ]}
        />
      </div>

      {suiteTab === 'shelves' ? (
        <PanoraShelvesShowcase />
      ) : (
      <div className="space-y-8 w-full text-left">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="overflow-x-auto">
          <SegmentedControl
            size="sm"
            value={cat}
            onChange={(v) => setCat(v as ChartCategory)}
            options={[
              { value: 'all', label: 'All (20)' },
              { value: 'trends', label: 'Trends' },
              { value: 'comparison', label: 'Comparison' },
              { value: 'distribution', label: 'Distribution' },
              { value: 'composition', label: 'Composition' },
              { value: 'flow', label: 'Flow' },
            ]}
          />
        </div>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setReplayKey((k) => k + 1)}
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Replay Animations
        </Button>
      </div>

      <div key={`${cat}-${replayKey}`} className="space-y-8">

      {/* 1. TRENDS & TIME SERIES */}
      {show('trends') && (
        <div className="space-y-4">
          <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--cs-label-accent)' }}>
            01 · Trends &amp; Time Series
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <ChartInspectWrap
              id="chart-sparkline-mrr"
              title="Monthly Recurring Revenue"
              category="Trends"
              componentName="SparklineCard"
              usageCode={`<SparklineCard title="Monthly Recurring Revenue" value="$84.2k" delta="+18.4%" tone="green" data={[42, 48, 46, 54, 62, 68, 74, 84]} />`}
              preview={() => <SparklineCard title="Monthly Recurring Revenue" value="$84.2k" delta="+18.4%" tone="green" data={[42, 48, 46, 54, 62, 68, 74, 84]} />}
            >
              <SparklineCard title="Monthly Recurring Revenue" value="$84.2k" delta="+18.4%" tone="green" data={[42, 48, 46, 54, 62, 68, 74, 84]} />
            </ChartInspectWrap>
            <ChartInspectWrap
              id="chart-sparkline-workspaces"
              title="Active Workspaces"
              category="Trends"
              componentName="SparklineCard"
              usageCode={`<SparklineCard title="Active Workspaces" value="12,480" delta="+9.2%" tone="blue" data={[18, 21, 20, 25, 29, 31, 35, 39]} />`}
              preview={() => <SparklineCard title="Active Workspaces" value="12,480" delta="+9.2%" tone="blue" data={[18, 21, 20, 25, 29, 31, 35, 39]} />}
            >
              <SparklineCard title="Active Workspaces" value="12,480" delta="+9.2%" tone="blue" data={[18, 21, 20, 25, 29, 31, 35, 39]} />
            </ChartInspectWrap>
            <ChartInspectWrap
              id="chart-sparkline-error"
              title="Error Rate"
              category="Trends"
              componentName="SparklineCard"
              usageCode={`<SparklineCard title="Error Rate" value="0.14%" delta="-0.08%" tone="red" data={[28, 24, 26, 20, 18, 16, 15, 12]} />`}
              preview={() => <SparklineCard title="Error Rate" value="0.14%" delta="-0.08%" tone="red" data={[28, 24, 26, 20, 18, 16, 15, 12]} />}
            >
              <SparklineCard title="Error Rate" value="0.14%" delta="-0.08%" tone="red" data={[28, 24, 26, 20, 18, 16, 15, 12]} />
            </ChartInspectWrap>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <ChartInspectWrap
              id="chart-area"
              title="Area Trend"
              category="Trends"
              componentName="AreaChart"
              usageCode={`<AreaChart\n  data={[18, 24, 20, 31, 28, 38, 42, 48, 54]}\n  labels={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep']}\n  height={190}\n/>`}
              preview={() => <AreaChart data={[18, 24, 20, 31, 28, 38, 42, 48, 54]} labels={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep']} height={190} />}
            >
              <Card padding="lg" className="space-y-3 h-full">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-[15px] font-bold m-0" style={{ color: 'var(--cs-label-primary)' }}>Area Trend</h4>
                    <p className="text-[12px] m-0" style={{ color: 'var(--cs-label-secondary)' }}>Scrubbable spline with interactive point tooltips</p>
                  </div>
                  <Badge tone="blue" size="sm">AreaChart</Badge>
                </div>
                <AreaChart
                  data={[18, 24, 20, 31, 28, 38, 42, 48, 54]}
                  labels={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep']}
                  height={190}
                />
              </Card>
            </ChartInspectWrap>
            <ChartInspectWrap
              id="chart-multiline"
              title="Multi-Series Line"
              category="Trends"
              componentName="MultiLineChart"
              usageCode={`<MultiLineChart\n  labels={['W1', 'W2', 'W3', 'W4', 'W5', 'W6']}\n  series={[\n    { name: 'Desktop', data: [42, 54, 49, 68, 74, 86], color: 'var(--cs-button-accent-fill-default)' },\n    { name: 'Mobile', data: [28, 36, 44, 52, 61, 70], color: 'var(--cs-utility-purple-color)' },\n    { name: 'API', data: [16, 22, 26, 30, 38, 45], color: 'var(--cs-utility-green-color)' },\n  ]}\n/>`}
              preview={() => (
                <MultiLineChart
                  labels={['W1', 'W2', 'W3', 'W4', 'W5', 'W6']}
                  series={[
                    { name: 'Desktop', data: [42, 54, 49, 68, 74, 86], color: 'var(--cs-button-accent-fill-default)' },
                    { name: 'Mobile', data: [28, 36, 44, 52, 61, 70], color: 'var(--cs-utility-purple-color)' },
                    { name: 'API', data: [16, 22, 26, 30, 38, 45], color: 'var(--cs-utility-green-color)' },
                  ]}
                />
              )}
            >
              <Card padding="lg" className="space-y-3 h-full">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-[15px] font-bold m-0" style={{ color: 'var(--cs-label-primary)' }}>Multi-Series Line</h4>
                    <p className="text-[12px] m-0" style={{ color: 'var(--cs-label-secondary)' }}>Click legend items to isolate or compare series</p>
                  </div>
                  <Badge tone="purple" size="sm">MultiLineChart</Badge>
                </div>
                <MultiLineChart
                  labels={['W1', 'W2', 'W3', 'W4', 'W5', 'W6']}
                  series={[
                    { name: 'Desktop', data: [42, 54, 49, 68, 74, 86], color: 'var(--cs-button-accent-fill-default)' },
                    { name: 'Mobile', data: [28, 36, 44, 52, 61, 70], color: 'var(--cs-utility-purple-color)' },
                    { name: 'API', data: [16, 22, 26, 30, 38, 45], color: 'var(--cs-utility-green-color)' },
                  ]}
                />
              </Card>
            </ChartInspectWrap>
          </div>
        </div>
      )}

      {/* 2. COMPARISON & RANKING */}
      {show('comparison') && (
        <div className="space-y-4">
          <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--cs-label-accent)' }}>
            02 · Comparison &amp; Ranking
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <ChartInspectWrap
              id="chart-bar"
              title="Vertical Bar"
              category="Comparison"
              componentName="BarChart"
              usageCode={`<BarChart\n  items={[\n    { label: 'Mon', value: 42 },\n    { label: 'Tue', value: 68 },\n    { label: 'Wed', value: 55 },\n    { label: 'Thu', value: 84 },\n    { label: 'Fri', value: 76 },\n  ]}\n/>`}
              preview={() => (
                <BarChart
                  items={[
                    { label: 'Mon', value: 42 },
                    { label: 'Tue', value: 68 },
                    { label: 'Wed', value: 55 },
                    { label: 'Thu', value: 84 },
                    { label: 'Fri', value: 76 },
                  ]}
                />
              )}
            >
              <Card padding="lg" className="space-y-3 h-full">
                <div className="flex items-center justify-between">
                  <h4 className="text-[15px] font-bold m-0" style={{ color: 'var(--cs-label-primary)' }}>Vertical Bar</h4>
                  <Badge tone="blue" size="sm">BarChart</Badge>
                </div>
                <BarChart
                  items={[
                    { label: 'Mon', value: 42 },
                    { label: 'Tue', value: 68 },
                    { label: 'Wed', value: 55 },
                    { label: 'Thu', value: 84 },
                    { label: 'Fri', value: 76 },
                  ]}
                />
              </Card>
            </ChartInspectWrap>
            <ChartInspectWrap
              id="chart-stacked-bar"
              title="Stacked Bar"
              category="Comparison"
              componentName="StackedBarChart"
              usageCode={`<StackedBarChart\n  categories={['Q1', 'Q2', 'Q3', 'Q4']}\n  series={[\n    { name: 'Enterprise', color: 'var(--cs-button-accent-fill-default)', data: [42, 56, 64, 78] },\n    { name: 'Pro', color: 'var(--cs-utility-purple-color)', data: [28, 34, 38, 44] },\n    { name: 'Starter', color: 'var(--cs-utility-green-color)', data: [18, 20, 22, 26] },\n  ]}\n/>`}
              preview={() => (
                <StackedBarChart
                  categories={['Q1', 'Q2', 'Q3', 'Q4']}
                  series={[
                    { name: 'Enterprise', color: 'var(--cs-button-accent-fill-default)', data: [42, 56, 64, 78] },
                    { name: 'Pro', color: 'var(--cs-utility-purple-color)', data: [28, 34, 38, 44] },
                    { name: 'Starter', color: 'var(--cs-utility-green-color)', data: [18, 20, 22, 26] },
                  ]}
                />
              )}
            >
              <Card padding="lg" className="space-y-3 h-full">
                <div className="flex items-center justify-between">
                  <h4 className="text-[15px] font-bold m-0" style={{ color: 'var(--cs-label-primary)' }}>Stacked Bar</h4>
                  <Badge tone="purple" size="sm">StackedBarChart</Badge>
                </div>
                <StackedBarChart
                  categories={['Q1', 'Q2', 'Q3', 'Q4']}
                  series={[
                    { name: 'Enterprise', color: 'var(--cs-button-accent-fill-default)', data: [42, 56, 64, 78] },
                    { name: 'Pro', color: 'var(--cs-utility-purple-color)', data: [28, 34, 38, 44] },
                    { name: 'Starter', color: 'var(--cs-utility-green-color)', data: [18, 20, 22, 26] },
                  ]}
                />
              </Card>
            </ChartInspectWrap>
            <ChartInspectWrap
              id="chart-horizontal-bar"
              title="Ranked Horizontal"
              category="Comparison"
              componentName="HorizontalBarChart"
              usageCode={`<HorizontalBarChart\n  items={[\n    { label: 'Buttons', value: 94, formatted: '94%' },\n    { label: 'Cards', value: 86, formatted: '86%' },\n    { label: 'Date Picker', value: 72, formatted: '72%' },\n    { label: 'Popover', value: 64, formatted: '64%' },\n  ]}\n/>`}
              preview={() => (
                <HorizontalBarChart
                  items={[
                    { label: 'Buttons', value: 94, formatted: '94%' },
                    { label: 'Cards', value: 86, formatted: '86%' },
                    { label: 'Date Picker', value: 72, formatted: '72%' },
                    { label: 'Popover', value: 64, formatted: '64%' },
                  ]}
                />
              )}
            >
              <Card padding="lg" className="space-y-4 h-full">
                <div className="flex items-center justify-between">
                  <h4 className="text-[15px] font-bold m-0" style={{ color: 'var(--cs-label-primary)' }}>Ranked Horizontal</h4>
                  <Badge tone="green" size="sm">HorizontalBar</Badge>
                </div>
                <HorizontalBarChart
                  items={[
                    { label: 'Buttons', value: 94, formatted: '94%' },
                    { label: 'Cards', value: 86, formatted: '86%' },
                    { label: 'Date Picker', value: 72, formatted: '72%' },
                    { label: 'Popover', value: 64, formatted: '64%' },
                  ]}
                />
              </Card>
            </ChartInspectWrap>
            <ChartInspectWrap
              id="chart-grouped-bar"
              title="Grouped Bar"
              category="Comparison"
              componentName="GroupedBarChart"
              usageCode={`<GroupedBarChart\n  categories={['Q1', 'Q2', 'Q3', 'Q4']}\n  series={[\n    { name: 'Web', color: 'var(--cs-button-accent-fill-default)', data: [48, 62, 74, 92] },\n    { name: 'iOS', color: 'var(--cs-utility-purple-color)', data: [34, 48, 58, 76] },\n    { name: 'Android', color: 'var(--cs-utility-green-color)', data: [24, 38, 46, 62] },\n  ]}\n/>`}
              preview={() => (
                <GroupedBarChart
                  categories={['Q1', 'Q2', 'Q3', 'Q4']}
                  series={[
                    { name: 'Web', color: 'var(--cs-button-accent-fill-default)', data: [48, 62, 74, 92] },
                    { name: 'iOS', color: 'var(--cs-utility-purple-color)', data: [34, 48, 58, 76] },
                    { name: 'Android', color: 'var(--cs-utility-green-color)', data: [24, 38, 46, 62] },
                  ]}
                />
              )}
            >
              <Card padding="lg" className="space-y-4 h-full">
                <div className="flex items-center justify-between">
                  <h4 className="text-[15px] font-bold m-0" style={{ color: 'var(--cs-label-primary)' }}>Grouped Bar</h4>
                  <Badge tone="blue" size="sm">GroupedBarChart</Badge>
                </div>
                <GroupedBarChart
                  categories={['Q1', 'Q2', 'Q3', 'Q4']}
                  series={[
                    { name: 'Web', color: 'var(--cs-button-accent-fill-default)', data: [48, 62, 74, 92] },
                    { name: 'iOS', color: 'var(--cs-utility-purple-color)', data: [34, 48, 58, 76] },
                    { name: 'Android', color: 'var(--cs-utility-green-color)', data: [24, 38, 46, 62] },
                  ]}
                />
              </Card>
            </ChartInspectWrap>
            <ChartInspectWrap
              id="chart-bullet"
              title="Target vs. Actual"
              category="Comparison"
              componentName="BulletChart"
              className="lg:col-span-2"
              usageCode={`<BulletChart\n  items={[\n    { label: 'Design Coverage', actual: 94, target: 90 },\n    { label: 'Token Adoption', actual: 88, target: 95 },\n    { label: 'Test Pass Rate', actual: 99, target: 98 },\n  ]}\n/>`}
              preview={() => (
                <BulletChart
                  items={[
                    { label: 'Design Coverage', actual: 94, target: 90 },
                    { label: 'Token Adoption', actual: 88, target: 95 },
                    { label: 'Test Pass Rate', actual: 99, target: 98 },
                  ]}
                />
              )}
            >
              <Card padding="lg" className="space-y-4 h-full">
                <div className="flex items-center justify-between">
                  <h4 className="text-[15px] font-bold m-0" style={{ color: 'var(--cs-label-primary)' }}>Target vs. Actual</h4>
                  <Badge tone="orange" size="sm">BulletChart</Badge>
                </div>
                <BulletChart
                  items={[
                    { label: 'Design Coverage', actual: 94, target: 90 },
                    { label: 'Token Adoption', actual: 88, target: 95 },
                    { label: 'Test Pass Rate', actual: 99, target: 98 },
                  ]}
                />
              </Card>
            </ChartInspectWrap>
            <ChartInspectWrap
              id="chart-waterfall"
              title="MRR Bridge Waterfall"
              category="Comparison"
              componentName="WaterfallChart"
              usageCode={`<WaterfallChart\n  steps={[\n    { label: 'Start', delta: 62, total: true },\n    { label: 'New', delta: 24 },\n    { label: 'Expand', delta: 14 },\n    { label: 'Churn', delta: -12 },\n    { label: 'End', delta: 88, total: true },\n  ]}\n/>`}
              preview={() => (
                <WaterfallChart
                  steps={[
                    { label: 'Start', delta: 62, total: true },
                    { label: 'New', delta: 24 },
                    { label: 'Expand', delta: 14 },
                    { label: 'Churn', delta: -12 },
                    { label: 'End', delta: 88, total: true },
                  ]}
                />
              )}
            >
              <Card padding="lg" className="space-y-4 h-full">
                <div className="flex items-center justify-between">
                  <h4 className="text-[15px] font-bold m-0" style={{ color: 'var(--cs-label-primary)' }}>MRR Bridge Waterfall</h4>
                  <Badge tone="green" size="sm">WaterfallChart</Badge>
                </div>
                <WaterfallChart
                  steps={[
                    { label: 'Start', delta: 62, total: true },
                    { label: 'New', delta: 24 },
                    { label: 'Expand', delta: 14 },
                    { label: 'Churn', delta: -12 },
                    { label: 'End', delta: 88, total: true },
                  ]}
                />
              </Card>
            </ChartInspectWrap>
          </div>
        </div>
      )}

      {/* 3. DISTRIBUTION & CORRELATION */}
      {show('distribution') && (
        <div className="space-y-4">
          <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--cs-label-accent)' }}>
            03 · Distribution &amp; Correlation
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <ChartInspectWrap
              id="chart-scatter"
              title="Scatter Plot"
              category="Distribution"
              componentName="ScatterChart"
              usageCode={`<ScatterChart\n  points={[\n    { x: 14, y: 26, r: 5, label: 'Alpha (14, 26)' },\n    { x: 28, y: 48, r: 7, label: 'Beta (28, 48)' },\n    { x: 58, y: 74, r: 8, label: 'Delta (58, 74)' },\n    { x: 88, y: 88, r: 9, label: 'Zeta (88, 88)' },\n  ]}\n/>`}
              preview={() => (
                <ScatterChart
                  points={[
                    { x: 14, y: 26, r: 5, label: 'Alpha (14, 26)' },
                    { x: 28, y: 48, r: 7, label: 'Beta (28, 48)' },
                    { x: 42, y: 42, r: 6, label: 'Gamma (42, 42)' },
                    { x: 58, y: 74, r: 8, label: 'Delta (58, 74)' },
                    { x: 76, y: 66, r: 6, label: 'Epsilon (76, 66)' },
                    { x: 88, y: 88, r: 9, label: 'Zeta (88, 88)' },
                  ]}
                />
              )}
            >
              <Card padding="lg" className="space-y-3 h-full">
                <div className="flex items-center justify-between">
                  <h4 className="text-[15px] font-bold m-0" style={{ color: 'var(--cs-label-primary)' }}>Scatter Plot</h4>
                  <Badge tone="blue" size="sm">ScatterChart</Badge>
                </div>
                <ScatterChart
                  points={[
                    { x: 14, y: 26, r: 5, label: 'Alpha (14, 26)' },
                    { x: 28, y: 48, r: 7, label: 'Beta (28, 48)' },
                    { x: 42, y: 42, r: 6, label: 'Gamma (42, 42)' },
                    { x: 58, y: 74, r: 8, label: 'Delta (58, 74)' },
                    { x: 76, y: 66, r: 6, label: 'Epsilon (76, 66)' },
                    { x: 88, y: 88, r: 9, label: 'Zeta (88, 88)' },
                  ]}
                />
              </Card>
            </ChartInspectWrap>
            <ChartInspectWrap
              id="chart-heatmap"
              title="Activity Heatmap"
              category="Distribution"
              componentName="HeatmapChart"
              usageCode={`<HeatmapChart\n  rows={['Mon', 'Wed', 'Fri', 'Sun']}\n  cols={['9a', '11a', '1p', '3p', '5p', '7p']}\n  matrix={[\n    [2, 5, 8, 6, 4, 1],\n    [4, 9, 7, 8, 5, 2],\n    [3, 7, 9, 6, 3, 2],\n    [1, 2, 4, 3, 2, 1],\n  ]}\n/>`}
              preview={() => (
                <HeatmapChart
                  rows={['Mon', 'Wed', 'Fri', 'Sun']}
                  cols={['9a', '11a', '1p', '3p', '5p', '7p']}
                  matrix={[
                    [2, 5, 8, 6, 4, 1],
                    [4, 9, 7, 8, 5, 2],
                    [3, 7, 9, 6, 3, 2],
                    [1, 2, 4, 3, 2, 1],
                  ]}
                />
              )}
            >
              <Card padding="lg" className="space-y-3 h-full">
                <div className="flex items-center justify-between">
                  <h4 className="text-[15px] font-bold m-0" style={{ color: 'var(--cs-label-primary)' }}>Activity Heatmap</h4>
                  <Badge tone="green" size="sm">HeatmapChart</Badge>
                </div>
                <HeatmapChart
                  rows={['Mon', 'Wed', 'Fri', 'Sun']}
                  cols={['9a', '11a', '1p', '3p', '5p', '7p']}
                  matrix={[
                    [2, 5, 8, 6, 4, 1],
                    [4, 9, 7, 8, 5, 2],
                    [3, 7, 9, 6, 3, 2],
                    [1, 2, 4, 3, 2, 1],
                  ]}
                />
              </Card>
            </ChartInspectWrap>
            <ChartInspectWrap
              id="chart-radar"
              title="Multi-Axis Radar"
              category="Distribution"
              componentName="RadarChart"
              usageCode={`<RadarChart\n  axes={['Speed', 'A11y', 'Tokens', 'Motion', 'Docs']}\n  series={[\n    { name: 'Cornerstone', values: [94, 98, 100, 92, 96], color: 'var(--cs-button-accent-fill-default)' },\n    { name: 'Baseline', values: [70, 68, 60, 55, 65], color: 'var(--cs-utility-orange-color)' },\n  ]}\n/>`}
              preview={() => (
                <RadarChart
                  axes={['Speed', 'A11y', 'Tokens', 'Motion', 'Docs']}
                  series={[
                    { name: 'Cornerstone', values: [94, 98, 100, 92, 96], color: 'var(--cs-button-accent-fill-default)' },
                    { name: 'Baseline', values: [70, 68, 60, 55, 65], color: 'var(--cs-utility-orange-color)' },
                  ]}
                />
              )}
            >
              <Card padding="lg" className="space-y-3 h-full">
                <div className="flex items-center justify-between">
                  <h4 className="text-[15px] font-bold m-0" style={{ color: 'var(--cs-label-primary)' }}>Multi-Axis Radar</h4>
                  <Badge tone="purple" size="sm">RadarChart</Badge>
                </div>
                <RadarChart
                  axes={['Speed', 'A11y', 'Tokens', 'Motion', 'Docs']}
                  series={[
                    { name: 'Cornerstone', values: [94, 98, 100, 92, 96], color: 'var(--cs-button-accent-fill-default)' },
                    { name: 'Baseline', values: [70, 68, 60, 55, 65], color: 'var(--cs-utility-orange-color)' },
                  ]}
                />
              </Card>
            </ChartInspectWrap>
            <ChartInspectWrap
              id="chart-histogram"
              title="Latency Distribution"
              category="Distribution"
              componentName="HistogramChart"
              usageCode={`<HistogramChart\n  bins={[\n    { range: '0-20ms', count: 14 },\n    { range: '20-40ms', count: 38 },\n    { range: '40-60ms', count: 64 },\n    { range: '60-80ms', count: 42 },\n    { range: '80-100ms', count: 18 },\n    { range: '100ms+', count: 7 },\n  ]}\n/>`}
              preview={() => (
                <HistogramChart
                  bins={[
                    { range: '0-20ms', count: 14 },
                    { range: '20-40ms', count: 38 },
                    { range: '40-60ms', count: 64 },
                    { range: '60-80ms', count: 42 },
                    { range: '80-100ms', count: 18 },
                    { range: '100ms+', count: 7 },
                  ]}
                />
              )}
            >
              <Card padding="lg" className="space-y-3 h-full">
                <div className="flex items-center justify-between">
                  <h4 className="text-[15px] font-bold m-0" style={{ color: 'var(--cs-label-primary)' }}>Latency Distribution</h4>
                  <Badge tone="orange" size="sm">HistogramChart</Badge>
                </div>
                <HistogramChart
                  bins={[
                    { range: '0-20ms', count: 14 },
                    { range: '20-40ms', count: 38 },
                    { range: '40-60ms', count: 64 },
                    { range: '60-80ms', count: 42 },
                    { range: '80-100ms', count: 18 },
                    { range: '100ms+', count: 7 },
                  ]}
                />
              </Card>
            </ChartInspectWrap>
          </div>
        </div>
      )}

      {/* 4. COMPOSITION & PART-TO-WHOLE */}
      {show('composition') && (
        <div className="space-y-4">
          <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--cs-label-accent)' }}>
            04 · Composition &amp; Gauges
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <ChartInspectWrap
              id="chart-donut"
              title="Channel Donut"
              category="Composition"
              componentName="DonutChart"
              usageCode={`<DonutChart\n  slices={[\n    { label: 'Direct', value: 34, color: 'var(--cs-button-accent-fill-default)' },\n    { label: 'Organic', value: 28, color: 'var(--cs-utility-green-color)' },\n    { label: 'Referral', value: 22, color: 'var(--cs-utility-purple-color)' },\n    { label: 'Social', value: 16, color: 'var(--cs-utility-orange-color)' },\n  ]}\n/>`}
              preview={() => (
                <DonutChart
                  slices={[
                    { label: 'Direct', value: 34, color: 'var(--cs-button-accent-fill-default)' },
                    { label: 'Organic', value: 28, color: 'var(--cs-utility-green-color)' },
                    { label: 'Referral', value: 22, color: 'var(--cs-utility-purple-color)' },
                    { label: 'Social', value: 16, color: 'var(--cs-utility-orange-color)' },
                  ]}
                />
              )}
            >
              <Card padding="lg" className="flex flex-col items-center justify-center space-y-3 h-full">
                <div className="w-full flex items-center justify-between">
                  <h4 className="text-[15px] font-bold m-0" style={{ color: 'var(--cs-label-primary)' }}>Channel Donut</h4>
                  <Badge tone="blue" size="sm">DonutChart</Badge>
                </div>
                <DonutChart
                  slices={[
                    { label: 'Direct', value: 34, color: 'var(--cs-button-accent-fill-default)' },
                    { label: 'Organic', value: 28, color: 'var(--cs-utility-green-color)' },
                    { label: 'Referral', value: 22, color: 'var(--cs-utility-purple-color)' },
                    { label: 'Social', value: 16, color: 'var(--cs-utility-orange-color)' },
                  ]}
                />
              </Card>
            </ChartInspectWrap>
            <ChartInspectWrap
              id="chart-gauge"
              title="Radial KPI Gauge"
              category="Composition"
              componentName="GaugeChart"
              usageCode={`<GaugeChart value={94} label="System Adoption" subtitle="WCAG AAA Passing" />`}
              preview={() => <GaugeChart value={94} label="System Adoption" subtitle="WCAG AAA Passing" />}
            >
              <Card padding="lg" className="flex flex-col items-center justify-center space-y-4 h-full">
                <div className="w-full flex items-center justify-between">
                  <h4 className="text-[15px] font-bold m-0" style={{ color: 'var(--cs-label-primary)' }}>Radial KPI Gauge</h4>
                  <Badge tone="green" size="sm">GaugeChart</Badge>
                </div>
                <GaugeChart value={94} label="System Adoption" subtitle="WCAG AAA Passing" />
              </Card>
            </ChartInspectWrap>
            <ChartInspectWrap
              id="chart-treemap"
              title="Bundle Breakdown"
              category="Composition"
              componentName="TreemapChart"
              usageCode={`<TreemapChart\n  items={[\n    { label: 'Components', value: 44, color: 'var(--cs-button-accent-fill-default)' },\n    { label: 'Patterns', value: 26, color: 'var(--cs-utility-purple-color)' },\n    { label: 'Tokens', value: 18, color: 'var(--cs-utility-green-color)' },\n    { label: 'Icons', value: 12, color: 'var(--cs-utility-orange-color)' },\n  ]}\n/>`}
              preview={() => (
                <TreemapChart
                  items={[
                    { label: 'Components', value: 44, color: 'var(--cs-button-accent-fill-default)' },
                    { label: 'Patterns', value: 26, color: 'var(--cs-utility-purple-color)' },
                    { label: 'Tokens', value: 18, color: 'var(--cs-utility-green-color)' },
                    { label: 'Icons', value: 12, color: 'var(--cs-utility-orange-color)' },
                  ]}
                />
              )}
            >
              <Card padding="lg" className="space-y-4 h-full">
                <div className="flex items-center justify-between">
                  <h4 className="text-[15px] font-bold m-0" style={{ color: 'var(--cs-label-primary)' }}>Bundle Breakdown</h4>
                  <Badge tone="purple" size="sm">TreemapChart</Badge>
                </div>
                <TreemapChart
                  items={[
                    { label: 'Components', value: 44, color: 'var(--cs-button-accent-fill-default)' },
                    { label: 'Patterns', value: 26, color: 'var(--cs-utility-purple-color)' },
                    { label: 'Tokens', value: 18, color: 'var(--cs-utility-green-color)' },
                    { label: 'Icons', value: 12, color: 'var(--cs-utility-orange-color)' },
                  ]}
                />
              </Card>
            </ChartInspectWrap>
            <ChartInspectWrap
              id="chart-radial-rings"
              title="Concentric KPI Rings"
              category="Composition"
              componentName="RadialRingChart"
              className="lg:col-span-3"
              usageCode={`<RadialRingChart\n  rings={[\n    { label: 'Accessibility', value: 96, color: 'var(--cs-button-accent-fill-default)' },\n    { label: 'Token Coverage', value: 84, color: 'var(--cs-utility-purple-color)' },\n    { label: 'Performance', value: 92, color: 'var(--cs-utility-green-color)' },\n  ]}\n/>`}
              preview={() => (
                <RadialRingChart
                  rings={[
                    { label: 'Accessibility', value: 96, color: 'var(--cs-button-accent-fill-default)' },
                    { label: 'Token Coverage', value: 84, color: 'var(--cs-utility-purple-color)' },
                    { label: 'Performance', value: 92, color: 'var(--cs-utility-green-color)' },
                  ]}
                />
              )}
            >
              <Card padding="lg" className="space-y-4 h-full">
                <div className="flex items-center justify-between">
                  <h4 className="text-[15px] font-bold m-0" style={{ color: 'var(--cs-label-primary)' }}>Concentric KPI Rings</h4>
                  <Badge tone="blue" size="sm">RadialRingChart</Badge>
                </div>
                <RadialRingChart
                  rings={[
                    { label: 'Accessibility', value: 96, color: 'var(--cs-button-accent-fill-default)' },
                    { label: 'Token Coverage', value: 84, color: 'var(--cs-utility-purple-color)' },
                    { label: 'Performance', value: 92, color: 'var(--cs-utility-green-color)' },
                  ]}
                />
              </Card>
            </ChartInspectWrap>
          </div>
        </div>
      )}

      {/* 5. FLOW & RELATIONSHIPS */}
      {show('flow') && (
        <div className="space-y-4">
          <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--cs-label-accent)' }}>
            05 · Flow &amp; Conversion
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <ChartInspectWrap
              id="chart-funnel"
              title="Conversion Funnel"
              category="Flow"
              componentName="FunnelChart"
              usageCode={`<FunnelChart\n  stages={[\n    { label: 'Visited Landing', value: 24800, pct: '100%' },\n    { label: 'Explored Components', value: 16400, pct: '66%' },\n    { label: 'Copied Code', value: 9200, pct: '37%' },\n    { label: 'Installed Package', value: 4850, pct: '20%' },\n  ]}\n/>`}
              preview={() => (
                <FunnelChart
                  stages={[
                    { label: 'Visited Landing', value: 24800, pct: '100%' },
                    { label: 'Explored Components', value: 16400, pct: '66%' },
                    { label: 'Copied Code', value: 9200, pct: '37%' },
                    { label: 'Installed Package', value: 4850, pct: '20%' },
                  ]}
                />
              )}
            >
              <Card padding="lg" className="space-y-4 h-full">
                <div className="flex items-center justify-between">
                  <h4 className="text-[15px] font-bold m-0" style={{ color: 'var(--cs-label-primary)' }}>Conversion Funnel</h4>
                  <Badge tone="blue" size="sm">FunnelChart</Badge>
                </div>
                <FunnelChart
                  stages={[
                    { label: 'Visited Landing', value: 24800, pct: '100%' },
                    { label: 'Explored Components', value: 16400, pct: '66%' },
                    { label: 'Copied Code', value: 9200, pct: '37%' },
                    { label: 'Installed Package', value: 4850, pct: '20%' },
                  ]}
                />
              </Card>
            </ChartInspectWrap>
            <ChartInspectWrap
              id="chart-sankey"
              title="Attribution Sankey"
              category="Flow"
              componentName="SankeyChart"
              usageCode={`<SankeyChart />`}
              preview={() => <SankeyChart />}
            >
              <Card padding="lg" className="space-y-4 h-full">
                <div className="flex items-center justify-between">
                  <h4 className="text-[15px] font-bold m-0" style={{ color: 'var(--cs-label-primary)' }}>Attribution Sankey</h4>
                  <Badge tone="purple" size="sm">SankeyChart</Badge>
                </div>
                <SankeyChart />
              </Card>
            </ChartInspectWrap>
            <ChartInspectWrap
              id="chart-timeline"
              title="Release Milestone Flow"
              category="Flow"
              componentName="TimelineChart"
              className="lg:col-span-2"
              usageCode={`<TimelineChart\n  phases={[\n    { label: 'Tokens & Foundations', startPct: 0, widthPct: 35, status: 'Done', color: 'var(--cs-utility-green-color)' },\n    { label: 'Core Components', startPct: 20, widthPct: 45, status: 'Done', color: 'var(--cs-button-accent-fill-default)' },\n    { label: 'Charts & Motion', startPct: 50, widthPct: 40, status: 'Active', color: 'var(--cs-utility-purple-color)' },\n  ]}\n/>`}
              preview={() => (
                <TimelineChart
                  phases={[
                    { label: 'Tokens & Foundations', startPct: 0, widthPct: 35, status: 'Done', color: 'var(--cs-utility-green-color)' },
                    { label: 'Core Components', startPct: 20, widthPct: 45, status: 'Done', color: 'var(--cs-button-accent-fill-default)' },
                    { label: 'Charts & Motion', startPct: 50, widthPct: 40, status: 'Active', color: 'var(--cs-utility-purple-color)' },
                  ]}
                />
              )}
            >
              <Card padding="lg" className="space-y-4 h-full">
                <div className="flex items-center justify-between">
                  <h4 className="text-[15px] font-bold m-0" style={{ color: 'var(--cs-label-primary)' }}>Release Milestone Flow</h4>
                  <Badge tone="green" size="sm">TimelineChart</Badge>
                </div>
                <TimelineChart
                  phases={[
                    { label: 'Tokens & Foundations', startPct: 0, widthPct: 35, status: 'Done', color: 'var(--cs-utility-green-color)' },
                    { label: 'Core Components', startPct: 20, widthPct: 45, status: 'Done', color: 'var(--cs-button-accent-fill-default)' },
                    { label: 'Charts & Motion', startPct: 50, widthPct: 40, status: 'Active', color: 'var(--cs-utility-purple-color)' },
                  ]}
                />
              </Card>
            </ChartInspectWrap>
          </div>
        </div>
      )}
      </div>
      </div>
      )}
    </div>
  );
};

/* ============================================================================
   3. MENU SHOWCASE — Exact Figma Dropdown Base, 9 Context Menus, Mega & Overlay
============================================================================ */
export const MenuShowcase: React.FC = () => {
  const [tab, setTab] = useState<'context' | 'mega' | 'dropdown' | 'overlay'>('context');
  const [nestedOpen, setNestedOpen] = useState(true);
  const [darkModeSwitch, setDarkModeSwitch] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<'john' | 'maria'>('john');
  const [clicked, setClicked] = useState<string | null>(null);

  const hit = (label: string) => {
    setClicked(label);
    window.setTimeout(() => setClicked(null), 2200);
  };

  const beakCls = 'absolute -top-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rotate-45 border-t border-l';

  return (
    <div className="space-y-8 w-full text-left">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SegmentedControl
          size="sm"
          value={tab}
          onChange={(v) => setTab(v as typeof tab)}
          options={[
            { value: 'context', label: 'Context Menus (9)' },
            { value: 'mega', label: 'Mega Menus' },
            { value: 'dropdown', label: 'Dropdown Base (4)' },
            { value: 'overlay', label: 'Overlay Menu' },
          ]}
        />
        {clicked && (
          <span className="cs-animate-pop text-[12px] font-semibold px-3 py-1 rounded-full" style={{ backgroundColor: 'var(--cs-layer-accent-1-default)', color: 'var(--cs-label-accent)' }}>
            Clicked: {clicked}
          </span>
        )}
      </div>

      {/* 1. ALL CONTEXT DROPDOWN MENUS FROM FIGMA */}
      {tab === 'context' && (
        <div className="space-y-10">
          {/* Row 1: Basic Dropdown + Nested Dropdown Menu */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div className="space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--cs-label-secondary)' }}>Basic Dropdown</div>
              <div className="w-[190px] p-2 rounded-2xl border space-y-0.5" style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)', boxShadow: 'var(--cs-shadow-lg)' }}>
                {[
                  { label: 'Tutorial', icon: <Video className="h-4 w-4" /> },
                  { label: 'Marketplace', icon: <Store className="h-4 w-4" /> },
                  { label: 'Tools', icon: <Wrench className="h-4 w-4" /> },
                  { label: 'Donations', icon: <DollarSign className="h-4 w-4" /> },
                  { label: 'FAQs', icon: <HelpCircle className="h-4 w-4" /> },
                ].map((it) => (
                  <button
                    key={it.label}
                    type="button"
                    onClick={() => hit(it.label)}
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[13px] font-medium cursor-pointer hover:bg-[var(--cs-layer-primary-1-default)]"
                    style={{ color: 'var(--cs-label-primary)' }}
                  >
                    <span style={{ color: 'var(--cs-label-secondary)' }}>{it.icon}</span>
                    {it.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--cs-label-secondary)' }}>Nested Dropdown Menu (click Tools ▸)</div>
              <div className="flex items-start gap-2">
                <div className="w-[190px] p-2 rounded-2xl border space-y-0.5 shrink-0" style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)', boxShadow: 'var(--cs-shadow-lg)' }}>
                  {[
                    { label: 'Tutorial', icon: <Video className="h-4 w-4" /> },
                    { label: 'Marketplace', icon: <Store className="h-4 w-4" /> },
                    { label: 'Tools', icon: <Wrench className="h-4 w-4" />, sub: true },
                    { label: 'Donations', icon: <DollarSign className="h-4 w-4" /> },
                    { label: 'FAQs', icon: <HelpCircle className="h-4 w-4" /> },
                  ].map((it) => (
                    <button
                      key={it.label}
                      type="button"
                      onClick={() => (it.sub ? setNestedOpen((o) => !o) : hit(it.label))}
                      className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-[13px] font-medium cursor-pointer transition-colors hover:bg-[var(--cs-layer-primary-1-default)]"
                      style={{
                        backgroundColor: it.sub && nestedOpen ? 'var(--cs-layer-primary-1-default)' : undefined,
                        color: 'var(--cs-label-primary)',
                      }}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <span style={{ color: 'var(--cs-label-secondary)' }}>{it.icon}</span>
                        {it.label}
                      </span>
                      {it.sub && <ChevronRight className="h-3.5 w-3.5 opacity-60" />}
                    </button>
                  ))}
                </div>
                {nestedOpen && (
                  <div className="cs-animate-pop w-[170px] mt-16 p-2 rounded-2xl border space-y-0.5" style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)', boxShadow: 'var(--cs-shadow-lg)' }}>
                    {['Hammer', 'Screwdriver', 'Wrench', 'Pliers', 'Tape Measure'].map((tool) => (
                      <button
                        key={tool}
                        type="button"
                        onClick={() => hit(`Tools → ${tool}`)}
                        className="w-full text-left px-3 py-2 rounded-xl text-[13px] font-medium cursor-pointer hover:bg-[var(--cs-layer-primary-1-default)]"
                        style={{ color: 'var(--cs-label-primary)' }}
                      >
                        {tool}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Row 2: Group Dropdown + Contextual Popover */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div className="space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--cs-label-secondary)' }}>Group Dropdown</div>
              <div className="w-[240px] p-2.5 rounded-2xl border space-y-1" style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)', boxShadow: 'var(--cs-shadow-lg)' }}>
                {[
                  { label: 'Home', icon: <Home className="h-4 w-4" /> },
                  { label: 'Users', icon: <Users className="h-4 w-4" /> },
                  { label: 'Organizations', icon: <Building2 className="h-4 w-4" /> },
                ].map((it) => (
                  <button key={it.label} type="button" onClick={() => hit(it.label)} className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl text-[13px] font-medium cursor-pointer hover:bg-[var(--cs-layer-primary-1-default)]">
                    <span style={{ color: 'var(--cs-label-secondary)' }}>{it.icon}</span>{it.label}
                  </button>
                ))}
                <div className="px-2.5 pt-2.5 pb-1 text-[11px] font-medium" style={{ color: 'var(--cs-label-tertiary)' }}>Configure</div>
                {[
                  { label: 'User & Authentication', icon: <Fingerprint className="h-4 w-4" /> },
                  { label: 'Sessions', icon: <FileText className="h-4 w-4" /> },
                  { label: 'Settings', icon: <Settings className="h-4 w-4" /> },
                  { label: 'Account portal', icon: <UserCircle className="h-4 w-4" /> },
                  { label: 'Customization', icon: <Sliders className="h-4 w-4" /> },
                ].map((it) => (
                  <button key={it.label} type="button" onClick={() => hit(it.label)} className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl text-[13px] font-medium cursor-pointer hover:bg-[var(--cs-layer-primary-1-default)]">
                    <span style={{ color: 'var(--cs-label-secondary)' }}>{it.icon}</span>{it.label}
                  </button>
                ))}
                <div className="px-2.5 pt-2.5 pb-1 text-[11px] font-medium" style={{ color: 'var(--cs-label-tertiary)' }}>Developer</div>
                {[
                  { label: 'API Keys', icon: <Key className="h-4 w-4" /> },
                  { label: 'Paths', icon: <Link2 className="h-4 w-4" /> },
                  { label: 'Domains', icon: <Globe className="h-4 w-4" /> },
                  { label: 'Plan & Bills', icon: <CreditCard className="h-4 w-4" /> },
                ].map((it) => (
                  <button key={it.label} type="button" onClick={() => hit(it.label)} className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl text-[13px] font-medium cursor-pointer hover:bg-[var(--cs-layer-primary-1-default)]">
                    <span style={{ color: 'var(--cs-label-secondary)' }}>{it.icon}</span>{it.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--cs-label-secondary)' }}>Contextual Popover (with Soft-Blue Icon Tiles)</div>
              <div className="relative mt-3 w-full max-w-[300px] p-3.5 rounded-2xl border space-y-1.5" style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)', boxShadow: 'var(--cs-shadow-lg)' }}>
                <span className={beakCls} style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)' }} />
                {[
                  { icon: <Rocket className="h-4 w-4" />, title: 'Starting Your Business', sub: 'A Guide to Getting Started' },
                  { icon: <User className="h-4 w-4" />, title: 'Reaching Customers', sub: 'Strategies for Engagement' },
                  { icon: <Trophy className="h-4 w-4" />, title: 'Selling Anywhere', sub: 'Tips for Success' },
                  { icon: <Tag className="h-4 w-4" />, title: 'Selling Across Platforms', sub: 'Marketing Channels' },
                ].map((it) => (
                  <button key={it.title} type="button" onClick={() => hit(it.title)} className="w-full flex items-center gap-3 p-2 rounded-xl text-left cursor-pointer hover:bg-[var(--cs-layer-primary-1-default)]">
                    <span className="h-9 w-9 rounded-xl inline-flex items-center justify-center shrink-0" style={{ backgroundColor: '#edf3ff', color: '#004cff' }}>
                      {it.icon}
                    </span>
                    <div className="leading-tight">
                      <div className="text-[13px] font-semibold" style={{ color: 'var(--cs-label-primary)' }}>{it.title}</div>
                      <div className="text-[11.5px] mt-0.5" style={{ color: 'var(--cs-label-secondary)' }}>{it.sub}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Row 3: Profile Dashboard + Notifications & Quick Access + Multi-Account & Settings */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {/* Profile Dashboard Menu */}
            <div className="space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--cs-label-secondary)' }}>Profile Dashboard Menu</div>
              <div className="relative mt-3 w-full max-w-[260px] p-3 rounded-2xl border space-y-2" style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)', boxShadow: 'var(--cs-shadow-lg)' }}>
                <span className={beakCls} style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)' }} />
                <div className="flex items-center justify-between pb-2 border-b" style={{ borderColor: 'var(--cs-border-1)' }}>
                  <div className="flex items-center gap-2.5">
                    <Avatar name="John Snow" src="./images/avatar-daniel.jpg" size="sm" />
                    <div className="leading-tight">
                      <div className="text-[13px] font-semibold">John Snow</div>
                      <div className="text-[11px]" style={{ color: 'var(--cs-label-secondary)' }}>John@voit.io</div>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 opacity-50" />
                </div>
                {['Workspace Overview', 'Team Members', 'Billing & Plans', 'API Access'].map((l) => (
                  <button key={l} type="button" onClick={() => hit(l)} className="w-full text-left px-2 py-1.5 rounded-lg text-[13px] cursor-pointer hover:bg-[var(--cs-layer-primary-1-default)]">
                    {l}
                  </button>
                ))}
                <div className="pt-2 border-t" style={{ borderColor: 'var(--cs-border-1)' }}>
                  <button type="button" onClick={() => hit('Logout')} className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-[13px] font-medium cursor-pointer hover:bg-[var(--cs-layer-primary-1-default)]">
                    <LogOut className="h-4 w-4 opacity-70" /> Logout
                  </button>
                </div>
              </div>
            </div>

            {/* Notifications & Quick Access (with 40% progress bar) */}
            <div className="space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--cs-label-secondary)' }}>Notifications &amp; Quick Access</div>
              <div className="relative mt-3 w-full max-w-[260px] p-3 rounded-2xl border space-y-2" style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)', boxShadow: 'var(--cs-shadow-lg)' }}>
                <span className={beakCls} style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)' }} />
                <div className="flex items-center justify-between pb-2 border-b" style={{ borderColor: 'var(--cs-border-1)' }}>
                  <div className="flex items-center gap-2.5">
                    <Avatar name="John Snow" src="./images/avatar-daniel.jpg" size="sm" />
                    <div className="leading-tight">
                      <div className="text-[13px] font-semibold">John Snow</div>
                      <div className="text-[11px]" style={{ color: 'var(--cs-label-secondary)' }}>John@voit.io</div>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 opacity-50" />
                </div>
                {['Notifications', 'Saved Drafts', 'Activity Log'].map((l) => (
                  <button key={l} type="button" onClick={() => hit(l)} className="w-full text-left px-2 py-1.5 rounded-lg text-[13px] cursor-pointer hover:bg-[var(--cs-layer-primary-1-default)]">
                    {l}
                  </button>
                ))}
                <div className="pt-2 border-t space-y-1.5 px-1" style={{ borderColor: 'var(--cs-border-1)' }}>
                  <div className="h-1.5 w-full rounded-full overflow-hidden" style={{ backgroundColor: 'var(--cs-layer-primary-1-default)' }}>
                    <div className="h-full w-[40%] rounded-full" style={{ backgroundColor: '#004cff' }} />
                  </div>
                  <div className="flex items-center justify-between text-[11px]" style={{ color: 'var(--cs-label-secondary)' }}>
                    <span>Storage</span>
                    <span className="tabular-nums font-semibold">40%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Multi-Account & Settings (exact Figma match!) */}
            <div className="space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--cs-label-secondary)' }}>Multi-Account &amp; Settings</div>
              <div className="relative mt-3 w-full max-w-[280px] p-3.5 rounded-2xl border space-y-2.5" style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)', boxShadow: 'var(--cs-shadow-lg)' }}>
                <span className={beakCls} style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)' }} />
                {[
                  { id: 'john' as const, name: 'John Snow', email: 'John@voit.io', src: './images/avatar-daniel.jpg' },
                  { id: 'maria' as const, name: 'Maria Oslo', email: 'Maria@voit.io', src: './images/avatar-maya.jpg' },
                ].map((acc) => (
                  <button
                    key={acc.id}
                    type="button"
                    onClick={() => setSelectedAccount(acc.id)}
                    className="w-full flex items-center justify-between gap-2 p-1.5 rounded-xl text-left cursor-pointer hover:bg-[var(--cs-layer-primary-1-default)]"
                  >
                    <div className="flex items-center gap-2.5">
                      <Avatar name={acc.name} src={acc.src} size="sm" />
                      <div className="leading-tight">
                        <div className="text-[13px] font-semibold">{acc.name}</div>
                        <div className="text-[11px]" style={{ color: 'var(--cs-label-secondary)' }}>{acc.email}</div>
                      </div>
                    </div>
                    {selectedAccount === acc.id && <Check className="h-4 w-4" style={{ color: '#004cff' }} />}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => hit('Logout of All Accounts')}
                  className="w-full py-2 px-3 rounded-xl text-[12.5px] font-medium inline-flex items-center justify-center gap-2 cursor-pointer hover:opacity-85"
                  style={{ backgroundColor: 'var(--cs-background-1)', color: 'var(--cs-label-primary)' }}
                >
                  <LogOut className="h-3.5 w-3.5" /> Logout of All Accounts
                </button>
                <div className="pt-1 space-y-1">
                  <div className="flex items-center justify-between px-1.5 py-1.5">
                    <span className="inline-flex items-center gap-2.5 text-[13px] font-medium">
                      <Moon className="h-4 w-4 opacity-70" /> Dark Mode
                    </span>
                    <Switch checked={darkModeSwitch} onChange={setDarkModeSwitch} />
                  </div>
                  <button type="button" onClick={() => hit('Manage Account')} className="w-full flex items-center gap-2.5 px-1.5 py-1.5 rounded-lg text-[13px] cursor-pointer hover:bg-[var(--cs-layer-primary-1-default)]">
                    <UserCircle className="h-4 w-4 opacity-70" /> Manage Account
                  </button>
                  <button type="button" onClick={() => hit('Add Account')} className="w-full flex items-center gap-2.5 px-1.5 py-1.5 rounded-lg text-[13px] cursor-pointer hover:bg-[var(--cs-layer-primary-1-default)]">
                    <PlusSquare className="h-4 w-4 opacity-70" /> Add Account
                  </button>
                </div>
                <div className="pt-2 border-t" style={{ borderColor: 'var(--cs-border-1)' }}>
                  <button type="button" onClick={() => hit('Logout')} className="w-full flex items-center gap-2.5 px-1.5 py-1 rounded-lg text-[13px] font-medium cursor-pointer hover:bg-[var(--cs-layer-primary-1-default)]">
                    <LogOut className="h-4 w-4 opacity-70" /> Logout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. EXACT FIGMA MEGA MENUS (Content-Rich + Feature-Packed) */}
      {tab === 'mega' && (
        <div className="space-y-10">
          {/* Content-Rich Mega Menu (exact match to Figma with #00449E Customer Story 65X Card!) */}
          <div className="space-y-2">
            <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--cs-label-secondary)' }}>
              Content-Rich Mega Menu (with Electric Blue Customer Story Card)
            </div>
            <div
              className="relative mt-3 p-6 rounded-3xl border grid grid-cols-1 lg:grid-cols-12 gap-6"
              style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)', boxShadow: 'var(--cs-shadow-xl)' }}
            >
              <span className="absolute -top-1.5 left-24 h-3 w-3 rotate-45 border-t border-l" style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)' }} />
              {[0, 1].map((col) => (
                <div key={col} className={`lg:col-span-4 space-y-2 ${col === 1 ? 'lg:border-l lg:pl-6' : ''}`} style={{ borderColor: 'var(--cs-border-1)' }}>
                  {[
                    { icon: <Rocket className="h-4 w-4" />, title: 'Starting Business', sub: 'A guide to getting started' },
                    { icon: <User className="h-4 w-4" />, title: 'Reaching Customers', sub: 'Strategies for Engagement' },
                    { icon: <Trophy className="h-4 w-4" />, title: 'Selling Anywhere', sub: 'Tips for Success' },
                    { icon: <ShoppingCart className="h-4 w-4" />, title: 'Marketing', sub: 'Market channel' },
                    { icon: <DollarSign className="h-4 w-4" />, title: 'Managing Finance', sub: 'Money Management' },
                  ].map((item) => (
                    <button
                      key={`${col}-${item.title}`}
                      type="button"
                      onClick={() => hit(item.title)}
                      className="w-full flex items-start gap-3 p-2 rounded-xl text-left cursor-pointer hover:bg-[var(--cs-layer-primary-1-default)]"
                    >
                      <span className="mt-0.5 shrink-0" style={{ color: 'var(--cs-label-primary)' }}>{item.icon}</span>
                      <div className="leading-tight">
                        <div className="text-[13.5px] font-semibold" style={{ color: 'var(--cs-label-primary)' }}>{item.title}</div>
                        <div className="text-[11.5px] mt-0.5" style={{ color: 'var(--cs-label-secondary)' }}>{item.sub}</div>
                      </div>
                    </button>
                  ))}
                </div>
              ))}
              {/* Exact Figma Deep Blue Customer Story Card */}
              <div
                className="lg:col-span-4 rounded-2xl p-6 text-white flex flex-col justify-between gap-8"
                style={{ backgroundColor: '#00449e' }}
              >
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-[11.5px] font-semibold" style={{ backgroundColor: '#007aff' }}>
                    Customer Story
                  </span>
                  <button
                    type="button"
                    onClick={() => hit('Customer Story')}
                    aria-label="Open Customer Story"
                    className="h-9 w-9 rounded-full bg-white/10 hover:bg-white/20 inline-flex items-center justify-center cursor-pointer"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
                <div className="text-[22px] font-bold leading-snug">
                  Innovation &amp; Custom Solutions for your Digital Future
                </div>
                <div>
                  <div className="text-[36px] font-bold leading-none">65X</div>
                  <div className="text-[12.5px] text-white/75 mt-1">Faster grow with us.</div>
                </div>
              </div>
            </div>
          </div>

          {/* Feature-Packed Mega Menu (exact match to Figma with Soft-Blue Icon Tiles & Hire Now! CTA) */}
          <div className="space-y-2">
            <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--cs-label-secondary)' }}>
              Feature-Packed Mega Menu (3 Columns + Hire Now! CTA)
            </div>
            <div
              className="relative mt-3 rounded-3xl border overflow-hidden grid grid-cols-1 lg:grid-cols-12"
              style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)', boxShadow: 'var(--cs-shadow-xl)' }}
            >
              <div className="lg:col-span-4 p-6 space-y-3">
                <div className="text-[12px] font-medium" style={{ color: 'var(--cs-label-tertiary)' }}>Feature</div>
                {[
                  { icon: <Rocket className="h-4 w-4" />, title: 'Starting Your Business', sub: 'A Guide to Getting Started' },
                  { icon: <User className="h-4 w-4" />, title: 'Reaching Customers', sub: 'Strategies for Engagement' },
                  { icon: <Trophy className="h-4 w-4" />, title: 'Selling Anywhere', sub: 'Tips for Success' },
                  { icon: <Tag className="h-4 w-4" />, title: 'Selling Across Platforms', sub: 'Marketing Channels' },
                ].map((it) => (
                  <button key={it.title} type="button" onClick={() => hit(it.title)} className="w-full flex items-center gap-3 p-2 rounded-xl text-left cursor-pointer hover:bg-[var(--cs-layer-primary-1-default)]">
                    <span className="h-10 w-10 rounded-xl inline-flex items-center justify-center shrink-0" style={{ backgroundColor: '#edf3ff', color: '#004cff' }}>
                      {it.icon}
                    </span>
                    <div className="leading-tight">
                      <div className="text-[13.5px] font-semibold">{it.title}</div>
                      <div className="text-[11.5px] mt-0.5" style={{ color: 'var(--cs-label-secondary)' }}>{it.sub}</div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="lg:col-span-4 p-6 space-y-5">
                <div className="space-y-2.5">
                  <div className="text-[12px] font-medium" style={{ color: 'var(--cs-label-tertiary)' }}>Services</div>
                  {[
                    { icon: <GitBranch className="h-4 w-4" />, title: 'Connecting with Clients', sub: 'Building Relationships' },
                    { icon: <Tag className="h-4 w-4" />, title: 'Selling Across Platforms', sub: 'Marketing Channels' },
                  ].map((it) => (
                    <button key={it.title} type="button" onClick={() => hit(it.title)} className="w-full flex items-center gap-3 p-2 rounded-xl text-left cursor-pointer hover:bg-[var(--cs-layer-primary-1-default)]">
                      <span className="h-10 w-10 rounded-xl inline-flex items-center justify-center shrink-0" style={{ backgroundColor: '#edf3ff', color: '#004cff' }}>
                        {it.icon}
                      </span>
                      <div className="leading-tight">
                        <div className="text-[13.5px] font-semibold">{it.title}</div>
                        <div className="text-[11.5px] mt-0.5" style={{ color: 'var(--cs-label-secondary)' }}>{it.sub}</div>
                      </div>
                    </button>
                  ))}
                </div>
                <div className="space-y-2.5">
                  <div className="text-[12px] font-medium" style={{ color: 'var(--cs-label-tertiary)' }}>Resources</div>
                  {[
                    { icon: <Star className="h-4 w-4" />, title: 'Launching Your Venture', sub: 'Kickstart Your Business' },
                    { icon: <GitBranch className="h-4 w-4" />, title: 'Connecting with Clients', sub: 'Building Relationships' },
                  ].map((it) => (
                    <button key={it.title} type="button" onClick={() => hit(it.title)} className="w-full flex items-center gap-3 p-2 rounded-xl text-left cursor-pointer hover:bg-[var(--cs-layer-primary-1-default)]">
                      <span className="h-10 w-10 rounded-xl inline-flex items-center justify-center shrink-0" style={{ backgroundColor: '#edf3ff', color: '#004cff' }}>
                        {it.icon}
                      </span>
                      <div className="leading-tight">
                        <div className="text-[13.5px] font-semibold">{it.title}</div>
                        <div className="text-[11.5px] mt-0.5" style={{ color: 'var(--cs-label-secondary)' }}>{it.sub}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 p-6 flex flex-col justify-between gap-6" style={{ backgroundColor: 'var(--cs-background-1)' }}>
                <div className="space-y-5">
                  <div className="space-y-1.5">
                    <div className="text-[12px] font-medium" style={{ color: 'var(--cs-label-tertiary)' }}>Resources</div>
                    {[
                      { icon: <HelpCircle className="h-4 w-4" />, label: 'Recent Work' },
                      { icon: <Compass className="h-4 w-4" />, label: 'Our Clients' },
                      { icon: <Store className="h-4 w-4" />, label: 'Frequently Ask' },
                      { icon: <Heart className="h-4 w-4" />, label: 'Latest News' },
                    ].map((r) => (
                      <button key={r.label} type="button" onClick={() => hit(r.label)} className="w-full flex items-center gap-2.5 py-1.5 text-[13px] font-medium cursor-pointer hover:opacity-75" style={{ color: 'var(--cs-label-secondary)' }}>
                        {r.icon} {r.label}
                      </button>
                    ))}
                  </div>
                  <div className="space-y-1.5">
                    <div className="text-[12px] font-medium" style={{ color: 'var(--cs-label-tertiary)' }}>Contact Info</div>
                    {[
                      { icon: <Compass className="h-4 w-4" />, label: 'Contact Now' },
                      { icon: <Store className="h-4 w-4" />, label: 'Book a Call' },
                    ].map((r) => (
                      <button key={r.label} type="button" onClick={() => hit(r.label)} className="w-full flex items-center gap-2.5 py-1.5 text-[13px] font-medium cursor-pointer hover:opacity-75" style={{ color: 'var(--cs-label-secondary)' }}>
                        {r.icon} {r.label}
                      </button>
                    ))}
                  </div>
                </div>
                <Button variant="accent" className="w-full" onClick={() => hit('Hire Now!')}>Hire Now!</Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. DROPDOWN MENU BASE (Small & Medium × Default Light & OnColor Dark) */}
      {tab === 'dropdown' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 justify-items-center">
          {[
            { label: 'Small · Default', dark: false, w: 'w-[200px]', py: 'py-1.5 text-[12.5px]' },
            { label: 'Medium · Default', dark: false, w: 'w-[250px]', py: 'py-2.5 text-[13.5px]' },
            { label: 'Small · OnColor', dark: true, w: 'w-[200px]', py: 'py-1.5 text-[12.5px]' },
            { label: 'Medium · OnColor', dark: true, w: 'w-[250px]', py: 'py-2.5 text-[13.5px]' },
          ].map((cfg) => (
            <div key={cfg.label} className="space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--cs-label-secondary)' }}>{cfg.label}</div>
              <div
                className={`${cfg.w} p-2.5 rounded-2xl border space-y-0.5`}
                style={{
                  backgroundColor: cfg.dark ? '#141414' : '#ffffff',
                  color: cfg.dark ? '#ffffff' : '#171717',
                  borderColor: cfg.dark ? 'rgba(255,255,255,0.1)' : 'var(--cs-border-1)',
                  boxShadow: 'var(--cs-shadow-lg)',
                }}
              >
                {['List Item', 'List Item', 'List Item', 'List Item'].map((txt, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => hit(`${cfg.label} #${i + 1}`)}
                    className={`w-full text-left px-3 ${cfg.py} rounded-xl font-medium cursor-pointer transition-colors ${cfg.dark ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}
                  >
                    {txt}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 4. OVERLAY MENU */}
      {tab === 'overlay' && (
        <Card padding="lg" className="grid grid-cols-1 md:grid-cols-12 gap-8" style={{ borderRadius: 'var(--cs-radius-xlarge)', boxShadow: 'var(--cs-shadow-xl)' }}>
          <div className="md:col-span-7 space-y-2">
            {['Home', 'Buy a badge', 'Resources', 'Conference', 'Festivals', 'Awards'].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => hit(`Overlay → ${item}`)}
                className="w-full flex items-center justify-between text-[26px] font-bold tracking-tight py-1.5 text-left cursor-pointer hover:opacity-65 transition-opacity"
                style={{ color: 'var(--cs-label-primary)' }}
              >
                <span>{item}</span>
                <ArrowRight className="h-5 w-5 opacity-40" />
              </button>
            ))}
          </div>
          <div className="md:col-span-5 md:border-l md:pl-8 flex flex-col justify-between gap-6" style={{ borderColor: 'var(--cs-border-1)' }}>
            <div className="grid grid-cols-2 gap-3">
              {['HOME', 'ACCESSIBILITY', 'SPONSORS', 'MERCH', 'PRESS CENTER', 'EMAIL HUB', 'VOLUNTEER', 'CAREERS'].map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => hit(u)}
                  className="text-left text-[11px] font-semibold tracking-wider cursor-pointer hover:underline"
                  style={{ color: 'var(--cs-label-secondary)' }}
                >
                  {u}
                </button>
              ))}
            </div>
            <div className="text-[11px]" style={{ color: 'var(--cs-label-tertiary)' }}>All rights reserved · Cornerstone Overlay Menu</div>
          </div>
        </Card>
      )}
    </div>
  );
};

/* ============================================================================
   4. CARD: ECOMMERCE ITEM SHOWCASE — All Figma Variants, Orientations & Cart
============================================================================ */
export const EcommerceCardShowcase: React.FC = () => {
  const [section, setSection] = useState<'all' | 'item' | 'category' | 'cart'>('all');
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [qty, setQty] = useState(1);
  const [cartChecked, setCartChecked] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2000);
  };

  const toggleLike = (id: string) => setLiked((p) => ({ ...p, [id]: !p[id] }));

  return (
    <div className="space-y-10 w-full text-left">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SegmentedControl
          size="sm"
          value={section}
          onChange={(v) => setSection(v as typeof section)}
          options={[
            { value: 'all', label: 'All Ecommerce Cards' },
            { value: 'item', label: 'Item Card (4)' },
            { value: 'category', label: 'Category Card (2)' },
            { value: 'cart', label: 'Item in Cart (2)' },
          ]}
        />
        {toast ? (
          <span className="cs-animate-pop text-[12px] font-semibold px-3 py-1 rounded-full" style={{ backgroundColor: 'var(--cs-utility-green-background)', color: 'var(--cs-utility-green-label)' }}>
            {toast}
          </span>
        ) : (
          <span className="text-[12px]" style={{ color: 'var(--cs-label-secondary)' }}>
            Compact &amp; Modern · Vertical &amp; Horizontal · Category &amp; Cart
          </span>
        )}
      </div>

      {/* 1. ITEM CARD (ECOMMERCE) — 4 EXACT FIGMA VARIANTS */}
      {(section === 'all' || section === 'item') && (
        <div className="space-y-6">
          <div className="text-[12px] font-bold uppercase tracking-wider" style={{ color: 'var(--cs-label-secondary)' }}>
            Item Card (ecommerce) — Compact &amp; Modern × Vertical &amp; Horizontal
          </div>

          {/* Vertical Pair: Compact Vertical + Modern Vertical */}
          <div className="flex flex-wrap gap-6 items-start">
            {/* Style=Compact, Layout=Vertical */}
            <div className="space-y-2 w-full max-w-[300px]">
              <div
                className="rounded-2xl overflow-hidden border flex flex-col"
                style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)', boxShadow: 'var(--cs-shadow-sm)' }}
              >
                <div className="relative h-[280px] w-full overflow-hidden" style={{ backgroundColor: '#f3f3f3' }}>
                  <img src="./images/ecommerce-product.jpg" alt="UrbanEdge" className="w-full h-full object-cover" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold" style={{ backgroundColor: '#ffd11a', color: '#171717' }}>
                    Best seller
                  </span>
                  <button
                    type="button"
                    aria-label="Favorite"
                    onClick={() => toggleLike('cv')}
                    className="absolute top-3 right-3 h-8 w-8 rounded-full bg-white/95 shadow-xs inline-flex items-center justify-center cursor-pointer transition-transform hover:scale-105"
                    style={{ color: liked.cv ? '#ff2d55' : '#171717' }}
                  >
                    <Heart className={liked.cv ? 'h-4 w-4 fill-current' : 'h-4 w-4'} />
                  </button>
                </div>
                <div className="p-4 space-y-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="leading-snug">
                      <div className="text-[11.5px]" style={{ color: 'var(--cs-label-secondary)' }}>Zara</div>
                      <div className="text-[13.5px] font-bold mt-0.5" style={{ color: 'var(--cs-label-primary)' }}>
                        UrbanEdge Men&apos;s T-Shirt Collection
                      </div>
                    </div>
                    <div className="text-right shrink-0 leading-tight">
                      <div className="text-[14px] font-bold tabular-nums" style={{ color: 'var(--cs-label-primary)' }}>$45.00</div>
                      <div className="text-[11px] line-through tabular-nums" style={{ color: 'var(--cs-label-tertiary)' }}>$120.99</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => notify('Added UrbanEdge ($45.00) to cart')}
                    className="w-full h-10 rounded-full text-[13px] font-semibold cursor-pointer transition-opacity hover:opacity-85"
                    style={{ backgroundColor: 'var(--cs-button-primary-fill-default)', color: 'var(--cs-label-white)' }}
                  >
                    Add to cart
                  </button>
                </div>
              </div>
            </div>

            {/* Style=Modern, Layout=Vertical */}
            <div className="space-y-2 w-full max-w-[300px]">
              <div
                className="rounded-2xl border p-4 space-y-3.5"
                style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)', boxShadow: 'var(--cs-shadow-sm)' }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="leading-snug">
                    <div className="text-[11.5px]" style={{ color: 'var(--cs-label-secondary)' }}>Zara</div>
                    <div className="text-[13.5px] font-bold mt-0.5" style={{ color: 'var(--cs-label-primary)' }}>
                      UrbanEdge Men&apos;s T-Shirt Collection
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label="Favorite"
                    onClick={() => toggleLike('mv')}
                    className="h-7 w-7 rounded-full inline-flex items-center justify-center cursor-pointer hover:bg-[var(--cs-layer-primary-1-default)]"
                    style={{ color: liked.mv ? '#ff2d55' : 'var(--cs-label-secondary)' }}
                  >
                    <Heart className={liked.mv ? 'h-4 w-4 fill-current' : 'h-4 w-4'} />
                  </button>
                </div>
                <div className="relative h-[230px] w-full rounded-2xl overflow-hidden" style={{ backgroundColor: '#f3f3f3' }}>
                  <img src="./images/ecommerce-product.jpg" alt="UrbanEdge" className="w-full h-full object-cover" />
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold" style={{ backgroundColor: '#ffd11a', color: '#171717' }}>
                    Best seller
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 pt-0.5">
                  <button
                    type="button"
                    onClick={() => notify('Added UrbanEdge ($59.99) to cart')}
                    className="h-9 px-4 rounded-xl text-[12.5px] font-semibold cursor-pointer transition-opacity hover:opacity-85"
                    style={{ backgroundColor: 'var(--cs-button-primary-fill-default)', color: 'var(--cs-label-white)' }}
                  >
                    Add to cart
                  </button>
                  <div className="text-right leading-tight">
                    <div className="text-[11px] line-through tabular-nums" style={{ color: 'var(--cs-label-tertiary)' }}>$120.99</div>
                    <div className="text-[14.5px] font-bold tabular-nums" style={{ color: 'var(--cs-label-primary)' }}>$59.99</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Horizontal Pair: Compact Horizontal + Modern Horizontal */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {/* Style=Compact, Layout=Horizontal */}
            <div className="space-y-2">
              <div
                className="rounded-2xl overflow-hidden border flex items-stretch max-w-[460px]"
                style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)', boxShadow: 'var(--cs-shadow-sm)' }}
              >
                <div className="relative w-[165px] shrink-0 overflow-hidden" style={{ backgroundColor: '#f3f3f3' }}>
                  <img src="./images/ecommerce-product.jpg" alt="UrbanEdge" className="w-full h-full object-cover" />
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full text-[10px] font-semibold" style={{ backgroundColor: '#ffd11a', color: '#171717' }}>
                    Best seller
                  </span>
                  <button
                    type="button"
                    aria-label="Favorite"
                    onClick={() => toggleLike('ch')}
                    className="absolute top-2.5 right-2.5 h-7 w-7 rounded-full bg-white/95 inline-flex items-center justify-center cursor-pointer"
                    style={{ color: liked.ch ? '#ff2d55' : '#171717' }}
                  >
                    <Heart className={liked.ch ? 'h-3.5 w-3.5 fill-current' : 'h-3.5 w-3.5'} />
                  </button>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div className="leading-snug">
                    <div className="text-[11px]" style={{ color: 'var(--cs-label-secondary)' }}>Zara</div>
                    <div className="text-[13.5px] font-bold mt-0.5" style={{ color: 'var(--cs-label-primary)' }}>
                      UrbanEdge Men&apos;s T-Shirt Collection
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => notify('Added UrbanEdge ($59.99) to cart')}
                      className="h-9 px-3.5 rounded-xl text-[12px] font-semibold cursor-pointer hover:opacity-85"
                      style={{ backgroundColor: 'var(--cs-button-primary-fill-default)', color: 'var(--cs-label-white)' }}
                    >
                      Add to cart
                    </button>
                    <div className="text-right leading-tight">
                      <div className="text-[10.5px] line-through tabular-nums" style={{ color: 'var(--cs-label-tertiary)' }}>$120.99</div>
                      <div className="text-[14px] font-bold tabular-nums">$59.99</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Style=Modern, Layout=Horizontal */}
            <div className="space-y-2">
              <div
                className="rounded-2xl border p-3 flex items-stretch gap-3.5 max-w-[500px]"
                style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)', boxShadow: 'var(--cs-shadow-sm)' }}
              >
                <div className="relative w-[170px] shrink-0 rounded-xl overflow-hidden" style={{ backgroundColor: '#f3f3f3' }}>
                  <img src="./images/ecommerce-product.jpg" alt="UrbanEdge" className="w-full h-full object-cover" />
                  <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-semibold" style={{ backgroundColor: '#ffd11a', color: '#171717' }}>
                    Best seller
                  </span>
                </div>
                <div className="py-1 pr-1 flex-1 flex flex-col justify-between gap-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="leading-snug">
                      <div className="text-[11px]" style={{ color: 'var(--cs-label-secondary)' }}>Zara</div>
                      <div className="text-[13.5px] font-bold mt-0.5" style={{ color: 'var(--cs-label-primary)' }}>
                        UrbanEdge Men&apos;s T-Shirt Collection
                      </div>
                    </div>
                    <button
                      type="button"
                      aria-label="Favorite"
                      onClick={() => toggleLike('mh')}
                      className="h-7 w-7 rounded-full inline-flex items-center justify-center cursor-pointer hover:bg-[var(--cs-layer-primary-1-default)]"
                      style={{ color: liked.mh ? '#ff2d55' : 'var(--cs-label-secondary)' }}
                    >
                      <Heart className={liked.mh ? 'h-3.5 w-3.5 fill-current' : 'h-3.5 w-3.5'} />
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => notify('Added UrbanEdge ($59.99) to cart')}
                      className="h-9 px-3.5 rounded-xl text-[12px] font-semibold cursor-pointer hover:opacity-85"
                      style={{ backgroundColor: 'var(--cs-button-primary-fill-default)', color: 'var(--cs-label-white)' }}
                    >
                      Add to cart
                    </button>
                    <div className="text-right leading-tight">
                      <div className="text-[10.5px] line-through tabular-nums" style={{ color: 'var(--cs-label-tertiary)' }}>$120.99</div>
                      <div className="text-[14px] font-bold tabular-nums">$59.99</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. CATEGORY CARD (ECOMMERCE) — Morphism & Compact */}
      {(section === 'all' || section === 'category') && (
        <div className="space-y-4 pt-6 border-t" style={{ borderColor: 'var(--cs-border-1)' }}>
          <div className="text-[12px] font-bold uppercase tracking-wider" style={{ color: 'var(--cs-label-secondary)' }}>
            Category Card (ecommerce) — Morphism &amp; Compact
          </div>
          <div className="flex flex-wrap gap-6">
            {/* Morphism */}
            <div className="space-y-2">
              <div className="relative h-[240px] w-[240px] rounded-2xl overflow-hidden border group cursor-pointer" style={{ borderColor: 'var(--cs-border-1)' }}>
                <img src="./images/ecommerce-product.jpg" alt="Clothes" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 to-transparent backdrop-blur-[4px]" />
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between">
                  <span className="text-[18px] font-bold text-white">Clothes</span>
                  <span className="h-9 w-9 rounded-xl bg-white/95 text-[#171717] inline-flex items-center justify-center shadow-sm">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </div>

            {/* Compact */}
            <div className="space-y-2">
              <div
                className="h-[240px] w-[240px] rounded-2xl border p-2.5 flex flex-col justify-between group cursor-pointer"
                style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)' }}
              >
                <div className="h-[168px] w-full rounded-xl overflow-hidden">
                  <img src="./images/ecommerce-product.jpg" alt="Clothes" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="flex items-center justify-between px-1.5 pt-1">
                  <span className="text-[17px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>Clothes</span>
                  <span className="h-8 w-8 rounded-xl inline-flex items-center justify-center" style={{ backgroundColor: 'var(--cs-background-1)', color: 'var(--cs-label-primary)' }}>
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. ITEM IN A CART (ECOMMERCE) — Desktop & Mobile */}
      {(section === 'all' || section === 'cart') && (
        <div className="space-y-5 pt-6 border-t" style={{ borderColor: 'var(--cs-border-1)' }}>
          <div className="text-[12px] font-bold uppercase tracking-wider" style={{ color: 'var(--cs-label-secondary)' }}>
            Item in a Cart (ecommerce) — Desktop &amp; Mobile
          </div>

          {/* Desktop Cart Row */}
          <div className="space-y-2">
            <div className="text-[11px] font-medium" style={{ color: 'var(--cs-label-tertiary)' }}>Device = Desktop</div>
            <div
              className="rounded-2xl border p-4 flex flex-wrap sm:flex-nowrap items-center gap-4"
              style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)' }}
            >
              <Checkbox checked={cartChecked} onChange={setCartChecked} />
              <img src="./images/ecommerce-product.jpg" alt="Cart item" className="h-24 w-24 rounded-xl object-cover shrink-0" />
              <div className="flex-1 min-w-0 space-y-2">
                <div>
                  <div className="text-[15px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>UrbanEdge Men&apos;s T-Shirt Collection</div>
                  <p className="text-[12.5px] mt-0.5 m-0 max-w-md" style={{ color: 'var(--cs-label-secondary)' }}>
                    Premium heavyweight organic cotton tee paired with tailored charcoal denim essentials.
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => notify('Saved item for later')}
                    className="h-8 px-3 rounded-xl text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer hover:opacity-80"
                    style={{ backgroundColor: 'var(--cs-background-1)', color: 'var(--cs-label-primary)' }}
                  >
                    <Heart className="h-3.5 w-3.5" /> Save for later
                  </button>
                  <button
                    type="button"
                    onClick={() => notify('Removed item from cart')}
                    className="h-8 px-2 text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer hover:opacity-80"
                    style={{ color: 'var(--cs-utility-red-label)' }}
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Remove
                  </button>
                </div>
              </div>
              <div className="flex sm:flex-col items-center sm:items-end justify-between gap-4 sm:self-stretch shrink-0">
                <div className="text-[16px] font-bold tabular-nums" style={{ color: 'var(--cs-label-primary)' }}>
                  ${(335 * qty).toFixed(2)}
                </div>
                <div className="inline-flex items-center gap-2 p-1 rounded-xl border" style={{ borderColor: 'var(--cs-border-1)' }}>
                  <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="h-7 w-7 rounded-lg inline-flex items-center justify-center cursor-pointer" style={{ backgroundColor: 'var(--cs-background-1)' }}>
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-5 text-center text-[13px] font-semibold tabular-nums">{qty}</span>
                  <button type="button" onClick={() => setQty((q) => q + 1)} className="h-7 w-7 rounded-lg inline-flex items-center justify-center cursor-pointer" style={{ backgroundColor: 'var(--cs-background-1)' }}>
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Cart Card */}
          <div className="space-y-2">
            <div className="text-[11px] font-medium" style={{ color: 'var(--cs-label-tertiary)' }}>Device = Mobile (393px)</div>
            <div
              className="rounded-2xl border p-4 max-w-[393px] space-y-3"
              style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)' }}
            >
              <div className="flex items-start gap-3">
                <div className="pt-6"><Checkbox checked={cartChecked} onChange={setCartChecked} /></div>
                <img src="./images/ecommerce-product.jpg" alt="Cart item" className="h-16 w-16 rounded-xl object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-[13.5px] font-bold leading-snug" style={{ color: 'var(--cs-label-primary)' }}>
                      UrbanEdge Men&apos;s T-Shirt Collection
                    </div>
                    <MoreVertical className="h-4 w-4 shrink-0 opacity-50" />
                  </div>
                  <p className="text-[12px] mt-1 m-0 line-clamp-2" style={{ color: 'var(--cs-label-secondary)' }}>
                    Premium heavyweight organic cotton tee paired with tailored charcoal denim.
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-1 pl-8">
                <div className="inline-flex items-center gap-2 p-1 rounded-xl border" style={{ borderColor: 'var(--cs-border-1)' }}>
                  <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="h-6 w-6 rounded-lg inline-flex items-center justify-center cursor-pointer" style={{ backgroundColor: 'var(--cs-background-1)' }}>
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="w-4 text-center text-[12px] font-semibold tabular-nums">{qty}</span>
                  <button type="button" onClick={() => setQty((q) => q + 1)} className="h-6 w-6 rounded-lg inline-flex items-center justify-center cursor-pointer" style={{ backgroundColor: 'var(--cs-background-1)' }}>
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
                <div className="text-[15px] font-bold tabular-nums" style={{ color: 'var(--cs-label-primary)' }}>
                  ${(335 * qty).toFixed(2)}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   5. CARD: BLOG SHOWCASE — Exact Figma Morphism & Compact × Vertical & Horizontal
============================================================================ */
export const BlogCardShowcase: React.FC = () => {
  const [stateMode, setStateMode] = useState<'interactive' | 'default' | 'hover' | 'pressed'>('interactive');

  const stateCls =
    stateMode === 'hover'
      ? '-translate-y-1 shadow-xl'
      : stateMode === 'pressed'
        ? 'scale-[0.985] shadow-sm'
        : stateMode === 'interactive'
          ? 'hover:-translate-y-1 hover:shadow-xl active:scale-[0.985]'
          : '';

  const imgZoomCls =
    stateMode === 'hover'
      ? 'scale-105'
      : stateMode === 'interactive'
        ? 'group-hover:scale-105'
        : '';

  return (
    <div className="space-y-8 w-full text-left">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SegmentedControl
          size="sm"
          value={stateMode}
          onChange={(v) => setStateMode(v as typeof stateMode)}
          options={[
            { value: 'interactive', label: 'Interactive' },
            { value: 'default', label: 'Default' },
            { value: 'hover', label: 'Hover' },
            { value: 'pressed', label: 'Pressed' },
          ]}
        />
        <span className="text-[12px]" style={{ color: 'var(--cs-label-secondary)' }}>
          2 Figma Styles (Compact &amp; Morphism) × 2 Orientations (Vertical &amp; Horizontal)
        </span>
      </div>

      {/* VERTICAL ORIENTATION: Compact Vertical + Morphism Vertical */}
      <div className="space-y-3">
        <div className="flex flex-wrap gap-6 items-start">
          {/* Style=Compact, Layout=Vertical */}
          <div className="space-y-2 w-full max-w-[300px]">
            <div className="text-[11px] font-medium" style={{ color: 'var(--cs-label-tertiary)' }}>Style = Compact · Layout = Vertical</div>
            <div
              className={`group rounded-3xl border p-2.5 flex flex-col cursor-pointer transition-all duration-300 ${stateCls}`}
              style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)', boxShadow: 'var(--cs-shadow-sm)' }}
            >
              <div className="h-[245px] w-full rounded-2xl overflow-hidden">
                <img src="./images/blog-cover.jpg" alt="Blog cover" className={`w-full h-full object-cover transition-transform duration-500 ${imgZoomCls}`} />
              </div>
              <div className="p-3 pt-3.5 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[11px]" style={{ color: 'var(--cs-label-secondary)' }}>Design Systems</div>
                    <h4 className="text-[15px] font-bold leading-snug mt-0.5" style={{ color: 'var(--cs-label-primary)' }}>
                      Eliminating Hardcoded UI Across Products
                    </h4>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 mt-1 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: 'var(--cs-label-primary)' }} />
                </div>
                <p className="text-[12.5px] leading-relaxed m-0 line-clamp-3" style={{ color: 'var(--cs-label-secondary)' }}>
                  How semantic token contracts keep design and engineering visually unified across every Light and Dark surface.
                </p>
              </div>
            </div>
          </div>

          {/* Style=Morphism, Layout=Vertical */}
          <div className="space-y-2 w-full max-w-[300px]">
            <div
              className={`group relative h-[412px] w-full rounded-3xl overflow-hidden border cursor-pointer transition-all duration-300 ${stateCls}`}
              style={{ borderColor: 'var(--cs-border-1)', boxShadow: 'var(--cs-shadow-md)' }}
            >
              <img src="./images/blog-cover.jpg" alt="Blog cover" className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500 ${imgZoomCls}`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/10" />
              <span className="absolute top-3.5 right-3.5 h-9 w-9 rounded-full bg-white/85 backdrop-blur-sm text-[#171717] inline-flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:scale-105">
                <ArrowUpRight className="h-4 w-4" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-5 text-white space-y-1.5">
                <div className="text-[11px] text-white/75">Design Systems</div>
                <h4 className="text-[16px] font-bold leading-snug">
                  Eliminating Hardcoded UI Across Products
                </h4>
                <p className="text-[12.5px] leading-relaxed text-white/80 m-0 line-clamp-3">
                  How semantic token contracts keep design and engineering visually unified across every Light and Dark surface.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* HORIZONTAL ORIENTATION: Compact Horizontal + Morphism Horizontal */}
      <div className="space-y-3 pt-4 border-t" style={{ borderColor: 'var(--cs-border-1)' }}>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
          {/* Style=Compact, Layout=Horizontal */}
          <div className="space-y-2">
            <div className="text-[11px] font-medium" style={{ color: 'var(--cs-label-tertiary)' }}>Style = Compact · Layout = Horizontal</div>
            <div
              className={`group rounded-3xl border p-2.5 flex flex-col sm:flex-row items-stretch gap-3.5 cursor-pointer transition-all duration-300 max-w-[580px] ${stateCls}`}
              style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)', boxShadow: 'var(--cs-shadow-sm)' }}
            >
              <div className="sm:w-[215px] h-[150px] sm:h-auto shrink-0 rounded-2xl overflow-hidden">
                <img src="./images/blog-cover.jpg" alt="Blog cover" className={`w-full h-full object-cover transition-transform duration-500 ${imgZoomCls}`} />
              </div>
              <div className="py-2 pr-2 flex-1 flex flex-col justify-between gap-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[11px]" style={{ color: 'var(--cs-label-secondary)' }}>Design Systems</div>
                    <h4 className="text-[15px] font-bold leading-snug mt-0.5" style={{ color: 'var(--cs-label-primary)' }}>
                      Eliminating Hardcoded UI Across Products
                    </h4>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 mt-1 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: 'var(--cs-label-primary)' }} />
                </div>
                <p className="text-[12.5px] leading-relaxed m-0 line-clamp-3" style={{ color: 'var(--cs-label-secondary)' }}>
                  How semantic token contracts keep design and engineering visually unified across every Light and Dark surface.
                </p>
              </div>
            </div>
          </div>

          {/* Style=Morphism, Layout=Horizontal */}
          <div className="space-y-2">
            <div
              className={`group relative h-[168px] w-full max-w-[580px] rounded-3xl overflow-hidden border cursor-pointer transition-all duration-300 ${stateCls}`}
              style={{ borderColor: 'var(--cs-border-1)', boxShadow: 'var(--cs-shadow-md)' }}
            >
              <img src="./images/blog-cover.jpg" alt="Blog cover" className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500 ${imgZoomCls}`} />
              <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/15" />
              <span className="absolute top-3.5 right-3.5 h-9 w-9 rounded-full bg-white/85 backdrop-blur-sm text-[#171717] inline-flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:scale-105">
                <ArrowUpRight className="h-4 w-4" />
              </span>
              <div className="relative z-10 h-full p-5 pr-16 flex flex-col justify-center text-white max-w-[75%] space-y-1">
                <div className="text-[11px] text-white/75">Design Systems</div>
                <h4 className="text-[15.5px] font-bold leading-snug">
                  Eliminating Hardcoded UI Across Products
                </h4>
                <p className="text-[12px] leading-relaxed text-white/80 m-0 line-clamp-2">
                  How semantic token contracts keep design and engineering visually unified across every Light and Dark surface.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
