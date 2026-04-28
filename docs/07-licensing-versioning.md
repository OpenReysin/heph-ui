# Licensing & Versioning

## Overview

This document outlines the licensing model, versioning strategy, and commercial extension policies for Heph UI.

---

## License

### MIT License

Heph UI is licensed under the MIT License:

```
MIT License

Copyright (c) 2024 Heph UI

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### What You Can Do

- Use the library in commercial products
- Modify the components
- Distribute the library
- Use privately
- Sublicense

### Obligations

- Include the MIT license in your product
- Include the copyright notice

### What You Cannot Do

- Use the Heph UI name to promote your product
- Hold the authors liable for damages

---

## Versioning Strategy

### Semantic Versioning

We follow SemVer (Semantic Versioning):

```
MAJOR.MINOR.PATCH

MAJOR - Breaking changes
MINOR - New features (backward compatible)
PATCH - Bug fixes (backward compatible)
```

### Version Numbers

| Version | Type | Changes |
|---------|------|---------|
| 0.1.0 | Initial | Alpha development |
| 0.2.0 | Minor | New components |
| 1.0.0 | Major | First stable release |
| 1.1.0 | Minor | New features |
| 1.1.1 | Patch | Bug fixes |
| 2.0.0 | Major | Breaking changes |

### Deprecation Policy

```typescript
@property({ type: String, reflect: true })
@deprecated('Use "variant" instead')
appearance: 'primary' | 'secondary' | 'ghost' = 'primary';
```

### Breaking Changes

Breaking changes include:
- Component property rename or removal
- Event name change
- CSS variable rename
- Behavior change
- API signature change

---

## Release Schedule

### Frequency

| Release Type | Frequency | Example |
|-------------|-----------|---------|
| Patch | As needed | v0.1.1 |
| Minor | Monthly | v0.2.0 |
| Major | Yearly | v1.0.0 |

### Timeline

```
v0.1.0 ───── v0.2.0 ───── v0.3.0 ───── v1.0.0
   │             │             │            │
   │             │             │            │
Feb 15        Mar 15        Apr 15         Jun 15
(launch)      (features)    (features)    (stable)
```

### Support

| Version | Status | Support |
|---------|--------|---------|
| 0.1.x | Active | 6 months |
| 0.2.x | Active | 6 months |
| 1.0.x | LTS | 12 months |

---

## Changesets

### Using Changesets

Changesets automate version management:

```bash
# Install changesets
pnpm add -Dw @changesets/cli
pnpm changeset init

# Create a changeset
pnpm changeset add

# Version and publish
pnpm changeset version
pnpm build
pnpm publish
```

### Changeset Format

```json
{
  "summary": "Add new button component",
  "bumpTypes": {
    "@heph/ui": "minor"
  }
}
```

---

## Package Structure

### @heph/ui (Core)

| Version | Bundle Size | Features |
|---------|-----------|----------|
| 0.1.0 | ~15KB | 20 components |
| 0.2.0 | ~25KB | 35 components |
| 0.3.0 | ~35KB | 45 components |

### @heph/react

```bash
pnpm add @heph/react
```

| Version | Dependencies | React Version |
|---------|-------------|--------------|
| 0.1.0 | @heph/ui | 16.8+ |

### @heph/vue

```bash
pnpm add @heph/vue
```

| Version | Dependencies | Vue Version |
|---------|-------------|--------------|
| 0.1.0 | @heph/ui | 2.7+ / 3.x |

### @heph/tokens

```bash
pnpm add @heph/tokens
```

---

## Commercial Extensions

### Enterprise License

For enterprise use beyond the MIT license:

| Feature | MIT | Enterprise |
|---------|-----|------------|
| Basic components | ✓ | ✓ |
| Advanced components | ✓ | ✓ |
| React wrapper | ✓ | ✓ |
| Vue wrapper | - | ✓ |
| Angular wrapper | - | ✓ |
| Priority support | - | ✓ |
| Custom themes | - | ✓ |
| Figma kit | - | ✓ |
| Training | - | ✓ |
| SLA | - | ✓ |

### Pricing

| Tier | Price | Features |
|------|-------|----------|
| Community | Free | MIT license |
| Pro | $499/year | React wrapper, support |
| Enterprise | Custom | All wrappers, SLA |

### Enterprise Support

- **Response time**: 24 hours (Pro), 4 hours (Enterprise)
- **Phone support**: - | ✓
- **Custom development**: - | ✓
- **On-premise**: - | ✓

---

## Trademark Policy

### Heph UI Name

"Heph UI" is a registered trademark.

### Usage

You can:
- Say "Built with Heph UI"
- Use Heph UI in open source projects

You cannot:
- Use "Heph UI" as your product name
- Use our logo without permission
- Claim association with Heph UI

---

## Third-Party Licenses

### Dependencies

| Dependency | License | Usage |
|------------|---------|-------|
| lit | BSD-3-Clause | Web Components |
| typescript | Apache-2.0 | TypeScript |
| vitest | MIT | Testing |
| storybook | MIT | Documentation |

### Full Dependency List

See `THIRD_PARTY.md` for complete list.

---

## Attribution

### Required Attribution

When using Heph UI, please include:

```html
<div>
  Built with <a href="https://heph.dev">Heph UI</a>
</div>
```

---

## Future Considerations

###考虑

- AGPL license option for SaaS
- Contributor License Agreement (CLA)
- Open Core Model

---

## Contact

- **License**: license@heph.dev
- **Sales**: sales@heph.dev
- **Support**: support@heph.dev

---

## Appendix

### Badge Generation

```markdown
[![Heph UI](https://img.shields.io/badge/Built%20with-Heph%20UI-blue)](https://heph.dev)
```

### Links

- [GitHub](https://github.com/heph-ui/heph)
- [npm](https://npmjs.com/package/@heph/ui)
- [Website](https://heph.dev)
- [License](https://github.com/heph-ui/heph/blob/main/LICENSE)

---

## FAQ

### Can I use Heph UI in a commercial product?

Yes, under the MIT license.

### Do I need to credit Heph UI?

Yes, we appreciate attribution but it's not required.

### Can I modify the components?

Yes, you can modify and redistribute.

### Is there an enterprise license?

Yes, see Commercial Extensions.

### What happens if the project is discontinued?

The MIT license means you can continue to use the last version.