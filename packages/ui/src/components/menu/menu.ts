import { LitElement, html, css, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

const menuStyles = css`
  :host {
    display: block;
  }

  .heph-menu {
    background-color: white;
    border: 1px solid var(--heph-color-neutral-200, #e4e4e7);
    border-radius: var(--heph-radius-md, 0.375rem);
    box-shadow: var(--heph-shadow-lg, 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1));
    min-width: 10rem;
    padding: 0.25rem 0;
    overflow: hidden;
  }

  .heph-menu-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 0.75rem;
    font-family: var(--heph-font-family-sans, system-ui, sans-serif);
    font-size: var(--heph-font-size-sm, 0.875rem);
    color: var(--heph-color-neutral-700, #3f3f46);
    cursor: pointer;
    transition: background-color 0.15s ease-in-out;
  }

  .heph-menu-item:hover:not(.disabled) {
    background-color: var(--heph-color-neutral-100, #f4f4f5);
  }

  .heph-menu-item.disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .heph-menu-item.active {
    background-color: var(--heph-color-primary-50, #eff6ff);
    color: var(--heph-color-primary-700, #1d4ed8);
  }

  .heph-menu-separator {
    height: 1px;
    background-color: var(--heph-color-neutral-200, #e4e4e7);
    margin: 0.25rem 0;
  }

  .heph-menu-label {
    padding: 0.5rem 0.75rem;
    font-family: var(--heph-font-family-sans, system-ui, sans-serif);
    font-size: var(--heph-font-size-xs, 0.75rem);
    font-weight: var(--heph-font-weight-medium, 500);
    color: var(--heph-color-neutral-500, #71717a);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .heph-menu-item-icon {
    width: 1rem;
    height: 1rem;
    flex-shrink: 0;
  }

  .heph-menu-item-shortcut {
    margin-left: auto;
    font-size: var(--heph-font-size-xs, 0.75rem);
    color: var(--heph-color-neutral-400, #a1a1aa);
  }

  /* Sizes */
  .heph-menu.size-sm {
    min-width: 8rem;
  }

  .heph-menu.size-sm .heph-menu-item {
    padding: 0.25rem 0.5rem;
    font-size: var(--heph-font-size-xs, 0.75rem);
  }

  .heph-menu.size-lg {
    min-width: 12rem;
  }

  .heph-menu.size-lg .heph-menu-item {
    padding: 0.75rem 1rem;
    font-size: var(--heph-font-size-base, 1rem);
  }
`;

export interface MenuItem {
  value: string;
  label: string;
  disabled?: boolean;
  icon?: string;
  shortcut?: string;
  separator?: boolean;
  labelText?: string;
}

@customElement('heph-menu')
export class HephMenu extends LitElement {
  static styles = [menuStyles];

  @property({ type: Array })
  items: MenuItem[] = [];

  @property({ type: String })
  size: 'sm' | 'md' | 'lg' = 'md';

  @property({ type: Boolean })
  open = false;

  private _handleItemClick(item: MenuItem) {
    if (item.disabled || item.separator) return;

    this.dispatchEvent(new CustomEvent('heph-select', {
      bubbles: true,
      composed: true,
      detail: { value: item.value }
    }));
  }

  render() {
    return html`
      <div class="heph-menu ${classMap({ [`size-${this.size}`]: true })}">
        ${this.items.map(item => {
          if (item.separator) {
            return html`<div class="heph-menu-separator"></div>`;
          }
          if (item.labelText) {
            return html`<div class="heph-menu-label">${item.labelText}</div>`;
          }
          return html`
            <div
              class="heph-menu-item"
              @click="${() => this._handleItemClick(item)}"
              role="menuitem"
              ?aria-disabled="${item.disabled}"
              tabindex="${item.disabled ? -1 : 0}"
            >
              ${item.icon ? html`<span class="heph-menu-item-icon">${item.icon}</span>` : nothing}
              <span>${item.label}</span>
              ${item.shortcut ? html`<span class="heph-menu-item-shortcut">${item.shortcut}</span>` : nothing}
            </div>
          `;
        })}
      </div>
    `;
  }
}

@customElement('heph-menu-item')
export class HephMenuItem extends LitElement {
  static styles = css`
    :host {
      display: block;
    }
  `;

  @property({ type: String })
  value = '';

  @property({ type: Boolean })
  disabled = false;

  render() {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'heph-menu': HephMenu;
    'heph-menu-item': HephMenuItem;
  }
}