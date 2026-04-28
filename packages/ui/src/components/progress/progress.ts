import { LitElement, html, css, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

const progressStyles = css`
  :host {
    display: block;
  }

  .heph-progress-wrapper {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .heph-progress-label {
    font-family: var(--heph-font-family-sans, system-ui, sans-serif);
    font-size: var(--heph-font-size-sm, 0.875rem);
    font-weight: var(--heph-font-weight-medium, 500);
    color: var(--heph-color-neutral-700, #3f3f46);
    display: flex;
    justify-content: space-between;
  }

  .heph-progress-track {
    width: 100%;
    height: 0.5rem;
    background-color: var(--heph-color-neutral-200, #e4e4e7);
    border-radius: var(--heph-radius-full, 9999px);
    overflow: hidden;
  }

  .heph-progress-fill {
    height: 100%;
    background-color: var(--heph-color-primary-600, #2563eb);
    border-radius: var(--heph-radius-full, 9999px);
    transition: width 0.3s ease-in-out;
  }

  .heph-progress-fill.variant-success {
    background-color: var(--heph-color-success-600, #16a34a);
  }

  .heph-progress-fill.variant-warning {
    background-color: var(--heph-color-warning-500, #eab308);
  }

  .heph-progress-fill.variant-error {
    background-color: var(--heph-color-error-600, #dc2626);
  }

  /* Sizes */
  .heph-progress-track.size-sm {
    height: 0.25rem;
  }

  .heph-progress-track.size-md {
    height: 0.5rem;
  }

  .heph-progress-track.size-lg {
    height: 0.75rem;
  }

  /* Show value */
  .heph-progress-value {
    font-size: var(--heph-font-size-xs, 0.75rem);
    color: var(--heph-color-neutral-500, #71717a);
  }

  /* Indeterminate */
  .heph-progress-fill.indeterminate {
    width: 30%;
    animation: heph-progress-indeterminate 1.5s ease-in-out infinite;
  }

  @keyframes heph-progress-indeterminate {
    0% { transform: translateX(-100%); }
    50% { transform: translateX(200%); }
    100% { transform: translateX(300%); }
  }

  /* Circular */
  .heph-progress-circular {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .heph-progress-circular-circle {
    transform: rotate(-90deg);
  }

  .heph-progress-circular-circle-bg {
    fill: none;
    stroke: var(--heph-color-neutral-200, #e4e4e7);
  }

  .heph-progress-circular-circle-fg {
    fill: none;
    stroke: var(--heph-color-primary-600, #2563eb);
    stroke-linecap: round;
    transition: stroke-dashoffset 0.3s ease-in-out;
  }
`;

export type ProgressVariant = 'primary' | 'success' | 'warning' | 'error';
export type ProgressSize = 'sm' | 'md' | 'lg';
export type ProgressType = 'linear' | 'circular';

@customElement('heph-progress')
export class HephProgress extends LitElement {
  static styles = [progressStyles];

  @property({ type: Number })
  value = 0;

  @property({ type: Number })
  max = 100;

  @property({ type: Boolean })
  showValue = false;

  @property({ type: Boolean })
  showLabel = false;

  @property({ type: String })
  label = '';

  @property({ type: String, reflect: true })
  variant: ProgressVariant = 'primary';

  @property({ type: String, reflect: true })
  size: ProgressSize = 'md';

  @property({ type: String })
  type: ProgressType = 'linear';

  @property({ type: Boolean })
  indeterminate = false;

  private _getPercentage(): number {
    return Math.min(100, Math.max(0, (this.value / this.max) * 100));
  }

  renderLinear() {
    const percentage = this._getPercentage();

    return html`
      <div class="heph-progress-wrapper">
        ${this.label || this.showLabel ? html`
          <div class="heph-progress-label">
            <span>${this.label}</span>
            ${this.showValue ? html`
              <span class="heph-progress-value">${Math.round(percentage)}%</span>
            ` : nothing}
          </div>
        ` : nothing}
        <div class="heph-progress-track ${classMap({ [`size-${this.size}`]: true })}">
          <div
            class="heph-progress-fill ${classMap({
              [`variant-${this.variant}`]: true,
              'indeterminate': this.indeterminate
            })}"
            style="${this.indeterminate ? '' : `width: ${percentage}%`}"
          ></div>
        </div>
      </div>
    `;
  }

  renderCircular() {
    const percentage = this._getPercentage();
    const radius = 20;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percentage / 100) * circumference;

    return html`
      <div class="heph-progress-circular">
        <svg class="heph-progress-circular-circle" width="50" height="50" viewBox="0 0 50 50">
          <circle
            class="heph-progress-circular-circle-bg"
            cx="25"
            cy="25"
            r="${radius}"
            stroke-width="4"
          />
          <circle
            class="heph-progress-circular-circle-fg ${classMap({ [`variant-${this.variant}`]: true })}"
            cx="25"
            cy="25"
            r="${radius}"
            stroke-width="4"
            stroke-dasharray="${circumference}"
            stroke-dashoffset="${this.indeterminate ? circumference / 4 : offset}"
          />
        </svg>
        ${this.showValue ? html`
          <span class="heph-progress-value">${Math.round(percentage)}%</span>
        ` : nothing}
      </div>
    `;
  }

  render() {
    if (this.type === 'circular') {
      return this.renderCircular();
    }
    return this.renderLinear();
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'heph-progress': HephProgress;
  }
}