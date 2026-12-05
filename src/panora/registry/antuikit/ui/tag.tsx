import React from 'react';
import { Badge } from '../../../../components';

export const Tag: React.FC<{
  color?: string;
  variant?: string;
  size?: string;
  icon?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}> = ({ color, icon, className, children }) => {
  const tone =
    color === 'green' || color === 'success'
      ? 'green'
      : color === 'red' || color === 'error'
        ? 'red'
        : color === 'orange' || color === 'warning' || color === 'gold'
          ? 'orange'
          : color === 'purple'
            ? 'purple'
            : 'blue';
  return (
    <Badge tone={tone} size="sm" className={className}>
      {icon}
      {children}
    </Badge>
  );
};
