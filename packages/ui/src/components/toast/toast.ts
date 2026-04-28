import { LitElement, html, css, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

const toastStyles = css`
  :host {
    position: fixed;
    z-index: 9999;
    pointer-events: none;
  }

  .heph-toast-container {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    pointer-events: auto;
  }

  .heph-toast-container.position-top-right {
    top: 1rem;
    right: 1rem;
  }

  .heph-toast-container.position-top-left {
    top: 1rem;
    left: 1rem;
  }

  .heph-toast-container.position-bottom-right {
    bottom: 1rem;
    right: 1rem;
  }

  .heph-toast-container.position-bottom-left {
    bottom: 1rem;
    left: 1rem;
  }

  .heph-toast-container.position-top-center {
    top: 1rem;
    left: 50%;
    transform: translateX(-50%);
  }

  .heph-toast-container.position-bottom-center {
    bottom: 1rem;
    left: 50%;
    transform: translateX(-50%);
  }

  .heph-toast {
    display: flex;
    align-items: flex-start;
    gap: 0.75rem;
    padding: 0.75rem 1rem;
    min-width: 20rem;
    max-width: 24rem;
    background-color: white;
    border: 1px solid var(--heph-color-neutral-200, #e4e4e7);
    border-radius: var(--heph-radius-md, 0.375rem);
    box-shadow: var(--heph-shadow-lg, 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1));
    animation: heph-toast-enter 0.3s ease-out;
  }

  @keyframes heph-toast-enter {
    from {
      opacity: 0;
      transform: translateY(-1rem);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes heph-toast-exit {
    from {
      opacity: 1;
      transform: translateY(0);
    }
    to {
      opacity: 0;
      transform: translateY(-1rem);
    }
  }

  .heph-toast.exiting {
    animation: heph-toast-exit 0.2s ease-in forwards;
  }

  .heph-toast-icon {
    flex-shrink: 0;
    width: 1.25rem;
    height: 1.25rem;
  }

  .heph-toast-content {
    flex: 1;
    min-width: 0;
  }

  .heph-toast-title {
    font-family: var(--heph-font-family-sans, system-ui, sans-serif);
    font-size: var(--heph-font-size-sm, 0.875rem);
    font-weight: var(--heph-font-weight-semibold, 600);
    color: var(--heph-color-neutral-900, #18181b);
    margin: 0;
  }

  .heph-toast-description {
    font-family: var(--heph-font-family-sans, system-ui, sans-serif);
    font-size: var(--heph-font-size-sm, 0.875rem);
    color: var(--heph-color-neutral-600, #52525b);
    margin: 0.25rem 0 0;
  }

  .heph-toast-close {
    flex-shrink: 0;
    background: none;
    border: none;
    padding: 0;
    cursor: pointer;
    color: var(--heph-color-neutral-400, #a1a1aa);
    opacity: 0.5;
  }

  .heph-toast-close:hover {
    opacity: 1;
  }

  /* Variants */
  .heph-toast.variant-info .heph-toast-icon {
    color: var(--heph-color-info-600, #0284c7);
  }

  .heph-toast.variant-success .heph-toast-icon {
    color: var(--heph-color-success-600, #16a34a);
  }

  .heph-toast.variant-warning .heph-toast-icon {
    color: var(--heph-color-warning-600, #ca8a04);
  }

  .heph-toast.variant-error .heph-toast-icon {
    color: var(--heph-color-error-600, #dc2626);
  }
`;

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant: 'info' | 'success' | 'warning' | 'error';
  duration?: number;
}

@customElement('heph-toast')
export class HephToast extends LitElement {
  static styles = [toastStyles];

  @property({ type: String })
  position: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center' = 'bottom-right';

  @state()
  private _toasts: ToastItem[] = [];

  show(options: Omit<ToastItem, 'id'>) {
    const id = Math.random().toString(36).substring(2, 9);
    const toast: ToastItem = {
      id,
      ...options,
      variant: options.variant ?? 'info',
      duration: options.duration ?? 3000,
    };

    this._toasts = [...this._toasts, toast];

    if (toast.duration && toast.duration > 0) {
      setTimeout(() => this.dismiss(id), toast.duration);
    }
  }

  dismiss(id: string) {
    this._toasts = this._toasts.filter(t => t.id !== id);
  }

  info(title: string, description?: string) {
    this.show({ title, description, variant: 'info' });
  }

  success(title: string, description?: string) {
    this.show({ title, description, variant: 'success' });
  }

  warning(title: string, description?: string) {
    this.show({ title, description, variant: 'warning' });
  }

  error(title: string, description?: string) {
    this.show({ title, description, variant: 'error' });
  }

  render() {
    const icons = {
      info: html`<svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/></svg>`,
      success: html`<svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>`,
      warning: html`<svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/></svg>`,
      error: html`<svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/></svg>`
    };

    return html`
      <div class="heph-toast-container ${classMap({ [`position-${this.position}`]: true })}">
        ${this._toasts.map(toast => html`
          <div class="heph-toast ${classMap({ [`variant-${toast.variant}`]: true })}">
            <div class="heph-toast-icon">${icons[toast.variant]}</div>
            <div class="heph-toast-content">
              <p class="heph-toast-title">${toast.title}</p>
              ${toast.description ? html`<p class="heph-toast-description">${toast.description}</p>` : nothing}
            </div>
            <button class="heph-toast-close" @click="${() => this.dismiss(toast.id)}">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </button>
          </div>
        `)}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'heph-toast': HephToast;
  }
}