# Architecture Documentation

## Overview

Heph UI follows a monorepo architecture using Turborepo, with a core component library and framework-specific wrappers.

---

## Monorepo Structure

```
heph/
├── .docker/                 # Docker configuration
├── .storybook/             # Storybook config
├── apps/
│   ├── docs/               # Documentation site
│   │   ├── src/
│   │   ├── package.json
│   │   └── vite.config.ts
│   └── demo/               # Demo/playground app
│       ├── src/
│       ├── package.json
│       └── vite.config.ts
├── packages/
│   ├── ui/                # Core component library
│   │   ├── src/
│   │   │   ├── components/ # Component implementations
│   │   │   ├── tokens/     # Design tokens
│   │   │   ├── utils/      # Utilities
│   │   │   └── index.ts    # Public exports
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── vite.config.ts
│   ├── react/              # React wrapper
│   ├── vue/                # Vue wrapper
│   ├── angular/            # Angular wrapper
│   └── tokens/             # Design tokens package
├── tools/
│   └── scripts/            # Build scripts
├── turbo.json              # Turborepo config
├── pnpm-workspace.yaml    # pnpm workspace
├── docker-compose.yaml     # Docker compose
├── package.json           # Root package.json
└── pnpm-lock.yaml
```

---

## Package Architecture

### Core Package (@heph/ui)

```
packages/ui/
├── src/
│   ├── components/
│   │   ├── button/
│   │   │   ├── button.ts
│   │   │   ├── button.test.ts
│   │   │   ├── button.stories.ts
│   │   │   ├── button.css.ts
│   │   │   └── index.ts
│   │   ├── input/
│   │   │   └── ...
│   │   └── index.ts
│   ├── tokens/
│   │   ├── colors.css.ts
│   │   ├── typography.css.ts
│   │   ├── spacing.css.ts
│   │   ├── theme-default.css.ts
│   │   ├── theme-dark.css.ts
│   │   └── index.ts
│   ├── utils/
│   │   ├── helpers.ts
│   │   └── index.ts
│   ├── types/
│   │   ├── component.ts
│   │   ├── events.ts
│   │   └── index.ts
│   ├── index.ts
│   └── heph-ui.ts
├── package.json
├── tsconfig.json
├── vite.config.ts
└── CHANGELOG.md
```

### Package.json Structure

```json
{
  "name": "@heph/ui",
  "version": "0.1.0",
  "type": "module",
  "main": "./dist/heph-ui.cjs.js",
  "module": "./dist/heph-ui.es.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "import": "./dist/heph-ui.es.js",
      "require": "./dist/heph-ui.cjs.js",
      "types": "./dist/index.d.ts"
    }
  },
  "files": [
    "dist"
  ],
  "scripts": {
    "build": "vite build",
    "dev": "vite build --watch",
    "test": "vitest",
    "lint": "eslint src --ext .ts"
  },
  "dependencies": {
    "lit": "^3.0.0"
  },
  "devDependencies": {
    "typescript": "^5.4.0",
    "vite": "^5.0.0"
  },
  "peerDependencies": {
    "lit": "^3.0.0"
  }
}
```

---

## Component Architecture

### Base Component Pattern

```typescript
import { LitElement, html, css, nothing } from 'lit';
import { customElement, property, state, query } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

import styles from './button.css';

@customElement('heph-button')
export class HephButton extends LitElement {
  static styles = [
    styles,
    css`
      :host {
        display: inline-block;
      }
    `
  ];

  @property({ type: String, reflect: true })
  variant: 'primary' | 'secondary' | 'ghost' = 'primary';

  @property({ type: String, reflect: true })
  size: 'sm' | 'md' | 'lg' = 'md';

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: Boolean, reflect: true })
  loading = false;

  @state()
  private _active = false;

  @query('button')
  private _button!: HTMLButtonElement;

  private _handleClick(e: MouseEvent) {
    if (this.disabled || this.loading) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    
    this.dispatchEvent(new CustomEvent('heph-click', {
      bubbles: true,
      composed: true,
      detail: { originalEvent: e }
    }));
  }

  private _handleFocus() {
    this.dispatchEvent(new CustomEvent('heph-focus', {
      bubbles: true,
      composed: true
    }));
  }

  render() {
    const classes = {
      'heph-button': true,
      [`variant-${this.variant}`]: true,
      [`size-${this.size}`]: true,
      'disabled': this.disabled,
      'loading': this.loading,
      'active': this._active
    };

    return html`
      <button
        class="${classMap(classes)}"
        ?disabled="${this.disabled}"
        @click="${this._handleClick}"
        @focus="${this._handleFocus}"
        @mousedown="${() => this._active = true}"
        @mouseup="${() => this._active = false}"
        @mouseleave="${() => this._active = false}"
        type="${this.type}"
      >
        ${this.loading ? html`<heph-spinner size="${this.size}"></heph-spinner>` : nothing}
        <slot></slot>
      </button>
    `;
  }
}

export type HephButtonVariant = 'primary' | 'secondary' | 'ghost';
export type HephButtonSize = 'sm' | 'md' | 'lg';
```

---

### Compound Components

For complex components like Select, Tabs, Menu:

```typescript
// select/select.ts
@customElement('heph-select')
export class HephSelect extends LitElement {
  @property({ type: String })
  label = '';

  @property({ type: String })
  value = '';

  @property({ type: Array })
  options: SelectOption[] = [];

  @property({ type: Boolean })
  disabled = false;

  @property({ type: Boolean })
  multiple = false;

  @state()
  private _open = false;

  private _handleOptionSelect(value: string) {
    const detail = { value, oldValue: this.value };
    this.value = value;
    
    this.dispatchEvent(new CustomEvent('heph-change', {
      bubbles: true,
      composed: true,
      detail
    }));
    
    this._open = false;
  }

  render() {
    return html`
      <heph-trigger
        ?disabled="${this.disabled}"
        @click="${() => !this.disabled && (this._open = !this._open)}"
      >
        ${this._getSelectedLabel()}
      </heph-trigger>
      
      ${this._open ? html`
        <heph-menu>
          ${this.options.map(opt => html`
            <heph-menu-item
              .selected="${opt.value === this.value}"
              @click="${() => this._handleOptionSelect(opt.value)}"
            >
              ${opt.label}
            </heph-menu-item>
          `)}
        </heph-menu>
      ` : nothing}
    `;
  }
}
```

---

## Design Token Architecture

### Token Structure

```typescript
// tokens/tokens.ts
export const colors = {
  primary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    500: '#0ea5e9',
    600: '#0284c7',
    700: '#0369a1',
  },
  neutral: {
    50: '#fafafa',
    100: '#f4f4f5',
    200: '#e4e4e7',
    300: '#d4d4d8',
    400: '#a1a1aa',
    500: '#71717a',
    600: '#52525b',
    700: '#3f3f46',
    800: '#27272a',
    900: '#18181b',
    950: '#09090b',
  },
  success: '#22c55e',
  warning: '#eab308',
  error: '#ef4444',
  info: '#3b82f6',
};

export const typography = {
  fontFamily: {
    sans: '"Inter", system-ui, sans-serif',
    mono: '"JetBrains Mono", monospace',
  },
  fontSize: {
    xs: '0.75rem',    // 12px
    sm: '0.875rem',   // 14px
    base: '1rem',     // 16px
    lg: '1.125rem',   // 18px
    xl: '1.25rem',    // 20px
    '2xl': '1.5rem',  // 24px
    '3xl': '1.875rem',// 30px
    '4xl': '2.25rem', // 36px
  },
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
  lineHeight: {
    tight: '1.25',
    normal: '1.5',
    relaxed: '1.75',
  },
};

export const spacing = {
  0: '0',
  1: '0.25rem',   // 4px
  2: '0.5rem',    // 8px
  3: '0.75rem',   // 12px
  4: '1rem',      // 16px
  6: '1.5rem',    // 24px
  8: '2rem',      // 32px
  12: '3rem',     // 48px
  16: '4rem',     // 64px
};

export const radius = {
  sm: '0.125rem',  // 2px
  md: '0.375rem',  // 6px
  lg: '0.5rem',    // 8px
  xl: '0.75rem',   // 12px
  full: '9999px',
};

export const shadows = {
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
};
```

---

### CSS Generation

```typescript
// tokens/generate.ts
import type { CSSResult } from 'lit';
import { css } from 'lit';

import { colors, typography, spacing, radius, shadows } from './tokens';

export function generateCSSVariables(prefix = '--heph'): CSSResult {
  const vars: string[] = [];
  
  // Colors
  for (const [name, shades] of Object.entries(colors)) {
    for (const [shade, value] of Object.entries(shades)) {
      vars.push(`${prefix}-color-${name}-${shade}: ${value}`);
    }
  }
  
  // Spacing
  for (const [name, value] of Object.entries(spacing)) {
    vars.push(`${prefix}-spacing-${name}: ${value}`);
  }
  
  // Radius
  for (const [name, value] of Object.entries(radius)) {
    vars.push(`${prefix}-radius-${name}: ${value}`);
  }
  
  // Shadows
  for (const [name, value] of Object.entries(shadows)) {
    vars.push(`${prefix}-shadow-${name}: ${value}`);
  }
  
  return css`:root { ${vars.join('; ')} }`;
}

export const themeStyles = {
  default: generateCSSVariables('--heph'),
  enterprise: generateCSSVariables('--heph-enterprise'),
  modern: generateCSSVariables('--heph-modern'),
};
```

---

## Event System

### Custom Events

```typescript
// events.ts
export interface HephChangeEvent<T = unknown> {
  detail: {
    value: T;
    oldValue?: T;
    sourceEvent?: Event;
  };
}

export interface HephSelectEvent {
  detail: {
    value: string;
    option: Option;
    sourceEvent?: Event;
  };
}

export interface HephFocusEvent {
  detail: {
    relatedTarget: HTMLElement | null;
  };
}

// Usage in component
this.dispatchEvent(new CustomEvent('heph-change', {
  bubbles: true,
  composed: true,
  detail: { value: this.value, oldValue: this.oldValue }
}));
```

---

## Accessibility Architecture

### ARIA Patterns

```typescript
// a11y.ts
export const a11y = {
  button: {
    role: 'button',
    tabIndex: 0,
    ariaDisabled: false,
    ariaPressed: false,
  },
  input: {
    role: 'input',
    ariaInvalid: false,
    ariaRequired: false,
    ariaDescribedBy: 'describedby',
  },
  dialog: {
    role: 'dialog',
    ariaModal: true,
    ariaLabelledBy: 'labelledby',
    ariaDescribedBy: 'describedby',
  },
  menu: {
    role: 'menu',
    ariaOrientation: 'vertical',
  },
  menuItem: {
    role: 'menuitem',
    ariaDisabled: false,
  },
  tablist: {
    role: 'tablist',
    ariaOrientation: 'horizontal',
  },
  tab: {
    role: 'tab',
    ariaSelected: false,
    ariaControls: 'panelId',
  },
};

// Focus management
function manageFocus(open: boolean, container: HTMLElement) {
  if (open) {
    const firstItem = container.querySelector('[tabindex="0"]');
    (firstItem as HTMLElement)?.focus();
  }
}
```

---

## Theme Architecture

### Multi-Theme Support

```
themes/
├── default/
│   ├── light.css
│   └── dark.css
├── enterprise/
│   ├── light.css
│   └── dark.css
├── modern/
│   ├── light.css
│   └── dark.css
├── compact/
│   ├── light.css
│   └── dark.css
└── custom/
    └── custom.css
```

### Theme Switcher

```typescript
@customElement('heph-theme-provider')
export class HephThemeProvider extends LitElement {
  @property({ type: String, reflect: true })
  theme: 'default' | 'enterprise' | 'modern' | 'compact' = 'default';

  @property({ type: String, reflect: true })
  mode: 'light' | 'dark' = 'light';

  private _applyTheme() {
    document.documentElement.setAttribute('data-theme', this.theme);
    document.documentElement.setAttribute('data-mode', this.mode);
  }

  updated(changed: Map<string, unknown>) {
    if (changed.has('theme') || changed.has('mode')) {
      this._applyTheme();
    }
  }

  render() {
    return html`<slot></slot>`;
  }
}
```

---

## State Management

### Local State

```typescript
@property({ type: String })
value = '';

@state()
private _open = false;
```

### Shared State (Context)

```typescript
// Context pattern
@customElement('heph-form-context')
export class HephFormContext extends LitElement {
  @property({ type: Object })
  formData = {};

  @property({ type: Object })
  errors = {};

  private _updateFormData(key: string, value: unknown) {
    this.formData = { ...this.formData, [key]: value };
    this.dispatchEvent(new CustomEvent('heph-form-change', {
      bubbles: true,
      composed: true,
      detail: { formData: this.formData }
    }));
  }

  render() {
    return html`<slot></slot>`;
  }
}
```

---

## Build & Distribution

### ESM + CJS Exports

```json
{
  "exports": {
    ".": {
      "import": "./dist/heph-ui.es.js",
      "require": "./dist/heph-ui.cjs.js",
      "types": "./dist/index.d.ts"
    },
    "./button": {
      "import": "./dist/components/button/index.js",
      "types": "./dist/components/button/index.d.ts"
    }
  }
}
```

### Build Outputs

```
dist/
├── heph-ui.es.js         # ES Module
├── heph-ui.cjs.js        # CommonJS
├── components/
│   ├── button/
│   │   ├── index.js
│   │   ├── index.d.ts
│   │   └── index.js.map
│   └── ...
├── tokens/
│   └── ...
├── index.d.ts
└── index.d.ts.map
```

---

## Testing Architecture

### Test File Organization

```
src/components/button/
├── button.ts
├── button.test.ts       # Unit tests
├── button.e2e.ts        # E2E tests
├── button.a11y.ts       # Accessibility tests
└── fixtures/
    └── button.fixture.ts
```

### Accessibility Testing

```typescript
import { testA11y } from '@axe-core/playwright';

test('button meets a11y requirements', async ({ page }) => {
  await page.goto('/button');
  
  const button = page.locator('heph-button');
  
  await testA11y(button, {
    rules: {
      'button-name': { enabled: true },
      'color-contrast': { enabled: true },
    }
  });
});
```

---

## Version Strategy

### Semantic Versioning

- **Major (v1.0.0)**: Breaking changes
- **Minor (v0.2.0)**: New features, backward compatible
- **Patch (v0.1.1)**: Bug fixes only

### Deprecation Policy

```typescript
@property({ type: String, reflect: true })
@deprecated('Use "variant" instead')
appearance: 'primary' | 'secondary' | 'ghost' = 'primary';
```

---

## Performance Optimizations

### Lazy Loading

```typescript
// Dynamic imports for heavy components
const { HephCalendar } = await import('./calendar/calendar');
const { HephDataGrid } = await import('./data-grid/data-grid');
```

### Tree Shaking

```typescript
// Export individually for tree shaking
export { HephButton } from './button/button';
export { HephInput } from './input/input';
export { HephSelect } from './select/select';
```

---

## Extension Points

### Plugin System

```typescript
interface HephPlugin {
  name: string;
  version: string;
  install(app: HephApp, options?: PluginOptions): void;
}

// Usage
heph.use(myPlugin, { option: 'value' });
```

### Custom Components

```typescript
// Register custom components
heph.register({
  components: {
    'my-button': MyCustomButton,
  },
  tokens: {
    custom: {
      color: '#ff0000',
    }
  }
});
```