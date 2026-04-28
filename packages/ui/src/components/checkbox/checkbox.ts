import { LitElement, html, css, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

const checkboxStyles = css`
  :host {
    display: inline-flex;
  }

  .heph-checkbox-wrapper {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    cursor: pointer;
  }

  .heph-checkbox-wrapper.disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .heph-checkbox {
    width: 1.125rem;
    height: 1.125rem;
    border: 2px solid var(--heph-color-neutral-300, #d4d4d8);
    border-radius: var(--heph-radius-sm, 0.125rem);
    background-color: white;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.15s ease-in-out;
    flex-shrink: 0;
  }

  .heph-checkbox:hover:not(.disabled) {
    border-color: var(--heph-color-primary-500, #3b82f6);
  }

  .heph-checkbox.checked {
    background-color: var(--heph-color-primary-600, #2563eb);
    border-color: var(--heph-color-primary-600, #2563eb);
  }

  .heph-checkbox.indeterminate {
    background-color: var(--heph-color-primary-600, #2563eb);
    border-color: var(--heph-color-primary-600, #2563eb);
  }

  .heph-checkbox.focused {
    outline: 2px solid var(--heph-color-primary-500, #3b82f6);
    outline-offset: 2px;
  }

  .heph-checkbox:disabled {
    background-color: var(--heph-color-neutral-100, #f4f4f5);
    cursor: not-allowed;
  }

  .heph-checkbox-icon {
    color: white;
  }

  /* Sizes */
  .heph-checkbox.size-sm {
    width: 1rem;
    height: 1rem;
  }

  .heph-checkbox.size-md {
    width: 1.125rem;
    height: 1.125rem;
  }

  .heph-checkbox.size-lg {
    width: 1.25rem;
    height: 1.25rem;
  }

  .heph-checkbox-label {
    font-family: var(--heph-font-family-sans, system-ui, sans-serif);
    color: var(--heph-color-neutral-700, #3f3f46);
  }

  .heph-checkbox-label.size-sm {
    font-size: var(--heph-font-size-sm, 0.875rem);
  }

  .heph-checkbox-label.size-md {
    font-size: var(--heph-font-size-base, 1rem);
  }

  .heph-checkbox-label.size-lg {
    font-size: var(--heph-font-size-lg, 1.125rem);
  }
`;

export type CheckboxSize = 'sm' | 'md' | 'lg';

@customElement('heph-checkbox')
export class HephCheckbox extends LitElement {
  static styles = [checkboxStyles];

  @property({ type: String })
  label = '';

  @property({ type: Boolean })
  checked = false;

  @property({ type: Boolean })
  indeterminate = false;

  @property({ type: Boolean })
  disabled = false;

  @property({ type: String })
  value = 'on';

  @property({ type: String })
  size: CheckboxSize = 'md';

  @property({ type: String })
  name = '';

  private _handleClick() {
    if (this.disabled) return;

    const newValue = !this.checked;
    this.checked = newValue;

    this.dispatchEvent(new CustomEvent('heph-change', {
      bubbles: true,
      composed: true,
      detail: {
        checked: this.checked,
        value: this.value
      }
    }));
  }

  private _handleKeyDown(e: KeyboardEvent) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      this._handleClick();
    }
  }

  render() {
    const checkboxClasses = {
      'heph-checkbox': true,
      [`size-${this.size}`]: true,
      'checked': this.checked,
      'indeterminate': this.indeterminate,
      'disabled': this.disabled
    };

    const wrapperClasses = {
      'heph-checkbox-wrapper': true,
      'disabled': this.disabled
    };

    return html`
      <div
        class="${classMap(wrapperClasses)}"
        @click="${this._handleClick}"
        @keydown="${this._handleKeyDown}"
        role="checkbox"
        aria-checked="${this.checked}"
        ?aria-disabled="${this.disabled}"
        tabindex="${this.disabled ? -1 : 0}"
      >
        <div class="${classMap(checkboxClasses)}">
          ${this.checked || this.indeterminate ? html`
            <svg class="heph-checkbox-icon" width="12" height="12" viewBox="0 0 12 12" fill="none">
              ${this.indeterminate ? html`
                <path d="M2 6h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              ` : html`
                <path d="M2 6l3 3 5-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
              `}
            </svg>
          ` : nothing}
        </div>
        ${this.label ? html`
          <span class="heph-checkbox-label ${classMap({ 'heph-checkbox-label': true, [`size-${this.size}`]: true })}">
            ${this.label}
          </span>
        ` : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'heph-checkbox': HephCheckbox;
  }
}