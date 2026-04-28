import { LitElement, html, css, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

export type TooltipPosition = 'top' | 'bottom' | 'left' | 'right';
export type TooltipVariant = 'default' | 'dark' | 'light' | 'success' | 'warning' | 'error';

const tooltipStyles = css`
  :host {
    display: inline-block;
    position: relative;
  }

  .heph-tooltip-trigger {
    display: inline-block;
  }

  .heph-tooltip-content {
    position: absolute;
    z-index: 1000;
    padding: 0.5rem 0.75rem;
    border-radius: var(--heph-radius-md, 0.375rem);
    font-family: var(--heph-font-family-sans, system-ui, sans-serif);
    font-size: var(--heph-font-size-xs, 0.75rem);
    line-height: 1.4;
    white-space: nowrap;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.15s, visibility 0.15s;
    pointer-events: none;
  }

  .heph-tooltip-content.visible {
    opacity: 1;
    visibility: visible;
  }

  /* Positions */
  .heph-tooltip-content.position-top {
    bottom: 100%;
    left: 50%;
    transform: translateX(-50%) translateY(-8px);
  }

  .heph-tooltip-content.position-bottom {
    top: 100%;
    left: 50%;
    transform: translateX(-50%) translateY(8px);
  }

  .heph-tooltip-content.position-left {
    right: 100%;
    top: 50%;
    transform: translateY(-50%) translateX(-8px);
  }

  .heph-tooltip-content.position-right {
    left: 100%;
    top: 50%;
    transform: translateY(-50%) translateX(8px);
  }

  /* Arrow */
  .heph-tooltip-content::after {
    content: '';
    position: absolute;
    width: 0;
    height: 0;
    border-style: solid;
  }

  .heph-tooltip-content.position-top::after {
    bottom: -4px;
    left: 50%;
    transform: translateX(-50%);
    border-width: 4px 4px 0 4px;
    border-color: inherit;
  }

  .heph-tooltip-content.position-bottom::after {
    top: -4px;
    left: 50%;
    transform: translateX(-50%);
    border-width: 0 4px 4px 4px;
    border-color: inherit;
  }

  .heph-tooltip-content.position-left::after {
    right: -4px;
    top: 50%;
    transform: translateY(-50%);
    border-width: 4px 0 4px 4px;
    border-color: inherit;
  }

  .heph-tooltip-content.position-right::after {
    left: -4px;
    top: 50%;
    transform: translateY(-50%);
    border-width: 4px 4px 4px 0;
    border-color: inherit;
  }

  /* Variants */
  .heph-tooltip-content.variant-default {
    background: var(--heph-color-neutral-800, #27272a);
    color: white;
  }

  .heph-tooltip-content.variant-default::after {
    border-color: var(--heph-color-neutral-800, #27272a) transparent transparent transparent;
  }

  .heph-tooltip-content.variant-dark {
    background: #000;
    color: white;
  }

  .heph-tooltip-content.variant-dark::after {
    border-color: #000 transparent transparent transparent;
  }

  .heph-tooltip-content.variant-light {
    background: white;
    color: var(--heph-color-neutral-700, #3f3f46);
    border: 1px solid var(--heph-color-neutral-200, #e5e5e5);
    box-shadow: var(--heph-shadow-md, 0 4px 6px -1px rgba(0, 0, 0, 0.1));
  }

  .heph-tooltip-content.variant-light::after {
    border-color: white transparent transparent transparent;
  }

  .heph-tooltip-content.variant-success {
    background: var(--heph-color-success-600, #16a34a);
    color: white;
  }

  .heph-tooltip-content.variant-success::after {
    border-color: var(--heph-color-success-600, #16a34a) transparent transparent transparent;
  }

  .heph-tooltip-content.variant-warning {
    background: var(--heph-color-warning-600, #d97706);
    color: white;
  }

  .heph-tooltip-content.variant-warning::after {
    border-color: var(--heph-color-warning-600, #d97706) transparent transparent transparent;
  }

  .heph-tooltip-content.variant-error {
    background: var(--heph-color-error-600, #dc2626);
    color: white;
  }

  .heph-tooltip-content.variant-error::after {
    border-color: var(--heph-color-error-600, #dc2626) transparent transparent transparent;
  }

  /* With arrow */
  .heph-tooltip-content.no-arrow::after {
    display: none;
  }
`;

@customElement('heph-tooltip')
export class HephTooltip extends LitElement {
  static styles = [tooltipStyles];

  @property({ type: String })
  content = '';

  @property({ type: String })
  position: TooltipPosition = 'top';

  @property({ type: String })
  variant: TooltipVariant = 'default';

  @property({ type: Boolean })
  showArrow = true;

  @property({ type: Number })
  delay = 200;

  @state()
  private _visible = false;

  @state()
  private _timeoutId: number | null = null;

  private _showTooltip() {
    if (this._timeoutId) {
      clearTimeout(this._timeoutId);
    }
    this._timeoutId = window.setTimeout(() => {
      this._visible = true;
    }, this.delay);
  }

  private _hideTooltip() {
    if (this._timeoutId) {
      clearTimeout(this._timeoutId);
    }
    this._timeoutId = window.setTimeout(() => {
      this._visible = false;
    }, 100);
  }

  render() {
    const contentClasses = classMap({
      'heph-tooltip-content': true,
      'visible': this._visible,
      [`position-${this.position}`]: true,
      [`variant-${this.variant}`]: true,
      'no-arrow': !this.showArrow,
    });

    return html`
      <div
        class="heph-tooltip-trigger"
        @mouseenter="${this._showTooltip}"
        @mouseleave="${this._hideTooltip}"
        @focus="${this._showTooltip}"
        @blur="${this._hideTooltip}"
      >
        <slot></slot>
      </div>
      <div class="${contentClasses}">
        ${this.content}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'heph-tooltip': HephTooltip;
  }
}