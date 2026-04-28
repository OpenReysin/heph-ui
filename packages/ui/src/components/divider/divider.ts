import { LitElement, html, css, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

const dividerStyles = css`
  :host {
    display: block;
    width: 100%;
  }

  .heph-divider {
    background-color: var(--heph-color-neutral-200, #e4e4e7);
  }

  .heph-divider.horizontal {
    height: 1px;
    width: 100%;
  }

  .heph-divider.vertical {
    width: 1px;
    height: 100%;
  }

  /* Sizes */
  .heph-divider.size-sm.horizontal {
    height: 1px;
  }

  .heph-divider.size-sm.vertical {
    width: 1px;
  }

  .heph-divider.size-md.horizontal {
    height: 1px;
  }

  .heph-divider.size-md.vertical {
    width: 1px;
  }

  .heph-divider.size-lg.horizontal {
    height: 2px;
  }

  .heph-divider.size-lg.vertical {
    width: 2px;
  }

  /* With text */
  .heph-divider-content {
    display: flex;
    align-items: center;
    gap: 1rem;
    width: 100%;
  }

  .heph-divider-line {
    flex: 1;
    background-color: var(--heph-color-neutral-200, #e4e4e7);
    height: 1px;
  }

  .heph-divider-text {
    font-family: var(--heph-font-family-sans, system-ui, sans-serif);
    font-size: var(--heph-font-size-sm, 0.875rem);
    color: var(--heph-color-neutral-500, #71717a);
  }
`;

export type DividerSize = 'sm' | 'md' | 'lg';
export type DividerOrientation = 'horizontal' | 'vertical';

@customElement('heph-divider')
export class HephDivider extends LitElement {
  static styles = [dividerStyles];

  @property({ type: String })
  orientation: DividerOrientation = 'horizontal';

  @property({ type: String })
  size: DividerSize = 'md';

  @property({ type: String })
  label = '';

  render() {
    if (this.label) {
      return html`
        <div class="heph-divider-content">
          <div class="heph-divider-line"></div>
          <span class="heph-divider-text">${this.label}</span>
          <div class="heph-divider-line"></div>
        </div>
      `;
    }

    return html`
      <div class="heph-divider ${classMap({
        [this.orientation]: true,
        [this.size]: true
      })}"></div>
    `;
  }

  private _classMap(classMap: Record<string, boolean>): string {
    return Object.entries(classMap)
      .filter(([, value]) => value)
      .map(([key]) => key)
      .join(' ');
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'heph-divider': HephDivider;
  }
}