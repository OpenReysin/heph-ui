export interface AvatarProps {
  src?: string;
  alt?: string;
  name?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  shape?: 'circle' | 'square' | 'rounded';
  className?: string;
}

export const HephAvatar = ({ src = '', alt = '', name = '', size = 'md', shape = 'circle', className = '' }: AvatarProps) => {
  return (
    <heph-avatar
      src={src}
      alt={alt}
      name={name}
      size={size}
      shape={shape}
      className={className}
    />
  );
};

HephAvatar.displayName = 'HephAvatar';