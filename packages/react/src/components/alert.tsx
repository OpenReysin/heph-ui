import { type ReactNode } from 'react';

export interface AlertProps {
  variant?: 'info' | 'success' | 'warning' | 'error';
  title?: string;
  dismissible?: boolean;
  children?: ReactNode;
  className?: string;
}

export const HephAlert = ({ variant = 'info', title = '', dismissible = false, children, className = '' }: AlertProps) => {
  return (
    <heph-alert
      variant={variant}
      title={title}
      dismissible={dismissible}
      className={className}
    >
      {children}
    </heph-alert>
  );
};

HephAlert.displayName = 'HephAlert';