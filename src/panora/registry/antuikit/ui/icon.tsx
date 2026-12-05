import React from 'react';
import { ArrowUp } from 'lucide-react';
import { cn } from '../lib/utils';

export const Icon: React.FC<{
  name?: string;
  component?: React.ComponentType<any>;
  children?: React.ReactNode;
  className?: string;
}> = ({ name, component: Comp, children, className }) => (
  <span className={cn('inline-flex items-center justify-center', className)}>
    {Comp ? <Comp /> : name === 'arrow-up' ? <ArrowUp className="h-[1em] w-[1em]" /> : children}
  </span>
);
