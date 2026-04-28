import { LitElement, html, css, nothing } from 'lit';
import { customElement, property, state, query } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

const inputStyles = css`
  .heph-input-wrapper {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .heph-input-label {
    font-family: var(--heph-font-family-sans, system-ui, sans-serif);
    font-size: var(--heph-font-size-sm, 0.875rem);
    font-weight: var(--heph-font-weight-medium, 500);
    color: var(--heph-color-neutral-700, #3f3f46);
  }

  .heph-input-container {
    position: relative;
    display: flex;
    align-items: center;
  }

  .heph-input {
    font-family: var(--heph-font-family-sans, system-ui, sans-serif);
    font-size: var(--heph-font-size-base, 1rem);
    width: 100%;
    padding: 0.5rem 0.75rem;
    border: 1px solid var(--heph-color-neutral-300, #d4d4d8);
    border-radius: var(--heph-radius-md, 0.375rem);
    background-color: white;
    color: var(--heph-color-neutral-900, #18181b);
    transition: border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
  }

  .heph-input::placeholder {
    color: var(--heph-color-neutral-400, #a1a1aa);
  }

  .heph-input:hover:not(:disabled) {
    border-color: var(--heph-color-neutral-400, #a1a1aa);
  }

  .heph-input:focus {
    outline: none;
    border-color: var(--heph-color-primary-500, #3b82f6);
    box-shadow: 0 0 0 3px var(--heph-color-primary-100, #dbeafe);
  }

  .heph-input:disabled {
    background-color: var(--heph-color-neutral-100, #f4f4f5);
    cursor: not-allowed;
    opacity: 0.5;
  }

  .heph-input.has-error {
    border-color: var(--heph-color-error-500, #ef4444);
  }

  .heph-input.has-error:focus {
    box-shadow: 0 0 0 3px var(--heph-color-error-100, #fee2e2);
  }

  .heph-input-hint {
    font-family: var(--heph-font-family-sans, system-ui, sans-serif);
    font-size: var(--heph-font-size-xs, 0.75rem);
    color: var(--heph-color-neutral-500, #71717a);
  }

  .heph-input-error {
    font-family: var(--heph-font-family-sans, system-ui, sans-serif);
    font-size: var(--heph-font-size-xs, 0.75rem);
    color: var(--heph-color-error-600, #dc2626);
  }

  /* Sizes */
  .heph-input.size-sm {
    font-size: var(--heph-font-size-sm, 0.875rem);
    padding: 0.25rem 0.5rem;
    min-height: 2rem;
  }

  .heph-input.size-md {
    font-size: var(--heph-font-size-base, 1rem);
    padding: 0.5rem 0.75rem;
    min-height: 2.5rem;
  }

  .heph-input.size-lg {
    font-size: var(--heph-font-size-lg, 1.125rem);
    padding: 0.75rem 1rem;
    min-height: 3rem;
  }
`;

export type InputSize = 'sm' | 'md' | 'lg';

@customElement('heph-input')
export class HephInput extends LitElement {
  static styles = [inputStyles, css`
    :host {
      display: block;
    }
  `];

  @property({ type: String })
  label = '';

  @property({ type: String })
  placeholder = '';

  @property({ type: String })
  type = 'text';

  @property({ type: String })
  value = '';

  @property({ type: String })
  defaultValue = '';

  @property({ type: Boolean })
  disabled = false;

  @property({ type: Boolean })
  readonly = false;

  @property({ type: Boolean })
  required = false;

  @property({ type: String })
  error = '';

  @property({ type: String })
  hint = '';

  @property({ type: String })
  size: InputSize = 'md';

  @property({ type: String })
  name = '';

  @property({ type: String })
  id = '';

  @state()
  private _focused = false;

  @query('input')
  private _input!: HTMLInputElement;

  private _handleInput(e: Event) {
    const target = e.target as HTMLInputElement;
    this.value = target.value;

    this.dispatchEvent(new CustomEvent('heph-input', {
      bubbles: true,
      composed: true,
      detail: { value: this.value }
    }));

    this.dispatchEvent(new CustomEvent('heph-change', {
      bubbles: true,
      composed: true,
      detail: { value: this.value }
    }));
  }

  private _handleFocus() {
    this._focused = true;
    this.dispatchEvent(new CustomEvent('heph-focus', {
      bubbles: true,
      composed: true
    }));
  }

  private _handleBlur() {
    this._focused = false;
    this.dispatchEvent(new CustomEvent('heph-blur', {
      bubbles: true,
      composed: true
    }));
  }

  render() {
    const inputClasses = {
      'heph-input': true,
      [`size-${this.size}`]: true,
      'has-error': !!this.error
    };

    return html`
      <div class="heph-input-wrapper">
        ${this.label ? html`
          <label class="heph-input-label">
            ${this.label}
            ${this.required ? html`<span class="required">*</span>` : nothing}
          </label>
        ` : nothing}
        <div class="heph-input-container">
          <input
            class="${classMap(inputClasses)}"
            type="${this.type}"
            .value="${this.value}"
            placeholder="${this.placeholder}"
            ?disabled="${this.disabled}"
            ?readonly="${this.readonly}"
            ?required="${this.required}"
            name="${this.name}"
            id="${this.id}"
            @input="${this._handleInput}"
            @focus="${this._handleFocus}"
            @blur="${this._handleBlur}"
          />
        </div>
        ${this.error ? html`
          <span class="heph-input-error">${this.error}</span>
        ` : this.hint ? html`
          <span class="heph-input-hint">${this.hint}</span>
        ` : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'heph-input': HephInput;
  }
}