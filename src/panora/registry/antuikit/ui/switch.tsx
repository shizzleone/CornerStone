import React from 'react';
import { Switch as CornerstoneSwitch } from '../../../../components';

export interface WidgetSwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  size?: 'small' | 'default';
  color?: string;
  disabled?: boolean;
  className?: string;
  'aria-label'?: string;
}

export const Switch: React.FC<WidgetSwitchProps> = ({
  checked,
  defaultChecked = false,
  onChange,
  disabled,
  className,
  'aria-label': ariaLabel,
}) => {
  const [internal, setInternal] = React.useState(defaultChecked);
  const val = checked !== undefined ? checked : internal;
  return (
    <CornerstoneSwitch
      checked={val}
      disabled={disabled}
      className={className}
      aria-label={ariaLabel}
      onChange={(next) => {
        if (checked === undefined) setInternal(next);
        onChange?.(next);
      }}
    />
  );
};
