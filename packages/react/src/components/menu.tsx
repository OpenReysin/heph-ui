export interface MenuItem {
  value: string;
  label: string;
  icon?: string;
  disabled?: boolean;
  separator?: boolean;
  labelText?: string;
}

export interface MenuProps {
  items?: MenuItem[];
  size?: 'sm' | 'md' | 'lg';
  open?: boolean;
  className?: string;
  onSelect?: (value: string) => void;
}

export const HephMenu = ({ items = [], size = 'md', open = false, className = '', onSelect }: MenuProps) => {
  const handleSelect = (e: CustomEvent) => {
    onSelect?.(e.detail.value);
  };

  return (
    <heph-menu
      items={items}
      size={size}
      open={open}
      className={className}
      onHeptSelect={handleSelect}
    />
  );
};

HephMenu.displayName = 'HephMenu';