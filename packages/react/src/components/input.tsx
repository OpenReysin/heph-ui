import { forwardRef, type InputHTMLAttributes } from 'react';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  placeholder?: string;
  type?: 'text' | 'password' | 'email' | 'number' | 'tel' | 'search' | 'url';
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  readonly?: boolean;
  required?: boolean;
  error?: string;
  hint?: string;
  size?: 'sm' | 'md' | 'lg';
  name?: string;
  id?: string;
}

export const HephInput = forwardRef<HTMLInputElement, InputProps>(
  ({ label = '', placeholder = '', type = 'text', value, defaultValue, disabled = false, readonly = false, required = false, error = '', hint = '', size = 'md', name = '', id, className = '', ...props }, ref) => {
    return (
      <heph-input
        ref={ref}
        label={label}
        placeholder={placeholder}
        type={type}
        value={value}
        defaultValue={defaultValue}
        disabled={disabled}
        readonly={readonly}
        required={required}
        error={error}
        hint={hint}
        size={size}
        name={name}
        id={id}
        className={className}
        {...props}
      />
    );
  }
);

HephInput.displayName = 'HephInput';