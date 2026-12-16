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

## Developer resources

The site has separate static HTML entrypoints for home, docs, playground, benchmarks, Antigravity, examples, roadmap and changelog. Each contains an indexable summary and navigation before JavaScript; the client replaces the summary on mount. This is not full-page SSR or hydration.

`pnpm generate:site` generates the compiler playground artifacts using the pinned Node-only compiler, creates a deterministic PNG social card, and generates a sitemap with `@zaakiyjs/seo`. The playground renders three trusted TSX fixtures with actual native ZaakiyJS components. It displays optimized IR, emitted code, diagnostics, manifest, standalone emitted gzip bytes and a scoped MutationObserver count. It does not evaluate arbitrary visitor input or ship the compiler into the browser.

The dark/light choice is applied before mounting and persisted locally. Benchmark values are historical fixtures, not fresh measurements.

Native Router and general SSR/hydration integration require compatible certified tarballs not present in this repository. Do not silently replace the pinned runtime or represent the static fallback as hydration. Full arbitrary-source playground, downloadable project bundles, per-release documentation snapshots, font self-hosting, and new performance certification are later work.

The documentation includes title and optional full-content chapter search, source-baseline labeling, copyable snippets and migration/troubleshooting guidance. This is one beta source guide, not a multi-release documentation archive. The homepage also includes a live signal counter.

## Developer documentation

The website guide now includes 30 chapters, including a multi-file catalog tutorial, native TSX component contracts, routing and layout choices, MVVM, API and form workflows, design, assets, rendering, SEO, security, privacy, browser compatibility, deployment and optional AI tools. Package links are pinned to framework source revision ef3d46357114d3f038a2e46165a31313d2ad283b. Code examples are source-reviewed, not separately certified builds; package availability and optional integration gates remain explicit.

Additional recipes cover a runnable local read-only Node catalog endpoint, Vite development proxy, validated data repository, asynchronous native page, template plans, lazy route adapters and consent-gated telemetry. Production write endpoints, identity, persistence and payment infrastructure remain application responsibilities.

The handbook is maintained as semantic HTML in docs/index.html. Code examples are escaped inert text, not JavaScript imports; ZaakiyJS mounts the navigation/footer and owns search/copy listeners. This avoids shipping 30 chapters as executable DOM construction code and preserves the compiler server-only import guard.

The homepage's seven informational sections are delivered as static HTML. Interactive navigation, hero, compiler pipeline, developer demo and footer are compiled ZaakiyJS components mounted into independent owners. This preserves the native framework demonstrations while avoiding executable code for immutable content; it is not full SSR or hydration.

### Content width and reading layout

The shared site shell is centered at a maximum outer width of 1240px, with fluid gutters. Documentation limits its reading column to 800px and prose to 72ch, with a scrollable sticky desktop chapter sidebar and bounded mobile chapter list. Responsive smoke tests cover wide displays up to 2560px. Backgrounds can span the viewport; content is constrained.

The documentation, playground and Antigravity installation panels use shared macOS-style editor chrome and GitHub Dark syntax colors. Documentation is highlighted lazily using safe DOM text nodes, with the original static source retained for exact copying and search. No new runtime dependency or code execution is introduced.

### Responsive typography and visual rhythm

Use rem-based fluid type tokens, a 16–18px body scale at default browser settings, 17–20px lead text, a bounded 34–56px hero scale (32px minimum on narrow phones), and 14–15px editor text. Content cards reflow to fewer columns rather than shrinking type. Shared section/grid/card spacing scales with viewport size. The navbar remains full width and the content and handbook retain their existing width caps. Browser checks verify minimum text size, line-height, bounded scaling, code readability, and overflow at 320–2560px. These are automated checks, not a comprehensive accessibility or visual audit.
