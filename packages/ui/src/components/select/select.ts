import { LitElement, html, css, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

const selectStyles = css`
  :host {
    display: block;
  }

  .heph-select-wrapper {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .heph-select-label {
    font-family: var(--heph-font-family-sans, system-ui, sans-serif);
    font-size: var(--heph-font-size-sm, 0.875rem);
    font-weight: var(--heph-font-weight-medium, 500);
    color: var(--heph-color-neutral-700, #3f3f46);
  }

  .heph-select-container {
    position: relative;
  }

  .heph-select {
    font-family: var(--heph-font-family-sans, system-ui, sans-serif);
    font-size: var(--heph-font-size-base, 1rem);
    width: 100%;
    padding: 0.5rem 2.5rem 0.5rem 0.75rem;
    border: 1px solid var(--heph-color-neutral-300, #d4d4d8);
    border-radius: var(--heph-radius-md, 0.375rem);
    background-color: white;
    color: var(--heph-color-neutral-900, #18181b);
    cursor: pointer;
    appearance: none;
    transition: border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
  }

  .heph-select:hover:not(:disabled) {
    border-color: var(--heph-color-neutral-400, #a1a1aa);
  }

  .heph-select:focus {
    outline: none;
    border-color: var(--heph-color-primary-500, #3b82f6);
    box-shadow: 0 0 0 3px var(--heph-color-primary-100, #dbeafe);
  }

  .heph-select:disabled {
    background-color: var(--heph-color-neutral-100, #f4f4f5);
    cursor: not-allowed;
    opacity: 0.5;
  }

  .heph-select.has-error {
    border-color: var(--heph-color-error-500, #ef4444);
  }

  .heph-select-arrow {
    position: absolute;
    right: 0.75rem;
    top: 50%;
    transform: translateY(-50%);
    pointer-events: none;
    color: var(--heph-color-neutral-500, #71717a);
  }

  /* Sizes */
  .heph-select.size-sm {
    font-size: var(--heph-font-size-sm, 0.875rem);
    padding: 0.25rem 2rem 0.25rem 0.5rem;
    min-height: 2rem;
  }

  .heph-select.size-md {
    font-size: var(--heph-font-size-base, 1rem);
    padding: 0.5rem 2.5rem 0.5rem 0.75rem;
    min-height: 2.5rem;
  }

  .heph-select.size-lg {
    font-size: var(--heph-font-size-lg, 1.125rem);
    padding: 0.75rem 3rem 0.75rem 1rem;
    min-height: 3rem;
  }

  .heph-select-hint {
    font-size: var(--heph-font-size-xs, 0.75rem);
    color: var(--heph-color-neutral-500, #71717a);
  }

  .heph-select-error {
    font-size: var(--heph-font-size-xs, 0.75rem);
    color: var(--heph-color-error-600, #dc2626);
  }
`;

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export type SelectSize = 'sm' | 'md' | 'lg';

@customElement('heph-select')
export class HephSelect extends LitElement {
  static styles = [selectStyles];

  @property({ type: String })
  label = '';

  @property({ type: String })
  value = '';

  @property({ type: Array })
  options: SelectOption[] = [];

  @property({ type: Boolean })
  disabled = false;

  @property({ type: String })
  placeholder = 'Select an option';

  @property({ type: String })
  error = '';

  @property({ type: String })
  size: SelectSize = 'md';

  @property({ type: Boolean })
  required = false;

  private _handleChange(e: Event) {
    const target = e.target as HTMLSelectElement;
    this.value = target.value;

    this.dispatchEvent(new CustomEvent('heph-change', {
      bubbles: true,
      composed: true,
      detail: {
        value: this.value,
        oldValue: this.value
      }
    }));
  }

  render() {
    const selectClasses = {
      'heph-select': true,
      [`size-${this.size}`]: true,
      'has-error': !!this.error
    };

    return html`
      <div class="heph-select-wrapper">
        ${this.label ? html`
          <label class="heph-select-label">
            ${this.label}
            ${this.required ? html`<span class="required">*</span>` : nothing}
          </label>
        ` : nothing}
        <div class="heph-select-container">
          <select
            class="${classMap(selectClasses)}"
            .value="${this.value}"
            ?disabled="${this.disabled}"
            @change="${this._handleChange}"
          >
            <option value="" ?disabled="${this.disabled}">
              ${this.placeholder}
            </option>
            ${this.options.map(opt => html`
              <option
                value="${opt.value}"
                ?disabled="${opt.disabled}"
              >
                ${opt.label}
              </option>
            `)}
          </select>
          <svg class="heph-select-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M4 6L8 10L12 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        ${this.error ? html`
          <span class="heph-select-error">${this.error}</span>
        ` : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'heph-select': HephSelect;
  }
}