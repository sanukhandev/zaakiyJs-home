# ZaakiyJS official homepage

A reference application built with ZaakiyJS, TypeScript, the ZaakiyJS Vite plugin, native signals, styles and motion.

## Local development

Use Node 22 and pnpm 10.20.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm typecheck
pnpm build
pnpm preview
node tests/bundle-budget.mjs
```

The committed tarballs are pre-release framework dependencies. Do not replace them with public registry versions until the exact versions have been verified and the lockfile regenerated. This repository does not publish framework packages.

## Quality gates

GitHub Actions builds the locked dependencies, checks types, measures aggregate compressed JS/CSS, and exercises the production output in Chromium, Firefox and WebKit. The initial aggregate budgets are 50 KiB JS and 15 KiB CSS. The browser suite checks basic navigation, live reactivity, responsive overflow, uncaught errors and critical axe accessibility violations. Other axe results are reported, not waived as proof of WCAG conformance.

The existing `PLUGIN_ACCEPTANCE_REPORT.md` is historical local evidence, not a CI or real-user performance result. LCP, INP, full keyboard and screen-reader testing, accessibility certification, and per-route budgets remain follow-up gates.

## Release

Review and merge only after build and browser checks pass. No npm publication or production deployment is triggered by these quality gates.
