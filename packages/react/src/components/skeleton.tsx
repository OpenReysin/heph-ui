export interface SkeletonProps {
  variant?: 'text' | 'circular' | 'rectangular';
  width?: string;
  height?: string;
  className?: string;
}

export const HephSkeleton = ({ variant = 'text', width = '100%', height = '1rem', className = '' }: SkeletonProps) => {
  return (
    <heph-skeleton
      variant={variant}
      width={width}
      height={height}
      className={className}
    />
  );
};

HephSkeleton.displayName = 'HephSkeleton';