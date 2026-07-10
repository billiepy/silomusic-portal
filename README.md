# SiloMusic Developer Portal

Official client developer portal and API access console for the **SiloMusic Audio Engine and Catalogue API**.

This repository contains only the Next.js React frontend application, designed to integrate with the production-ready SiloMusic API backend.

## Tech Stack

* **Core**: Next.js 16 (App Router), React 19, TypeScript
* **Styling**: Tailwind CSS 4, Tailwind post-css configs
* **Data Fetching**: `@tanstack/react-query` (React Query)
* **Form Validation**: `react-hook-form` + `zod`
* **Icons**: `lucide-react`
* **Animations**: `framer-motion`
* **Build tool**: `pnpm`

## Key Capabilities

* **Interactive Sandbox API Playground**: Live REST endpoints queries execution containing latency computations and mock adapters.
* **API Credentials Lifecycle**: Key generation, reveal/hide secret tokens, permanent deletion, and quota checks.
* **Localization Settings**: Customize preferred timezone, system languages, default documentation wrappers, and manage active browser login sessions.
* **Telemetry Monitoring Abstraction**: Edge-ready wrapper prepped to attach Sentry, PostHog, and Google Analytics.
* **Edge Optimized**: Lightweight builds with zero Node server requirements, fully compatible with **Cloudflare Pages (Free)**.

## Getting Started

### Installation
```bash
# Install dependencies
pnpm install
```

### Development Server
```bash
pnpm dev
```
Open [http://localhost:3000](http://localhost:3000) to view the portal.

### Code Quality Audits
```bash
# Run ESLint validation checks
pnpm lint

# Run TypeScript compile validation
npx tsc --noEmit
```

### Production Bundling
```bash
pnpm build
```

## Documentation Indices

* [Cloudflare Pages Deployment Configs](CLOUDFLARE.md)
* [Production Deployment Walkthrough](DEPLOYMENT.md)
* [Environment Configuration Index](ENVIRONMENT.md)
* [Contributing Rules](CONTRIBUTING.md)
