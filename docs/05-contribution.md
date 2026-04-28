# Contribution Guidelines

## Welcome to Heph UI

Thank you for your interest in contributing to Heph UI. This document outlines how to contribute to the project, coding standards, and development workflow.

---

## Table of Contents

1. [Code of Conduct](#code-of-conduct)
2. [Getting Started](#getting-started)
3. [Development Workflow](#development-workflow)
4. [Coding Standards](#coding-standards)
5. [Component Guidelines](#component-guidelines)
6. [Testing Requirements](#testing-requirements)
7. [Documentation Requirements](#documentation-requirements)
8. [Pull Request Process](#pull-request-process)
9. [Recognition](#recognition)

---

## Code of Conduct

### Our Pledge

We are committed to providing a welcoming and inclusive experience for everyone. We expect all contributors to abide by this code of conduct.

### Standards

- **Be respectful** - Treat others with kindness and professionalism
- **Be inclusive** - Welcome contributors from all backgrounds
- **Be helpful** - Offer constructive feedback
- **Be collaborative** - Work together towards common goals

### Unacceptable Behavior

- Harassment of any kind
- Discriminatory language or actions
- Personal or political attacks
- Publishing others' private information

---

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm 9.0+
- Docker (optional, for containerized development)
- Git

### Setup

```bash
# Clone the repository
git clone https://github.com/heph-ui/heph.git
cd heph

# Install dependencies
pnpm install

# Start development
pnpm dev
```

### Docker Setup

```bash
# Using Docker
docker compose build
docker compose up -d

# Enter the container
docker compose exec node sh

# Inside container
pnpm install
pnpm dev
```

---

## Development Workflow

### Branch Strategy

- `main` - Stable release branch
- `develop` - Integration branch
- `feature/*` - New features
- `fix/*` - Bug fixes
- `docs/*` - Documentation
- `refactor/*` - Code refactoring
- `test/*` - Adding tests

### Workflow

```
1. Fork repository
2. Create feature branch: git checkout -b feature/my-feature
3. Make changes following coding standards
4. Write tests for your changes
5. Update documentation
6. Commit with conventional commits
7. Push to your fork
8. Create pull request
```

### Available Scripts

```bash
# Install dependencies
pnpm install

# Build all packages
pnpm build

# Run tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run tests with coverage
pnpm test:coverage

# Lint all packages
pnpm lint

# Fix linting issues
pnpm lint:fix

# Typecheck all packages
pnpm typecheck

# Start Storybook
pnpm storybook

# Start development server
pnpm dev
```

---

## Coding Standards

### TypeScript

- **Strict mode** - All TypeScript code must pass strict type checking
- **No `any`** - Never use `any` type
- **Explicit types** - Always specify return types for functions
- **Interface over type** - Use interfaces for object shapes

```typescript
// Good
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'ghost';
  size: 'sm' | 'md' | 'lg';
  disabled?: boolean;
}

export function createButton(props: ButtonProps): HTMLElement {
  // Implementation
}

// Bad
function createButton(props: any): any {
  // Implementation
}
```

### Naming Conventions

| Element | Convention | Example |
|---------|-----------|---------|
| Components | kebab-case | `heph-button` |
| Classes | PascalCase | `HephButton` |
| Interfaces | PascalCase | `ButtonProps` |
| Functions | camelCase | `handleClick` |
| Constants | SCREAMING_SNAKE_CASE | `DEFAULT_SIZE` |
| CSS Variables | kebab-case | `--heph-color-primary` |
| Files | kebab-case | `button.ts` |
| Tests | name.test.ts | `button.test.ts` |

### File Organization

```
components/
├── button/
│   ├── button.ts          # Component implementation
│   ├── button.test.ts     # Unit tests
│   ├── button.css.ts     # Component styles
│   ├── button.stories.ts # Storybook stories
│   ├── index.ts         # Public exports
│   └── metadata.ts     # Component metadata
```

---

## Component Guidelines

### Component Template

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

  @property({ type: String })
  type = 'button';

  @state()
  private _active = false;

  @query('button')
  private _button!: HTMLButtonElement;

  private _handleClick(e: MouseEvent) {
    if (this.disabled) {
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

  render() {
    const classes = {
      'heph-button': true,
      [`variant-${this.variant}`]: true,
      [`size-${this.size}`]: true,
      'disabled': this.disabled,
      'active': this._active
    };

    return html`
      <button
        class="${classMap(classes)}"
        ?disabled="${this.disabled}"
        @click="${this._handleClick}"
        type="${this.type}"
      >
        <slot></slot>
      </button>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'heph-button': HephButton;
  }
}
```

### Required Component Parts

1. **Component class** - Main LitElement implementation
2. **Styles** - CSS (can be inline or imported)
3. **Properties** - @property decorators for public API
4. **Events** - Custom events for interactivity
5. **Types** - Interface definitions
6. **Declaration** - Global HTMLElementTagNameMap

### Property Guidelines

```typescript
// Internal state (not reflected, not exposed)
@state()
private _isOpen = false;

// Public API (reflected to attribute)
@property({ type: Boolean, reflect: true })
disabled = false;

// Public API (not reflected to attribute)
@property({ type: Array })
options: SelectOption[] = [];

// Default value should be set in class property
@property({ type: String })
variant: 'primary' | 'secondary' | 'ghost' = 'primary';

// Always type your properties
@property({ type: String })
label = '';
```

### Event Guidelines

```typescript
// Change events
this.dispatchEvent(new CustomEvent('heph-change', {
  bubbles: true,
  composed: true,
  detail: { value: this.value, oldValue: this.oldValue }
}));

// Action events
this.dispatchEvent(new CustomEvent('heph-click', {
  bubbles: true,
  composed: true,
  detail: { originalEvent: e }
}));
```

---

## Testing Requirements

### Test Structure

```typescript
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { html, fixture, fixtureCleanup } from '@open-wc/testing';
import '../src/components/button/button';

describe('heph-button', () => {
  beforeEach(() => {
    fixtureCleanup();
  });

  it('should create a button element', async () => {
    const el = await fixture<html`<heph-button>Click me</heph-button>`();
    
    expect(el).to.exist;
    expect(el.textContent).to.equal('Click me');
  });

  it('should handle click events', async () => {
    let clicked = false;
    const el = await fixture(html`
      <heph-button @click="${() => clicked = true}">Click me</heph-button>
    `);
    
    el.click();
    expect(clicked).to.be.true;
  });

  it('should be disabled when disabled property is set', async () => {
    const el = await fixture(html`<heph-button disabled>Click me</heph-button>`);
    
    expect(el.hasAttribute('disabled')).to.be.true;
  });

  it('should render with correct variant', async () => {
    const el = await fixture(html`
      <heph-button variant="secondary">Click me</heph-button>
    `);
    
    expect(el.getAttribute('variant')).to.equal('secondary');
  });
});
```

### Test Coverage Requirements

- **Minimum 80% coverage** for each component
- **100% coverage** for exported functions
- **E2E tests** for critical user flows

### Accessibility Testing

```typescript
import { testA11y } from '@axe-core/playwright';

it('should meet accessibility requirements', async ({ page }) => {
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

## Documentation Requirements

### README

Each component needs a README:

```markdown
# heph-button

Primary action trigger component.

## Usage

\`\`\`html
<heph-button variant="primary" size="md">
  Click me
</heph-button>
\`\`\`

## Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| variant | 'primary' \\| 'secondary' \\| 'ghost' | 'primary' | Button style |
| size | 'sm' \\| 'md' \\| 'lg' | 'md' | Button size |
| disabled | boolean | false | Disabled state |

## Events

| Event | Description |
|-------|-------------|
| heph-click | Click event |
| heph-focus | Focus event |

## CSS Variables

\`\`\`css
--heph-button-padding-x
--heph-button-padding-y
\`\`\`
```

### Storybook Stories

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
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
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
    <heph-button variant="${args.variant}" size="${args.size}">
      Primary Button
    </heph-button>
  `,
  args: {
    variant: 'primary',
    size: 'md',
  },
};

export const Secondary: Story = {
  render: (args) => html`
    <heph-button variant="secondary" size="${args.size}">
      Secondary Button
    </heph-button>
  `,
  args: {
    variant: 'secondary',
  },
};

export const Ghost: Story = {
  render: (args) => html`
    <heph-button variant="ghost" size="${args.size}">
      Ghost Button
    </heph-button>
  `,
  args: {
    variant: 'ghost',
  },
};

export const Sizes: Story = {
  render: () => html`
    <heph-stack gap="md">
      <heph-button size="sm">Small</heph-button>
      <heph-button size="md">Medium</heph-button>
      <heph-button size="lg">Large</heph-button>
    </heph-stack>
  `,
};
```

---

## Pull Request Process

### Before Submitting

1. [ ] Code follows the style guide
2. [ ] Tests pass (`pnpm test`)
3. [ ] Linting passes (`pnpm lint`)
4. [ ] TypeScript compiles (`pnpm typecheck`)
5. [ ] Storybook builds
6. [ ] Documentation updated

### Commit Messages

We follow Conventional Commits:

```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

**Types:**

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance

**Examples:**

```
feat(button): add loading state
fix(input): fix value not updating on change
docs(readme): update API documentation
style(prettier): format code
test(button): add tests for click handler
chore(deps): update dependencies
```

### PR Template

```markdown
## Description

[Description of changes]

## Type of Change

- [ ] New feature
- [ ] Bug fix
- [ ] Breaking change
- [ ] Documentation

## Testing

[How to test the changes]

## Checklist

- [ ] Tests pass
- [ ] Linting passes
- [ ] TypeScript compiles
- [ ] Documentation updated
- [ ] No breaking changes
```

### Review Process

1. **Automated checks** - CI runs tests, linting, type check
2. **Code review** - At least one maintainer approval
3. **Testing** - Manual testing if needed
4. **Merge** - Squash and merge to develop branch

---

## Recognition

### Contributors

All contributors are recognized in:

- [CONTRIBUTORS.md](CONTRIBUTORS.md)
- Release notes
- GitHub contributors graph

### Roles

- **Collaborator**: Regular contributors with write access
- **Maintainer**: Project maintainers with admin access
- **Owner**: Project owner

---

## Questions?

- GitHub Discussions: https://github.com/heph-ui/heph/discussions
- Discord: https://discord.gg/heph-ui
- Twitter: @heph_ui

---

## Appendix

### Useful Commands

```bash
# Create a new component
pnpm gen component button

# Run tests for specific package
pnpm test --filter @heph/ui

# Build specific package
pnpm build --filter @heph/ui

# Lint specific package
pnpm lint --filter @heph/ui
```

### IDE Setup

**VS Code Settings** (`settings.json`):

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "typescript.preferences.autoImport": true,
  "typescript.suggest.autoImports": true
}
```

### Resources

- [Lit Documentation](https://lit.dev)
- [Web Components](https://developer.mozilla.org/en-US/docs/Web/Web_Components)
- [WCAG 2.1](https://www.w3.org/WAI/WCAG21/quickref/)
- [Conventional Commits](https://www.conventionalcommits.org)