import { LitElement, html, css, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

const avatarStyles = css`
  :host {
    display: inline-flex;
  }

  .heph-avatar {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background-color: var(--heph-color-primary-100, #dbeafe);
    color: var(--heph-color-primary-700, #1d4ed8);
    font-family: var(--heph-font-family-sans, system-ui, sans-serif);
    font-weight: var(--heph-font-weight-medium, 500);
    overflow: hidden;
    flex-shrink: 0;
  }

  .heph-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  /* Sizes */
  .heph-avatar.size-xs {
    width: 1.5rem;
    height: 1.5rem;
    font-size: 0.625rem;
  }

  .heph-avatar.size-sm {
    width: 2rem;
    height: 2rem;
    font-size: 0.75rem;
  }

  .heph-avatar.size-md {
    width: 2.5rem;
    height: 2.5rem;
    font-size: 0.875rem;
  }

  .heph-avatar.size-lg {
    width: 3rem;
    height: 3rem;
    font-size: 1rem;
  }

  .heph-avatar.size-xl {
    width: 4rem;
    height: 4rem;
    font-size: 1.25rem;
  }

  /* Shapes */
  .heph-avatar.shape-circle {
    border-radius: 50%;
  }

  .heph-avatar.shape-square {
    border-radius: var(--heph-radius-md, 0.375rem);
  }

  .heph-avatar.shape-rounded {
    border-radius: var(--heph-radius-lg, 0.5rem);
  }

  /* Status */
  .heph-avatar-status {
    position: absolute;
    bottom: 0;
    right: 0;
    width: 0.625rem;
    height: 0.625rem;
    border-radius: 50%;
    background-color: var(--heph-color-success-500, #22c55e);
    border: 2px solid white;
  }

  .heph-avatar-wrapper {
    position: relative;
    display: inline-flex;
  }

  /* Fallback initials */
  .heph-avatar-initials {
    text-transform: uppercase;
  }
`;

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type AvatarShape = 'circle' | 'square' | 'rounded';

@customElement('heph-avatar')
export class HephAvatar extends LitElement {
  static styles = [avatarStyles];

  @property({ type: String })
  src = '';

  @property({ type: String })
  alt = '';

  @property({ type: String })
  initials = '';

  @property({ type: String, reflect: true })
  size: AvatarSize = 'md';

  @property({ type: String })
  shape: AvatarShape = 'circle';

  @property({ type: Boolean })
  showStatus = false;

  @property({ type: String })
  statusColor = '';

  private _handleError() {
    this.dispatchEvent(new CustomEvent('heph-error', {
      bubbles: true,
      composed: true
    }));
  }

  render() {
    const hasImage = this.src;

    return html`
      <div class="heph-avatar-wrapper">
        <div class="heph-avatar ${classMap({
          [`size-${this.size}`]: true,
          [`shape-${this.shape}`]: true
        })}">
          ${hasImage ? html`
            <img src="${this.src}" alt="${this.alt}" @error="${this._handleError}" />
          ` : html`
            <span class="heph-avatar-initials">${this.initials || '?'}</span>
          `}
        </div>
        ${this.showStatus ? html`
          <span 
            class="heph-avatar-status"
            style="${this.statusColor ? `background-color: ${this.statusColor}` : ''}"
          ></span>
        ` : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'heph-avatar': HephAvatar;
  }
}