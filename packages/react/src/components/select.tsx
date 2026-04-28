import { forwardRef, type SelectHTMLAttributes } from 'react';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size' | 'onChange'> {
  label?: string;
  value?: string;
  options?: SelectOption[];
  disabled?: boolean;
  placeholder?: string;
  error?: string;
  size?: 'sm' | 'md' | 'lg';
  required?: boolean;
  name?: string;
  onChange?: (value: string) => void;
}

export const HephSelect = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label = '', value = '', options = [], disabled = false, placeholder = 'Select an option', error = '', size = 'md', required = false, name = '', className = '', onChange, ...props }, ref) => {
    const handleChange = (e: Event) => {
      const target = e.target as HTMLSelectElement;
      onChange?.(target.value);
    };

    return (
      <heph-select
        ref={ref}
        label={label}
        value={value}
        options={options}
        disabled={disabled}
        placeholder={placeholder}
        error={error}
        size={size}
        required={required}
        name={name}
        className={className}
        onChange={handleChange}
        {...props}
      />
    );
  }
);

HephSelect.displayName = 'HephSelect';