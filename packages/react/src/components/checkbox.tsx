import { forwardRef, type InputHTMLAttributes } from 'react';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  checked?: boolean;
  disabled?: boolean;
  indeterminate?: boolean;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  description?: string;
}

export const HephCheckbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ checked = false, disabled = false, indeterminate = false, size = 'md', label = '', description = '', className = '', ...props }, ref) => {
    return (
      <heph-checkbox
        ref={ref}
        checked={checked}
        disabled={disabled}
        indeterminate={indeterminate}
        size={size}
        className={className}
        {...props}
      >
        {label && <span slot="label">{label}</span>}
        {description && <span slot="description">{description}</span>}
      </heph-checkbox>
    );
  }
);

HephCheckbox.displayName = 'HephCheckbox';