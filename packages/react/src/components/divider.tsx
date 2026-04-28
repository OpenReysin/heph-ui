export interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  variant?: 'solid' | 'dashed' | 'dotted';
  className?: string;
}

export const HephDivider = ({ orientation = 'horizontal', variant = 'solid', className = '' }: DividerProps) => {
  return (
    <heph-divider
      orientation={orientation}
      variant={variant}
      className={className}
    />
  );
};

HephDivider.displayName = 'HephDivider';