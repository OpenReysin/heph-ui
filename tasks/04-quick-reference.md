# Heph UI - Quick Reference

> Last updated: April 28, 2026

---

## Project Status

| Item | Status |
|-----|--------|
| Monorepo | ✅ Ready |
| Build | ⚠️ Works with warnings |
| Core Components | 3/50 |
| Packages | 4 |

---

## Available Scripts

```bash
# Install dependencies
pnpm install

# Build all packages
pnpm build

# Build specific package
pnpm --filter @heph/ui build

# Start dev server (not configured yet)
pnpm dev
```

---

## Installed Packages

| Package | Version | Status |
|---------|---------|--------|
| @heph/ui | 0.1.0 | ✅ Built |
| @heph/tokens | 0.1.0 | ✅ Built |
| @heph/react | 0.1.0 | ✅ Built |
| @heph/vue | 0.1.0 | ✅ Built |

---

## Current Components

### ✅ Working

- `<heph-button>` - Button component with variants
- `<heph-input>` - Input field with validation
- `<heph-card>` - Card container

### Usage

**Web Components (Vanilla)**:
```html
<script type="module">
  import '@heph/ui';
</script>

<heph-button variant="primary" size="md">
  Click me
</heph-button>

<heph-input 
  label="Email" 
  type="email"
  placeholder="Enter email"
></heph-input>
```

**React**:
```tsx
import { HephButton, HephInput } from '@heph/react';

function App() {
  return (
    <>
      <HephButton variant="primary">Click me</HephButton>
      <HephInput label="Email" placeholder="Enter email" />
    </>
  );
}
```

**Vue**:
```vue
<script setup>
import { HephButton, HephInput } from '@heph/vue';
</script>

<template>
  <HephButton variant="primary">Click me</HephButton>
  <HephInput label="Email" placeholder="Enter email" />
</template>
```

---

## Known Issues

| Issue | Severity | Status |
|-------|----------|--------|
| TS barrel export errors | Low | Not fixed |
| No Storybook | Medium | Pending |
| No tests | Medium | Pending |
| No docs site | Medium | Pending |

---

## Next Steps

1. **Add more components** - Target: 20 for v0.1.0
2. **Fix TS errors** - Clean up barrel files
3. **Set up Storybook** - Component documentation
4. **Add tests** - Test infrastructure

---

## File Locations

| Item | Path |
|------|------|
| Core UI | `packages/ui/src/` |
| Tokens | `packages/tokens/src/` |
| React | `packages/react/src/` |
| Vue | `packages/vue/src/` |
| Docs | `docs/` |
| Tasks | `tasks/` |

---

## Resources

- [Roadmap](01-roadmap.md)
- [TODO](02-todo.md)
- [Components](03-components.md)
- [Product Requirements](../docs/01-product-requirement.md)
- [Architecture](../docs/03-architecture.md)