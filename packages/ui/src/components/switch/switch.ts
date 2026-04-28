import { LitElement, html, css, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

const switchStyles = css`
  :host {
    display: inline-flex;
  }

  .heph-switch-wrapper {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    cursor: pointer;
  }

  .heph-switch-wrapper.disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .heph-switch {
    width: 2.5rem;
    height: 1.375rem;
    border-radius: var(--heph-radius-full, 9999px);
    background-color: var(--heph-color-neutral-200, #e4e4e7);
    position: relative;
    transition: background-color 0.15s ease-in-out;
    flex-shrink: 0;
  }

  .heph-switch.checked {
    background-color: var(--heph-color-primary-600, #2563eb);
  }

  .heph-switch-thumb {
    position: absolute;
    top: 2px;
    left: 2px;
    width: 1.125rem;
    height: 1.125rem;
    border-radius: 50%;
    background-color: white;
    box-shadow: 0 1px 3px rgb(0 0 0 / 0.1);
    transition: transform 0.15s ease-in-out;
  }

  .heph-switch.checked .heph-switch-thumb {
    transform: translateX(1.125rem);
  }

  .heph-switch:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .heph-switch-label {
    font-family: var(--heph-font-family-sans, system-ui, sans-serif);
    color: var(--heph-color-neutral-700, #3f3f46);
  }

  .heph-switch:focus-visible .heph-switch {
    outline: 2px solid var(--heph-color-primary-500, #3b82f6);
    outline-offset: 2px;
  }

  /* Sizes */
  .heph-switch.size-sm {
    width: 2rem;
    height: 1.125rem;
  }

  .heph-switch.size-sm .heph-switch-thumb {
    width: 0.875rem;
    height: 0.875rem;
  }

  .heph-switch.size-sm.checked .heph-switch-thumb {
    transform: translateX(0.875rem);
  }

  .heph-switch.size-md {
    width: 2.5rem;
    height: 1.375rem;
  }

  .heph-switch.size-md .heph-switch-thumb {
    width: 1.125rem;
    height: 1.125rem;
  }

  .heph-switch.size-md.checked .heph-switch-thumb {
    transform: translateX(1.125rem);
  }

  .heph-switch.size-lg {
    width: 3rem;
    height: 1.625rem;
  }

  .heph-switch.size-lg .heph-switch-thumb {
    width: 1.375rem;
    height: 1.375rem;
  }

  .heph-switch.size-lg.checked .heph-switch-thumb {
    transform: translateX(1.375rem);
  }
`;

export type SwitchSize = 'sm' | 'md' | 'lg';

@customElement('heph-switch')
export class HephSwitch extends LitElement {
  static styles = [switchStyles];

  @property({ type: String })
  label = '';

  @property({ type: Boolean })
  checked = false;

  @property({ type: Boolean })
  disabled = false;

  @property({ type: String })
  size: SwitchSize = 'md';

  @property({ type: String })
  name = '';

  private _handleClick() {
    if (this.disabled) return;

    this.checked = !this.checked;

    this.dispatchEvent(new CustomEvent('heph-change', {
      bubbles: true,
      composed: true,
      detail: {
        checked: this.checked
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
    const wrapperClasses = {
      'heph-switch-wrapper': true,
      'disabled': this.disabled
    };

    const switchClasses = {
      'heph-switch': true,
      [`size-${this.size}`]: true,
      'checked': this.checked,
      'disabled': this.disabled
    };

    return html`
      <div
        class="${classMap(wrapperClasses)}"
        @click="${this._handleClick}"
        @keydown="${this._handleKeyDown}"
        role="switch"
        aria-checked="${this.checked}"
        ?aria-disabled="${this.disabled}"
        tabindex="${this.disabled ? -1 : 0}"
      >
        <div class="${classMap(switchClasses)}">
          <div class="heph-switch-thumb"></div>
        </div>
        ${this.label ? html`
          <span class="heph-switch-label">${this.label}</span>
        ` : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'heph-switch': HephSwitch;
  }
}