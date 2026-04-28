import { LitElement, html, css } from 'lit';
import { nothing } from 'lit';
import { customElement, property, state, query } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

const buttonStyles = css`
  :host {
    display: inline-flex;
  }

  .heph-button {
    font-family: var(--heph-font-family-sans, system-ui, sans-serif);
    font-size: var(--heph-button-font-size, 0.875rem);
    font-weight: var(--heph-button-font-weight, 500);
    line-height: 1;
    padding: var(--heph-button-padding-y, 0.5rem) var(--heph-button-padding-x, 1rem);
    border-radius: var(--heph-button-radius, 0.375rem);
    border: 1px solid transparent;
    cursor: pointer;
    transition: all 0.15s ease-in-out;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    text-decoration: none;
    min-height: 2.25rem;
  }

  .heph-button:focus-visible {
    outline: 2px solid var(--heph-color-primary-500, #3b82f6);
    outline-offset: 2px;
  }

  .heph-button:disabled,
  .heph-button.disabled {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
  }

  .heph-button.loading {
    position: relative;
    color: transparent;
  }

  .heph-button.loading::after {
    content: '';
    position: absolute;
    width: 1rem;
    height: 1rem;
    border: 2px solid currentColor;
    border-right-color: transparent;
    border-radius: 50%;
    animation: heph-spin 0.75s linear infinite;
  }

  @keyframes heph-spin {
    to { transform: rotate(360deg); }
  }

  /* Sizes */
  .heph-button.size-sm {
    font-size: 0.75rem;
    padding: 0.25rem 0.75rem;
    min-height: 1.75rem;
  }

  .heph-button.size-md {
    font-size: 0.875rem;
    padding: 0.5rem 1rem;
    min-height: 2.25rem;
  }

  .heph-button.size-lg {
    font-size: 1rem;
    padding: 0.75rem 1.5rem;
    min-height: 2.75rem;
  }

  /* Variants */
  .heph-button.variant-primary {
    background-color: var(--heph-color-primary-600, #2563eb);
    color: white;
  }

  .heph-button.variant-primary:hover:not(:disabled) {
    background-color: var(--heph-color-primary-700, #1d4ed8);
  }

  .heph-button.variant-primary:active:not(:disabled) {
    background-color: var(--heph-color-primary-800, #1e40af);
  }

  .heph-button.variant-secondary {
    background-color: var(--heph-color-neutral-100, #f4f4f5);
    color: var(--heph-color-neutral-900, #18181b);
    border-color: var(--heph-color-neutral-200, #e4e4e7);
  }

  .heph-button.variant-secondary:hover:not(:disabled) {
    background-color: var(--heph-color-neutral-200, #e4e4e7);
  }

  .heph-button.variant-ghost {
    background-color: transparent;
    color: var(--heph-color-neutral-700, #3f3f46);
  }

  .heph-button.variant-ghost:hover:not(:disabled) {
    background-color: var(--heph-color-neutral-100, #f4f4f5);
  }

  .heph-button.variant-danger {
    background-color: var(--heph-color-error-600, #dc2626);
    color: white;
  }

  .heph-button.variant-danger:hover:not(:disabled) {
    background-color: var(--heph-color-error-700, #b91c1c);
  }

  /* Full width */
  .heph-button.full-width {
    width: 100%;
  }
`;

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

@customElement('heph-button')
export class HephButton extends LitElement {
  static styles = [buttonStyles, css`
    :host {
      display: inline-block;
    }
  `];

  @property({ type: String, reflect: true })
  variant: ButtonVariant = 'primary';

  @property({ type: String, reflect: true })
  size: ButtonSize = 'md';

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: Boolean, reflect: true })
  loading = false;

  @property({ type: Boolean, reflect: true })
  fullWidth = false;

  @property({ type: String })
  type = 'button';

  @state()
  private _active = false;

  @query('button')
  private _button!: HTMLButtonElement;

  private _handleClick(e: MouseEvent) {
    if (this.disabled || this.loading) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    this.dispatchEvent(new CustomEvent('heph-click', {
      bubbles: true,
      composed: true,
      detail: { originalEvent: e }
    }));
  }

  private _handleFocus() {
    this.dispatchEvent(new CustomEvent('heph-focus', {
      bubbles: true,
      composed: true
    }));
  }

  private _handleBlur() {
    this.dispatchEvent(new CustomEvent('heph-blur', {
      bubbles: true,
      composed: true
    }));
  }

  render() {
    const classes = {
      'heph-button': true,
      [`variant-${this.variant}`]: true,
      [`size-${this.size}`]: true,
      'disabled': this.disabled,
      'loading': this.loading,
      'full-width': this.fullWidth,
      'active': this._active
    };

    return html`
      <button
        class="${classMap(classes)}"
        ?disabled="${this.disabled}"
        type="${this.type}"
        @click="${this._handleClick}"
        @focus="${this._handleFocus}"
        @blur="${this._handleBlur}"
        @mousedown="${() => this._active = true}"
        @mouseup="${() => this._active = false}"
        @mouseleave="${() => this._active = false}"
      >
        ${this.loading ? html`<span class="spinner"></span>` : nothing}
        <slot></slot>
      </button>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'heph-button': HephButton;
  }
}