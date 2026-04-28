export interface TableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
}

export interface TableRow {
  [key: string]: any;
}

export interface TableProps {
  columns?: TableColumn[];
  data?: TableRow[];
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'striped' | 'bordered' | 'hover';
  selectable?: boolean;
  sortable?: boolean;
  paginated?: boolean;
  pageSize?: number;
  className?: string;
  onSelect?: (selectedRows: number[], selectedData: TableRow[]) => void;
}

export const HephTable = ({ columns = [], data = [], size = 'md', variant = 'default', selectable = false, sortable = false, paginated = false, pageSize = 10, className = '', onSelect }: TableProps) => {
  const handleSelect = (e: CustomEvent) => {
    onSelect?.(e.detail.selectedRows, e.detail.selectedData);
  };

  return (
    <heph-table
      columns={columns}
      data={data}
      size={size}
      variant={variant}
      selectable={selectable}
      sortable={sortable}
      paginated={paginated}
      pageSize={pageSize}
      className={className}
      onHeptTableSelect={handleSelect}
    />
  );
};

HephTable.displayName = 'HephTable';