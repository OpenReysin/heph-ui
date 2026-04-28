# Component Checklist

## Legend

| Symbol | Meaning |
|--------|---------|
| ✅ | Complete |
| ⏳ | In Progress |
| ⚪ | Not Started |
| 🔧 | Needs Fix |

---

## Form Components (15)

| # | Component | Status | File | Priority |
|---|-----------|--------|------|---------|
| 1 | heph-button | ✅ | `button.ts` | P0 |
| 2 | heph-input | ✅ | `input.ts` | P0 |
| 3 | heph-select | ✅ | `select.ts` | P0 |
| 4 | heph-checkbox | ✅ | `checkbox.ts` | P0 |
| 5 | heph-badge | ✅ | `badge.ts` | P1 |
| 6 | heph-alert | ✅ | `alert.ts` | P1 |
| 7 | heph-spinner | ✅ | `spinner.ts` | P1 |
| 8 | heph-switch | ✅ | `switch.ts` | P1 |
| 9 | heph-radio-group | ⚪ | - | P0 |
| 10 | heph-radio | ⚪ | - | P0 |
| 11 | heph-toggle | ⚪ | - | P1 |
| 8 | heph-switch | ⚪ | - | P1 |
| 9 | heph-textarea | ⚪ | - | P1 |
| 10 | heph-file-upload | ⚪ | - | P2 |
| 11 | heph-date-picker | ⚪ | - | P2 |
| 12 | heph-time-picker | ⚪ | - | P2 |
| 13 | heph-color-picker | ⚪ | - | P2 |
| 14 | heph-slider | ⚪ | - | P2 |
| 15 | heph-input-group | ⚪ | - | P1 |

---

## Display Components (12)

| # | Component | Status | File | Priority |
|---|-----------|--------|------|---------|
| 16 | heph-card | ✅ | `card.ts` | P0 |
| 17 | heph-badge | ⚪ | - | P1 |
| 18 | heph-avatar | ⚪ | - | P1 |
| 19 | heph-image | ⚪ | - | P1 |
| 20 | heph-table | ⚪ | - | P1 |
| 21 | heph-list | ⚪ | - | P1 |
| 22 | heph-code | ⚪ | - | P2 |
| 23 | heph-divider | ⚪ | - | P1 |
| 24 | heph-skeleton | ⚪ | - | P1 |
| 25 | heph-tooltip | ⚪ | - | P1 |
| 26 | heph-popover | ⚪ | - | P2 |
| 27 | heph-tag | ⚪ | - | P2 |

---

## Feedback Components (8)

| # | Component | Status | File | Priority |
|---|-----------|--------|------|---------|
| 28 | heph-alert | ⚪ | - | P1 |
| 29 | heph-toast | ⚪ | - | P1 |
| 30 | heph-modal | ⚪ | - | P1 |
| 31 | heph-dialog | ⚪ | - | P1 |
| 32 | heph-progress | ⚪ | - | P1 |
| 33 | heph-spinner | ⚪ | - | P1 |
| 34 | heph-skeleton | ⚪ | - | P1 |
| 35 | heph-empty-state | ⚪ | - | P2 |

---

## Layout Components (6)

| # | Component | Status | File | Priority |
|---|-----------|--------|------|---------|
| 36 | heph-container | ⚪ | - | P1 |
| 37 | heph-stack | ⚪ | - | P1 |
| 38 | heph-flex | ⚪ | - | P1 |
| 39 | heph-grid | ⚪ | - | P1 |
| 40 | heph-box | ⚪ | - | P1 |
| 41 | heph-aside | ⚪ | - | P2 |

---

## Navigation Components (6)

| # | Component | Status | File | Priority |
|---|-----------|--------|------|---------|
| 42 | heph-tabs | ⚪ | - | P1 |
| 43 | heph-tab | ⚪ | - | P1 |
| 44 | heph-menu | ⚪ | - | P1 |
| 45 | heph-menu-item | ⚪ | - | P1 |
| 46 | heph-breadcrumb | ⚪ | - | P1 |
| 47 | heph-pagination | ⚪ | - | P1 |

---

## Data Components (3)

| # | Component | Status | File | Priority |
|---|-----------|--------|------|---------|
| 48 | heph-data-grid | ⚪ | - | P2 |
| 49 | heph-tree | ⚪ | - | P2 |
| 50 | heph-paginated-list | ⚪ | - | P2 |

---

## Summary

| Status | Count |
|--------|-------|
| ✅ Complete | 8 |
| ⏳ In Progress | 0 |
| ⚪ Not Started | 42 |
| **Total** | **50** |

---

## Component Template

When adding a new component, create these files:

```
components/[name]/
├── [name].ts          # Component implementation
├── [name].test.ts     # Unit tests (optional)
├── [name].stories.ts # Storybook stories (optional)
└── index.ts          # Exports
```

### Basic Component Structure

```typescript
import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

const styles = css`
  :host {
    display: block;
  }
`;

@customElement('heph-[name]')
export class Heph[name] extends LitElement {
  static styles = styles;

  @property({ type: String })
  variant = 'default';

  render() {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'heph-[name]': Heph[name];
  }
}
```