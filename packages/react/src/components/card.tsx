import type { ReactNode } from 'react';

export interface CardProps {
  padding?: 'none' | 'sm' | 'md' | 'lg';
  elevation?: 'none' | 'sm' | 'md' | 'lg';
  bordered?: boolean;
  interactive?: boolean;
  children?: ReactNode;
  className?: string;
}

export const HephCard = ({ padding = 'md', elevation = 'md', bordered = false, interactive = false, children, className = '' }: CardProps) => {
  return (
    <heph-card
      padding={padding}
      elevation={elevation}
      bordered={bordered}
      interactive={interactive}
      className={className}
    >
      {children}
    </heph-card>
  );
};

HephCard.displayName = 'HephCard';

export interface CardHeaderProps {
  children?: ReactNode;
  className?: string;
}

export const HephCardHeader = ({ children, className = '' }: CardHeaderProps) => {
  return (
    <div slot="header" className={className}>
      {children}
    </div>
  );
};

HephCardHeader.displayName = 'HephCardHeader';

export interface CardContentProps {
  children?: ReactNode;
  className?: string;
}

export const HephCardContent = ({ children, className = '' }: CardContentProps) => {
  return (
    <div className={className}>
      {children}
    </div>
  );
};

HephCardContent.displayName = 'HephCardContent';

export interface CardFooterProps {
  children?: ReactNode;
  className?: string;
}

export const HephCardFooter = ({ children, className = '' }: CardFooterProps) => {
  return (
    <div slot="footer" className={className}>
      {children}
    </div>
  );
};

HephCardFooter.displayName = 'HephCardFooter';