export interface ProgressProps {
  value?: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'success' | 'warning' | 'error';
  showLabel?: boolean;
  indeterminate?: boolean;
  className?: string;
}

export const HephProgress = ({ value = 0, max = 100, size = 'md', variant = 'primary', showLabel = false, indeterminate = false, className = '' }: ProgressProps) => {
  return (
    <heph-progress
      value={value}
      max={max}
      size={size}
      variant={variant}
      showLabel={showLabel}
      indeterminate={indeterminate}
      className={className}
    />
  );
};

HephProgress.displayName = 'HephProgress';