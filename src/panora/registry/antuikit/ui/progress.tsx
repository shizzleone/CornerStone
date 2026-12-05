import React from 'react';
import { cn } from '../lib/utils';

export const Progress: React.FC<{
  percent?: number;
  showInfo?: boolean;
  strokeColor?: string | { from: string; to: string };
  trailColor?: string;
  railColor?: string;
  size?: any;
  className?: string;
}> = ({
  percent = 0,
  strokeColor = 'var(--cs-button-accent-fill-default)',
  trailColor = 'var(--cs-layer-primary-2-default)',
  size,
  className,
}) => {
  const heightPx = typeof size === 'object' && size?.height ? size.height : 6;
  const bg =
    typeof strokeColor === 'object'
      ? `linear-gradient(90deg, ${strokeColor.from}, ${strokeColor.to})`
      : strokeColor;
  return (
    <div
      className={cn('w-full rounded-full overflow-hidden', className)}
      style={{ backgroundColor: trailColor, height: heightPx }}
    >
      <div
        className="h-full rounded-full transition-all duration-300"
        style={{
          width: `${Math.max(0, Math.min(100, percent))}%`,
          background: bg,
        }}
      />
    </div>
  );
};
