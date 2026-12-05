import React from 'react';
import { cn } from '../lib/utils';

export interface BorderBeamProps {
  size?: number;
  duration?: number;
  colorFrom?: string;
  colorTo?: string;
  color?: any;
  className?: string;
  children?: React.ReactNode;
}

export const BorderBeam: React.FC<BorderBeamProps> = ({ className, children }) => (
  <div
    className={cn('relative overflow-hidden', className)}
    style={{
      boxShadow: '0 0 0 1px var(--cs-border-accent)',
    }}
  >
    {children}
  </div>
);
