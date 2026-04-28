import { LitElement, html, css, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

export type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';
export type ModalBackdrop = 'transparent' | 'dimmed' | 'opaque';

const modalStyles = css`
  :host {
    display: contents;
  }

  .heph-modal-overlay {
    position: fixed;
    inset: 0;
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.2s ease-in-out, visibility 0.2s ease-in-out;
  }

  .heph-modal-overlay.open {
    opacity: 1;
    visibility: visible;
  }

  .heph-modal-overlay.backdrop-transparent {
    background: transparent;
  }

  .heph-modal-overlay.backdrop-dimmed {
    background: rgba(0, 0, 0, 0.5);
  }

  .heph-modal-overlay.backdrop-opaque {
    background: rgba(0, 0, 0, 0.8);
  }

  .heph-modal-container {
    background: white;
    border-radius: var(--heph-radius-lg, 0.5rem);
    box-shadow: var(--heph-shadow-xl, 0 25px 50px -12px rgba(0, 0, 0, 0.25));
    max-height: calc(100vh - 2rem);
    display: flex;
    flex-direction: column;
    transform: scale(0.95);
    transition: transform 0.2s ease-in-out;
    overflow: hidden;
  }

  .heph-modal-overlay.open .heph-modal-container {
    transform: scale(1);
  }

  /* Sizes */
  .heph-modal-container.size-sm {
    width: 100%;
    max-width: 24rem;
  }

  .heph-modal-container.size-md {
    width: 100%;
    max-width: 32rem;
  }

  .heph-modal-container.size-lg {
    width: 100%;
    max-width: 48rem;
  }

  .heph-modal-container.size-xl {
    width: 100%;
    max-width: 64rem;
  }

  .heph-modal-container.size-full {
    width: calc(100vw - 2rem);
    height: calc(100vh - 2rem);
    max-width: none;
    max-height: none;
  }

  .heph-modal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1rem 1.5rem;
    border-bottom: 1px solid var(--heph-color-neutral-200, #e5e5e5);
  }

  .heph-modal-title {
    font-family: var(--heph-font-family-sans, system-ui, sans-serif);
    font-size: var(--heph-font-size-lg, 1.125rem);
    font-weight: var(--heph-font-weight-semibold, 600);
    color: var(--heph-color-neutral-900, #18181b);
    margin: 0;
  }

  .heph-modal-close {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 2rem;
    height: 2rem;
    border: none;
    background: transparent;
    border-radius: var(--heph-radius-md, 0.375rem);
    cursor: pointer;
    color: var(--heph-color-neutral-500, #71717a);
    transition: background-color 0.15s, color 0.15s;
  }

  .heph-modal-close:hover {
    background: var(--heph-color-neutral-100, #f4f4f5);
    color: var(--heph-color-neutral-700, #3f3f46);
  }

  .heph-modal-body {
    flex: 1;
    padding: 1.5rem;
    overflow-y: auto;
    font-family: var(--heph-font-family-sans, system-ui, sans-serif);
    color: var(--heph-color-neutral-700, #3f3f46);
  }

  .heph-modal-footer {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 0.75rem;
    padding: 1rem 1.5rem;
    border-top: 1px solid var(--heph-color-neutral-200, #e5e5e5);
  }

  .heph-modal-footer:empty {
    display: none;
  }

  /* Trap focus */
  .heph-modal-container:focus {
    outline: none;
  }
`;

@customElement('heph-modal')
export class HephModal extends LitElement {
  static styles = [modalStyles];

  @property({ type: Boolean, reflect: true })
  open = false;

  @property({ type: String, reflect: true })
  size: ModalSize = 'md';

  @property({ type: String })
  backdrop: ModalBackdrop = 'dimmed';

  @property({ type: Boolean })
  closeOnBackdrop = true;

  @property({ type: Boolean })
  closeOnEscape = true;

  @property({ type: Boolean })
  showCloseButton = true;

  @state()
  private _previousActiveElement: HTMLElement | null = null;

  connectedCallback() {
    super.connectedCallback();
    document.addEventListener('keydown', this._handleKeyDown);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener('keydown', this._handleKeyDown);
    if (this._previousActiveElement) {
      this._previousActiveElement.focus();
    }
  }

  updated(changedProperties: Map<string, unknown>) {
    if (changedProperties.has('open')) {
      if (this.open) {
        this._previousActiveElement = document.activeElement as HTMLElement;
        this._trapFocus();
      } else {
        if (this._previousActiveElement) {
          this._previousActiveElement.focus();
        }
      }
    }
  }

  private _handleKeyDown = (e: KeyboardEvent) => {
    if (!this.open) return;

    if (this.closeOnEscape && e.key === 'Escape') {
      this._close();
    }
  };

  private _handleBackdropClick = (e: MouseEvent) => {
    if (this.closeOnBackdrop && e.target === e.currentTarget) {
      this._close();
    }
  };

  private _close() {
    this.open = false;
    this.dispatchEvent(new CustomEvent('heph-modal-close', {
      bubbles: true,
      composed: true,
    }));
  }

  private _trapFocus() {
    requestAnimationFrame(() => {
      const container = this.shadowRoot?.querySelector('.heph-modal-container') as HTMLElement;
      if (container) {
        container.focus();
        const focusable = container.querySelector<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable) {
          focusable.focus();
        }
      }
    });
  }

  render() {
    const overlayClasses = classMap({
      'heph-modal-overlay': true,
      'open': this.open,
      [`backdrop-${this.backdrop}`]: true,
    });

    const containerClasses = classMap({
      'heph-modal-container': true,
      [`size-${this.size}`]: true,
    });

    return html`
      <div
        class="${overlayClasses}"
        @click="${this._handleBackdropClick}"
        role="dialog"
        aria-modal="true"
        aria-hidden="${!this.open}"
      >
        <div class="${containerClasses}" tabindex="-1">
          <div class="heph-modal-header">
            <slot name="header">
              <h2 class="heph-modal-title">
                <slot name="title">Modal Title</slot>
              </h2>
            </slot>
            ${this.showCloseButton
              ? html`
                  <button
                    class="heph-modal-close"
                    @click="${this._close}"
                    aria-label="Close modal"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                  </button>
                `
              : nothing}
          </div>

          <div class="heph-modal-body">
            <slot></slot>
          </div>

          <div class="heph-modal-footer">
            <slot name="footer"></slot>
          </div>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'heph-modal': HephModal;
  }
}