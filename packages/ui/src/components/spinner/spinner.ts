import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

const spinnerStyles = css`
  :host {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .heph-spinner {
    animation: heph-spin 1s linear infinite;
  }

  @keyframes heph-spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`;

export type SpinnerSize = 'sm' | 'md' | 'lg';

@customElement('heph-spinner')
export class HephSpinner extends LitElement {
  static styles = [spinnerStyles];

  @property({ type: String, reflect: true })
  size: SpinnerSize = 'md';

  @property({ type: String })
  color = 'currentColor';

  private _sizes = {
    sm: '1rem',
    md: '1.5rem',
    lg: '2rem'
  };

  render() {
    const size = this._sizes[this.size];

    return html`
      <svg
        class="heph-spinner"
        width="${size}"
        height="${size}"
        viewBox="0 0 24 24"
        fill="none"
      >
        <circle
          cx="12"
          cy="12"
          r="10"
          stroke="${this.color}"
          stroke-width="2"
          stroke-opacity="0.25"
        />
        <path
          d="M12 2a10 10 0 0 1 10 10"
          stroke="${this.color}"
          stroke-width="2"
          stroke-linecap="round"
        />
      </svg>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'heph-spinner': HephSpinner;
  }
}