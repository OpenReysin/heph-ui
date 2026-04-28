import { LitElement, html, css, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

const radioStyles = css`
  :host {
    display: block;
  }

  .heph-radio-group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .heph-radio-group-label {
    font-family: var(--heph-font-family-sans, system-ui, sans-serif);
    font-size: var(--heph-font-size-sm, 0.875rem);
    font-weight: var(--heph-font-weight-medium, 500);
    color: var(--heph-color-neutral-700, #3f3f46);
  }

  .heph-radio-options {
    display: flex;
    gap: 1rem;
  }

  .heph-radio-options.vertical {
    flex-direction: column;
  }

  .heph-radio {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    cursor: pointer;
  }

  .heph-radio.disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .heph-radio-input {
    width: 1.125rem;
    height: 1.125rem;
    border: 2px solid var(--heph-color-neutral-300, #d4d4d8);
    border-radius: 50%;
    background-color: white;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.15s ease-in-out;
    flex-shrink: 0;
  }

  .heph-radio:hover:not(.disabled) .heph-radio-input {
    border-color: var(--heph-color-primary-500, #3b82f6);
  }

  .heph-radio-input.checked {
    border-color: var(--heph-color-primary-600, #2563eb);
  }

  .heph-radio-input.checked::after {
    content: '';
    width: 0.5rem;
    height: 0.5rem;
    border-radius: 50%;
    background-color: var(--heph-color-primary-600, #2563eb);
  }

  .heph-radio:disabled .heph-radio-input {
    background-color: var(--heph-color-neutral-100, #f4f4f5);
    cursor: not-allowed;
  }

  .heph-radio-label {
    font-family: var(--heph-font-family-sans, system-ui, sans-serif);
    font-size: var(--heph-font-size-base, 1rem);
    color: var(--heph-color-neutral-700, #3f3f46);
  }
`;

export interface RadioOption {
  value: string;
  label: string;
  disabled?: boolean;
}

@customElement('heph-radio-group')
export class HephRadioGroup extends LitElement {
  static styles = [radioStyles];

  @property({ type: String })
  label = '';

  @property({ type: String })
  value = '';

  @property({ type: Array })
  options: RadioOption[] = [];

  @property({ type: Boolean })
  disabled = false;

  @property({ type: String })
  name = '';

  @property({ type: Boolean })
  vertical = false;

  @property({ type: Boolean })
  required = false;

  private _handleChange(optionValue: string) {
    if (this.disabled) return;

    this.value = optionValue;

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
    return html`
      <div class="heph-radio-group">
        ${this.label ? html`
          <div class="heph-radio-group-label">
            ${this.label}
            ${this.required ? html`<span class="required">*</span>` : nothing}
          </div>
        ` : nothing}
        <div class="heph-radio-options ${classMap({ vertical: this.vertical })}">
          ${this.options.map(opt => html`
            <div
              class="heph-radio ${classMap({
                disabled: !!(this.disabled || opt.disabled)
              })}"
              @click="${() => !this.disabled && !opt.disabled && this._handleChange(opt.value)}"
              role="radio"
              aria-checked="${this.value === opt.value}"
              ?aria-disabled="${this.disabled || opt.disabled}"
              tabindex="${this.disabled || opt.disabled ? -1 : 0}"
            >
              <div class="heph-radio-input ${classMap({
                checked: this.value === opt.value
              })}"></div>
              <span class="heph-radio-label">${opt.label}</span>
            </div>
          `)}
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'heph-radio-group': HephRadioGroup;
  }
}