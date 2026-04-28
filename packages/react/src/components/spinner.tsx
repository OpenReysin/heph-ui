export interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const HephSpinner = ({ size = 'md', className = '' }: SpinnerProps) => {
  return (
    <heph-spinner
      size={size}
      className={className}
    />
  );
};

HephSpinner.displayName = 'HephSpinner';