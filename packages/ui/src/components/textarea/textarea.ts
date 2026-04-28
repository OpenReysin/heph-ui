import { LitElement, html, css, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

const textareaStyles = css`
  :host {
    display: block;
  }

  .heph-textarea-wrapper {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .heph-textarea-label {
    font-family: var(--heph-font-family-sans, system-ui, sans-serif);
    font-size: var(--heph-font-size-sm, 0.875rem);
    font-weight: var(--heph-font-weight-medium, 500);
    color: var(--heph-color-neutral-700, #3f3f46);
  }

  .heph-textarea {
    font-family: var(--heph-font-family-sans, system-ui, sans-serif);
    font-size: var(--heph-font-size-base, 1rem);
    width: 100%;
    padding: 0.5rem 0.75rem;
    border: 1px solid var(--heph-color-neutral-300, #d4d4d8);
    border-radius: var(--heph-radius-md, 0.375rem);
    background-color: white;
    color: var(--heph-color-neutral-900, #18181b);
    resize: vertical;
    min-height: 5rem;
    transition: border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
  }

  .heph-textarea::placeholder {
    color: var(--heph-color-neutral-400, #a1a1aa);
  }

  .heph-textarea:hover:not(:disabled) {
    border-color: var(--heph-color-neutral-400, #a1a1aa);
  }

  .heph-textarea:focus {
    outline: none;
    border-color: var(--heph-color-primary-500, #3b82f6);
    box-shadow: 0 0 0 3px var(--heph-color-primary-100, #dbeafe);
  }

  .heph-textarea:disabled {
    background-color: var(--heph-color-neutral-100, #f4f4f5);
    cursor: not-allowed;
    opacity: 0.5;
  }

  .heph-textarea.has-error {
    border-color: var(--heph-color-error-500, #ef4444);
  }

  .heph-textarea.has-error:focus {
    box-shadow: 0 0 0 3px var(--heph-color-error-100, #fee2e2);
  }

  .heph-textarea-hint {
    font-family: var(--heph-font-family-sans, system-ui, sans-serif);
    font-size: var(--heph-font-size-xs, 0.75rem);
    color: var(--heph-color-neutral-500, #71717a);
  }

  .heph-textarea-error {
    font-family: var(--heph-font-family-sans, system-ui, sans-serif);
    font-size: var(--heph-font-size-xs, 0.75rem);
    color: var(--heph-color-error-600, #dc2626);
  }

  /* Sizes */
  .heph-textarea.size-sm {
    font-size: var(--heph-font-size-sm, 0.875rem);
    padding: 0.25rem 0.5rem;
    min-height: 3rem;
  }

  .heph-textarea.size-md {
    font-size: var(--heph-font-size-base, 1rem);
    padding: 0.5rem 0.75rem;
    min-height: 5rem;
  }

  .heph-textarea.size-lg {
    font-size: var(--heph-font-size-lg, 1.125rem);
    padding: 0.75rem 1rem;
    min-height: 7rem;
  }

  .required {
    color: var(--heph-color-error-600, #dc2626);
    margin-left: 0.125rem;
  }
`;

export type TextareaSize = 'sm' | 'md' | 'lg';

@customElement('heph-textarea')
export class HephTextarea extends LitElement {
  static styles = [textareaStyles];

  @property({ type: String })
  label = '';

  @property({ type: String })
  placeholder = '';

  @property({ type: String })
  value = '';

  @property({ type: Number })
  rows = 4;

  @property({ type: Number })
  cols = 20;

  @property({ type: Boolean })
  disabled = false;

  @property({ type: Boolean })
  readonly = false;

  @property({ type: Boolean })
  required = false;

  @property({ type: String })
  error = '';

  @property({ type: String })
  hint = '';

  @property({ type: String })
  size: TextareaSize = 'md';

  @property({ type: String })
  name = '';

  @property({ type: String })
  id = '';

  @property({ type: Number })
  maxlength = 0;

  @property({ type: Number })
  minlength = 0;

  private _handleInput(e: Event) {
    const target = e.target as HTMLTextAreaElement;
    this.value = target.value;

    this.dispatchEvent(new CustomEvent('heph-input', {
      bubbles: true,
      composed: true,
      detail: { value: this.value }
    }));

    this.dispatchEvent(new CustomEvent('heph-change', {
      bubbles: true,
      composed: true,
      detail: { value: this.value }
    }));
  }

  render() {
    const textareaClasses = {
      'heph-textarea': true,
      [`size-${this.size}`]: true,
      'has-error': !!this.error
    };

    return html`
      <div class="heph-textarea-wrapper">
        ${this.label ? html`
          <label class="heph-textarea-label">
            ${this.label}
            ${this.required ? html`<span class="required">*</span>` : nothing}
          </label>
        ` : nothing}
        <textarea
          class="${classMap(textareaClasses)}"
          .value="${this.value}"
          placeholder="${this.placeholder}"
          ?disabled="${this.disabled}"
          ?readonly="${this.readonly}"
          ?required="${this.required}"
          name="${this.name}"
          id="${this.id}"
          rows="${this.rows}"
          cols="${this.cols}"
          maxlength="${this.maxlength}"
          minlength="${this.minlength}"
          @input="${this._handleInput}"
        ></textarea>
        ${this.error ? html`
          <span class="heph-textarea-error">${this.error}</span>
        ` : this.hint ? html`
          <span class="heph-textarea-hint">${this.hint}</span>
        ` : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'heph-textarea': HephTextarea;
  }
}