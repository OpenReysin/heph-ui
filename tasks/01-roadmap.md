# Heph UI - Project Roadmap

> Last updated: April 28, 2026

---

## Project Status

| Phase | Status | Progress |
|-------|--------|---------|
| Foundation | 🟡 In Progress | 20% |
| Expansion | ⚪ Planned | 0% |
| Ecosystem | ⚪ Planned | 0% |
| Enterprise | ⚪ Planned | 0% |

---

## Current Progress (Foundation Phase)

### Completed

- [x] Monorepo setup with Turborepo
- [x] pnpm workspace configuration
- [x] Docker development environment
- [x] Core UI package structure
- [x] Design tokens package
- [x] React wrapper package
- [x] Vue wrapper package
- [x] Basic build configuration
- [x] Core components:
  - [x] `heph-button`
  - [x] `heph-input`
  - [x] `heph-card`

### In Progress

- [x] Fix component exports (TS errors in barrel files)
- [x] Configure Storybook
- [x] Add more core components (20+ components)
- [x] Set up Vitest testing
- [x] Create modal component
- [x] Create table component with sorting, pagination, selection
- [x] Create tooltip component
- [x] Add dark theme tokens
- [x] Set up CI/CD with GitHub Actions
- [ ] Document site setup
- [x] TypeScript configuration

### Pending / Next Steps

#### High Priority

1. **Fix TS build errors**
   - Barrel index files have "Cannot find name" errors
   - Need to fix exports in component index files
   - Add proper TypeScript declarations

2. **Add core components (Phase 1)**
   - [x] `heph-select`
   - [x] `heph-checkbox`
   - [x] `heph-radio-group`
   - [x] `heph-toggle` / `heph-switch`
   - [x] `heph-textarea`
   - [x] `heph-badge`
   - [x] `heph-avatar`
   - [x] `heph-alert`
   - [x] `heph-modal` / `heph-dialog`
   - [x] `heph-tabs`
   - [x] `heph-menu`
   - [x] `heph-table`
   - [x] `heph-toast`
   - [x] `heph-spinner`
   - [x] `heph-progress`
   - [x] `heph-skeleton`
   - [x] `heph-tooltip`

3. **Set up Storybook**
   - [x] Add Storybook to monorepo
   - [x] Configure for Web Components
   - [x] Add a11y addon
   - [x] Create stories for components

4. **Documentation site**
   - [ ] Set up docs app
   - [ ] Add VitePress or similar
   - [ ] Create component docs

#### Medium Priority

5. **Testing setup**
   - [x] Add Vitest configuration
   - [x] Add Playwright for E2E
   - [x] Create test utilities
   - [x] Add accessibility testing

6. **Angular wrapper**
   - [ ] Set up Angular package
   - [ ] Create component wrappers

7. **More themes**
   - [ ] Add dark theme
   - [ ] Add enterprise theme
   - [ ] Add modern theme

#### Low Priority

8. **CI/CD**
   - [x] GitHub Actions workflow
   - [x] npm publish script
   - [ ] Release automation

9. **Advanced components**
   - [ ] `heph-data-grid`
   - [ ] `heph-date-picker`
   - [ ] `heph-file-upload`

---

## Project Structure

```
heph/
├── packages/
│   ├── ui/           # Core Web Components (Lit.js)
│   │   └── src/components/
│   │       ├── button/
│   │       ├── input/
│   │       └── card/
│   ├── tokens/       # Design tokens
│   ├── react/        # React wrapper
│   └── vue/          # Vue wrapper
├── apps/
│   ├── docs/         # Documentation site (planned)
│   └── demo/         # Demo playground (planned)
├── .docker/
├── tools/
├── docs/             # Project documentation
├── tasks/            # This file
└── turbo.json
```

---

## Technology Stack

| Category | Technology |
|----------|------------|
| Core | Lit.js 3.x |
| Language | TypeScript 5.x |
| Build | Vite 5.x |
| Monorepo | Turborepo |
| Package Manager | pnpm 9.x |
| Testing | Vitest (planned), Playwright (planned) |
| Docs | VitePress (planned) |

---

## Quick Start

```bash
# Install dependencies
pnpm install

# Build all packages
pnpm build

# Start development
pnpm dev

# Run tests (not yet configured)
pnpm test
```

---

## Notes for Contributors

1. **Building** - Run `pnpm build` after making changes
2. **Adding components** - Follow the pattern in `packages/ui/src/components/`
3. **Testing** - Wait for test infrastructure setup
4. **Documentation** - Add docs after component implementation

---

## Milestones

### v0.1.0 - Alpha (Current)
- [ ] Fix TypeScript errors in components
- [ ] Add 20 core components
- [ ] Set up Storybook
- [ ] Basic documentation

### v0.2.0 - Beta
- [ ] Add more themes
- [ ] Add React + Vue wrappers
- [ ] Add Angular wrapper
- [ ] Set up testing

### v0.3.0 - RC
- [ ] 35+ components
- [ ] Full accessibility
- [ ] Documentation site

### v1.0.0 - Stable
- [ ] 50+ components
- [ ] Production ready
- [ ] Full support

---

## Open Questions

- [ ] Should we add Svelte wrapper?
- [ ] Which bundler for distribution? (ESM only or dual)
- [ ] Storybook hosting? (Netlify, Vercel, GitHub Pages)
- [ ] Theme customization approach?

---

## References

- [Product Requirement Doc](../docs/01-product-requirement.md)
- [Technology Stack](../docs/02-technology.md)
- [Architecture](../docs/03-architecture.md)
- [Component Library](../docs/04-component-library.md)
- [Contributing Guide](../docs/05-contribution.md)