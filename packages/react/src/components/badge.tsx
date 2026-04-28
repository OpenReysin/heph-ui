import { type ReactNode } from 'react';

export interface BadgeProps {
  variant?: 'neutral' | 'primary' | 'success' | 'warning' | 'error' | 'info';
  size?: 'sm' | 'md' | 'lg';
  dot?: boolean;
  children?: ReactNode;
  className?: string;
}

export const HephBadge = ({ variant = 'primary', size = 'md', dot = false, children, className = '' }: BadgeProps) => {
  return (
    <heph-badge
      variant={variant}
      size={size}
      dot={dot}
      className={className}
    >
      {children}
    </heph-badge>
  );
};

HephBadge.displayName = 'HephBadge';