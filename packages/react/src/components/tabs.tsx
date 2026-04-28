import { type ReactNode } from 'react';

export interface TabItem {
  value: string;
  label: string;
  icon?: string;
  disabled?: boolean;
}

export interface TabsProps {
  items?: TabItem[];
  activeTab?: string;
  size?: 'sm' | 'md' | 'lg';
  vertical?: boolean;
  children?: ReactNode;
  className?: string;
  onChange?: (value: string) => void;
}

export const HephTabs = ({ items = [], activeTab = '', size = 'md', vertical = false, children, className = '', onChange }: TabsProps) => {
  const handleTabClick = (e: CustomEvent) => {
    onChange?.(e.detail.value);
  };

  return (
    <heph-tabs
      items={items}
      activeTab={activeTab}
      size={size}
      vertical={vertical}
      className={className}
      onHeptChange={handleTabClick}
    >
      {children}
    </heph-tabs>
  );
};

HephTabs.displayName = 'HephTabs';

export interface TabPanelProps {
  value: string;
  children?: ReactNode;
  className?: string;
}

export const HephTabPanel = ({ value, children, className = '' }: TabPanelProps) => {
  return (
    <div slot={`tab-${value}`} className={className}>
      {children}
    </div>
  );
};

HephTabPanel.displayName = 'HephTabPanel';