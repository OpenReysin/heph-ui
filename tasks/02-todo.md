# Heph UI - Current Tasks

> Last updated: April 28, 2026

## Status Overview

| Metric            | Value                     |
|-------------------|---------------------------|
| Components Built  | 15                        |
| Target Components | 50+                       |
| Packages          | 5/5                       |
| Bundle Size       | 58.32 KB (gzip: 9.06 KB) |
| Build Status      | ✅ Working (with warnings) |

---

## TODO List (Priority Order)

### 🔴 High Priority

#### 1. Fix TypeScript Build Errors
**Location**: `packages/ui/src/components/*/index.ts`

**Problem**: 
- `Cannot find name 'HephButton'`
- `Cannot find name 'HephInput'`
- `Cannot find name 'HephCard'`

**Solution**:
```typescript
// Fix index.ts files to properly re-export
export { HephButton } from './button.js';
// Instead of trying to export and re-export
```

**Status**: ⏳ Not Started

#### 2. Add Core Components (Target: 20 for v0.1.0)
| Component | Status | Priority |
|-----------|--------|----------|
| heph-button | ✅ Done | - |
| heph-input | ✅ Done | - |
| heph-card | ✅ Done | - |
| heph-select | ✅ Done | High |
| heph-checkbox | ✅ Done | High |
| heph-badge | ✅ Done | High |
| heph-alert | ✅ Done | High |
| heph-spinner | ✅ Done | Medium |
| heph-switch | ✅ Done | Medium |
| heph-textarea | ✅ Done | Medium |
| heph-progress | ✅ Done | Medium |
| heph-skeleton | ✅ Done | Medium |
| heph-divider | ✅ Done | Medium |
| heph-avatar | ✅ Done | Medium |
| heph-radio-group | ✅ Done | Medium |
| heph-modal | ✅ Done | High |
| heph-table | ✅ Done | High |
| heph-tooltip | ✅ Done | Medium |

**How to add a new component**:
```bash
# 1. Create component directory
mkdir -p packages/ui/src/components/select

# 2. Create component file (select.ts)
# 3. Create index.ts for exports
# 4. Add to main index.ts
```

### 🟡 Medium Priority

#### 3. Set Up Storybook
**Status**: ✅ Done

**Tasks**:
- [x] Install Storybook: `pnpm add -Dw @storybook/web-components`
- [x] Configure `.storybook/main.ts`
- [x] Create stories for each component (18 components)
- [x] Add accessibility addon

#### 4. Add Tests
**Status**: ✅ Done

**Tasks**:
- [x] Configure Vitest
- [x] Add Playwright (for browser testing)
- [x] Create test utilities
- [x] Add component tests

#### 5. Add Angular Wrapper
**Status**: ⏳ Todo

**Tasks**:
- [ ] Create `packages/angular/`
- [ ] Set up Angular module
- [ ] Create component wrappers

---

## Completed Tasks

### ✅ Foundation (v0.1.0)

| Task | Date |
|------|------|
| Initialize Turborepo monorepo | 2026-04-28 |
| Set up pnpm workspace | 2026-04-28 |
| Create Docker config | 2026-04-28 |
| Build @heph/ui package | 2026-04-28 |
| Build @heph/tokens package | 2026-04-28 |
| Build @heph/react package | 2026-04-28 |
| Build @heph/vue package | 2026-04-28 |
| Create button component | 2026-04-28 |
| Create input component | 2026-04-28 |
| Create card component | 2026-04-28 |
| Create select component | 2026-04-28 |
| Create checkbox component | 2026-04-28 |
| Create badge component | 2026-04-28 |
| Create alert component | 2026-04-28 |
| Create spinner component | 2026-04-28 |
| Create switch component | 2026-04-28 |
| Create modal component | 2026-04-28 |
| Set up Vitest testing | 2026-04-28 |
| Create component stories (18 components) | 2026-04-28 |
| Fix TypeScript build errors | 2026-04-28 |
| Set up Storybook | 2026-04-28 |
| Create Button stories | 2026-04-28 |

---

## Next Actions

### Immediate Next Step

1. **Fix TypeScript errors in barrel files**
   ```typescript
   // packages/ui/src/components/button/index.ts
   // Change from:
   export { HephButton } from './button.js';
   export default HephButton;
   
   // To just re-export without default:
   export { HephButton } from './button.js';
   ```

2. **Add next 5 components**
   - `heph-select`
   - `heph-checkbox`
   - `heph-radio-group`
   - `heph-badge`
   - `heph-alert`

### Following Steps

3. **Configure Storybook**
4. **Add tests**
5. **Create documentation**

---

## Notes

- All new components should follow existing pattern in `/packages/ui/src/components/`
- Use Lit.js decorators (`@customElement`, `@property`, `@state`)
- Include CSS variables for customization
- Add ARIA attributes for accessibility
- Create both TS types and proper exports
- Update this file as progress is made

---

## Quick Commands

```bash
# Build all packages
pnpm build

# Build specific package
pnpm --filter @heph/ui build

# Add new component (manual)
mkdir -p packages/ui/src/components/[name]
# Then create [name].ts and index.ts
```