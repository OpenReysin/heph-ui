import { LitElement, html, css, nothing } from 'lit';
import { customElement, property, state, query } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

const tabsStyles = css`
  :host {
    display: block;
  }

  .heph-tabs {
    display: flex;
    flex-direction: column;
  }

  .heph-tabs-list {
    display: flex;
    border-bottom: 1px solid var(--heph-color-neutral-200, #e4e4e7);
  }

  .heph-tabs-list.vertical {
    flex-direction: column;
    border-bottom: none;
    border-right: 1px solid var(--heph-color-neutral-200, #e4e4e7);
  }

  .heph-tab {
    padding: 0.75rem 1rem;
    font-family: var(--heph-font-family-sans, system-ui, sans-serif);
    font-size: var(--heph-font-size-sm, 0.875rem);
    font-weight: var(--heph-font-weight-medium, 500);
    color: var(--heph-color-neutral-600, #52525b);
    cursor: pointer;
    border-bottom: 2px solid transparent;
    transition: all 0.15s ease-in-out;
    white-space: nowrap;
  }

  .heph-tab:hover:not(.disabled) {
    color: var(--heph-color-neutral-900, #18181b);
  }

  .heph-tab.active {
    color: var(--heph-color-primary-600, #2563eb);
    border-bottom-color: var(--heph-color-primary-600, #2563eb);
  }

  .heph-tab.disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .heph-tabs-content {
    padding: 1rem 0;
  }

  /* Size variants */
  .heph-tabs-list.size-sm .heph-tab {
    padding: 0.5rem 0.75rem;
    font-size: var(--heph-font-size-xs, 0.75rem);
  }

  .heph-tabs-list.size-lg .heph-tab {
    padding: 1rem 1.25rem;
    font-size: var(--heph-font-size-base, 1rem);
  }
`;

export interface TabItem {
  value: string;
  label: string;
  disabled?: boolean;
  icon?: string;
}

@customElement('heph-tabs')
export class HephTabs extends LitElement {
  static styles = [tabsStyles];

  @property({ type: String })
  value = '';

  @property({ type: Array })
  items: TabItem[] = [];

  @property({ type: String })
  size: 'sm' | 'md' | 'lg' = 'md';

  @property({ type: Boolean })
  vertical = false;

  @state()
  private _activeTab = this.value;

  updated(changed: Map<string, unknown>) {
    if (changed.has('value') && this.value !== this._activeTab) {
      this._activeTab = this.value;
    }
  }

  private _handleTabClick(item: TabItem) {
    if (item.disabled) return;

    this._activeTab = item.value;
    this.value = item.value;

    this.dispatchEvent(new CustomEvent('heph-change', {
      bubbles: true,
      composed: true,
      detail: {
        value: this.value,
        oldValue: this._activeTab
      }
    }));
  }

  render() {
    return html`
      <div class="heph-tabs">
        <div class="heph-tabs-list ${classMap({
          [`size-${this.size}`]: true,
          vertical: this.vertical
        })}">
          ${this.items.map(item => html`
            <div
              class="heph-tab ${classMap({
                active: this._activeTab === item.value,
                disabled: !!item.disabled
              })}"
              @click="${() => this._handleTabClick(item)}"
              role="tab"
              aria-selected="${this._activeTab === item.value}"
              ?aria-disabled="${item.disabled}"
              tabindex="${item.disabled ? -1 : 0}"
            >
              ${item.icon ? html`<span class="tab-icon">${item.icon}</span>` : nothing}
              ${item.label}
            </div>
          `)}
        </div>
        <div class="heph-tabs-content">
          <slot></slot>
        </div>
      </div>
    `;
  }
}

@customElement('heph-tab-panel')
export class HephTabPanel extends LitElement {
  static styles = css`
    :host {
      display: none;
    }
    :host([active]) {
      display: block;
    }
  `;

  @property({ type: String, reflect: true })
  value = '';

  @property({ type: Boolean, reflect: true })
  active = false;

  render() {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'heph-tabs': HephTabs;
    'heph-tab-panel': HephTabPanel;
  }
}