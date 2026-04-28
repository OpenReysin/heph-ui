import type { ReactNode } from 'react';

export interface TooltipProps {
  content?: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
  variant?: 'default' | 'dark' | 'light' | 'success' | 'warning' | 'error';
  showArrow?: boolean;
  delay?: number;
  children?: ReactNode;
  className?: string;
}

export const HephTooltip = ({ content = '', position = 'top', variant = 'default', showArrow = true, delay = 200, children, className = '' }: TooltipProps) => {
  return (
    <heph-tooltip
      content={content}
      position={position}
      variant={variant}
      showArrow={showArrow}
      delay={delay}
      className={className}
    >
      {children}
    </heph-tooltip>
  );
};

HephTooltip.displayName = 'HephTooltip';