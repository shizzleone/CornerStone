import React from 'react';

export const Tooltip: React.FC<{
  title?: React.ReactNode;
  placement?: string;
  mouseEnterDelay?: number;
  size?: string;
  children: React.ReactElement<any>;
}> = ({ title, children }) => {
  if (!title || typeof title !== 'string') return children;
  return React.cloneElement(children, {
    title: children.props?.title ?? title,
  });
};
