import { type ReactNode } from 'react';

export interface RadioOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  label?: string;
  value?: string;
  options?: RadioOption[];
  disabled?: boolean;
  vertical?: boolean;
  name?: string;
  required?: boolean;
  className?: string;
  onChange?: (value: string) => void;
}

export const HephRadioGroup = ({ label = '', value = '', options = [], disabled = false, vertical = false, name = '', required = false, className = '', onChange }: RadioGroupProps) => {
  const handleChange = (e: CustomEvent) => {
    onChange?.(e.detail.value);
  };

  return (
    <heph-radio-group
      label={label}
      value={value}
      options={options}
      disabled={disabled}
      vertical={vertical}
      name={name}
      required={required}
      className={className}
      onHeptChange={handleChange}
    />
  );
};

HephRadioGroup.displayName = 'HephRadioGroup';