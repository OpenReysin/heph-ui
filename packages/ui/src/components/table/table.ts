import { LitElement, html, css, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

export type TableSize = 'sm' | 'md' | 'lg';
export type TableVariant = 'default' | 'striped' | 'bordered' | 'hover';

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

const tableStyles = css`
  :host {
    display: block;
    width: 100%;
  }

  .heph-table-container {
    overflow-x: auto;
    border-radius: var(--heph-radius-lg, 0.5rem);
    border: 1px solid var(--heph-color-neutral-200, #e5e5e5);
  }

  .heph-table {
    width: 100%;
    border-collapse: collapse;
    font-family: var(--heph-font-family-sans, system-ui, sans-serif);
  }

  .heph-table thead {
    background: var(--heph-color-neutral-50, #fafafa);
  }

  .heph-table th {
    padding: 0.75rem 1rem;
    text-align: left;
    font-weight: var(--heph-font-weight-semibold, 600);
    font-size: var(--heph-font-size-sm, 0.875rem);
    color: var(--heph-color-neutral-700, #3f3f46);
    border-bottom: 1px solid var(--heph-color-neutral-200, #e5e5e5);
    white-space: nowrap;
  }

  .heph-table th.align-center {
    text-align: center;
  }

  .heph-table th.align-right {
    text-align: right;
  }

  .heph-table th.sortable {
    cursor: pointer;
    user-select: none;
  }

  .heph-table th.sortable:hover {
    background: var(--heph-color-neutral-100, #f4f4f5);
  }

  .heph-table th .sort-icon {
    display: inline-block;
    margin-left: 0.25rem;
    opacity: 0.5;
  }

  .heph-table th.sorted .sort-icon {
    opacity: 1;
  }

  .heph-table td {
    padding: 0.75rem 1rem;
    font-size: var(--heph-font-size-sm, 0.875rem);
    color: var(--heph-color-neutral-600, #52525b);
    border-bottom: 1px solid var(--heph-color-neutral-100, #f4f4f5);
  }

  .heph-table td.align-center {
    text-align: center;
  }

  .heph-table td.align-right {
    text-align: right;
  }

  .heph-table tbody tr:last-child td {
    border-bottom: none;
  }

  /* Sizes */
  .heph-table.size-sm th,
  .heph-table.size-sm td {
    padding: 0.5rem 0.75rem;
    font-size: var(--heph-font-size-xs, 0.75rem);
  }

  .heph-table.size-lg th,
  .heph-table.size-lg td {
    padding: 1rem 1.25rem;
    font-size: var(--heph-font-size-base, 1rem);
  }

  /* Variants */
  .heph-table.variant-striped tbody tr:nth-child(even) {
    background: var(--heph-color-neutral-50, #fafafa);
  }

  .heph-table.variant-bordered {
    border: 1px solid var(--heph-color-neutral-200, #e5e5e5);
  }

  .heph-table.variant-bordered th,
  .heph-table.variant-bordered td {
    border: 1px solid var(--heph-color-neutral-200, #e5e5e5);
  }

  .heph-table.variant-hover tbody tr:hover {
    background: var(--heph-color-neutral-50, #fafafa);
  }

  /* Selection */
  .heph-table td.checkbox-cell,
  .heph-table th.checkbox-cell {
    width: 40px;
    padding-left: 0.75rem;
    padding-right: 0;
  }

  .heph-checkbox {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  /* Pagination */
  .heph-table-pagination {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.75rem 1rem;
    border-top: 1px solid var(--heph-color-neutral-200, #e5e5e5);
    background: var(--heph-color-neutral-50, #fafafa);
  }

  .heph-table-pagination-info {
    font-size: var(--heph-font-size-sm, 0.875rem);
    color: var(--heph-color-neutral-600, #52525b);
  }

  .heph-table-pagination-controls {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .heph-table-pagination button {
    padding: 0.375rem 0.75rem;
    font-size: var(--heph-font-size-sm, 0.875rem);
    border: 1px solid var(--heph-color-neutral-300, #d4d4d8);
    border-radius: var(--heph-radius-md, 0.375rem);
    background: white;
    color: var(--heph-color-neutral-700, #3f3f46);
    cursor: pointer;
    transition: all 0.15s;
  }

  .heph-table-pagination button:hover:not(:disabled) {
    background: var(--heph-color-neutral-100, #f4f4f5);
    border-color: var(--heph-color-neutral-400, #a1a1aa);
  }

  .heph-table-pagination button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Empty state */
  .heph-table-empty {
    padding: 3rem 1rem;
    text-align: center;
    color: var(--heph-color-neutral-500, #71717a);
  }
`;

@customElement('heph-table')
export class HephTable extends LitElement {
  static styles = [tableStyles];

  @property({ type: Array })
  columns: TableColumn[] = [];

  @property({ type: Array })
  data: TableRow[] = [];

  @property({ type: String })
  size: TableSize = 'md';

  @property({ type: String })
  variant: TableVariant = 'default';

  @property({ type: Boolean })
  selectable = false;

  @property({ type: Boolean })
  sortable = false;

  @property({ type: Boolean })
  paginated = false;

  @property({ type: Number })
  pageSize = 10;

  @property({ type: Boolean })
  compact = false;

  @state()
  private _sortColumn: string = '';

  @state()
  private _sortDirection: 'asc' | 'desc' = 'asc';

  @state()
  private _currentPage = 1;

  @state()
  private _selectedRows: Set<number> = new Set();

  private get _sortedData(): TableRow[] {
    if (!this.sortable || !this._sortColumn) {
      return this.data;
    }

    return [...this.data].sort((a, b) => {
      const aVal = a[this._sortColumn];
      const bVal = b[this._sortColumn];

      if (aVal === bVal) return 0;

      const comparison = aVal < bVal ? -1 : 1;
      return this._sortDirection === 'asc' ? comparison : -comparison;
    });
  }

  private get _paginatedData(): TableRow[] {
    if (!this.paginated) {
      return this._sortedData;
    }

    const start = (this._currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    return this._sortedData.slice(start, end);
  }

  private get _totalPages(): number {
    return Math.ceil(this.data.length / this.pageSize);
  }

  private _handleSort(column: TableColumn) {
    if (!this.sortable || !column.sortable) return;

    if (this._sortColumn === column.key) {
      this._sortDirection = this._sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this._sortColumn = column.key;
      this._sortDirection = 'asc';
    }
  }

  private _handleSelectAll() {
    if (this._selectedRows.size === this._paginatedData.length) {
      this._selectedRows.clear();
    } else {
      this._paginatedData.forEach((_, index) => {
        const globalIndex = (this._currentPage - 1) * this.pageSize + index;
        this._selectedRows.add(globalIndex);
      });
    }
    this._selectedRows = new Set(this._selectedRows);
    this._emitSelectionEvent();
  }

  private _handleSelectRow(index: number) {
    const globalIndex = (this._currentPage - 1) * this.pageSize + index;
    if (this._selectedRows.has(globalIndex)) {
      this._selectedRows.delete(globalIndex);
    } else {
      this._selectedRows.add(globalIndex);
    }
    this._selectedRows = new Set(this._selectedRows);
    this._emitSelectionEvent();
  }

  private _emitSelectionEvent() {
    const selectedData = this._sortedData.filter((_, i) => this._selectedRows.has(i));
    this.dispatchEvent(new CustomEvent('heph-table-select', {
      bubbles: true,
      composed: true,
      detail: {
        selectedRows: Array.from(this._selectedRows),
        selectedData
      }
    }));
  }

  private _handlePrevPage() {
    if (this._currentPage > 1) {
      this._currentPage--;
    }
  }

  private _handleNextPage() {
    if (this._currentPage < this._totalPages) {
      this._currentPage++;
    }
  }

  private _renderSortIcon(column: TableColumn) {
    if (!this.sortable || !column.sortable) return nothing;

    const isActive = this._sortColumn === column.key;
    const icon = isActive && this._sortDirection === 'desc' ? '↓' : '↑';

    return html`<span class="sort-icon ${classMap({ sorted: isActive })}">${icon}</span>`;
  }

  render() {
    const tableClasses = classMap({
      'heph-table': true,
      [`size-${this.size}`]: true,
      [`variant-${this.variant}`]: true,
    });

    const startIndex = (this._currentPage - 1) * this.pageSize + 1;
    const endIndex = Math.min(this._currentPage * this.pageSize, this.data.length);

    return html`
      <div class="heph-table-container">
        <table class="${tableClasses}">
          <thead>
            <tr>
              ${this.selectable
                ? html`
                    <th class="checkbox-cell">
                      <heph-checkbox
                        ?checked="${this._selectedRows.size === this._paginatedData.length && this._paginatedData.length > 0}"
                        @change="${this._handleSelectAll}"
                      ></heph-checkbox>
                    </th>
                  `
                : nothing}
              ${this.columns.map(
                (col) => html`
                  <th
                    class="${classMap({
                      sortable: this.sortable && !!col.sortable,
                      sorted: this._sortColumn === col.key,
                      [`align-${col.align}`]: !!col.align,
                    })}"
                    style="${col.width ? `width: ${col.width}` : ''}"
                    @click="${() => this._handleSort(col)}"
                  >
                    ${col.label}${this._renderSortIcon(col)}
                  </th>
                `
              )}
            </tr>
          </thead>
          <tbody>
            ${this._paginatedData.length === 0
              ? html`
                  <tr>
                    <td colspan="${this.columns.length + (this.selectable ? 1 : 0)}">
                      <div class="heph-table-empty">No data available</div>
                    </td>
                  </tr>
                `
              : this._paginatedData.map(
                  (row, index) => html`
                    <tr>
                      ${this.selectable
                        ? html`
                            <td class="checkbox-cell">
                              <heph-checkbox
                                ?checked="${this._selectedRows.has((this._currentPage - 1) * this.pageSize + index)}"
                                @change="${() => this._handleSelectRow(index)}"
                              ></heph-checkbox>
                            </td>
                          `
                        : nothing}
                      ${this.columns.map(
                        (col) => html`
                          <td class="${col.align ? `align-${col.align}` : ''}">
                            ${row[col.key]}
                          </td>
                        `
                      )}
                    </tr>
                  `
                )}
          </tbody>
        </table>
      </div>

      ${this.paginated && this.data.length > 0
        ? html`
            <div class="heph-table-pagination">
              <div class="heph-table-pagination-info">
                Showing ${startIndex} to ${endIndex} of ${this.data.length} entries
              </div>
              <div class="heph-table-pagination-controls">
                <button
                  ?disabled="${this._currentPage === 1}"
                  @click="${this._handlePrevPage}"
                >
                  Previous
                </button>
                <span>Page ${this._currentPage} of ${this._totalPages}</span>
                <button
                  ?disabled="${this._currentPage === this._totalPages}"
                  @click="${this._handleNextPage}"
                >
                  Next
                </button>
              </div>
            </div>
          `
        : nothing}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'heph-table': HephTable;
  }
}