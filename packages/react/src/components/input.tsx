import { forwardRef, type InputHTMLAttributes } from 'react';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  error?: string;
  hint?: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizeStyles: Record<string, string> = {
  sm: 'text-sm py-1 px-3',
  md: 'text-base py-2 px-4',
  lg: 'text-lg py-3 px-5',
};

export const HephInput = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, size = 'md', className = '', id, required, ...props }, ref) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
    const classes = [
      'w-full rounded-md border transition-colors duration-150',
      'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
      'disabled:opacity-50 disabled:cursor-not-allowed',
      sizeStyles[size],
      error ? 'border-red-500 focus:ring-red-500' : 'border-neutral-300 hover:border-neutral-400',
      className,
    ].filter(Boolean).join(' ');

    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-neutral-700">
            {label} {required && <span className="text-red-500">*</span>}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={classes}
          required={required}
          {...props}
        />
        {error && <span className="text-xs text-red-600">{error}</span>}
        {hint && !error && <span className="text-xs text-neutral-500">{hint}</span>}
      </div>
    );
  }
);

HephInput.displayName = 'HephInput';