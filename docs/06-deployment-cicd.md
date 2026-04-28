# Deployment & CI/CD Documentation

## Overview

This document describes the continuous integration and continuous deployment setup for Heph UI.

---

## CI/CD Architecture

### Pipeline Overview

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Commit    │────▶│    Build    │────▶│    Test     │────▶│   Deploy    │
└─────────────┘     └─────────────┘     └─────────────┘     └─────────────┘
      │                   │                   │                   │
      │                   │                   │                   │
  GitHub Push       TypeScript          Vitest +            npm +
                   Build             Playwright         GitHub Releases
```

### Build Stages

1. **Lint** - Code quality checks
2. **Typecheck** - TypeScript compilation
3. **Test** - Unit and E2E tests
4. **Build** - Package compilation
5. **Publish** - npm publication
6. **Release** - GitHub release creation

---

## GitHub Actions

### Main Workflow

Create `.github/workflows/ci.yml`:

```yaml
name: CI

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]

concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true

jobs:
  lint:
    name: Lint
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: pnpm/action-setup@v2
        with:
          version: 9

      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'pnpm'

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Lint
        run: pnpm lint

  typecheck:
    name: Typecheck
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: pnpm/action-setup@v2
        with:
          version: 9

      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'pnpm'

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Typecheck
        run: pnpm typecheck

  test:
    name: Test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: pnpm/action-setup@v2
        with:
          version: 9

      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'pnpm'

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Test
        run: pnpm test --coverage

      - name: Upload coverage
        uses: codecov/codecov-action@v3
        with:
          files: ./coverage/lcov.info
          flags: unittests

  test-e2e:
    name: E2E Test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: pnpm/action-setup@v2
        with:
          version: 9

      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'pnpm'

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Install Playwright browsers
        run: pnpm playwright install --with-deps

      - name: E2E Test
        run: pnpm test:e2e

  build:
    name: Build
    runs-on: ubuntu-latest
    needs: [lint, typecheck, test]
    if: github.ref == 'refs/heads/main' || github.ref == 'refs/heads/develop'
    steps:
      - uses: actions/checkout@v4

      - uses: pnpm/action-setup@v2
        with:
          version: 9

      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'pnpm'

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Build packages
        run: pnpm build

      - name: Upload build artifacts
        uses: actions/upload-artifact@v4
        with:
          name: build
          path: packages/*/dist
          retention-days: 7
```

### Publish Workflow

Create `.github/workflows/publish.yml`:

```yaml
name: Publish

on:
  push:
    tags:
      - 'v*'

jobs:
  publish:
    name: Publish to npm
    runs-on: ubuntu-latest
    needs: [build]
    steps:
      - uses: actions/checkout@v4

      - uses: pnpm/action-setup@v2
        with:
          version: 9

      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'pnpm'
          registry-url: 'https://registry.npmjs.org'

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Build packages
        run: pnpm build

      - name: Publish packages
        run: |
          for pkg in packages/*/; do
            cd "$pkg"
            if [ -f "package.json" ]; then
              pnpm publish --no-git-checks --access public
            fi
            cd ../..
          done
        env:
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}

  release:
    name: Create GitHub Release
    runs-on: ubuntu-latest
    needs: [publish]
    steps:
      - uses: actions/checkout@v4

      - name: Download build artifacts
        uses: actions/download-artifact@v4
        with:
          name: build

      - name: Release
        uses: actions/create-release@v1
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
        with:
          tag_name: ${{ github.ref_name }}
          release_name: Heph UI ${{ github.ref_name }}
          draft: false
          prerelease: false
```

### Storybook Deployment

Create `.github/workflows/storybook.yml`:

```yaml
name: Deploy Storybook

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: pnpm/action-setup@v2
        with:
          version: 9

      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'pnpm'

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Build Storybook
        run: pnpm build-storybook

      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./storybook-static
```

---

## Deployment

### Docker Deployment

#### Dockerfile

```dockerfile
# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

COPY package.json pnpm-lock.yaml ./
RUN corepack enable && corepack prepare pnpm@9.0.0 --activate
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm build

# Production stage
FROM node:20-alpine

WORKDIR /app

COPY package.json pnpm-lock.yaml ./
RUN corepack enable && corepack prepare pnpm@9.0.0 --activate
RUN pnpm install --frozen-lockfile --prod

COPY --from=builder /app/packages/*/dist ./packages

USER node

CMD ["node", "server.js"]
```

#### Docker Compose

```yaml
version: '3.9'

services:
  app:
    build:
      context: .
      dockerfile: .docker/Dockerfile
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - PORT=3000
    restart: unless-stopped

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
    depends_on:
      - app
    restart: unless-stopped
```

#### nginx.conf

```nginx
events {
  worker_connections 1024;
}

http {
  upstream app {
    server app:3000;
  }

  server {
    listen 80;
    server_name localhost;

    location / {
      proxy_pass http://app;
      proxy_http_version 1.1;
      proxy_set_header Upgrade $http_upgrade;
      proxy_set_header Connection 'upgrade';
      proxy_set_header Host $host;
      proxy_cache_bypass $http_upgrade;
    }

    location /storybook {
      proxy_pass http://app;
      proxy_redirect / /storybook/;
    }
  }
}
```

---

## npm Publishing

### Publishing Configuration

Update `package.json` for each package:

```json
{
  "name": "@heph/ui",
  "version": "0.1.0",
  "publishConfig": {
    "access": "public",
    "registry": "https://npmjs.org"
  },
  "files": [
    "dist"
  ]
}
```

### Access Control

- **Public packages**: Available to all npm users
- **Scoped packages**: Use `@heph/*` prefix

### Release Process

```bash
# 1. Update version
pnpm version patch  # or minor, major

# 2. Create tag
git tag v0.1.0
git push origin v0.1.0

# 3. CI will publish to npm
```

### CI Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NPM_TOKEN` | npm.js authentication token | Yes |
| `GITHUB_TOKEN` | GitHub authentication token | Yes (for releases) |

---

## Storybook Deployment

### Build Storybook

```bash
# Build Storybook
pnpm build-storybook

# Output to ./storybook-static
```

### Deploy Options

1. **GitHub Pages** (using actions-gh-pages)
2. **Netlify** (automatic)
3. **Vercel** (automatic)
4. **Self-hosted** (nginx/Apache)

### Netlify Configuration

```toml
[build]
  command = "pnpm build-storybook"
  publish = "storybook-static"

[build.environment]
  NODE_VERSION = "20"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

## Monitoring

### Health Checks

```yaml
# docker-compose.yml addition
services:
  app:
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/health"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 40s
```

### Logging

```typescript
// server.ts
import pino from 'pino';

const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: Date.now() });
});
```

---

## Security

### CodeQL

```yaml
# .github/workflows/codeql.yml
name: CodeQL

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  codeql:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Initialize CodeQL
        uses: github/codeql-action/init@v3
        with:
          languages: typescript
        
      - name: Perform CodeQL
        uses: github/codeql-action/analyze@v3
```

### Dependency Scanning

```yaml
# .github/workflows/dependency.yml
name: Dependencies

on:
  push:
    branches: [main]
  schedule:
    - cron: weekly

jobs:
  security:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - uses: pnpm/action-setup@v2
        with:
          version: 9
      
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          
      - name: Install
        run: pnpm install --frozen-lockfile
      
      - name: Audit
        run: pnpm audit
      
      - name: Outdated
        run: pnpm outdated
```

---

## Caching

### pnpm Cache

```yaml
- uses: actions/setup-node@v4
  with:
    node-version: 20
    cache: 'pnpm'
```

### Build Cache

```yaml
- uses: actions/cache@v3
  with:
    path: |
      ~/.pnpm-store
      **/node_modules
    key: ${{ runner.os }}-pnpm-${{ hashFiles('**/pnpm-lock.yaml') }}
    restore-keys: |
      ${{ runner.os }}-pnpm-
```

---

## Notifications

### Slack Notifications

```yaml
- name: Notify on failure
  if: failure()
  uses: 8398a7/action-slack@v3
  with:
    status: failure
    fields: repo,message,commit,author
  env:
    SLACK_WEBHOOK_URL: ${{ secrets.SLACK_WEBHOOK_URL }}
```

---

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `NODE_ENV` | Environment | production |
| `PORT` | Server port | 3000 |
| `LOG_LEVEL` | Logging level | info |
| `ANALYTICS_ID` | Analytics ID | UA-XXXX |

---

## Backup & Recovery

### Backup Strategy

1. **GitHub** - All code in Git
2. **npm** - All packages published
3. **Docker Hub** - Docker images

### Recovery Steps

```bash
# 1. Clone repository
git clone https://github.com/heph-ui/heph.git

# 2. Install dependencies
pnpm install

# 3. Rebuild
pnpm build

# 4. Run tests
pnpm test
```

---

## Performance

### Build Optimization

- Enable Turborepo caching
- Use pnpm symlinks
- Parallel builds with turbo
- Selective testing with changesets

### Caching Dependencies

```json
// turbo.json
{
  "pipeline": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**"],
      "cache": true
    }
  }
}
```