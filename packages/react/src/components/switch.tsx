import { type ReactNode } from 'react';

export interface SwitchProps {
  checked?: boolean;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  className?: string;
  onChange?: (checked: boolean) => void;
}

export const HephSwitch = ({ checked = false, disabled = false, size = 'md', label = '', className = '', onChange }: SwitchProps) => {
  const handleChange = (e: CustomEvent) => {
    onChange?.(e.detail.checked);
  };

  return (
    <heph-switch
      checked={checked}
      disabled={disabled}
      size={size}
      className={className}
      onHeptChange={handleChange}
    >
      {label && <span slot="label">{label}</span>}
    </heph-switch>
  );
};

HephSwitch.displayName = 'HephSwitch';