import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

const skeletonStyles = css`
  :host {
    display: block;
  }

  .heph-skeleton {
    background: linear-gradient(
      90deg,
      var(--heph-color-neutral-200, #e4e4e7) 25%,
      var(--heph-color-neutral-100, #f4f4f5) 50%,
      var(--heph-color-neutral-200, #e4e4e7) 75%
    );
    background-size: 200% 100%;
    animation: heph-skeleton-loading 1.5s ease-in-out infinite;
    border-radius: var(--heph-radius-md, 0.375rem);
  }

  @keyframes heph-skeleton-loading {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }

  .heph-skeleton.size-sm {
    height: 0.75rem;
    width: 50%;
  }

  .heph-skeleton.size-md {
    height: 1rem;
    width: 75%;
  }

  .heph-skeleton.size-lg {
    height: 1.25rem;
    width: 100%;
  }

  .heph-skeleton.circle {
    border-radius: 50%;
  }

  .heph-skeleton.avatar-sm {
    width: 2rem;
    height: 2rem;
  }

  .heph-skeleton.avatar-md {
    width: 2.5rem;
    height: 2.5rem;
  }

  .heph-skeleton.avatar-lg {
    width: 3rem;
    height: 3rem;
  }
`;

export type SkeletonSize = 'sm' | 'md' | 'lg';
export type SkeletonVariant = 'text' | 'circle' | 'avatar';

@customElement('heph-skeleton')
export class HephSkeleton extends LitElement {
  static styles = [skeletonStyles];

  @property({ type: String })
  variant: SkeletonVariant = 'text';

  @property({ type: String })
  size: SkeletonSize = 'md';

  @property({ type: String })
  width = '100%';

  @property({ type: String })
  height = '1rem';

  render() {
    return html`
      <div
        class="heph-skeleton ${classMap({
          [this.variant]: this.variant,
          [this.size]: this.size
        })}"
        style="width: ${this.width}; height: ${this.height};"
      ></div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'heph-skeleton': HephSkeleton;
  }
}