# Contributing to SiloMusic Portal

We welcome contributions to improve the developer portal client application.

## Development Workflow

1. Fork and clone the repository.
2. Create a feature branch: `git checkout -b feature/your-feature-name`.
3. Set up environment configurations as described in [ENVIRONMENT.md](ENVIRONMENT.md).
4. Run development server: `pnpm dev`.

## Code Guidelines

* **TypeScript**: Enforce strict typing. Do not use `any` unless absolutely necessary (assert as `any` only for mock fallbacks).
* **Styling**: Use Tailwind CSS 4 utility classes. Avoid inline style elements.
* **Semantic Components**: Declare reusable UI blocks inside the `components/` directory. Declare layouts inside `layouts/`.

## Pre-Commit Checklist

Before pushing changes or opening a pull request, verify that all validation audits pass:
```bash
# Run the linter audit checks
pnpm lint

# Run the TypeScript compiler check
npx tsc --noEmit

# Test production compilation
pnpm build
```
Verify that there are no compile warnings or errors before committing code.
