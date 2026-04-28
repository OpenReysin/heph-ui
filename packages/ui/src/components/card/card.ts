import { LitElement, html, css, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

const cardStyles = css`
  :host {
    display: block;
  }

  .heph-card {
    font-family: var(--heph-font-family-sans, system-ui, sans-serif);
    background-color: white;
    border-radius: var(--heph-radius-lg, 0.5rem);
    overflow: hidden;
    transition: box-shadow 0.15s ease-in-out;
  }

  .heph-card.elevation-none {
    box-shadow: none;
    border: 1px solid var(--heph-color-neutral-200, #e4e4e7);
  }

  .heph-card.elevation-sm {
    box-shadow: var(--heph-shadow-sm, 0 1px 2px 0 rgb(0 0 0 / 0.05));
  }

  .heph-card.elevation-md {
    box-shadow: var(--heph-shadow-md, 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1));
  }

  .heph-card.elevation-lg {
    box-shadow: var(--heph-shadow-lg, 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1));
  }

  .heph-card.padding-none {
    padding: 0;
  }

  .heph-card.padding-sm {
    padding: var(--heph-spacing-2, 0.5rem);
  }

  .heph-card.padding-md {
    padding: var(--heph-spacing-4, 1rem);
  }

  .heph-card.padding-lg {
    padding: var(--heph-spacing-6, 1.5rem);
  }

  .heph-card.bordered {
    border: 1px solid var(--heph-color-neutral-200, #e4e4e7);
  }

  .heph-card.hoverable:hover {
    box-shadow: var(--heph-shadow-md, 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1));
  }

  .heph-card-header {
    padding: var(--heph-spacing-4, 1rem);
    border-bottom: 1px solid var(--heph-color-neutral-100, #f4f4f5);
  }

  .heph-card-title {
    font-size: var(--heph-font-size-lg, 1.125rem);
    font-weight: var(--heph-font-weight-semibold, 600);
    color: var(--heph-color-neutral-900, #18181b);
    margin: 0;
  }

  .heph-card-subtitle {
    font-size: var(--heph-font-size-sm, 0.875rem);
    color: var(--heph-color-neutral-500, #71717a);
    margin-top: 0.25rem;
  }

  .heph-card-content {
    padding: var(--heph-spacing-4, 1rem);
  }

  .heph-card-footer {
    padding: var(--heph-spacing-4, 1rem);
    border-top: 1px solid var(--heph-color-neutral-100, #f4f4f5);
    display: flex;
    align-items: center;
    gap: var(--heph-spacing-2, 0.5rem);
  }
`;

export type CardPadding = 'none' | 'sm' | 'md' | 'lg';
export type CardElevation = 'none' | 'sm' | 'md' | 'lg';

@customElement('heph-card')
export class HephCard extends LitElement {
  static styles = [cardStyles];

  @property({ type: String, reflect: true })
  padding: CardPadding = 'md';

  @property({ type: String, reflect: true })
  elevation: CardElevation = 'sm';

  @property({ type: Boolean, reflect: true })
  bordered = false;

  @property({ type: Boolean, reflect: true })
  hoverable = false;

  render() {
    const classes = {
      'heph-card': true,
      [`padding-${this.padding}`]: true,
      [`elevation-${this.elevation}`]: true,
      'bordered': this.bordered,
      'hoverable': this.hoverable
    };

    return html`
      <div class="${classMap(classes)}">
        <slot></slot>
      </div>
    `;
  }
}

@customElement('heph-card-header')
export class HephCardHeader extends LitElement {
  static styles = css`
    :host {
      display: block;
    }

    ::slotted(*) {
      margin: 0;
    }
  `;

  render() {
    return html`<slot></slot>`;
  }
}

@customElement('heph-card-title')
export class HephCardTitle extends LitElement {
  static styles = css`
    :host {
      display: block;
    }

    ::slotted(*) {
      margin: 0;
    }
  `;

  render() {
    return html`<slot></slot>`;
  }
}

@customElement('heph-card-content')
export class HephCardContent extends LitElement {
  static styles = css`
    :host {
      display: block;
    }
  `;

  render() {
    return html`<slot></slot>`;
  }
}

@customElement('heph-card-footer')
export class HephCardFooter extends LitElement {
  static styles = css`
    :host {
      display: block;
    }
  `;

  render() {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'heph-card': HephCard;
    'heph-card-header': HephCardHeader;
    'heph-card-title': HephCardTitle;
    'heph-card-content': HephCardContent;
    'heph-card-footer': HephCardFooter;
  }
}