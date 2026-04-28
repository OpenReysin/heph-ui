# Technology Documentation

## Overview

This document outlines the technology stack, tooling, and technical decisions for Heph UI library.

---

## Core Technologies

### 1.1 Lit.js - Web Components Framework

**Version**: `^3.0.0`

**Why Lit.js**:
- Lightweight (5KB gzipped)
- Web Components standard compliant
- Reactive state management
- Built-in Shadow DOM encapsulation
- TypeScript support out of the box

**Key Features Used**:
- `@customElement` decorator
- `@property` / `@state` decorators
- `html` and `css` tagged templates
- `ref` for DOM references
- `query` for element selection

**Example Component**:

```typescript
import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('heph-button')
export class HephButton extends LitElement {
  static styles = css`
    :host {
      display: inline-flex;
    }
    
    button {
      font-family: var(--heph-font-family-sans);
      padding: var(--heph-spacing-2) var(--heph-spacing-4);
      border-radius: var(--heph-radius-md);
      border: none;
      cursor: pointer;
    }
  `;

  @property({ type: String })
  variant: 'primary' | 'secondary' | 'ghost' = 'primary';

  @property({ type: Boolean })
  disabled = false;

  render() {
    return html`
      <button 
        class="${this.variant}"
        ?disabled="${this.disabled}"
      >
        <slot></slot>
      </button>
    `;
  }
}
```

---

### 1.2 TypeScript

**Version**: `^5.4.0`

**Configuration**:
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "moduleResolution": "bundler",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "useDefineForClassFields": false
  }
}
```

**Best Practices**:
- Full strict mode enabled
- No `any` types permitted
- Export all types
- Discriminated unions for variants
- Generics for reusable components

---

## Build System

### 2.1 Turborepo

**Version**: `^1.14.0`

**Purpose**: Monorepo orchestration, caching, and task orchestration

**Configuration** (`turbo.json`):
```json
{
  "$schema": "https://turbo.build/schema.json",
  "pipeline": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**", "*.tsbuildinfo"]
    },
    "test": {
      "dependsOn": ["build"],
      "outputs": ["coverage/**"]
    },
    "lint": {},
    "typecheck": {
      "dependsOn": ["build"]
    }
  }
}
```

**Tasks**:
- `pnpm build` - Build all packages
- `pnpm test` - Run all tests
- `pnpm lint` - Lint all packages
- `pnpm typecheck` - Type-check all packages

---

### 2.2 pnpm - Package Manager

**Version**: `^9.0.0`

**Configuration** (`pnpm-workspace.yaml`):
```yaml
packages:
  - 'packages/*'
  - 'apps/*'
```

**Configuration** (`pnpm-lock.yaml`):
- Version: 9.0
- Resolution mode: highest

**Key Benefits**:
- Native workspace support
- Efficient disk usage (symlinks)
- Strict dependency resolution
- Reproducible builds

---

### 2.3 Vite - Build Tool

**Version**: `^5.0.0`

**Use Cases**:
- Library bundling
- Development server
- Storybook build

**Configuration**:
```typescript
import { defineConfig } from 'vite';
import lit from 'vite-plugin-lit';
import { resolve } from 'path';

export default defineConfig({
  plugins: [
    lit({
      include: '**/*.ts',
      dev: true,
    }),
  ],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'HephUI',
      formats: ['es', 'cjs'],
      fileName: (format) => `heph-ui.${format}.js`,
    },
    rollupOptions: {
      external: [],
    },
  },
});
```

---

## Development Environment

### 3.1 Docker

**Purpose**: Consistent development environment across team members

**Services**:
- Node.js (LTS)
- pnpm
- Git

**Docker Compose** (`docker-compose.yaml`):
```yaml
version: '3.9'

services:
  node:
    image: node:20-alpine
    working_dir: /app
    volumes:
      - .:/app
      - node_modules:/app/node_modules
    user: node
    ports:
      - "3000:3000"
      - "6006:6006"
    environment:
      - NODE_ENV=development
    command: sh
```

**Dockerfile** (`.docker/Dockerfile`):
```dockerfile
FROM node:20-alpine

RUN corepack enable && corepack prepare pnpm@9.0.0 --activate

WORKDIR /app

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .

CMD ["sh"]
```

---

### 3.2 Development Workflow

**Starting Development**:
```bash
# Using Docker
docker compose run node pnpm install
docker compose run node pnpm dev

# Using local pnpm (requires Node 20+)
pnpm install
pnpm dev
```

**Running Scripts**:
```bash
# Install dependencies
pnpm install

# Build all packages
pnpm build

# Run tests
pnpm test

# Start Storybook
pnpm storybook

# Lint
pnpm lint

# Typecheck
pnpm typecheck
```

---

## Framework Wrappers

### 4.1 React Wrapper (@heph/react)

**Implementation**: React component wrappers around web components

**Dependencies**:
- React 16.8+
- @heph/ui

**Usage**:
```tsx
import { HephButton, HephInput, HephSelect } from '@heph/react';

export function MyForm() {
  return (
    <form>
      <HephInput label="Email" type="email" />
      <HephSelect 
        label="Country"
        options={[
          { value: 'us', label: 'United States' },
          { value: 'uk', label: 'United Kingdom' },
        ]}
      />
      <HephButton variant="primary" type="submit">
        Submit
      </HephButton>
    </form>
  );
}
```

**Key Features**:
- Type-safe props mapping
- Forward refs
- Event handling
- React 18 concurrency support
- Server Components compatible (RSC)

---

### 4.2 Vue Wrapper (@heph/vue)

**Implementation**: Vue 3 composition API wrapper components

**Dependencies**:
- Vue 2.7+ / Vue 3.x
- @heph/ui

**Usage**:
```vue
<script setup lang="ts">
import { HephButton, HephInput, HephSelect } from '@heph/vue';
</script>

<template>
  <form>
    <HephInput label="Email" type="email" v-model="email" />
    <HephSelect 
      label="Country"
      :options="countries"
      v-model="country"
    />
    <HephButton variant="primary" @click="submit">
      Submit
    </HephButton>
  </form>
</template>
```

---

### 4.3 Angular Wrapper (@heph/angular)

**Implementation**: Angular module and component wrappers

**Dependencies**:
- Angular 12+
- @heph/ui

**Usage**:
```typescript
import { HephButtonModule, HephInputModule, HephSelectModule } from '@heph/angular';

@NgModule({
  imports: [
    HephButtonModule,
    HephInputModule,
    HephSelectModule,
  ],
})
export class AppModule {}
```

```html
<heph-input label="Email" type="email" [(ngModel)]="email"></heph-input>
<heph-select label="Country" [options]="countries" [(ngModel)]="country"></heph-select>
<heph-button variant="primary" (click)="submit()">Submit</heph-button>
```

---

## Testing

### 5.1 Vitest

**Version**: `^1.0.0`

**Configuration** (`vitest.config.ts`):
```typescript
import { defineConfig } from 'vitest/config';
import { resolve } from 'path';

export default defineConfig({
  test: {
    globals: true,
    environment: 'jsdom',
    include: ['**/*.test.ts', '**/*.spec.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
    },
  },
});
```

---

### 5.2 Playwright

**Version**: `^1.40.0`

**Purpose**: E2E testing for components

**Configuration** (`playwright.config.ts`):
```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: {
    command: 'pnpm dev',
    port: 3000,
    reuseExistingServer: !process.env.CI,
  },
});
```

---

### 5.3 Testing Patterns

**Unit Test Example**:
```typescript
import { describe, it, expect } from 'vitest';
import { html, fixture } from '@open-wc/testing';
import '../src/heph-button';

describe('heph-button', () => {
  it('renders with default props', async () => {
    const el = await fixture<html`<heph-button>Click me</heph-button>`();
    
    expect(el).to.exist;
    expect(el.textContent).to.equal('Click me');
  });

  it('handles click events', async () => {
    let clicked = false;
    const el = await fixture(html`
      <heph-button @click="${() => clicked = true}">Click me</heph-button>
    `);
    
    el.click();
    expect(clicked).to.be.true;
  });

  it('applies variant styles', async () => {
    const el = await fixture(html`
      <heph-button variant="primary">Primary</heph-button>
    `);
    
    expect(el.getAttribute('variant')).to.equal('primary');
  });
});
```

---

## Documentation

### 6.1 Storybook

**Version**: `^8.0.0`

**Purpose**: Component documentation and stories

**Configuration** (`.storybook/main.ts`):
```typescript
import type { StorybookConfig } from '@storybook/web-components-vite';

const config: StorybookConfig = {
  stories: [
    '../src/**/*.mdx',
    '../src/**/*.stories.@(js|jsx|ts|tsx)',
  ],
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-essentials',
    '@storybook/addon-a11y',
  ],
  framework: {
    name: '@storybook/web-components-vite',
    options: {},
  },
  docs: {
    autodocs: 'tag',
  },
};

export default config;
```

**Story Example**:
```typescript
import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Button',
  component: 'heph-button',
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'ghost'],
    },
    disabled: {
      control: 'boolean',
    },
  },
};

export default meta;

type Story = StoryObj;

export const Primary: Story = {
  render: (args) => html`
    <heph-button variant="${args.variant}" ?disabled="${args.disabled}">
      Click me
    </heph-button>
  `,
  args: {
    variant: 'primary',
    disabled: false,
  },
};
```

---

## Linting & Formatting

### 7.1 ESLint

**Configuration** (`.eslintrc.cjs`):
```javascript
module.exports = {
  root: true,
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:lit/recommended',
  ],
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint', 'lit'],
  parserOptions: {
    sourceType: 'module',
    ecmaVersion: 2020,
  },
  rules: {
    '@typescript-eslint/no-unused-vars': ['error', { argsIgnoreAfterRest: true }],
    'no-console': ['warn', { allow: ['warn', 'error'] }],
  },
};
```

---

### 7.2 Prettier

**Configuration** (`.prettierrc`):
```json
{
  "singleQuote": true,
  "trailingComma": "es5",
  "tabWidth": 2,
  "semi": true,
  "printWidth": 100,
  "bracketSpacing": true
}
```

---

## Version Management

### 8.1 Changesets

**Purpose**: Automated changelog and versioning

**Configuration** (`.changeset/config.json`):
```json
{
  "changelog": "@changesets/cli/changelog",
  "commit": false,
  "fixed": [],
  "linked": [],
  "baseBranch": "main",
  "updateInternalDependencies": "patch"
}
```

**Workflow**:
```bash
# Create changeset
pnpm changeset

# Version bump
pnpm version

# Build and publish
pnpm publish
```

---

## Git Strategy

### 9.1 Branch Strategy

- `main` - Stable release branch
- `develop` - Integration branch
- `feature/*` - New features
- `fix/*` - Bug fixes
- `docs/*` - Documentation

### 9.2 Commit Messages

Based on Conventional Commits:

```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance

---

## Dependencies Matrix

### Core Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| lit | ^3.0.0 | Web Components |
| typescript | ^5.4.0 | Type safety |
| vite | ^5.0.0 | Build tool |

### Dev Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| vitest | ^1.0.0 | Unit testing |
| playwright | ^1.40.0 | E2E testing |
| storybook | ^8.0.0 | Documentation |
| eslint | ^8.57.0 | Linting |
| prettier | ^3.2.0 | Formatting |
| @changesets/cli | ^0.27.0 | Versioning |
| turbo | ^1.14.0 | Monorepo |
| pnpm | ^9.0.0 | Package manager |

---

## Performance Targets

| Metric | Target |
|--------|-------|
| Bundle size (core) | < 10KB gzipped |
| Bundle size (full) | < 50KB gzipped |
| Per component | < 1KB average |
| First paint | < 100ms |
| Time to interactive | < 200ms |
| Lighthouse score | 95+ |

---

## Browser Support

| Browser | Version |
|---------|---------|
| Chrome | Last 2 versions |
| Firefox | Last 2 versions |
| Safari | Last 2 versions |
| Edge | Last 2 versions |
| iOS Safari | 14+ |
| Chrome Android | Last 2 versions |