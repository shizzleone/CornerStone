import React from 'react';
import { ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';
import { cn } from '../lib/utils';

export type ChartConfig = Record<string, { label?: string; color?: string }>;

export interface ChartContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  config?: ChartConfig;
  className?: string;
  children: React.ReactElement;
}

export const ChartContainer: React.FC<ChartContainerProps> = ({
  config,
  className,
  style,
  children,
  ...rest
}) => {
  const styleVars: Record<string, string> = {};
  if (config) {
    Object.entries(config).forEach(([k, v]) => {
      if (v.color) styleVars[`--color-${k}`] = v.color;
    });
  }
  return (
    <div
      className={cn('w-full h-full min-h-[40px]', className)}
      style={{ ...styleVars, ...style } as React.CSSProperties}
      {...rest}
    >
      <ResponsiveContainer width="100%" height="100%">
        {children}
      </ResponsiveContainer>
    </div>
  );
};

export const ChartTooltip = RechartsTooltip;

export const ChartTooltipContent: React.FC<{
  active?: boolean;
  payload?: Array<{ name?: string; value?: any; color?: string }>;
  label?: string;
  formatter?: (value: any, name?: any) => React.ReactNode;
}> = ({ active, payload, label, formatter }) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="rounded-lg border px-2.5 py-1.5 text-[11px] shadow-md"
      style={{
        backgroundColor: 'var(--cs-background-base)',
        borderColor: 'var(--cs-border-1)',
        color: 'var(--cs-label-primary)',
      }}
    >
      {label && <div className="font-semibold mb-0.5">{label}</div>}
      {payload.map((item, i) => (
        <div key={i} className="flex items-center justify-between gap-2 tabular">
          <span style={{ color: 'var(--cs-label-secondary)' }}>{item.name}:</span>
          <span className="font-mono font-semibold">
            {formatter ? formatter(item.value, item.name) : item.value}
          </span>
        </div>
      ))}
    </div>
  );
};
