import React from 'react';
import { FileText, FileCode2, FileImage, FileSpreadsheet, Smartphone, Laptop, Globe } from 'lucide-react';
import { cn } from '../lib/cn';

/* 1. AppStoreBadge */
export const AppStoreBadge: React.FC<{ store?: 'apple' | 'google'; className?: string }> = ({
  store = 'apple',
  className,
}) => (
  <span
    className={cn('inline-flex items-center gap-2 px-3.5 py-2 border select-none', className)}
    style={{
      backgroundColor: 'var(--cs-background-primary)',
      color: 'var(--cs-label-inverse)',
      borderColor: 'var(--cs-border-1)',
      borderRadius: 'var(--cs-radius-small)',
    }}
  >
    <Smartphone className="h-4 w-4" />
    <span className="flex flex-col leading-none">
      <span className="text-[9px] opacity-75">{store === 'apple' ? 'Download on the' : 'GET IT ON'}</span>
      <span className="text-[13px] font-semibold mt-0.5">{store === 'apple' ? 'App Store' : 'Google Play'}</span>
    </span>
  </span>
);

/* 2. Avatar & AvatarGroup */
export interface AvatarProps {
  name: string;
  src?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  status?: 'online' | 'away' | 'busy' | 'offline';
  className?: string;
}

const avSizes = { xs: 'h-6 w-6 text-[10px]', sm: 'h-8 w-8 text-[12px]', md: 'h-10 w-10 text-[13px]', lg: 'h-12 w-12 text-[15px]', xl: 'h-16 w-16 text-[18px]' };
const statusColors = { online: 'var(--cs-utility-green-color)', away: 'var(--cs-utility-yellow-color)', busy: 'var(--cs-utility-red-color)', offline: 'var(--cs-utility-gray-color)' };

export const Avatar: React.FC<AvatarProps> = ({ name, src, size = 'md', status, className }) => {
  const initials = name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  return (
    <span className={cn('relative inline-flex shrink-0', className)}>
      {src ? (
        <img
          src={src}
          alt={name}
          className={cn('rounded-full object-cover border', avSizes[size])}
          style={{ borderColor: 'var(--cs-border-1)' }}
        />
      ) : (
        <span
          className={cn('rounded-full font-semibold flex items-center justify-center border', avSizes[size])}
          style={{
            backgroundColor: 'var(--cs-layer-accent-1-default)',
            color: 'var(--cs-label-accent)',
            borderColor: 'var(--cs-border-1)',
          }}
        >
          {initials}
        </span>
      )}
      {status && (
        <span
          className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2"
          style={{ backgroundColor: statusColors[status], borderColor: 'var(--cs-background-base)' }}
        />
      )}
    </span>
  );
};

export const AvatarGroup: React.FC<{ names: string[]; max?: number; size?: AvatarProps['size'] }> = ({
  names,
  max = 4,
  size = 'sm',
}) => {
  const visible = names.slice(0, max);
  const overflow = names.length - visible.length;
  return (
    <div className="inline-flex items-center -space-x-2">
      {visible.map((n) => (
        <Avatar key={n} name={n} size={size} className="ring-2 ring-[var(--cs-background-base)] rounded-full" />
      ))}
      {overflow > 0 && (
        <span
          className={cn('rounded-full font-semibold flex items-center justify-center ring-2 ring-[var(--cs-background-base)]', avSizes[size])}
          style={{ backgroundColor: 'var(--cs-background-2)', color: 'var(--cs-label-primary)' }}
        >
          +{overflow}
        </span>
      )}
    </div>
  );
};

/* 3. Bezel (Device mockup frame) */
export const Bezel: React.FC<{ device?: 'browser' | 'mobile' | 'laptop'; title?: string; children: React.ReactNode; className?: string }> = ({
  device = 'browser',
  title = 'cornerstone.app',
  children,
  className,
}) => (
  <div
    className={cn('border overflow-hidden', className)}
    style={{
      borderColor: 'var(--cs-border-2)',
      borderRadius: device === 'mobile' ? 'var(--cs-radius-xxlarge)' : 'var(--cs-radius-large)',
      backgroundColor: 'var(--cs-background-base)',
      boxShadow: 'var(--cs-shadow-lg)',
    }}
  >
    <div
      className="flex items-center justify-between px-3 py-2 border-b text-[11px]"
      style={{ backgroundColor: 'var(--cs-background-1)', borderColor: 'var(--cs-border-1)', color: 'var(--cs-label-secondary)' }}
    >
      <span className="inline-flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: 'var(--cs-utility-red-color)' }} />
        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: 'var(--cs-utility-yellow-color)' }} />
        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: 'var(--cs-utility-green-color)' }} />
      </span>
      <span className="inline-flex items-center gap-1 font-medium">
        {device === 'mobile' ? <Smartphone className="h-3 w-3" /> : device === 'laptop' ? <Laptop className="h-3 w-3" /> : <Globe className="h-3 w-3" />}
        {title}
      </span>
      <span className="w-8" />
    </div>
    <div className="p-4">{children}</div>
  </div>
);

/* 4. BrandLogo — Exact Cornerstone Figma Monogram & Full Wordmark (11649:39673) */
export const CornerstoneWordmark: React.FC<{ height?: number; className?: string; color?: string }> = ({
  height = 24,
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
      aria-label="Cornerstone"
    >
      <path
        d="M18.5714 0H65.7143L80 14.2857V31.4286H48.5714V17.1429H34.2857V31.4286H18.5714V45.7143H34.2857V64.2857H48.5714V45.7143H80V65.7143L65.7143 80H18.5714C8.31429 80 0 71.6857 0 61.4286V18.5714C0 8.31429 8.31429 0 18.5714 0Z"
        fill="var(--cs-button-accent-fill-default)"
      />
      <path
        d="M135.878 51.3369C131.603 55.7053 128.028 57.3694 123.052 57.3694C113.451 57.3694 105.672 49.4648 105.672 39.896C105.672 35.7357 107.284 31.298 109.947 28.2471C113.1 24.5721 117.586 22.6306 122.842 22.6306C128.869 22.6306 132.934 24.5721 136.438 29.0791H147.161C145.129 24.6414 143.307 22.2146 139.802 19.3717C135.037 15.558 128.939 13.4779 122.632 13.4779C107.984 13.4779 96 25.3348 96 39.8266C96 54.6652 108.125 66.5221 123.263 66.5221C133.915 66.5221 143.096 60.6977 147.161 51.3369H135.878ZM169.345 26.3056C158.061 26.3056 148.81 35.389 148.81 46.4138C148.81 57.5081 158.061 66.5221 169.415 66.5221C180.698 66.5221 190.09 57.5081 190.09 46.6912C190.09 35.2503 181.049 26.3056 169.345 26.3056ZM169.415 34.7649C175.652 34.7649 180.698 39.9653 180.698 46.4138C180.698 52.8624 175.652 58.0628 169.485 58.0628C163.178 58.0628 158.202 52.8624 158.202 46.2752C158.202 39.9653 163.248 34.7649 169.415 34.7649ZM193.491 65.6207H202.812V44.2643C202.602 38.5785 205.545 35.389 211.152 35.1809V26.3056H210.451C206.456 26.3056 204.494 27.415 202.041 30.9513V27.207H193.491V65.6207ZM214.063 65.6207H223.384V47.5233C223.384 42.3922 223.734 40.1733 224.926 38.3012C226.397 36.013 228.78 34.7649 231.794 34.7649C234.247 34.7649 236.139 35.597 237.4 37.1918C238.662 38.8559 239.223 41.6988 239.223 46.8299V65.6207H248.544V45.0271C248.544 38.1625 247.843 34.8342 245.74 31.8527C243.217 28.2471 239.012 26.3056 233.616 26.3056C229.131 26.3056 226.117 27.5537 222.683 30.8819V27.207H214.063V65.6207ZM292.734 50.5048C293.014 49.1181 293.084 48.286 293.084 46.8992C293.084 35.0423 284.604 26.3056 273.04 26.3056C261.617 26.3056 252.576 35.2503 252.576 46.5525C252.576 57.7854 261.757 66.5221 273.601 66.5221C279.979 66.5221 284.955 64.2339 289.019 59.5882C290.491 57.7854 291.472 56.1906 292.103 54.2491H281.941C279.558 57.0227 277.245 58.0628 273.391 58.0628C267.854 58.0628 263.789 55.1505 262.668 50.5048H292.734ZM262.387 42.3922C263.859 37.3998 267.644 34.7649 273.18 34.7649C278.927 34.7649 282.712 37.4691 283.903 42.3922H262.387ZM297.256 65.6207H306.577V44.2643C306.367 38.5785 309.311 35.389 314.917 35.1809V26.3056H314.217C310.222 26.3056 308.259 27.415 305.807 30.9513V27.207H297.256V65.6207ZM315.375 53.4171C315.796 57.1614 316.426 59.1722 317.968 61.183C320.491 64.5113 324.906 66.5221 329.602 66.5221C337.381 66.5221 343.479 60.767 343.479 53.4171C343.479 47.5926 340.535 44.5417 332.686 42.1842C328.831 41.0054 328.831 41.0054 327.92 40.5894C326.799 40.0347 326.098 39.1333 326.098 37.9545C326.098 36.1517 327.64 34.7649 329.672 34.7649C331.635 34.7649 332.896 35.805 333.317 37.8158H342.427C342.287 34.5569 341.516 32.6154 339.624 30.5352C337.171 27.831 333.527 26.3056 329.672 26.3056C322.383 26.3056 316.777 31.4366 316.777 38.0238C316.777 43.6403 319.79 46.8299 327.57 49.3954C331.074 50.5742 331.424 50.7129 332.405 51.3369C333.527 52.0303 334.158 53.0704 334.158 54.3185C334.158 56.468 332.405 58.0628 329.953 58.0628C327.219 58.0628 325.677 56.676 324.766 53.4171H315.375ZM348.211 65.6207H357.533V35.597H363.139V27.207H357.533V14.3793H348.211V27.207H343.656V35.597H348.211V65.6207ZM384.832 26.3056C373.549 26.3056 364.298 35.389 364.298 46.4138C364.298 57.5081 373.549 66.5221 384.902 66.5221C396.186 66.5221 405.577 57.5081 405.577 46.6912C405.577 35.2503 396.536 26.3056 384.832 26.3056ZM384.902 34.7649C391.14 34.7649 396.186 39.9653 396.186 46.4138C396.186 52.8624 391.14 58.0628 384.973 58.0628C378.665 58.0628 373.689 52.8624 373.689 46.2752C373.689 39.9653 378.735 34.7649 384.902 34.7649ZM408.978 65.6207H418.299V47.5233C418.299 42.3922 418.65 40.1733 419.841 38.3012C421.313 36.013 423.696 34.7649 426.71 34.7649C429.162 34.7649 431.055 35.597 432.316 37.1918C433.578 38.8559 434.138 41.6988 434.138 46.8299V65.6207H443.46V45.0271C443.46 38.1625 442.759 34.8342 440.656 31.8527C438.133 28.2471 433.928 26.3056 428.532 26.3056C424.046 26.3056 421.033 27.5537 417.599 30.8819V27.207H408.978V65.6207ZM487.65 50.5048C487.93 49.1181 488 48.286 488 46.8992C488 35.0423 479.52 26.3056 467.956 26.3056C456.532 26.3056 447.491 35.2503 447.491 46.5525C447.491 57.7854 456.672 66.5221 468.517 66.5221C474.894 66.5221 479.87 64.2339 483.935 59.5882C485.407 57.7854 486.388 56.1906 487.019 54.2491H476.857C474.474 57.0227 472.161 58.0628 468.306 58.0628C462.77 58.0628 458.705 55.1505 457.584 50.5048H487.65ZM457.303 42.3922C458.775 37.3998 462.56 34.7649 468.096 34.7649C473.843 34.7649 477.628 37.4691 478.819 42.3922H457.303Z"
        fill={color}
      />
    </svg>
  );
};

export const BrandLogo: React.FC<{ name?: string; subtitle?: string; compact?: boolean; className?: string }> = ({
  name = 'Cornerstone',
  subtitle,
  compact = false,
  className,
}) => (
  <div className={cn('inline-flex items-center gap-2.5', className)}>
    <svg width="28" height="28" viewBox="0 0 80 80" fill="none" className="shrink-0" aria-hidden="true">
      <path
        d="M18.5714 0H65.7143L80 14.2857V31.4286H48.5714V17.1429H34.2857V31.4286H18.5714V45.7143H34.2857V64.2857H48.5714V45.7143H80V65.7143L65.7143 80H18.5714C8.31429 80 0 71.6857 0 61.4286V18.5714C0 8.31429 8.31429 0 18.5714 0Z"
        fill="var(--cs-button-accent-fill-default)"
      />
    </svg>
    {!compact && (
      <span className="flex flex-col leading-tight">
        <span className="text-[15px] font-bold tracking-[-0.3px]" style={{ color: 'inherit' }}>
          {name}
        </span>
        {subtitle && (
          <span className="text-[11px] opacity-75" style={{ color: 'inherit' }}>
            {subtitle}
          </span>
        )}
      </span>
    )}
  </div>
);

/* 5. CryptoBadge */
export const CryptoBadge: React.FC<{ symbol: 'BTC' | 'ETH' | 'SOL' | 'USDC'; price?: string }> = ({ symbol, price }) => {
  const colors = { BTC: '#f7931a', ETH: '#627eea', SOL: '#14f195', USDC: '#2775ca' };
  return (
    <span
      className="inline-flex items-center gap-2 px-2.5 py-1 border text-[12px] font-semibold"
      style={{ borderColor: 'var(--cs-border-1)', borderRadius: 'var(--cs-radius-full)', backgroundColor: 'var(--cs-background-base)' }}
    >
      <span className="h-4 w-4 rounded-full inline-block" style={{ backgroundColor: colors[symbol] }} />
      <span>{symbol}</span>
      {price && <span style={{ color: 'var(--cs-label-secondary)' }}>{price}</span>}
    </span>
  );
};

/* 6. EmojiBadge */
export const EmojiBadge: React.FC<{ emoji: string; label?: string; count?: number }> = ({ emoji, label, count }) => (
  <span
    className="inline-flex items-center gap-1.5 px-2.5 py-1 border text-[13px]"
    style={{ borderColor: 'var(--cs-border-1)', borderRadius: 'var(--cs-radius-full)', backgroundColor: 'var(--cs-background-1)' }}
  >
    <span>{emoji}</span>
    {label && <span className="font-medium">{label}</span>}
    {count !== undefined && <span className="text-[12px]" style={{ color: 'var(--cs-label-secondary)' }}>{count}</span>}
  </span>
);

/* 7. FileTypeIcon */
export const FileTypeIcon: React.FC<{ type: 'pdf' | 'code' | 'image' | 'sheet'; label?: string }> = ({ type, label }) => {
  const map = {
    pdf: { Icon: FileText, bg: 'var(--cs-utility-red-background)', fg: 'var(--cs-utility-red-label)' },
    code: { Icon: FileCode2, bg: 'var(--cs-utility-blue-background)', fg: 'var(--cs-utility-blue-label)' },
    image: { Icon: FileImage, bg: 'var(--cs-utility-purple-background)', fg: 'var(--cs-utility-purple-label)' },
    sheet: { Icon: FileSpreadsheet, bg: 'var(--cs-utility-green-background)', fg: 'var(--cs-utility-green-label)' },
  }[type];
  return (
    <span className="inline-flex items-center gap-2">
      <span className="h-9 w-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: map.bg, color: map.fg }}>
        <map.Icon className="h-4 w-4" />
      </span>
      {label && <span className="text-[13px] font-medium">{label}</span>}
    </span>
  );
};

/* 8. FlagBadge */
export const FlagBadge: React.FC<{ code: string; emoji: string; country: string }> = ({ code, emoji, country }) => (
  <span
    className="inline-flex items-center gap-1.5 px-2.5 py-1 border text-[12px] font-medium"
    style={{ borderColor: 'var(--cs-border-1)', borderRadius: 'var(--cs-radius-small)', backgroundColor: 'var(--cs-background-base)' }}
  >
    <span>{emoji}</span>
    <span>{country}</span>
    <span style={{ color: 'var(--cs-label-tertiary)' }}>{code}</span>
  </span>
);

/* 9. Loading (Spinner, Dots, Skeleton) */
export const Loading: React.FC<{ variant?: 'spinner' | 'dots' | 'skeleton'; className?: string }> = ({
  variant = 'spinner',
  className,
}) => {
  if (variant === 'dots') {
    return (
      <span className={cn('inline-flex items-center gap-1', className)} aria-label="Loading">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-2 w-2 rounded-full animate-bounce"
            style={{ backgroundColor: 'var(--cs-button-accent-fill-default)', animationDelay: `${i * 120}ms` }}
          />
        ))}
      </span>
    );
  }
  if (variant === 'skeleton') {
    return (
      <div className={cn('space-y-2 w-full', className)}>
        <div className="h-3.5 w-3/4 rounded animate-pulse" style={{ backgroundColor: 'var(--cs-miscellaneous-others-skeleton-background)' }} />
        <div className="h-3.5 w-1/2 rounded animate-pulse" style={{ backgroundColor: 'var(--cs-miscellaneous-others-skeleton-background)' }} />
      </div>
    );
  }
  return (
    <span
      className={cn('inline-block h-5 w-5 rounded-full border-2 border-t-transparent animate-spin', className)}
      style={{ borderColor: 'var(--cs-button-accent-fill-default)', borderTopColor: 'transparent' }}
      aria-label="Loading"
    />
  );
};

/* 10. PaymentCard */
export const PaymentCard: React.FC<{ brand: 'Visa' | 'Mastercard' | 'Amex' | 'Apple Pay'; last4?: string }> = ({
  brand,
  last4 = '4242',
}) => (
  <span
    className="inline-flex items-center gap-2 px-3 py-1.5 border text-[12px] font-semibold"
    style={{ borderColor: 'var(--cs-border-1)', borderRadius: 'var(--cs-radius-small)', backgroundColor: 'var(--cs-background-base)' }}
  >
    <span className="px-1.5 py-0.5 rounded text-[10px] font-bold" style={{ backgroundColor: 'var(--cs-layer-accent-1-default)', color: 'var(--cs-label-accent)' }}>
      {brand}
    </span>
    <span style={{ color: 'var(--cs-label-secondary)' }}>•••• {last4}</span>
  </span>
);

/* 11. PressLogo */
export const PressLogo: React.FC<{ publication: string }> = ({ publication }) => (
  <span
    className="text-[15px] font-bold tracking-[-0.4px] select-none"
    style={{ color: 'var(--cs-label-tertiary)' }}
  >
    {publication}
  </span>
);

/* 12. ProfileImage */
export const ProfileImage: React.FC<{ name: string; role: string; src?: string; status?: AvatarProps['status'] }> = ({
  name,
  role,
  src,
  status = 'online',
}) => (
  <div className="inline-flex items-center gap-2.5">
    <Avatar name={name} src={src} size="sm" status={status} />
    <div className="leading-tight">
      <div className="text-[13px] font-semibold" style={{ color: 'var(--cs-label-primary)' }}>{name}</div>
      <div className="text-[11px]" style={{ color: 'var(--cs-label-secondary)' }}>{role}</div>
    </div>
  </div>
);

/* 13. Shape */
export const Shape: React.FC<{ kind: 'circle' | 'squircle' | 'diamond' | 'pill'; color?: string }> = ({
  kind,
  color = 'var(--cs-button-accent-fill-default)',
}) => {
  const styles: Record<string, React.CSSProperties> = {
    circle: { width: 32, height: 32, borderRadius: '9999px', backgroundColor: color },
    squircle: { width: 32, height: 32, borderRadius: '10px', backgroundColor: color },
    diamond: { width: 24, height: 24, borderRadius: '4px', transform: 'rotate(45deg)', backgroundColor: color },
    pill: { width: 48, height: 24, borderRadius: '9999px', backgroundColor: color },
  };
  return <span className="inline-block" style={styles[kind]} />;
};

/* 14. SocialIcon */
export const SocialIcon: React.FC<{ network: 'X' | 'GitHub' | 'LinkedIn' | 'Figma' | 'YouTube' }> = ({ network }) => (
  <span
    className="inline-flex h-8 px-2.5 items-center justify-center border text-[12px] font-semibold"
    style={{
      borderColor: 'var(--cs-border-1)',
      borderRadius: 'var(--cs-radius-full)',
      backgroundColor: 'var(--cs-background-1)',
      color: 'var(--cs-label-primary)',
    }}
  >
    {network}
  </span>
);

/* 15. StatusIndicator */
export const StatusIndicator: React.FC<{ state: 'operational' | 'degraded' | 'outage' | 'maintenance'; label?: string }> = ({
  state,
  label,
}) => {
  const cfg = {
    operational: { color: 'var(--cs-utility-green-color)', text: 'Operational' },
    degraded: { color: 'var(--cs-utility-yellow-color)', text: 'Degraded' },
    outage: { color: 'var(--cs-utility-red-color)', text: 'Outage' },
    maintenance: { color: 'var(--cs-utility-blue-color)', text: 'Maintenance' },
  }[state];
  return (
    <span className="inline-flex items-center gap-2 text-[13px] font-medium" style={{ color: 'var(--cs-label-primary)' }}>
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-50" style={{ backgroundColor: cfg.color }} />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5" style={{ backgroundColor: cfg.color }} />
      </span>
      <span>{label ?? cfg.text}</span>
    </span>
  );
};

/* 16. TextSelection */
export const TextSelection: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <mark
    className="px-1 py-0.5 rounded"
    style={{ backgroundColor: 'var(--cs-miscellaneous-others-highlight)', color: 'var(--cs-label-accent)' }}
  >
    {children}
  </mark>
);
