import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  MoreHorizontal,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Star,
  X,
  Circle,
  ChevronLeft,
  Check,
  CheckCircle2,
  Info,
  Home,
  Image,
  Hash,
  Mail,
  Tag as TagIcon,
  Bell,
} from 'lucide-react';
import { Button, Badge, Card, CardHeader, CardTitle, CardDescription, CardFooter, ListMenu, ListMenuItem, PageControl } from '../components';
import { Avatar } from '../misc';
import { cn } from '../lib/cn';

/* 1. ActionSheet / Dialogue Menu — Matches Figma Payment Sheet, Media Sheet, & Standard Sheet */
export interface ActionSheetItem {
  label: string;
  icon?: React.ReactNode;
  destructive?: boolean;
  onClick?: () => void;
}

export const ActionSheetPanel: React.FC<{
  title: string;
  actions: ActionSheetItem[];
  cancelLabel?: string;
  onClose?: () => void;
  className?: string;
}> = ({ title, actions, cancelLabel = 'Cancel', onClose, className }) => (
  <div
    className={cn('w-full max-w-[400px] border p-6 flex flex-col gap-5', className)}
    style={{
      backgroundColor: 'var(--cs-background-base)',
      borderColor: 'var(--cs-border-1)',
      borderRadius: 'var(--cs-radius-huge)',
      boxShadow: 'var(--cs-shadow-xl)',
    }}
  >
    <div className="flex items-center justify-between gap-4">
      <h3 className="cs-type-title-3" style={{ color: 'var(--cs-label-primary)' }}>{title}</h3>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close action sheet"
        className="cs-focusable h-8 w-8 rounded-full inline-flex items-center justify-center cursor-pointer hover:bg-[var(--cs-layer-primary-1-default)]"
        style={{ color: 'var(--cs-label-secondary)' }}
      >
        <X className="h-4 w-4" />
      </button>
    </div>

    <div className="flex flex-col gap-1 -mx-2">
      {actions.map((a) => (
        <button
          key={a.label}
          type="button"
          onClick={() => {
            a.onClick?.();
            onClose?.();
          }}
          className="cs-focusable flex items-center gap-3 px-3 py-2.5 text-[15px] font-medium text-left cursor-pointer transition-colors hover:bg-[var(--cs-layer-primary-1-default)]"
          style={{
            borderRadius: 'var(--cs-radius-medium)',
            color: a.destructive ? 'var(--cs-label-error)' : 'var(--cs-label-primary)',
          }}
        >
          <span className="shrink-0 inline-flex items-center justify-center">
            {a.icon ?? <Circle className="h-[18px] w-[18px]" />}
          </span>
          <span>{a.label}</span>
        </button>
      ))}
    </div>

    <button
      type="button"
      onClick={onClose}
      className="cs-focusable w-full h-11 text-[14px] font-medium cursor-pointer transition-colors hover:bg-[var(--cs-layer-primary-2-default)]"
      style={{
        borderRadius: 'var(--cs-radius-full)',
        backgroundColor: 'var(--cs-layer-primary-1-default)',
        color: 'var(--cs-label-primary)',
      }}
    >
      {cancelLabel}
    </button>
  </div>
);

export const PaymentActionSheet: React.FC<{
  onBack?: () => void;
  onClose?: () => void;
  onConfirm?: (method: string) => void;
}> = ({ onBack, onClose, onConfirm }) => {
  const [selected, setSelected] = useState<'visa' | 'apple'>('visa');
  return (
    <div
      className="w-full max-w-[420px] border p-6 flex flex-col gap-5"
      style={{
        backgroundColor: 'var(--cs-background-1)',
        borderColor: 'var(--cs-border-1)',
        borderRadius: 'var(--cs-radius-huge)',
        boxShadow: 'var(--cs-shadow-xl)',
      }}
    >
      {/* Header: < Choose how to pay × */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            className="h-7 w-7 rounded-full inline-flex items-center justify-center cursor-pointer hover:bg-[var(--cs-layer-primary-1-default)]"
            style={{ color: 'var(--cs-label-secondary)' }}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <h3 className="text-[19px] font-semibold tracking-[-0.4px]" style={{ color: 'var(--cs-label-primary)' }}>
            Choose how to pay
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="h-7 w-7 rounded-full inline-flex items-center justify-center cursor-pointer hover:bg-[var(--cs-layer-primary-1-default)]"
          style={{ color: 'var(--cs-label-secondary)' }}
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Selectable Payment Methods */}
      <div className="flex flex-col gap-2">
        <button
          type="button"
          onClick={() => setSelected('visa')}
          className="cs-focusable flex items-center justify-between gap-3 p-2.5 rounded-2xl text-left cursor-pointer transition-colors hover:bg-[var(--cs-layer-primary-1-default)]"
        >
          <div className="flex items-center gap-3.5">
            <span
              className="h-10 w-14 rounded-xl flex items-center justify-center font-extrabold italic text-[13px] tracking-tight border"
              style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)', color: 'var(--cs-button-accent-fill-default)' }}
            >
              VISA
            </span>
            <div>
              <div className="text-[15px] font-medium" style={{ color: 'var(--cs-label-primary)' }}>
                John Snow <span className="font-normal ml-1" style={{ color: 'var(--cs-label-secondary)' }}>Default</span>
              </div>
              <div className="text-[12px] tracking-wider mt-0.5" style={{ color: 'var(--cs-label-secondary)' }}>
                ************1234
              </div>
            </div>
          </div>
          {selected === 'visa' && <Check className="h-4 w-4 shrink-0" style={{ color: 'var(--cs-button-accent-fill-default)' }} />}
        </button>

        <button
          type="button"
          onClick={() => setSelected('apple')}
          className="cs-focusable flex items-center justify-between gap-3 p-2.5 rounded-2xl text-left cursor-pointer transition-colors hover:bg-[var(--cs-layer-primary-1-default)]"
        >
          <div className="flex items-center gap-3.5">
            <span
              className="h-10 w-14 rounded-xl flex items-center justify-center font-semibold text-[12px] border"
              style={{ backgroundColor: 'var(--cs-background-base)', borderColor: 'var(--cs-border-1)', color: 'var(--cs-label-primary)' }}
            >
               Pay
            </span>
            <div>
              <div className="text-[15px] font-medium" style={{ color: 'var(--cs-label-primary)' }}>John Snow</div>
              <div className="text-[12px] mt-0.5" style={{ color: 'var(--cs-label-secondary)' }}>Apple Pay</div>
            </div>
          </div>
          {selected === 'apple' && <Check className="h-4 w-4 shrink-0" style={{ color: 'var(--cs-button-accent-fill-default)' }} />}
        </button>
      </div>

      {/* Green Security Banner */}
      <div
        className="flex items-start gap-3 p-4"
        style={{
          backgroundColor: 'var(--cs-utility-green-background)',
          color: 'var(--cs-utility-green-label)',
          borderRadius: 'var(--cs-radius-large)',
        }}
      >
        <span
          className="h-5 w-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-white"
          style={{ backgroundColor: 'var(--cs-utility-green-color)' }}
        >
          <Check className="h-3 w-3 stroke-[3]" />
        </span>
        <div className="space-y-1">
          <div className="text-[14px] font-bold leading-[18px]">Security at its max!</div>
          <p className="text-[13px] leading-[18px] opacity-90">
            We adhere entirely to the data security standards of the payment card industry.
          </p>
        </div>
      </div>

      {/* Full-width Accent Pill CTA */}
      <Button variant="accent" size="lg" className="w-full" onClick={() => onConfirm?.(selected)}>
        Continue
      </Button>
    </div>
  );
};

const MEDIA_SLIDES = [
  {
    src: './images/blog-cover.jpg',
    title: 'Get instant notification!',
    body: 'Stay ahead with real-time updates whenever design tokens or components ship.',
    cta: 'Enable alerts',
  },
  {
    src: './images/ecommerce-product.jpg',
    title: 'Precision hardware meets UI',
    body: 'Consistent Light & Dark surfaces crafted from 238 live Figma variables.',
    cta: 'Explore tokens',
  },
  {
    src: './images/video-poster.jpg',
    title: 'Built for AI-first workflows',
    body: 'Zero hardcoded one-offs — every new app starts from Cornerstone.',
    cta: 'View components',
  },
  {
    src: './images/avatar-maya.jpg',
    title: 'Collaborate seamlessly',
    body: 'Shared documentation, interactive examples, and copyable TSX in one place.',
    cta: 'Get started',
  },
];

export const MediaActionSheet: React.FC<{ onAction?: () => void }> = ({ onAction }) => {
  const [slide, setSlide] = useState(0);
  const current = MEDIA_SLIDES[slide];
  const step = (dir: -1 | 1) => setSlide((s) => (s + dir + MEDIA_SLIDES.length) % MEDIA_SLIDES.length);

  return (
    <div
      className="w-full max-w-[360px] border p-4 flex flex-col items-center text-center gap-4"
      style={{
        backgroundColor: 'var(--cs-background-base)',
        borderColor: 'var(--cs-border-1)',
        borderRadius: 'var(--cs-radius-huge)',
        boxShadow: 'var(--cs-shadow-xl)',
      }}
    >
      <div className="relative w-full h-44 overflow-hidden group" style={{ borderRadius: 'var(--cs-radius-xlarge)' }}>
        <div
          className="cs-carousel-track"
          style={{ transform: `translateX(-${slide * 100}%)` }}
        >
          {MEDIA_SLIDES.map((item, idx) => (
            <div key={item.src} className="cs-carousel-slide">
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover object-top"
                style={{ transform: idx === slide ? 'scale(1)' : 'scale(1.06)' }}
              />
            </div>
          ))}
        </div>
        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => step(-1)}
          className="absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full flex items-center justify-center bg-black/45 text-white backdrop-blur-xs cursor-pointer transition-all hover:scale-110 hover:bg-black/65"
        >
          ‹
        </button>
        <button
          type="button"
          aria-label="Next slide"
          onClick={() => step(1)}
          className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full flex items-center justify-center bg-black/45 text-white backdrop-blur-xs cursor-pointer transition-all hover:scale-110 hover:bg-black/65"
        >
          ›
        </button>
      </div>
      <PageControl total={MEDIA_SLIDES.length} current={slide} onChange={setSlide} />
      <div key={slide} className="cs-animate-fade px-2 space-y-1.5 min-h-[64px]">
        <h3 className="text-[16px] font-semibold" style={{ color: 'var(--cs-label-primary)' }}>
          {current.title}
        </h3>
        <p className="text-[13px] leading-[18px]" style={{ color: 'var(--cs-label-secondary)' }}>
          {current.body}
        </p>
      </div>
      <button
        type="button"
        onClick={onAction}
        className="cs-focusable w-full h-11 text-[14px] font-medium cursor-pointer transition-colors hover:bg-[var(--cs-layer-primary-2-default)]"
        style={{
          borderRadius: 'var(--cs-radius-full)',
          backgroundColor: 'var(--cs-layer-primary-1-default)',
          color: 'var(--cs-label-primary)',
        }}
      >
        {current.cta}
      </button>
    </div>
  );
};

export const ActionSheet: React.FC<{
  open: boolean;
  onClose: () => void;
  title: string;
  actions: ActionSheetItem[];
  cancelLabel?: string;
}> = ({ open, onClose, title, actions, cancelLabel = 'Cancel' }) => {
  if (!open) return null;
  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
      style={{ backgroundColor: 'var(--cs-miscellaneous-others-overlay)', backdropFilter: 'blur(var(--cs-blur-xs))' }}
    >
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-[400px]">
        <ActionSheetPanel title={title} actions={actions} cancelLabel={cancelLabel} onClose={onClose} />
      </div>
    </div>
  );
};

/* 2. AlertDialog / Notification — Matches Figma 5 Types (Default, Success, Check, Warning, Alert) × 2 Styles (Onground, Elevated) */
export type AlertNotificationType = 'default' | 'success' | 'check' | 'warning' | 'alert';

export const AlertDialog: React.FC<{
  type?: AlertNotificationType;
  elevated?: boolean;
  heading?: string;
  lead?: string;
  sublead?: string;
  description?: string;
  onDismiss?: () => void;
  /* Legacy modal props still supported */
  open?: boolean;
  onClose?: () => void;
  onConfirm?: () => void;
  title?: string;
  confirmLabel?: string;
  destructive?: boolean;
  className?: string;
}> = ({
  type = 'default',
  elevated = false,
  heading,
  title,
  lead = 'Get instant notification!',
  sublead = 'Pop-up ads',
  description = 'Pop-ups are forms of online advertising on the World Wide Web.',
  onDismiss,
  onClose,
  className,
}) => {
  const palette: Record<AlertNotificationType, { bg: string; fg: string; sub: string; icon: React.ReactNode }> = {
    default: {
      bg: 'var(--cs-background-1)',
      fg: 'var(--cs-label-primary)',
      sub: 'var(--cs-label-secondary)',
      icon: <Info className="h-4 w-4 shrink-0" style={{ color: 'var(--cs-label-secondary)' }} />,
    },
    success: {
      bg: 'var(--cs-utility-green-background)',
      fg: 'var(--cs-utility-green-label)',
      sub: 'var(--cs-utility-green-label)',
      icon: (
        <span className="h-4 w-4 rounded-full inline-flex items-center justify-center text-white shrink-0" style={{ backgroundColor: 'var(--cs-utility-green-color)' }}>
          <Check className="h-2.5 w-2.5 stroke-[3]" />
        </span>
      ),
    },
    check: {
      bg: 'var(--cs-utility-blue-background)',
      fg: 'var(--cs-utility-blue-label)',
      sub: 'var(--cs-utility-blue-label)',
      icon: <Check className="h-4 w-4 shrink-0 stroke-[2.5]" style={{ color: 'var(--cs-button-accent-fill-default)' }} />,
    },
    warning: {
      bg: 'var(--cs-utility-orange-background)',
      fg: 'var(--cs-utility-orange-label)',
      sub: 'var(--cs-utility-orange-label)',
      icon: <AlertTriangle className="h-4 w-4 shrink-0 fill-current" style={{ color: 'var(--cs-utility-orange-color)' }} />,
    },
    alert: {
      bg: 'var(--cs-utility-red-background)',
      fg: 'var(--cs-utility-red-label)',
      sub: 'var(--cs-utility-red-label)',
      icon: (
        <span className="h-4 w-4 rounded-full inline-flex items-center justify-center text-white text-[10px] font-bold shrink-0" style={{ backgroundColor: 'var(--cs-utility-red-color)' }}>
          !
        </span>
      ),
    },
  };

  const p = palette[type];
  return (
    <div
      role="alert"
      className={cn('w-full p-5 flex items-start justify-between gap-4 transition-shadow', className)}
      style={{
        backgroundColor: p.bg,
        color: p.fg,
        borderRadius: 'var(--cs-radius-large)',
        boxShadow: elevated ? 'var(--cs-shadow-lg)' : 'none',
      }}
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5">{p.icon}</span>
        <div className="space-y-1.5">
          <div className="text-[14px] font-semibold leading-[18px]">{heading ?? title ?? 'Heading title'}</div>
          <div className="text-[13px] leading-[18px]">
            <strong className="font-semibold">{lead}</strong>{' '}
            {sublead && <span className="opacity-70 ml-1">{sublead}</span>}
          </div>
          {description && <p className="text-[12.5px] leading-[18px] opacity-85 m-0">{description}</p>}
        </div>
      </div>
      <button
        type="button"
        onClick={onDismiss ?? onClose}
        aria-label="Dismiss alert"
        className="cursor-pointer opacity-60 hover:opacity-100 mt-0.5"
        style={{ color: p.sub }}
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
};

/* 3. Card: Basic */
export const BasicCard: React.FC<{ title: string; subtitle?: string; metric?: string; trend?: string; positive?: boolean }> = ({
  title,
  subtitle,
  metric,
  trend,
  positive = true,
}) => (
  <Card interactive>
    <div className="text-[13px] font-semibold" style={{ color: 'var(--cs-label-primary)' }}>{title}</div>
    {metric && (
      <div className="cs-type-h3 mt-3 tabular-nums" style={{ color: 'var(--cs-label-primary)' }}>
        {metric}
      </div>
    )}
    {trend && (
      <div
        className="text-[12px] font-medium mt-2"
        style={{ color: positive ? 'var(--cs-utility-green-label)' : 'var(--cs-utility-red-label)' }}
      >
        {trend}
      </div>
    )}
    {subtitle && (
      <div className="text-[13px] mt-1.5" style={{ color: 'var(--cs-label-secondary)' }}>
        {subtitle}
      </div>
    )}
  </Card>
);

/* 4. Card: Blog */
export const BlogCard: React.FC<{
  tag: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  imageSrc?: string;
  authorAvatarSrc?: string;
}> = ({
  tag,
  title,
  excerpt,
  author,
  date,
  imageSrc = './images/blog-cover.jpg',
  authorAvatarSrc = './images/avatar-maya.jpg',
}) => (
  <Card interactive padding="none" className="overflow-hidden flex flex-col">
    <div className="relative h-44 w-full overflow-hidden">
      <img src={imageSrc} alt={title} className="h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
      <Badge tone="blue" className="absolute bottom-3 left-4" style={{ backgroundColor: 'rgba(255,255,255,0.92)', color: 'var(--cs-button-accent-fill-default)' }}>
        {tag}
      </Badge>
    </div>
    <div className="p-5 flex-1 flex flex-col">
      <h4 className="text-[16px] font-semibold leading-[21px]" style={{ color: 'var(--cs-label-primary)' }}>{title}</h4>
      <p className="text-[13px] leading-[18px] mt-1.5 flex-1" style={{ color: 'var(--cs-label-secondary)' }}>{excerpt}</p>
      <div className="flex items-center justify-between mt-4 pt-3 border-t" style={{ borderColor: 'var(--cs-border-1)' }}>
        <div className="flex items-center gap-2">
          <Avatar name={author} src={authorAvatarSrc} size="xs" />
          <span className="text-[12px] font-medium" style={{ color: 'var(--cs-label-primary)' }}>{author}</span>
        </div>
        <span className="text-[12px]" style={{ color: 'var(--cs-label-secondary)' }}>{date}</span>
      </div>
    </div>
  </Card>
);

/* 5. Card: Ecommerce Item */
export const EcommerceCard: React.FC<{
  title: string;
  category: string;
  price: string;
  rating?: string;
  imageSrc?: string;
  onAdd?: () => void;
}> = ({
  title,
  category,
  price,
  rating = '4.9',
  imageSrc = './images/ecommerce-product.jpg',
  onAdd,
}) => (
  <Card interactive padding="none" className="overflow-hidden">
    <div
      className="h-48 flex items-center justify-center relative overflow-hidden"
      style={{ backgroundColor: 'var(--cs-background-1)' }}
    >
      <img src={imageSrc} alt={title} className="h-full w-full object-cover" />
      <Badge tone="green" className="absolute top-3 left-3">In stock</Badge>
    </div>
    <div className="p-4">
      <div className="flex items-center justify-between text-[12px]" style={{ color: 'var(--cs-label-secondary)' }}>
        <span>{category}</span>
        <span className="inline-flex items-center gap-1"><Star className="h-3 w-3 fill-current" style={{ color: 'var(--cs-utility-yellow-color)' }} />{rating}</span>
      </div>
      <div className="text-[15px] font-semibold mt-1" style={{ color: 'var(--cs-label-primary)' }}>{title}</div>
      <div className="flex items-center justify-between mt-3">
        <span className="text-[16px] font-bold tabular-nums">{price}</span>
        <Button size="sm" variant="accent" onClick={onAdd}>Add to bag</Button>
      </div>
    </div>
  </Card>
);

/* 6. Card: Team Member — Matches all 4 Figma Styles (Modern, Compact, Brutalism, Morphism) × Vertical/Horizontal × Light/Dark */
export type TeamCardStyle = 'modern' | 'compact' | 'brutalism' | 'morphism';

export const TeamMemberCard: React.FC<{
  name: string;
  role: string;
  email?: string;
  bio?: string;
  skills?: string[];
  department?: string;
  status?: 'online' | 'away';
  avatarSrc?: string;
  variant?: TeamCardStyle;
  layout?: 'vertical' | 'horizontal';
  dark?: boolean;
}> = ({
  name,
  role,
  email = 'noah@cornerstone.dev',
  bio = 'Principal designer with over 8 years of expertise in crafting dynamic design systems and web applications.',
  skills = ['Web development', 'UI/UX'],
  avatarSrc = './images/avatar-alex.jpg',
  variant = 'modern',
  layout = 'vertical',
  dark = false,
}) => {
  const [profileOpen, setProfileOpen] = useState(false);
  const [expanded, setExpanded] = useState(true);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const isHoriz = layout === 'horizontal';
  const isDark = dark;

  useEffect(() => {
    if (!profileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setProfileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [profileOpen]);

  const headerArrowBtn = (inverse = false) => (
    <button
      type="button"
      aria-label={`View ${name} profile`}
      onClick={() => setProfileOpen(true)}
      className={cn(
        'h-[34px] w-[34px] rounded-[12px] shrink-0 inline-flex items-center justify-center cursor-pointer transition-colors',
        inverse
          ? 'text-white hover:bg-white/15'
          : isDark
            ? 'text-white/90 hover:bg-white/10'
            : 'text-[var(--cs-label-primary)] hover:bg-black/5'
      )}
    >
      <ArrowUpRight className="h-[18px] w-[18px]" />
    </button>
  );

  const chevronBtn = (onGlass = false) => (
    <button
      type="button"
      aria-label={expanded ? `Collapse ${name} details` : `Expand ${name} details`}
      aria-expanded={expanded}
      onClick={() => setExpanded((v) => !v)}
      className={cn(
        'h-[34px] w-[34px] rounded-[12px] shrink-0 inline-flex items-center justify-center cursor-pointer transition-colors',
        onGlass
          ? isDark
            ? 'text-white/90 hover:bg-white/15'
            : 'text-[#171717] hover:bg-black/10'
          : isDark
            ? 'text-white/90 hover:bg-white/10'
            : 'text-[var(--cs-label-primary)] hover:bg-black/5'
      )}
    >
      <ChevronDown
        className={cn(
          'h-[18px] w-[18px] transition-transform duration-200',
          !expanded && '-rotate-180'
        )}
      />
    </button>
  );

  const socialsRow = (
    <div className="flex items-center gap-1" aria-label="Social links">
      <a
        href="#x"
        onClick={(e) => e.preventDefault()}
        aria-label="X"
        className={cn(
          'h-6 w-6 rounded-[8px] inline-flex items-center justify-center transition-colors',
          isDark ? 'hover:bg-white/10 text-white/90' : 'hover:bg-black/5'
        )}
      >
        <svg viewBox="0 0 16 16" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M12.6 2h2.2l-4.8 5.5L15.6 14h-4.4L7.7 9.8 3.9 14H1.7l5.1-5.9L1.4 2h4.5l3.1 3.8L12.6 2zm-.8 10.7h1.2L5.2 3.2H3.9l7.9 9.5z" />
        </svg>
      </a>
      <a
        href="#medium"
        onClick={(e) => e.preventDefault()}
        aria-label="Medium"
        className={cn(
          'h-6 w-6 rounded-[8px] inline-flex items-center justify-center transition-colors',
          isDark ? 'hover:bg-white/10 text-white/90' : 'hover:bg-black/5'
        )}
      >
        <svg viewBox="0 0 24 14" className="w-4 h-[9.5px] fill-current" aria-hidden="true">
          <circle cx="6.5" cy="7" r="6" />
          <ellipse cx="16.5" cy="7" rx="3" ry="5.5" />
          <ellipse cx="22" cy="7" rx="1.3" ry="5" />
        </svg>
      </a>
      <a
        href="#github"
        onClick={(e) => e.preventDefault()}
        aria-label="GitHub"
        className={cn(
          'h-6 w-6 rounded-[8px] inline-flex items-center justify-center transition-colors',
          isDark ? 'hover:bg-white/10 text-white/90' : 'hover:bg-black/5'
        )}
      >
        <svg viewBox="0 0 16 16" className="w-4 h-4 fill-current" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z"
          />
        </svg>
      </a>
    </div>
  );

  const inlineProfileOverlay = (
    <AnimatePresence>
      {profileOpen && (
        <motion.div
          role="region"
          aria-label={`${name} profile details`}
          initial={{ opacity: 0, y: '100%' }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: '100%' }}
          transition={{ type: 'spring', stiffness: 340, damping: 30 }}
          className={cn(
            'absolute z-20 flex flex-col justify-between gap-2.5 overflow-y-auto',
            isHoriz ? 'inset-0 p-3' : 'inset-0 p-4'
          )}
          style={{
            borderRadius: 'inherit',
            backgroundColor:
              variant === 'brutalism'
                ? isDark ? '#4a1d6b' : '#f7eefc'
                : variant === 'morphism'
                  ? isDark ? 'rgba(18, 18, 22, 0.94)' : 'rgba(255, 255, 255, 0.94)'
                  : isDark ? '#171717' : 'var(--cs-background-base)',
            color:
              variant === 'brutalism'
                ? isDark ? '#ffffff' : '#4a1d6b'
                : isDark ? '#ffffff' : 'var(--cs-label-primary)',
            backdropFilter: variant === 'morphism' ? 'blur(20px)' : undefined,
          }}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              {!isHoriz && (
                <img
                  src={avatarSrc}
                  alt={name}
                  className="h-10 w-10 rounded-full object-cover object-top shrink-0 border"
                  style={{ borderColor: isDark ? 'rgba(255,255,255,0.2)' : 'var(--cs-border-1)' }}
                />
              )}
              <div className="min-w-0">
                <div className="text-[13.5px] font-bold leading-tight truncate">{name}</div>
                <div className="text-[11px] opacity-75 truncate">{role}</div>
              </div>
            </div>
            <button
              type="button"
              aria-label="Close profile"
              onClick={() => setProfileOpen(false)}
              className="h-7 w-7 rounded-full inline-flex items-center justify-center shrink-0 cursor-pointer transition-transform hover:scale-105 active:scale-95"
              style={{
                backgroundColor: isDark ? 'rgba(255,255,255,0.14)' : 'var(--cs-layer-primary-2-default)',
                color: 'inherit',
              }}
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="space-y-2 my-auto">
            <div className="flex items-center justify-between text-[11px] px-2.5 py-1.5 rounded-lg" style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : 'var(--cs-layer-primary-1-default)' }}>
              <span className="opacity-70">Status</span>
              <span className="font-semibold" style={{ color: 'var(--cs-utility-green-color)' }}>Available · Design Systems</span>
            </div>
            <div className="flex items-center justify-between text-[11px] px-2.5 py-1.5 rounded-lg" style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : 'var(--cs-layer-primary-1-default)' }}>
              <span className="opacity-70">Location</span>
              <span className="font-medium">San Francisco, PST</span>
            </div>
            <p className="text-[11px] leading-[15px] opacity-80 m-0 pt-1">
              Open for design reviews, token audits, and system architecture syncs.
            </p>
          </div>

          <div className="flex items-center gap-1.5 pt-2 border-t" style={{ borderColor: isDark ? 'rgba(255,255,255,0.12)' : 'var(--cs-border-1)' }}>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(email);
                setCopiedEmail(true);
                setTimeout(() => setCopiedEmail(false), 1500);
              }}
              className="flex-1 h-7 px-2.5 rounded-full text-[10.5px] font-semibold inline-flex items-center justify-center gap-1 cursor-pointer transition-opacity hover:opacity-90 truncate"
              style={{
                backgroundColor: 'var(--cs-button-accent-fill-default)',
                color: '#ffffff',
              }}
            >
              {copiedEmail ? <Check className="h-3 w-3 shrink-0" /> : <Mail className="h-3 w-3 shrink-0" />}
              <span className="truncate">{copiedEmail ? 'Copied!' : email}</span>
            </button>
            <button
              type="button"
              onClick={() => setProfileOpen(false)}
              className="h-7 px-3 rounded-full text-[10.5px] font-semibold cursor-pointer transition-opacity hover:opacity-85"
              style={{
                backgroundColor: isDark ? 'rgba(255,255,255,0.14)' : 'var(--cs-layer-primary-2-default)',
                color: 'inherit',
              }}
            >
              Close
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  const collapsibleBody = (
    <AnimatePresence initial={false}>
      {expanded && (
        <motion.div
          key="collapsible-info"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden w-full"
        >
          <div className="flex flex-col gap-3 w-full">
            {socialsRow}
            <div
              className="h-px w-full"
              style={{
                backgroundColor:
                  variant === 'brutalism'
                    ? isDark ? 'rgba(255,255,255,0.22)' : 'rgba(105,49,133,0.22)'
                    : variant === 'morphism'
                      ? isDark ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.16)'
                      : isDark ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.16)',
              }}
            />
            <div className="flex flex-col gap-3 w-full">
              <div className="flex flex-wrap items-center gap-2">
                {skills.map((s) => (
                  <span
                    key={s}
                    className="min-h-[24px] px-2.5 py-[2px] text-[12px] font-medium leading-[18px] tracking-[-0.1px] rounded-full border inline-flex items-center"
                    style={{
                      borderColor:
                        variant === 'brutalism'
                          ? isDark ? '#d8b4fe' : '#af52de'
                          : variant === 'morphism'
                            ? isDark ? 'rgba(255,255,255,0.35)' : 'rgba(0,0,0,0.85)'
                            : isDark ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.9)',
                      color:
                        variant === 'brutalism'
                          ? isDark ? '#e9d5ff' : '#af52de'
                          : 'inherit',
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
              <p className="text-[13px] leading-[17px] tracking-[-0.1px] opacity-90 line-clamp-3 m-0">{bio}</p>
              {variant === 'morphism' ? (
                <div data-glass-mode={isDark ? 'dark' : 'light'}>
                  <Button
                    variant="glass"
                    size="sm"
                    className="w-full h-[34px] rounded-[12px]"
                    onClick={() => setProfileOpen(true)}
                  >
                    View Profile
                    <ArrowRight className="h-[16px] w-[16px]" />
                  </Button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setProfileOpen(true)}
                  className={cn(
                    'w-full h-[34px] rounded-[12px] text-[13px] font-medium leading-[18px] tracking-[-0.1px] inline-flex items-center justify-center gap-1 cursor-pointer transition-all hover:opacity-85 active:scale-[0.98]',
                    variant === 'brutalism' && 'backdrop-blur-[128px]'
                  )}
                  style={{
                    backgroundColor:
                      variant === 'brutalism'
                        ? 'rgba(255,255,255,0.72)'
                        : isDark
                          ? 'rgba(255,255,255,0.08)'
                          : 'rgba(0,0,0,0.04)',
                    color: variant === 'brutalism' ? '#171717' : isDark ? '#ffffff' : 'var(--cs-label-primary)',
                  }}
                >
                  <span>View Profile</span>
                  <ArrowRight className="h-[16px] w-[16px]" />
                </button>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (variant === 'morphism') {
    return (
      <div
        className={cn(
          'relative overflow-hidden border group flex p-1',
          isHoriz
            ? 'w-full max-w-[500px] h-[299px] flex-row items-end'
            : 'w-full max-w-[250px] h-[456px] flex-col items-start'
        )}
        style={{
          borderRadius: '24px',
          borderColor: 'var(--cs-border-1)',
          boxShadow: 'var(--cs-shadow-md)',
        }}
      >
        <img
          src={avatarSrc}
          alt={name}
          className="absolute inset-0 w-full h-full object-cover object-top rounded-[20px] transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-2 right-2 z-10">{headerArrowBtn(true)}</div>
        {!isHoriz && <div className="flex-1 min-h-px" />}
        <div
          className={cn(
            'relative z-10 p-3 flex flex-col justify-end gap-3 border overflow-hidden',
            isHoriz ? 'h-full w-[54%] shrink-0' : 'w-full shrink-0'
          )}
          style={{
            borderRadius: '16px',
            backgroundColor: isDark ? 'rgba(20, 20, 24, 0.72)' : 'rgba(255, 255, 255, 0.76)',
            color: isDark ? '#ffffff' : '#171717',
            borderColor: isDark ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.65)',
            backdropFilter: 'blur(24px)',
          }}
        >
          <div className="flex items-start gap-1 w-full">
            <div className="flex-1 min-w-0">
              <div className="text-[16px] font-bold leading-[21px] tracking-[-0.3px] truncate">{name}</div>
              <div className="text-[12px] leading-[16px] opacity-90 truncate">{role}</div>
              <div className="text-[12px] leading-[16px] opacity-80 truncate">{email}</div>
            </div>
            {chevronBtn(true)}
          </div>
          {collapsibleBody}
          {isHoriz && inlineProfileOverlay}
        </div>
        {!isHoriz && inlineProfileOverlay}
      </div>
    );
  }

  const surfaceStyle: React.CSSProperties =
    variant === 'brutalism'
      ? {
          backgroundColor: isDark ? '#582980' : '#f7eefc',
          color: isDark ? '#ffffff' : '#693185',
          borderColor: isDark ? 'rgba(255,255,255,0.14)' : '#e7d2f7',
        }
      : {
          backgroundColor: isDark ? '#171717' : 'var(--cs-background-1, #fafafa)',
          color: isDark ? '#ffffff' : 'var(--cs-label-primary)',
          borderColor: isDark ? 'rgba(255,255,255,0.12)' : 'var(--cs-border-1)',
        };

  if (variant === 'brutalism') {
    return (
      <div
        className={cn(
          'relative overflow-hidden border flex p-3 gap-3 transition-all hover:shadow-md',
          isHoriz
            ? 'flex-row items-start w-full max-w-[500px] min-h-[226px]'
            : 'flex-col items-start w-full max-w-[250px] h-[456px]'
        )}
        style={{
          borderRadius: '24px',
          ...surfaceStyle,
        }}
      >
        <div className={cn('flex flex-col justify-between gap-3 w-full', isHoriz && 'flex-1 self-stretch min-w-0')}>
          <div className="flex items-start justify-between gap-1 w-full">
            <div className="min-w-0 flex-1">
              <div className="text-[12px] font-normal leading-[16px] truncate">{role}</div>
              <div className="text-[12px] font-normal leading-[16px] opacity-90 truncate">{email}</div>
            </div>
            {headerArrowBtn(isDark)}
          </div>
          <div className="flex-1 min-h-px" />
          <div className="flex items-end justify-between gap-2 w-full">
            <img
              src={avatarSrc}
              alt={name}
              className={cn(
                'h-[100px] w-[80px] object-cover object-top shrink-0',
                isHoriz ? 'rounded-[8px]' : 'rounded-[16px]'
              )}
            />
            <div className="text-[18px] font-normal leading-[23px] tracking-[-0.4px] text-right">{name}</div>
          </div>
        </div>

        <div className={cn('flex flex-col gap-3 justify-end', isHoriz ? 'w-[219px] shrink-0 relative overflow-hidden rounded-[16px]' : 'w-full shrink-0')}>
          {!isHoriz && (
            <div
              className="h-px w-full"
              style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.22)' : 'rgba(105,49,133,0.22)' }}
            />
          )}
          {socialsRow}
          {isHoriz && (
            <div
              className="h-px w-full"
              style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.22)' : 'rgba(105,49,133,0.22)' }}
            />
          )}
          <div className="flex flex-wrap items-center gap-2">
            {skills.map((s) => (
              <span
                key={s}
                className="min-h-[24px] px-2.5 py-[2px] text-[12px] font-medium leading-[18px] tracking-[-0.1px] rounded-full border inline-flex items-center"
                style={{
                  borderColor: isDark ? '#d8b4fe' : '#af52de',
                  color: isDark ? '#e9d5ff' : '#af52de',
                }}
              >
                {s}
              </span>
            ))}
          </div>
          <p className="text-[13px] leading-[17px] tracking-[-0.1px] line-clamp-3 m-0">{bio}</p>
          <button
            type="button"
            onClick={() => setProfileOpen(true)}
            className="w-full h-[34px] rounded-[12px] backdrop-blur-[128px] text-[13px] font-medium leading-[18px] tracking-[-0.1px] inline-flex items-center justify-center gap-1 cursor-pointer transition-all hover:opacity-85 active:scale-[0.98]"
            style={{
              backgroundColor: 'rgba(255,255,255,0.72)',
              color: '#171717',
            }}
          >
            <span>View Profile</span>
            <ArrowRight className="h-[16px] w-[16px]" />
          </button>
          {isHoriz && inlineProfileOverlay}
        </div>
        {!isHoriz && inlineProfileOverlay}
      </div>
    );
  }

  // Compact & Modern (Vertical & Horizontal)
  const nameParts = name.split(' ');
  const twoLineName =
    nameParts.length >= 2 ? (
      <>
        {nameParts[0]}
        <br />
        {nameParts.slice(1).join(' ')}
      </>
    ) : (
      name
    );

  return (
    <div
      className={cn(
        'relative overflow-hidden border flex p-1 transition-all hover:shadow-md',
        isHoriz
          ? variant === 'modern'
            ? 'flex-row items-stretch gap-3 w-full max-w-[500px] min-h-[280px]'
            : 'flex-row items-stretch w-full max-w-[500px] min-h-[281px]'
          : 'flex-col w-full max-w-[250px] h-[456px]'
      )}
      style={{
        borderRadius: '24px',
        ...surfaceStyle,
      }}
    >
      {/* Modern Vertical Header Frame above Profile Image */}
      {variant === 'modern' && !isHoriz && (
        <div className="flex items-start justify-between gap-1 p-2 shrink-0 w-full">
          <div className="text-[32px] font-normal leading-[34px] tracking-[-0.8px] flex-1 min-w-0">
            {twoLineName}
          </div>
          {headerArrowBtn(false)}
        </div>
      )}

      {/* Left / Top Profile Image (plus bottom Name+Arrow for Modern Horizontal) */}
      {variant === 'modern' && isHoriz ? (
        <div className="flex-1 flex flex-col min-w-0 self-stretch">
          <div className="flex-1 min-h-px overflow-hidden relative rounded-[16px] w-full">
            <img src={avatarSrc} alt={name} className="w-full h-full object-cover object-top" />
          </div>
          <div className="flex items-start justify-between gap-1 p-2 shrink-0 w-full">
            <div className="text-[32px] font-normal leading-[34px] tracking-[-0.8px] flex-1 min-w-0">
              {twoLineName}
            </div>
            {headerArrowBtn(false)}
          </div>
        </div>
      ) : (
        <div
          className={cn(
            'relative overflow-hidden',
            isHoriz ? 'flex-1 min-w-px self-stretch rounded-[20px]' : 'flex-1 min-h-px w-full rounded-[20px]'
          )}
        >
          <img src={avatarSrc} alt={name} className="w-full h-full object-cover object-top" />
          {variant === 'compact' && (
            <div className={cn('absolute z-10', isHoriz ? 'bottom-2 left-2' : 'top-2 right-2')}>
              {headerArrowBtn(true)}
            </div>
          )}
        </div>
      )}

      {/* Content Column / Bottom Section */}
      <div
        className={cn(
          'flex flex-col justify-end gap-3 p-3 rounded-[16px]',
          isHoriz
            ? variant === 'compact'
              ? 'w-[250px] shrink-0 relative overflow-hidden'
              : 'flex-1 min-w-0 relative overflow-hidden'
            : 'w-full shrink-0'
        )}
      >
        <div className="flex items-start gap-1 w-full">
          <div className="flex-1 min-w-0">
            {variant === 'compact' && (
              <div className="text-[16px] font-bold leading-[21px] tracking-[-0.3px] truncate">{name}</div>
            )}
            <div className="text-[12px] leading-[16px] opacity-90 truncate">{role}</div>
            <div className="text-[12px] leading-[16px] opacity-80 truncate">{email}</div>
          </div>
          {chevronBtn(false)}
        </div>

        {collapsibleBody}
        {isHoriz && inlineProfileOverlay}
      </div>
      {!isHoriz && inlineProfileOverlay}
    </div>
  );
};

/* 15. Section Base */
export const SectionBase: React.FC<{
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}> = ({ eyebrow, title, description, actions, children, className }) => (
  <section className={cn('space-y-4', className)}>
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && (
          <div className="text-[11px] font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--cs-label-accent)' }}>
            {eyebrow}
          </div>
        )}
        <h2 className="cs-type-title-2" style={{ color: 'var(--cs-label-primary)' }}>{title}</h2>
        {description && (
          <p className="text-[14px] mt-1" style={{ color: 'var(--cs-label-secondary)' }}>{description}</p>
        )}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
    <div>{children}</div>
  </section>
);

/* 17. Menu: Context / Dropdown / Mega */
export const DropdownMenu: React.FC<{
  label?: string;
  items: ListMenuItem[];
  onSelect?: (id: string) => void;
}> = ({ label = 'Options', items, onSelect }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative inline-block">
      <Button variant="secondary" trailingIcon={<MoreHorizontal className="h-4 w-4" />} onClick={() => setOpen((o) => !o)}>
        {label}
      </Button>
      {open && (
        <div className="absolute left-0 top-full mt-2 z-40">
          <ListMenu
            items={items}
            onSelect={(id) => {
              onSelect?.(id);
              setOpen(false);
            }}
          />
        </div>
      )}
    </div>
  );
};

/* 20. Floating Action Sheet — Matches Figma Mobile Drawer Sheet with handle, profile header & icon list */
export const FloatingActionSheet: React.FC<{
  userName?: string;
  userEmail?: string;
  avatarSrc?: string;
  activeId?: string;
  onSelect?: (id: string) => void;
  onClose?: () => void;
  /* Legacy props kept optional for compatibility */
  count?: number;
  actions?: Array<{ label: string; variant?: 'accent' | 'secondary' | 'destructive' | 'inverse'; onClick: () => void }>;
  className?: string;
}> = ({
  userName = 'John Snow',
  userEmail = 'Johnsnow@voit.io',
  avatarSrc = './images/avatar-daniel.jpg',
  activeId = 'home',
  onSelect,
  onClose,
  className,
}) => {
  const [active, setActive] = useState(activeId);
  const navItems = [
    { id: 'home', label: 'Home', icon: <Home className="h-4 w-4" /> },
    { id: 'collection', label: 'Collection', icon: <Image className="h-4 w-4" /> },
    { id: 'editor', label: 'Editor', icon: <Hash className="h-4 w-4" /> },
    { id: 'deals', label: 'Deals', icon: <TagIcon className="h-4 w-4" /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell className="h-4 w-4" /> },
  ];

  return (
    <div
      className={cn('w-full max-w-[340px] border p-4 flex flex-col gap-6', className)}
      style={{
        backgroundColor: 'var(--cs-background-base)',
        borderColor: 'var(--cs-border-1)',
        borderRadius: 'var(--cs-radius-huge)',
        boxShadow: 'var(--cs-shadow-xl)',
      }}
    >
      {/* Top grabber handle */}
      <div className="flex justify-center">
        <span className="h-1 w-12 rounded-full" style={{ backgroundColor: 'var(--cs-border-2)' }} />
      </div>

      {/* User profile header */}
      <div className="flex items-center justify-between gap-3 px-1">
        <div className="flex items-center gap-3">
          <Avatar name={userName} src={avatarSrc} size="md" status="online" />
          <div className="leading-tight">
            <div className="text-[14px] font-semibold" style={{ color: 'var(--cs-label-primary)' }}>{userName}</div>
            <div className="text-[12px]" style={{ color: 'var(--cs-label-secondary)' }}>{userEmail}</div>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close sheet"
          className="h-8 w-8 rounded-full inline-flex items-center justify-center cursor-pointer hover:bg-[var(--cs-layer-primary-1-default)]"
          style={{ color: 'var(--cs-label-secondary)' }}
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Navigation items */}
      <div className="flex flex-col gap-1 pt-4">
        {navItems.map((item) => {
          const isAct = active === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActive(item.id);
                onSelect?.(item.id);
              }}
              className="cs-focusable flex items-center gap-3 px-3.5 py-2.5 text-[14px] font-medium text-left cursor-pointer transition-colors"
              style={{
                borderRadius: 'var(--cs-radius-medium)',
                backgroundColor: isAct ? 'var(--cs-layer-primary-1-default)' : 'transparent',
                color: isAct ? 'var(--cs-label-primary)' : 'var(--cs-label-secondary)',
              }}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
