import { forwardRef, type TextareaHTMLAttributes } from 'react';

export interface TextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'> {
  label?: string;
  placeholder?: string;
  value?: string;
  rows?: number;
  cols?: number;
  disabled?: boolean;
  readonly?: boolean;
  required?: boolean;
  error?: string;
  hint?: string;
  size?: 'sm' | 'md' | 'lg';
  name?: string;
  id?: string;
  maxLength?: number;
  minLength?: number;
}

export const HephTextarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label = '', placeholder = '', value, rows = 4, cols = 20, disabled = false, readonly = false, required = false, error = '', hint = '', size = 'md', name = '', id, maxLength, minLength, className = '', ...props }, ref) => {
    return (
      <heph-textarea
        ref={ref}
        label={label}
        placeholder={placeholder}
        value={value}
        rows={rows}
        cols={cols}
        disabled={disabled}
        readonly={readonly}
        required={required}
        error={error}
        hint={hint}
        size={size}
        name={name}
        id={id}
        maxLength={maxLength}
        minLength={minLength}
        className={className}
        {...props}
      />
    );
  }
);

HephTextarea.displayName = 'HephTextarea';