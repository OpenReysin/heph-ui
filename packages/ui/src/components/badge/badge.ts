import { LitElement, html, css, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

const badgeStyles = css`
  :host {
    display: inline-flex;
  }

  .heph-badge {
    font-family: var(--heph-font-family-sans, system-ui, sans-serif);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-weight: var(--heph-font-weight-medium, 500);
    border-radius: var(--heph-radius-full, 9999px);
    white-space: nowrap;
  }

  /* Sizes */
  .heph-badge.size-sm {
    font-size: var(--heph-font-size-xs, 0.75rem);
    padding: 0.125rem 0.5rem;
    min-height: 1.25rem;
  }

  .heph-badge.size-md {
    font-size: var(--heph-font-size-sm, 0.875rem);
    padding: 0.25rem 0.625rem;
    min-height: 1.5rem;
  }

  /* Variants */
  .heph-badge.variant-default {
    background-color: var(--heph-color-neutral-100, #f4f4f5);
    color: var(--heph-color-neutral-700, #3f3f46);
  }

  .heph-badge.variant-primary {
    background-color: var(--heph-color-primary-100, #dbeafe);
    color: var(--heph-color-primary-700, #1d4ed8);
  }

  .heph-badge.variant-secondary {
    background-color: var(--heph-color-neutral-200, #e4e4e7);
    color: var(--heph-color-neutral-700, #3f3f46);
  }

  .heph-badge.variant-success {
    background-color: var(--heph-color-success-100, #dcfce7);
    color: var(--heph-color-success-700, #15803d);
  }

  .heph-badge.variant-warning {
    background-color: var(--heph-color-warning-100, #fef9c3);
    color: var(--heph-color-warning-700, #a16207);
  }

  .heph-badge.variant-error {
    background-color: var(--heph-color-error-100, #fee2e2);
    color: var(--heph-color-error-700, #b91c1c);
  }

  .heph-badge.variant-info {
    background-color: var(--heph-color-info-100, #e0f2fe);
    color: var(--heph-color-info-700, #0369a1);
  }

  /* Outlined */
  .heph-badge.outlined {
    background-color: transparent;
    border: 1px solid currentColor;
  }

  .heph-badge.outlined.variant-default {
    border-color: var(--heph-color-neutral-300, #d4d4d8);
  }

  .heph-badge.outlined.variant-primary {
    border-color: var(--heph-color-primary-500, #3b82f6);
  }

  .heph-badge.outlined.variant-success {
    border-color: var(--heph-color-success-500, #22c55e);
  }

  .heph-badge.outlined.variant-warning {
    border-color: var(--heph-color-warning-500, #eab308);
  }

  .heph-badge.outlined.variant-error {
    border-color: var(--heph-color-error-500, #ef4444);
  }

  .heph-badge.outlined.variant-info {
    border-color: var(--heph-color-info-500, #0ea5e9);
  }

  /* Solid */
  .heph-badge.solid.variant-default {
    background-color: var(--heph-color-neutral-600, #52525b);
    color: white;
  }

  .heph-badge.solid.variant-primary {
    background-color: var(--heph-color-primary-600, #2563eb);
    color: white;
  }

  .heph-badge.solid.variant-success {
    background-color: var(--heph-color-success-600, #16a34a);
    color: white;
  }

  .heph-badge.solid.variant-warning {
    background-color: var(--heph-color-warning-500, #eab308);
    color: black;
  }

  .heph-badge.solid.variant-error {
    background-color: var(--heph-color-error-600, #dc2626);
    color: white;
  }

  .heph-badge.solid.variant-info {
    background-color: var(--heph-color-info-600, #0284c7);
    color: white;
  }
`;

export type BadgeVariant = 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
export type BadgeSize = 'sm' | 'md';
export type BadgeVariantStyle = 'default' | 'outlined' | 'solid';

@customElement('heph-badge')
export class HephBadge extends LitElement {
  static styles = [badgeStyles];

  @property({ type: String, reflect: true })
  variant: BadgeVariant = 'default';

  @property({ type: String, reflect: true })
  size: BadgeSize = 'md';

  @property({ type: String })
  variantStyle: BadgeVariantStyle = 'default';

  @property({ type: Boolean })
  dot = false;

  render() {
    const classes = {
      'heph-badge': true,
      [`variant-${this.variant}`]: true,
      [`size-${this.size}`]: true,
      [this.variantStyle]: this.variantStyle !== 'default'
    };

    return html`
      <span class="${classMap(classes)}">
        ${this.dot ? html`
          <span class="badge-dot"></span>
        ` : nothing}
        <slot></slot>
      </span>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'heph-badge': HephBadge;
  }
}