import { LitElement, html, css, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

const alertStyles = css`
  :host {
    display: block;
  }

  .heph-alert {
    font-family: var(--heph-font-family-sans, system-ui, sans-serif);
    padding: var(--heph-spacing-4, 1rem);
    border-radius: var(--heph-radius-md, 0.375rem);
    display: flex;
    gap: 0.75rem;
  }

  .heph-alert.size-sm {
    padding: var(--heph-spacing-2, 0.5rem);
    font-size: var(--heph-font-size-sm, 0.875rem);
  }

  .heph-alert.size-md {
    padding: var(--heph-spacing-4, 1rem);
    font-size: var(--heph-font-size-base, 1rem);
  }

  .heph-alert.size-lg {
    padding: var(--heph-spacing-6, 1.5rem);
    font-size: var(--heph-font-size-lg, 1.125rem);
  }

  /* Variants */
  .heph-alert.variant-info {
    background-color: var(--heph-color-info-50, #f0f9ff);
    border: 1px solid var(--heph-color-info-200, #bae6fd);
    color: var(--heph-color-info-800, #075985);
  }

  .heph-alert.variant-success {
    background-color: var(--heph-color-success-50, #f0fdf4);
    border: 1px solid var(--heph-color-success-200, #bbf7d0);
    color: var(--heph-color-success-800, #166534);
  }

  .heph-alert.variant-warning {
    background-color: var(--heph-color-warning-50, #fefce8);
    border: 1px solid var(--heph-color-warning-200, #fef08a);
    color: var(--heph-color-warning-800, #854d0e);
  }

  .heph-alert.variant-error {
    background-color: var(--heph-color-error-50, #fef2f2);
    border: 1px solid var(--heph-color-error-200, #fecaca);
    color: var(--heph-color-error-800, #991b1b);
  }

  .heph-alert-icon {
    flex-shrink: 0;
    width: 1.25rem;
    height: 1.25rem;
  }

  .heph-alert-content {
    flex: 1;
  }

  .heph-alert-title {
    font-weight: var(--heph-font-weight-semibold, 600);
    margin: 0;
  }

  .heph-alert-description {
    margin: 0.25rem 0 0;
    opacity: 0.9;
  }

  .heph-alert-close {
    flex-shrink: 0;
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;
    color: inherit;
    opacity: 0.5;
  }

  .heph-alert-close:hover {
    opacity: 1;
  }
`;

export type AlertVariant = 'info' | 'success' | 'warning' | 'error';
export type AlertSize = 'sm' | 'md' | 'lg';

@customElement('heph-alert')
export class HephAlert extends LitElement {
  static styles = [alertStyles];

  @property({ type: String, reflect: true })
  variant: AlertVariant = 'info';

  @property({ type: String, reflect: true })
  size: AlertSize = 'md';

  @property({ type: String })
  title = '';

  @property({ type: Boolean })
  dismissible = false;

  @property({ type: Boolean })
  open = true;

  private _handleClose() {
    this.open = false;
    this.dispatchEvent(new CustomEvent('heph-close', {
      bubbles: true,
      composed: true
    }));
  }

  render() {
    if (!this.open) return nothing;

    const classes = {
      'heph-alert': true,
      [`variant-${this.variant}`]: true,
      [`size-${this.size}`]: true
    };

    const icons = {
      info: html`
        <svg class="heph-alert-icon" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
        </svg>
      `,
      success: html`
        <svg class="heph-alert-icon" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
        </svg>
      `,
      warning: html`
        <svg class="heph-alert-icon" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/>
        </svg>
      `,
      error: html`
        <svg class="heph-alert-icon" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/>
        </svg>
      `
    };

    return html`
      <div class="${classMap(classes)}">
        ${icons[this.variant]}
        <div class="heph-alert-content">
          ${this.title ? html`<p class="heph-alert-title">${this.title}</p>` : nothing}
          <p class="heph-alert-description">
            <slot></slot>
          </p>
        </div>
        ${this.dismissible ? html`
          <button class="heph-alert-close" @click="${this._handleClose}">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </button>
        ` : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'heph-alert': HephAlert;
  }
}