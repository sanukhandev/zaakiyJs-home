import { GUIDE_HTML, GUIDE_APP, GUIDE_MAIN, GUIDE_CSS, GUIDE_PROPS, GUIDE_LIFECYCLE, GUIDE_STORE, GUIDE_MULTIPAGE, GUIDE_UI, GUIDE_IMAGE, GUIDE_CONSENT, GUIDE_COMPAT, GUIDE_COMPILER, GUIDE_DEPLOY, GUIDE_BACKEND, GUIDE_VITEPROXY, GUIDE_REPOSITORY, GUIDE_CATALOG, GUIDE_TEMPLATE, GUIDE_LAZY, GUIDE_ANALYTICS, GUIDE_ADS } from "../data/website-guide";
import { onMount } from "@zaakiyjs/core";
import { signal } from "@zaakiyjs/signals";
import {
  DOC_BRAND_THEME_SNIPPET,
  DOC_CLI_GEN_SNIPPET,
  DOC_FORMS_SNIPPET,
  DOC_HTTP_ASYNC_SNIPPET,
  DOC_MOTION_SNIPPET,
  DOC_NPM_INSTALL_SNIPPET,
  DOC_PROXY_AUTH_SNIPPET,
  DOC_ROUTER_SNIPPET,
  DOC_SEO_SNIPPET,
  DOC_SIGNALS_SNIPPET,
  DOC_TSCONFIG_VITE_SNIPPET,
  DOC_WORKSPACE_SNIPPET
} from "../data/docs-snippets";
import { CodeCanvas } from "./CodeCanvas";
import { IconArrowLeft, IconBook, IconBug } from "./Icons";

export interface DocsPageProps {
  readonly onBackHome: () => void;
}

function matchesChapter(title: string, query: string, body: string): boolean {
  return (title + " " + body).toLowerCase().includes(query.trim().toLowerCase());
}

export function DocsPage(props: DocsPageProps) {
  const chapterQuery = signal("");
  const searchBody = signal(false);
  const chapterIndex = signal<Readonly<Record<string, string>>>({});
  onMount(() => {
    const index: Record<string, string> = {};
    document.querySelectorAll<HTMLElement>(".zk-doc-section[id]").forEach(section => {
      index[section.id] = section.textContent ?? "";
    });
    chapterIndex.value = index;
  });
  const filterChapters = (event: InputEvent) => {
    if (event.currentTarget instanceof HTMLInputElement) {
      chapterQuery.value = event.currentTarget.value;
    }
  };
  return (
    <div class="zk-docs-page">
      <div class="zk-container">
        {/* Docs Hero Banner */}
        <div class="zk-docs-header">
          <div class="zk-docs-header-top">
            <div class="zk-docs-header-actions">
              <button
                type="button"
                class="zk-btn zk-btn--secondary zk-btn--nav"
                onClick={props.onBackHome}
              >
                <IconArrowLeft />
                <span>Back to Homepage</span>
              </button>
              <a
                class="zk-btn zk-btn--primary zk-btn--nav"
                href="https://github.com/sanukhandev/zaakiyjs/issues"
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconBug />
                <span>Report an Issue</span>
              </a>
            </div>
            <span class="zk-status-pill">MIT Open Source · 0.1.0-beta.0 source guide</span>
          </div>

          <h1 class="zk-docs-title">
            <span class="zk-brand-hl">ZaakiyJS</span> End-to-End Documentation
          </h1>
          <p class="zk-docs-lead">
            Learn to build a complete responsive website, then extend it with routing, APIs, forms, styling, images, SEO, security, consent and deployment. Start with the guided application tutorial or use the chapter search.
          </p>
        </div>

        <div class="zk-docs-layout">
          {/* Left Sticky Sidebar Navigation */}
          <aside class="zk-docs-sidebar" aria-label="Documentation chapters">
            <nav class="zk-docs-toc">
              <p><a class="zk-btn zk-btn--primary zk-btn--nav" href="#doc-build-website">Start building a website</a></p>
              <p><a href="#doc-backend-lab">Connect a backend API</a></p>
              <span class="zk-docs-toc-label">Complete Guide (30 Chapters)</span>
              <label htmlFor="doc-chapter-filter">Find a chapter</label>
              <input id="doc-chapter-filter" type="search" placeholder="Search documentation" aria-controls="docs-chapter-list" onInput={filterChapters} />
              <button type="button" class="zk-theme-toggle" aria-pressed={searchBody.value} onClick={() => { searchBody.value = !searchBody.value; }}>{searchBody.value ? "Search titles only" : "Include chapter content"}</button>
              <ul id="docs-chapter-list" class="zk-docs-toc-list">
                <li hidden={!matchesChapter("1. Overview", chapterQuery.value, searchBody.value ? chapterIndex.value["doc-overview"] ?? "" : "")}><a href="#doc-overview">1. Overview</a></li>
                <li hidden={!matchesChapter("2. Installation, Config & CLI", chapterQuery.value, searchBody.value ? chapterIndex.value["doc-quickstart"] ?? "" : "")}><a href="#doc-quickstart">2. Installation, Config & CLI</a></li>
                <li hidden={!matchesChapter("3. How It Works: Compiler & IR", chapterQuery.value, searchBody.value ? chapterIndex.value["doc-compiler"] ?? "" : "")}><a href="#doc-compiler">3. How It Works: Compiler & IR</a></li>
                <li hidden={!matchesChapter("4. Signals, Ownership & Stores", chapterQuery.value, searchBody.value ? chapterIndex.value["doc-signals"] ?? "" : "")}><a href="#doc-signals">4. Signals, Ownership & Stores</a></li>
                <li hidden={!matchesChapter("5. SOLID/MVVM & Routing", chapterQuery.value, searchBody.value ? chapterIndex.value["doc-mvvm-router"] ?? "" : "")}><a href="#doc-mvvm-router">5. SOLID/MVVM & Routing</a></li>
                <li hidden={!matchesChapter("6. Forms & Validation", chapterQuery.value, searchBody.value ? chapterIndex.value["doc-forms"] ?? "" : "")}><a href="#doc-forms">6. Forms & Validation</a></li>
                <li hidden={!matchesChapter("7. HTTP & Abortable Async", chapterQuery.value, searchBody.value ? chapterIndex.value["doc-http-async"] ?? "" : "")}><a href="#doc-http-async">7. HTTP & Abortable Async</a></li>
                <li hidden={!matchesChapter("8. Auth, Proxy & Security", chapterQuery.value, searchBody.value ? chapterIndex.value["doc-auth-security"] ?? "" : "")}><a href="#doc-auth-security">8. Auth, Proxy & Security</a></li>
                <li hidden={!matchesChapter("9. Theming, Config & Branding", chapterQuery.value, searchBody.value ? chapterIndex.value["doc-theming-branding"] ?? "" : "")}><a href="#doc-theming-branding">9. Theming, Config & Branding</a></li>
                <li hidden={!matchesChapter("10. Native Motion & A11y", chapterQuery.value, searchBody.value ? chapterIndex.value["doc-motion-a11y"] ?? "" : "")}><a href="#doc-motion-a11y">10. Native Motion & A11y</a></li>
                <li hidden={!matchesChapter("11. SSR, Hydration & SEO", chapterQuery.value, searchBody.value ? chapterIndex.value["doc-ssr-seo"] ?? "" : "")}><a href="#doc-ssr-seo">11. SSR, Hydration & SEO</a></li>
                <li hidden={!matchesChapter("12. Benchmarks, Roadmap & Issues", chapterQuery.value, searchBody.value ? chapterIndex.value["doc-benchmarks"] ?? "" : "")}><a href="#doc-benchmarks">12. Benchmarks, Roadmap & Issues</a></li>
                <li hidden={!matchesChapter("13. Package Ecosystem", chapterQuery.value, searchBody.value ? chapterIndex.value["doc-ecosystem"] ?? "" : "")}><a href="#doc-ecosystem">13. Package Ecosystem</a></li>
                <li hidden={!matchesChapter("14. Migration and troubleshooting", chapterQuery.value, searchBody.value ? chapterIndex.value["doc-migration"] ?? "" : "")}><a href="#doc-migration">14. Migration and troubleshooting</a></li>
                <li hidden={!matchesChapter("15. Build a complete website: guided tutorial", chapterQuery.value, searchBody.value ? chapterIndex.value["doc-build-website"] ?? "" : "")}><a href="#doc-build-website">15. Build a complete website: guided tutorial</a></li>
                <li hidden={!matchesChapter("16. Components, props, events and composition", chapterQuery.value, searchBody.value ? chapterIndex.value["doc-components"] ?? "" : "")}><a href="#doc-components">16. Components, props, events and composition</a></li>
                <li hidden={!matchesChapter("17. Project structure, MVVM and reusable state", chapterQuery.value, searchBody.value ? chapterIndex.value["doc-project-architecture"] ?? "" : "")}><a href="#doc-project-architecture">17. Project structure, MVVM and reusable state</a></li>
                <li hidden={!matchesChapter("18. Navigation, layouts, lazy loading and errors", chapterQuery.value, searchBody.value ? chapterIndex.value["doc-navigation"] ?? "" : "")}><a href="#doc-navigation">18. Navigation, layouts, lazy loading and errors</a></li>
                <li hidden={!matchesChapter("19. Responsive design, UI components and motion", chapterQuery.value, searchBody.value ? chapterIndex.value["doc-design-system"] ?? "" : "")}><a href="#doc-design-system">19. Responsive design, UI components and motion</a></li>
                <li hidden={!matchesChapter("20. Data, APIs, CRUD and accessible forms", chapterQuery.value, searchBody.value ? chapterIndex.value["doc-data-application"] ?? "" : "")}><a href="#doc-data-application">20. Data, APIs, CRUD and accessible forms</a></li>
                <li hidden={!matchesChapter("21. Images, media, assets and performance", chapterQuery.value, searchBody.value ? chapterIndex.value["doc-images"] ?? "" : "")}><a href="#doc-images">21. Images, media, assets and performance</a></li>
                <li hidden={!matchesChapter("22. Rendering modes, SEO and discoverability", chapterQuery.value, searchBody.value ? chapterIndex.value["doc-rendering"] ?? "" : "")}><a href="#doc-rendering">22. Rendering modes, SEO and discoverability</a></li>
                <li hidden={!matchesChapter("23. Authentication, backend integration and security", chapterQuery.value, searchBody.value ? chapterIndex.value["doc-production-security"] ?? "" : "")}><a href="#doc-production-security">23. Authentication, backend integration and security</a></li>
                <li hidden={!matchesChapter("24. Consent, analytics, ads and privacy", chapterQuery.value, searchBody.value ? chapterIndex.value["doc-privacy"] ?? "" : "")}><a href="#doc-privacy">24. Consent, analytics, ads and privacy</a></li>
                <li hidden={!matchesChapter("25. Browser compatibility, compiler diagnostics and debugging", chapterQuery.value, searchBody.value ? chapterIndex.value["doc-compatibility"] ?? "" : "")}><a href="#doc-compatibility">25. Browser compatibility, compiler diagnostics and debugging</a></li>
                <li hidden={!matchesChapter("26. Testing, build, hosting and release checklist", chapterQuery.value, searchBody.value ? chapterIndex.value["doc-deploy"] ?? "" : "")}><a href="#doc-deploy">26. Testing, build, hosting and release checklist</a></li>
                <li hidden={!matchesChapter("27. Antigravity, Figma and AI-assisted development", chapterQuery.value, searchBody.value ? chapterIndex.value["doc-ai-tools"] ?? "" : "")}><a href="#doc-ai-tools">27. Antigravity, Figma and AI-assisted development</a></li>
                <li hidden={!matchesChapter("28. Hands-on lab: connect a website to a backend API", chapterQuery.value, searchBody.value ? chapterIndex.value["doc-backend-lab"] ?? "" : "")}><a href="#doc-backend-lab">28. Hands-on lab: connect a website to a backend API</a></li>
                <li hidden={!matchesChapter("29. Templates, reusable layouts and advanced UI", chapterQuery.value, searchBody.value ? chapterIndex.value["doc-templates-ui"] ?? "" : "")}><a href="#doc-templates-ui">29. Templates, reusable layouts and advanced UI</a></li>
                <li hidden={!matchesChapter("30. Observability and monetization integration recipes", chapterQuery.value, searchBody.value ? chapterIndex.value["doc-observability"] ?? "" : "")}><a href="#doc-observability">30. Observability and monetization integration recipes</a></li>
              </ul>

              <div class="zk-docs-sidebar-cta">
                <p>Found a compiler bug, doc gap or edge case?</p>
                <a
                  class="zk-btn zk-btn--primary zk-btn--nav"
                  href="https://github.com/sanukhandev/zaakiyjs/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <IconBug />
                  <span>Report an Issue</span>
                </a>
              </div>
            </nav>
          </aside>

          {/* Right Documentation Body */}
          <div class="zk-docs-content">
            {/* Chapter 1 */}
            <section id="doc-overview" class="zk-doc-section" aria-labelledby="doc-overview-h">
              <h2 id="doc-overview-h">1. Overview</h2>
              <p>
                <strong>ZaakiyJS</strong> (part of <strong>ZaakiyV3RSE</strong>) is an
                independent TypeScript and TSX frontend framework engineered to compile
                declarative components into targeted native DOM operations without requiring
                a virtual DOM runtime. It brings together fine-grained signals, owner-scoped
                lifecycles, SOLID/MVVM structure, brand-driven CSS, abortable async,
                server-only proxy security and optional development-time AI tooling.
              </p>

              <div class="zk-doc-meta-grid">
                <div class="zk-doc-meta-card">
                  <span>Architecture</span>
                  <code>Compiler-first · Native DOM</code>
                </div>
                <div class="zk-doc-meta-card">
                  <span>Reactivity</span>
                  <code>Fine-grained Signals</code>
                </div>
                <div class="zk-doc-meta-card">
                  <span>Ecosystem</span>
                  <code>Modular @zaakiyjs/*</code>
                </div>
                <div class="zk-doc-meta-card">
                  <span>License</span>
                  <code>MIT Open Source</code>
                </div>
              </div>

              <h3>Package Ecosystem</h3>
              <div class="zk-table-wrap zk-doc-table-shell" tabIndex={0}>
                <table class="zk-doc-table">
                  <thead>
                    <tr>
                      <th>Domain</th>
                      <th>Modules</th>
                      <th>Scope</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th>Framework foundation</th>
                      <td><code>core</code>, <code>signals</code>, <code>dom</code>, <code>compiler</code>, <code>styles</code>, <code>vite-plugin</code>, <code>cli</code></td>
                      <td>Core runtime & tooling</td>
                    </tr>
                    <tr>
                      <th>Application architecture</th>
                      <td><code>store</code>, <code>forms</code>, <code>router</code>, <code>compat</code>, <code>async</code></td>
                      <td>Modular opt-in</td>
                    </tr>
                    <tr>
                      <th>Networking</th>
                      <td><code>http</code>, <code>proxy</code></td>
                      <td>Client fetch & server gateway</td>
                    </tr>
                    <tr>
                      <th>UI, image & motion</th>
                      <td><code>ui-primitives</code>, <code>ui</code>, <code>templates</code>, <code>image</code>, <code>motion</code></td>
                      <td>Accessible UI & native WAAPI</td>
                    </tr>
                    <tr>
                      <th>Rendering & SEO</th>
                      <td><code>ssr</code>, <code>seo</code>, <code>analytics</code>, <code>ads</code>, <code>consent</code></td>
                      <td>Server rendering & discovery</td>
                    </tr>
                    <tr>
                      <th>Development intelligence</th>
                      <td>Optional Antigravity plugin; future tooling separately gated</td>
                      <td>Dev-only (0 B in browser)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Chapter 2 */}
            <section id="doc-quickstart" class="zk-doc-section" aria-labelledby="doc-quickstart-h">
              <h2 id="doc-quickstart-h">2. Get Started: npm Install, CLI & Project Config</h2>
              <p>
                ZaakiyJS ships <code>@zaakiyjs/cli</code> with three presets (Minimal,
                Standard, Enterprise) and architecture-aware generators supporting{" "}
                <code>--dry-run</code>.
              </p>

              <h3>Quick start after beta publication</h3>
              <CodeCanvas file="terminal — bash" lang="CLI" code={DOC_NPM_INSTALL_SNIPPET} />

              <p class="zk-doc-note">
                <strong>Release note:</strong> These commands target the planned <code>0.1.0-beta.0</code> release.
                Check the public npm registry before installing. If the version is unavailable,
                use the workspace checkout flow below to scaffold and build from source.
              </p>

              <h3>Workspace setup (pre-release source checkout)</h3>
              <CodeCanvas file="workspace-setup.sh" lang="pnpm" code={DOC_WORKSPACE_SNIPPET} />

              <h3>Vite & strict TypeScript configuration</h3>
              <p>
                ZaakiyJS uses <code>jsx: "preserve"</code> with{" "}
                <code>jsxImportSource: "@zaakiyjs/core"</code> so <code>zaakiyPlugin()</code>{" "}
                compiles TSX directly into native DOM bindings—never use a React JSX runtime:
              </p>
              <CodeCanvas file="vite.config.ts + tsconfig.json" lang="TypeScript" code={DOC_TSCONFIG_VITE_SNIPPET} />

              <h3>CLI generators</h3>
              <CodeCanvas file="zaakiy-generators.sh" lang="CLI" code={DOC_CLI_GEN_SNIPPET} />
            </section>

            {/* Chapter 3 */}
            <section id="doc-compiler" class="zk-doc-section" aria-labelledby="doc-compiler-h">
              <h2 id="doc-compiler-h">3. How ZaakiyJS Works: Compiler & Versioned IR</h2>
              <p>
                Instead of shipping a virtual DOM reconciler, ZaakiyJS compiles TSX at build
                time through a deterministic multi-stage pipeline:{" "}
                <strong>TSX → AST & Type Analysis → Versioned IR (v1/v2) → Deterministic Optimizations → Native DOM JS + Brand CSS + Source Maps</strong>.
              </p>
              <ul class="zk-doc-list">
                <li><strong>Static hoisting:</strong> Static elements and text are created once and cloned/mounted without diffing.</li>
                <li><strong>Targeted reactive bindings:</strong> Reading <code>signal.value</code> inside JSX compiles to a direct owner-scoped effect updating only that text node, property, class or attribute.</li>
                <li><strong>Fatal safety diagnostics:</strong> The compiler refuses unsafe patterns rather than silently falling back:
                  <ul>
                    <li><code>ZC1005</code> — Rejects unverified dynamic URLs in JSX attributes (requires inspectable safe string literals).</li>
                    <li><code>ZC2204</code> — Requires explicit CSS property objects for inline styles (no raw interpolated CSS strings).</li>
                    <li><code>ZC2206</code> — Prevents passing a stale <code>signal.value</code> snapshot as a component prop (pass the signal itself).</li>
                    <li><code>ZV3001</code> — Blocks server-only packages (<code>proxy</code>, <code>styles</code>, <code>compiler</code>, <code>ssr/node</code>) from entering supported browser builds.</li>
                  </ul>
                </li>
              </ul>
            </section>

            {/* Chapter 4 */}
            <section id="doc-signals" class="zk-doc-section" aria-labelledby="doc-signals-h">
              <h2 id="doc-signals-h">4. Signals, Ownership & Scoped Stores</h2>
              <p>
                <code>@zaakiyjs/signals</code> provides glitch-free reactive primitives (
                <code>signal</code>, lazy pure <code>computed</code>, deduplicated{" "}
                <code>effect</code>, <code>batch</code>, <code>untrack</code>,{" "}
                <code>flushSync</code>). <code>@zaakiyjs/core</code> binds every effect,
                listener, observer and resource to a synchronous hierarchical{" "}
                <code>OwnerScope</code> so registered resources can be disposed deterministically.
              </p>
              <CodeCanvas file="signals-owner.ts" lang="TypeScript" code={DOC_SIGNALS_SNIPPET} />
              <p>
                For shared feature or app state, <code>@zaakiyjs/store</code> exposes
                action-only stores with immutable read snapshots (<code>state</code>),
                explicit mutations (<code>actions</code>), lazy selectors (<code>select</code>)
                and automatic cleanup when the owning route or component disposes. Never pass
                global mutable singletons across SSR requests.
              </p>
            </section>

            {/* Chapter 5 */}
            <section id="doc-mvvm-router" class="zk-doc-section" aria-labelledby="doc-mvvm-router-h">
              <h2 id="doc-mvvm-router-h">5. SOLID, MVVM & Native Routing</h2>
              <p>
                For non-trivial features, ZaakiyJS encourages clean separation of concerns
                without imposing boilerplate on simple presentational components:
              </p>
              <ul class="zk-doc-list">
                <li><strong>Model:</strong> Pure domain types, business invariants and repository interfaces.</li>
                <li><strong>ViewModel:</strong> Owner-scoped signals, computed state, resources, tasks, validation and explicit actions.</li>
                <li><strong>View:</strong> Accessible native TSX using <code>class</code>, explicit button <code>type</code> and typed callbacks.</li>
                <li><strong>Page Adapter:</strong> Connects route parameters, loaders, providers, ViewModel construction and SEO policy.</li>
              </ul>

              <h3>Owner-scoped routing with guards & abortable loaders</h3>
              <CodeCanvas file="routes.ts" lang="TypeScript" code={DOC_ROUTER_SNIPPET} />
            </section>

            {/* Chapter 6 */}
            <section id="doc-forms" class="zk-doc-section" aria-labelledby="doc-forms-h">
              <h2 id="doc-forms-h">6. Forms & Accessible Validation</h2>
              <p>
                <code>@zaakiyjs/forms</code> provides headless <code>createForm()</code> with typed
                field and array handles, configurable validation triggers, accessible error
                association and abortable submission handlers.
              </p>
              <CodeCanvas file="login-form.ts" lang="TypeScript" code={DOC_FORMS_SNIPPET} />
            </section>

            {/* Chapter 7 */}
            <section id="doc-http-async" class="zk-doc-section" aria-labelledby="doc-http-async-h">
              <h2 id="doc-http-async-h">7. HTTP, Abortable Async & Caching</h2>
              <p>
                <code>@zaakiyjs/http</code> wraps native <code>fetch</code> with typed
                validators, interceptors, bounded retries and <code>AuthAdapter</code>.{" "}
                <code>@zaakiyjs/async</code> provides <code>createResource()</code>,{" "}
                <code>createTask()</code> and <code>createResourceCache()</code> built on
                standard <code>AbortController</code>/<code>AbortSignal</code>—automatically
                cancelling obsolete requests on owner disposal without patching global
                Promises.
              </p>
              <CodeCanvas file="api-client.ts" lang="TypeScript" code={DOC_HTTP_ASYNC_SNIPPET} />
            </section>

            {/* Chapter 8 */}
            <section id="doc-auth-security" class="zk-doc-section" aria-labelledby="doc-auth-security-h">
              <h2 id="doc-auth-security-h">8. Handling Auth, Authorization & Security</h2>
              <p>
                Security in ZaakiyJS is enforced by architecture and compile-time boundaries,
                not convention alone. <strong>Never trust client-side checks for authorization</strong>{" "}
                and <strong>never ship API keys or upstream secrets in browser bundles</strong>.
              </p>

              <h3>Server-only Proxy Gateway (@zaakiyjs/proxy)</h3>
              <p>
                Terminate browser sessions at a server-side <code>createProxyRouter()</code>{" "}
                gateway. It supports named allowlisted upstreams, SSRF/private-IP protections,
                authentication (<code>authenticate</code>), role/policy authorization (
                <code>authorize</code>), rate limiting (<code>MemoryRateLimitStore</code>) and
                hardened response headers (<code>cache-control: no-store</code>,{" "}
                <code>x-content-type-options: nosniff</code>):
              </p>
              <CodeCanvas file="proxy.server.ts" lang="Server Only" code={DOC_PROXY_AUTH_SNIPPET} />

              <h3>End-to-End Security Checklist</h3>
              <ul class="zk-doc-list">
                <li><strong>Session transport:</strong> Prefer <code>HttpOnly; Secure; SameSite=Lax</code> cookies with CSRF protection over storing long-lived tokens in <code>localStorage</code>.</li>
                <li><strong>Client UX vs Server Authority:</strong> Use <code>@zaakiyjs/router</code> <code>guard</code> for navigation UX redirects, and enforce real RBAC/ABAC inside <code>@zaakiyjs/proxy</code> or backend services.</li>
                <li><strong>XSS & CSP defense:</strong> Compiled DOM updates use native <code>textContent</code> and safe property setters; avoid unsafe HTML injection, <code>eval</code> or <code>new Function</code>.</li>
                <li><strong>Idempotent mutations:</strong> Attach idempotency keys on server endpoints for payment or state-changing writes; never blindly retry non-idempotent POST requests.</li>
                <li><strong>Zero AI in browser bundles:</strong> AI design skills and MCP tools run strictly locally/CI; production browser bundles contain 0 bytes of AI SDKs.</li>
              </ul>
            </section>

            {/* Chapter 9 */}
            <section id="doc-theming-branding" class="zk-doc-section" aria-labelledby="doc-theming-branding-h">
              <h2 id="doc-theming-branding-h">9. Configuration, Theming & Brand Design System</h2>
              <p>
                <code>@zaakiyjs/styles</code> compiles a single typed{" "}
                <code>zaakiy.config.ts</code> into deterministic <code>--z-*</code> CSS custom
                properties and extracted atomic utilities via{" "}
                <code>import "virtual:zaakiy-styles.css"</code>—no Tailwind CSS dependency
                required.
              </p>
              <CodeCanvas file="zaakiy.config.ts" lang="Brand Config" code={DOC_BRAND_THEME_SNIPPET} />
              <ul class="zk-doc-list">
                <li><strong>Light & Dark appearance:</strong> Configure <code>brand.appearance.light</code> and <code>brand.appearance.dark</code>; set <code>mode: "light" | "dark" | "system"</code> or scope sub-brands with <code>renderBrandScope()</code>.</li>
                <li><strong>Token safety:</strong> <code>validateBrand()</code> and <code>safeCssValue()</code> reject CSS injection, <code>@import</code> breakouts and external <code>url()</code> fetches at build time.</li>
                <li><strong>Contrast validation:</strong> Validate all foreground/background token pairs against WCAG 2.2 AA (≥4.5:1 normal text, ≥3:1 large text).</li>
              </ul>
            </section>

            {/* Chapter 10 */}
            <section id="doc-motion-a11y" class="zk-doc-section" aria-labelledby="doc-motion-a11y-h">
              <h2 id="doc-motion-a11y-h">10. Native Motion & Accessibility</h2>
              <p>
                <code>@zaakiyjs/motion</code> builds directly on browser-native WAAPI and{" "}
                <code>IntersectionObserver</code> (no scroll-event jank, no Framer Motion).
                Animate GPU-composited <code>transform</code> and <code>opacity</code>, cancel
                on interruption, dispose on owner unmount and always pass{" "}
                <code>reducedMotion: "respect"</code>.
              </p>
              <CodeCanvas file="use-reveal.ts" lang="Motion" code={DOC_MOTION_SNIPPET} />
              <p>
                Target <strong>WCAG 2.2 AA</strong>: semantic landmarks (<code>header</code>,{" "}
                <code>nav</code>, <code>main</code>, <code>footer</code>), skip links, visible{" "}
                <code>:focus-visible</code> rings, keyboard Escape handling for drawers/modals,
                zero horizontal overflow at 320px and 200% zoom, and manual assistive-tech
                checks alongside automated audits.
              </p>
            </section>

            {/* Chapter 11 */}
            <section id="doc-ssr-seo" class="zk-doc-section" aria-labelledby="doc-ssr-seo-h">
              <h2 id="doc-ssr-seo-h">11. SSR, Hydration & Dynamic SEO</h2>
              <p>
                <code>@zaakiyjs/ssr</code> separates browser-safe protocol types from
                server-only execution (<code>@zaakiyjs/ssr/node</code>). For eligible scalar
                list routes, the compiler can emit <code>compact-v3</code> /{" "}
                <code>flat-v3</code> hydration entries for documented subsets. General reactive TSX SSR and automatic router hydration integration are not guaranteed. Always keep public CDN cache strictly separated
                from authenticated user responses.
              </p>
              <CodeCanvas file="seo-metadata.ts" lang="SEO" code={DOC_SEO_SNIPPET} />
            </section>

            {/* Chapter 12 */}
            <section id="doc-benchmarks" class="zk-doc-section" aria-labelledby="doc-benchmarks-h">
              <h2 id="doc-benchmarks-h">12. Verified CI Benchmarks (H4), Roadmap & Reporting Issues</h2>
              <p>
                Pinned CI measurements on the certified tree (<code>2026-11-26</code>) for a
                10,000-row scalar-list SSR/hydration fixture (50 samples, 10 warmups, 36
                cases; Node 22.23.5; Chromium 156.0.8078.4, Firefox 157.0, WebKit 27.2; React
                19.2.4, Vue 3.5.44, Angular 21.2.26):
              </p>

              <div class="zk-table-wrap zk-doc-table-shell" tabIndex={0}>
                <table class="zk-doc-table">
                  <thead>
                    <tr>
                      <th>10,000-row hydration p95 (ms)</th>
                      <th>ZaakiyJS</th>
                      <th>React 19.2.4</th>
                      <th>Vue 3.5.44</th>
                      <th>Angular 21.2.26</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th>Chromium 156</th>
                      <td><strong>22.86 ms</strong></td>
                      <td>30.86 ms</td>
                      <td>32.00 ms</td>
                      <td>1,813.90 ms</td>
                    </tr>
                    <tr>
                      <th>Firefox 157</th>
                      <td><strong>17.00 ms</strong></td>
                      <td>19.55 ms</td>
                      <td>26.00 ms</td>
                      <td>2,278.10 ms</td>
                    </tr>
                    <tr>
                      <th>WebKit 27.2</th>
                      <td><strong>24.00 ms</strong></td>
                      <td>438.00 ms</td>
                      <td>40.00 ms</td>
                      <td>1,184.65 ms</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div class="zk-table-wrap zk-doc-table-shell" tabIndex={0}>
                <table class="zk-doc-table">
                  <thead>
                    <tr>
                      <th>Full comparative hydration JS</th>
                      <th>Raw bytes</th>
                      <th>Gzip bytes</th>
                      <th>Brotli bytes</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th>ZaakiyJS</th>
                      <td><strong>48,695 B</strong></td>
                      <td><strong>13,723 B</strong></td>
                      <td><strong>12,066 B</strong></td>
                    </tr>
                    <tr>
                      <th>Vue 3.5.44</th>
                      <td>131,496 B</td>
                      <td>41,295 B</td>
                      <td>36,133 B</td>
                    </tr>
                    <tr>
                      <th>Angular 21.2.26</th>
                      <td>217,482 B</td>
                      <td>68,362 B</td>
                      <td>60,536 B</td>
                    </tr>
                    <tr>
                      <th>React 19.2.4</th>
                      <td>319,662 B</td>
                      <td>72,613 B</td>
                      <td>61,288 B</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Roadmap (M0–M6)</h3>
              <div class="zk-table-wrap zk-doc-table-shell" tabIndex={0}>
                <table class="zk-doc-table">
                  <thead>
                    <tr>
                      <th>Phase</th>
                      <th>Deliverables</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th>M0 — Contracts</th>
                      <td>TSX semantics, IR, signal scheduler, owner scopes, monorepo and CI foundation</td>
                    </tr>
                    <tr>
                      <th>M1 — Reactive core</th>
                      <td>Counter/Todo/keyed lists compiled to direct DOM updates with disposal tests</td>
                    </tr>
                    <tr>
                      <th>M2 — Styling & DX</th>
                      <td>Brand CSS engine, Vite/HMR, CLI starter and typed diagnostics</td>
                    </tr>
                    <tr>
                      <th>M3 — Application layer</th>
                      <td>Stores, MVVM, forms, adapters, routing, HTTP and async cancellation</td>
                    </tr>
                    <tr>
                      <th>M4 — UI, rendering & server</th>
                      <td>UI primitives, motion, compatibility, SSG/SSR/hydration, SEO and secure proxy</td>
                    </tr>
                    <tr>
                      <th>M5 — Verified runtime & AI</th>
                      <td>Lifecycle diagnostics, causal traces, validated Gemini proposals and quality contracts</td>
                    </tr>
                    <tr>
                      <th>M6 — Beta & ecosystem</th>
                      <td>Docs, benchmarks, migration, analytics/ads/consent and independent npm releases</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div class="zk-doc-issue-box">
                <div>
                  <h3>Need help or spotted an issue?</h3>
                  <p>
                    Report compiler diagnostics, runtime edge cases, accessibility findings or
                    documentation improvements directly on GitHub Issues.
                  </p>
                </div>
                <div class="zk-hero-actions zk-hero-actions--flush">
                  <a
                    class="zk-btn zk-btn--accent"
                    href="https://github.com/sanukhandev/zaakiyjs/issues"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <IconBug />
                    <span>Report an Issue on GitHub</span>
                  </a>
                  <a
                    class="zk-btn zk-btn--dark-outline"
                    href="https://github.com/sanukhandev/zaakiyjs/tree/main/docs"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <IconBook />
                    <span>Browse Repo Docs</span>
                  </a>
                  <button
                    type="button"
                    class="zk-btn zk-btn--dark-outline"
                    onClick={props.onBackHome}
                  >
                    <IconArrowLeft />
                    <span>Return to Homepage</span>
                  </button>
                </div>
              </div>
            </section>

            <section id="doc-ecosystem" class="zk-doc-section" aria-labelledby="doc-ecosystem-h">
              <h2 id="doc-ecosystem-h">13. Package Ecosystem</h2>
              <p>ZaakiyJS packages are independently importable. The following inventory describes repository modules, not guaranteed public npm availability.</p>
              <ul>
                <li><strong>Reactive foundation:</strong> core, signals, dom, store.</li>
                <li><strong>Build tooling:</strong> compiler, compat, vite-plugin, cli.</li>
                <li><strong>Application architecture:</strong> router, http, async, proxy.</li>
                <li><strong>Design:</strong> styles, ui, ui-primitives, motion.</li>
                <li><strong>Rendering and content:</strong> ssr, seo, image, templates.</li>
                <li><strong>Application features:</strong> forms, analytics, ads, consent.</li>
              </ul>
              <h3>Package-by-package reference (pinned source revision)</h3>
              <p>Read the README, public exports, declarations and examples for the exact package you intend to use. The links below refer to the reviewed framework source commit, not a confirmed published npm version.</p>
              <ul class="zk-doc-list">
                <li><a href="https://github.com/sanukhandev/zaakiyjs/tree/ef3d46357114d3f038a2e46165a31313d2ad283b/packages/core">@zaakiyjs/core</a></li>
                <li><a href="https://github.com/sanukhandev/zaakiyjs/tree/ef3d46357114d3f038a2e46165a31313d2ad283b/packages/signals">@zaakiyjs/signals</a></li>
                <li><a href="https://github.com/sanukhandev/zaakiyjs/tree/ef3d46357114d3f038a2e46165a31313d2ad283b/packages/dom">@zaakiyjs/dom</a></li>
                <li><a href="https://github.com/sanukhandev/zaakiyjs/tree/ef3d46357114d3f038a2e46165a31313d2ad283b/packages/compiler">@zaakiyjs/compiler</a></li>
                <li><a href="https://github.com/sanukhandev/zaakiyjs/tree/ef3d46357114d3f038a2e46165a31313d2ad283b/packages/styles">@zaakiyjs/styles</a></li>
                <li><a href="https://github.com/sanukhandev/zaakiyjs/tree/ef3d46357114d3f038a2e46165a31313d2ad283b/packages/compat">@zaakiyjs/compat</a></li>
                <li><a href="https://github.com/sanukhandev/zaakiyjs/tree/ef3d46357114d3f038a2e46165a31313d2ad283b/packages/vite-plugin">@zaakiyjs/vite-plugin</a></li>
                <li><a href="https://github.com/sanukhandev/zaakiyjs/tree/ef3d46357114d3f038a2e46165a31313d2ad283b/packages/cli">@zaakiyjs/cli</a></li>
                <li><a href="https://github.com/sanukhandev/zaakiyjs/tree/ef3d46357114d3f038a2e46165a31313d2ad283b/packages/store">@zaakiyjs/store</a></li>
                <li><a href="https://github.com/sanukhandev/zaakiyjs/tree/ef3d46357114d3f038a2e46165a31313d2ad283b/packages/router">@zaakiyjs/router</a></li>
                <li><a href="https://github.com/sanukhandev/zaakiyjs/tree/ef3d46357114d3f038a2e46165a31313d2ad283b/packages/forms">@zaakiyjs/forms</a></li>
                <li><a href="https://github.com/sanukhandev/zaakiyjs/tree/ef3d46357114d3f038a2e46165a31313d2ad283b/packages/http">@zaakiyjs/http</a></li>
                <li><a href="https://github.com/sanukhandev/zaakiyjs/tree/ef3d46357114d3f038a2e46165a31313d2ad283b/packages/async">@zaakiyjs/async</a></li>
                <li><a href="https://github.com/sanukhandev/zaakiyjs/tree/ef3d46357114d3f038a2e46165a31313d2ad283b/packages/proxy">@zaakiyjs/proxy</a></li>
                <li><a href="https://github.com/sanukhandev/zaakiyjs/tree/ef3d46357114d3f038a2e46165a31313d2ad283b/packages/motion">@zaakiyjs/motion</a></li>
                <li><a href="https://github.com/sanukhandev/zaakiyjs/tree/ef3d46357114d3f038a2e46165a31313d2ad283b/packages/ui-primitives">@zaakiyjs/ui-primitives</a></li>
                <li><a href="https://github.com/sanukhandev/zaakiyjs/tree/ef3d46357114d3f038a2e46165a31313d2ad283b/packages/ui">@zaakiyjs/ui</a></li>
                <li><a href="https://github.com/sanukhandev/zaakiyjs/tree/ef3d46357114d3f038a2e46165a31313d2ad283b/packages/templates">@zaakiyjs/templates</a></li>
                <li><a href="https://github.com/sanukhandev/zaakiyjs/tree/ef3d46357114d3f038a2e46165a31313d2ad283b/packages/image">@zaakiyjs/image</a></li>
                <li><a href="https://github.com/sanukhandev/zaakiyjs/tree/ef3d46357114d3f038a2e46165a31313d2ad283b/packages/ssr">@zaakiyjs/ssr</a></li>
                <li><a href="https://github.com/sanukhandev/zaakiyjs/tree/ef3d46357114d3f038a2e46165a31313d2ad283b/packages/seo">@zaakiyjs/seo</a></li>
                <li><a href="https://github.com/sanukhandev/zaakiyjs/tree/ef3d46357114d3f038a2e46165a31313d2ad283b/packages/consent">@zaakiyjs/consent</a></li>
                <li><a href="https://github.com/sanukhandev/zaakiyjs/tree/ef3d46357114d3f038a2e46165a31313d2ad283b/packages/analytics">@zaakiyjs/analytics</a></li>
                <li><a href="https://github.com/sanukhandev/zaakiyjs/tree/ef3d46357114d3f038a2e46165a31313d2ad283b/packages/ads">@zaakiyjs/ads</a></li>
              </ul>
              <p><a href="https://github.com/sanukhandev/zaakiyjs/releases">Review framework releases</a> before selecting a version.</p>
              <h3>Optional design intelligence</h3>
              <p>Antigravity is a separate developer plugin, not a browser runtime dependency. Requires Node 22 or later and the installed Antigravity CLI. Follow the <a href="https://github.com/sanukhandev/zaakiyjs/tree/main/plugins/antigravity">plugin guide</a> for its separately gated installation and release.</p>
            </section>

            <section id="doc-migration" class="zk-doc-section" aria-labelledby="doc-migration-h">
              <h2 id="doc-migration-h">14. Migration and troubleshooting</h2>
              <h3>From React</h3>
              <p>ZaakiyJS components initialize per owner, rather than rerunning on every state update. Replace component render-state dependencies with signals and computed values. Use native event names and the compiler's supported TSX constructs. React hooks and React component libraries are not drop-in compatible.</p>
              <h3>From Vue</h3>
              <p>Translate reactive refs and computed values to ZaakiyJS signals. Use explicit TSX expressions and owner-scoped cleanup instead of assuming Vue directives, single-file component support or Vue lifecycle behavior.</p>
              <h3>Build diagnostics</h3>
              <p>Preserve TSX in TypeScript, configure jsxImportSource for ZaakiyJS core, and install the matching Vite plugin. Run the typecheck and inspect compiler diagnostics before changing runtime behavior. Do not silence unsupported TSX errors with casts or an alternate JSX runtime.</p>
              <h3>Installation and release matching</h3>
              <p>Confirm exact versions in the public registry before installing. If a beta is unavailable, use the documented workspace setup. Keep core, signals, DOM, compiler and Vite plugin versions compatible. This guide describes the 0.1.0-beta.0 source baseline; later releases may change APIs.</p>
              <p><a href="/playground/">Inspect native examples</a> · <a href="/changelog/">Review release history</a> · <a href="https://github.com/sanukhandev/zaakiyjs/issues">Report reproducible issues</a>.</p>
            </section>

            <section id="doc-build-website" class="zk-doc-section" aria-labelledby="doc-build-website-h">
              <h2 id="doc-build-website-h">15. Build a complete website: guided tutorial</h2>
              <h3>Plan the application</h3>
              <p>Build Acme Shop, a responsive catalog with search, a local cart, native navigation, accessible controls and derived totals. Start with the minimal CLI template in chapter 2; choose Standard for an organized feature layout. The sample intentionally has no payment, database or authentication. Those belong to a real backend; later chapters explain their boundaries.</p>
              <h3>Step 1 — Entry HTML</h3>
              <p>Create or replace the root index.html. Vite loads the TSX entry; the #app element is the application mount point.</p>
              <CodeCanvas file="index.html" lang="HTML" code={GUIDE_HTML} />
              <h3>Step 2 — Application component</h3>
              <p>Replace src/App.tsx. A component initializes once per owner; signals keep search and selection reactive without rerunning the component. For uses a stable product ID; the local cart intentionally permits one entry per product. Show switches the empty state. No prices or cart totals from a browser should ever authorize a real payment.</p>
              <CodeCanvas file="src/App.tsx" lang="TSX" code={GUIDE_APP} />
              <h3>Step 3 — Mount the application</h3>
              <p>Replace src/main.tsx. Import the generated utility CSS once, then your local styles. The mount handle owns the application; dispose it if an embedding host removes it.</p>
              <CodeCanvas file="src/main.tsx" lang="TSX" code={GUIDE_MAIN} />
              <h3>Step 4 — Responsive layout</h3>
              <p>Create src/site.css. This sample uses semantic HTML and CSS Grid without a third-party UI runtime; the site can also use the framework's build-time utility styles.</p>
              <CodeCanvas file="src/site.css" lang="CSS" code={GUIDE_CSS} />
              <h3>Step 5 — Run and extend</h3>
              <p>Use pnpm dev (or npm run dev if your scaffold uses npm). Search for a product, add it to the cart, remove it and verify the total. Run typecheck and build. Add catalog detail and contact pages next; integrate an API only after defining its contract. This multi-file walkthrough is source-reviewed, not a separately certified runnable release.</p>
            </section>

            <section id="doc-components" class="zk-doc-section" aria-labelledby="doc-components-h">
              <h2 id="doc-components-h">16. Components, props, events and composition</h2>
              <h3>Component mental model</h3>
              <p>Use functions with typed props and one native root as the conservative baseline. State is created during setup; compiler-generated bindings subscribe to signals read in supported expressions. Use class rather than className; native event handlers receive DOM events. Avoid passing signal.value as a component prop when the child must stay reactive.</p>
              <h3>Pass signals and typed callbacks</h3>
              <p>A child reads the same signal, while its parent owns the update action. Do not mutate readonly props.</p>
              <CodeCanvas file="CounterFeature.tsx" lang="TSX" code={GUIDE_PROPS} />
              <h3>Composition and control flow</h3>
              <p>Use component props for data, functions for actions, native HTML for layout, Show for conditional regions and For with by for keyed lists. Keys must be unique and stable; array position is not suitable when items reorder. Nested JSX children/slots require the documented optional IR v2 componentSlots mode; do not assume arbitrary React-style children or prop spread.</p>
              <h3>Lifecycle, refs and cleanup</h3>
              <p>Read browser-only APIs in onMount, use typed ref callbacks for individual elements, and dispose listeners, observers, timers and subscriptions. Do not assume ownership context survives await. Use the returned mount handle when integrating with a host application.</p>
              <CodeCanvas file="ConnectionStatus.tsx" lang="TSX" code={GUIDE_LIFECYCLE} />
            </section>

            <section id="doc-project-architecture" class="zk-doc-section" aria-labelledby="doc-project-architecture-h">
              <h2 id="doc-project-architecture-h">17. Project structure, MVVM and reusable state</h2>
              <h3>Choose a structure</h3>
              <p>Small sites can use src/components, src/pages, src/styles and src/main.tsx. For larger apps group by features: features/catalog/model.ts, repository.ts, viewmodel.ts and view.tsx; keep shared UI and infrastructure separate. Models contain domain invariants; repositories expose typed async operations; ViewModels own signals and actions; views render native HTML.</p>
              <h3>State placement</h3>
              <p>Prefer local signals for transient UI. Use computed for derived values and batch for logically atomic updates. Use scoped stores for cross-feature state and Core context to inject services. Never use a global mutable singleton for private server request state.</p>
              <h3>Store example</h3>
              <p>State snapshots are read-only; updates go through explicit actions. A store created in the feature owner is disposed with that owner. App-wide stores require an app-root owner; provideStore/requireStore support hierarchical injection.</p>
              <CodeCanvas file="cart.store.ts" lang="TypeScript" code={GUIDE_STORE} />
              <h3>Boundary checklist</h3>
              <p>Keep UI independent of transport; inject repository test doubles; put secrets in a server deployment; use typed DTO validation at the network boundary. A generated ViewModel, layout or route is scaffolding, not an automatically wired application.</p>
            </section>

            <section id="doc-navigation" class="zk-doc-section" aria-labelledby="doc-navigation-h">
              <h2 id="doc-navigation-h">18. Navigation, layouts, lazy loading and errors</h2>
              <h3>Choose multi-page or client routing</h3>
              <p>For public content and static hosting, independent HTML entrypoints are a straightforward option with real links. For application-style navigation, use the optional Router with one owner, explicit page adapters and native outlets. Do not mount a second app owner for a route adapter.</p>
              <h3>Static multi-page example</h3>
              <p>Create matching index.html documents and TSX entries for every input. Use real links such as /about/. The deployment must serve folder index files and correct not-found status. This does not constitute server rendering.</p>
              <CodeCanvas file="vite.config.ts" lang="TypeScript" code={GUIDE_MULTIPAGE} />
              <h3>Router setup</h3>
              <p>The corrected example in chapter 5 shows how to attach a host, start the router and dispose the owner. Define route IDs, typed parameters, loaders and a terminal not-found route. Use the maintained browser fixture for real compiled nested outlets and lazy adapters.</p>
              <h3>Lazy routes and navigation UX</h3>
              <p>Register a lazy property returning import('./LazyPage'); that module exports adapter. Keep authorization in backend endpoints, cancel superseded loaders with the provided signal, show pending and error states from router.signals, restore focus and scroll after successful navigation, and handle direct-link refreshes at the host. Route guards improve UX but are not a security boundary.</p>
            </section>

            <section id="doc-design-system" class="zk-doc-section" aria-labelledby="doc-design-system-h">
              <h2 id="doc-design-system-h">19. Responsive design, UI components and motion</h2>
              <h3>Build-time design system</h3>
              <p>Set brand colors, spacing, typography, breakpoints, radii and motion in zaakiy.config.ts. Use static utility tokens (for example p-4) and generated CSS variables. Finite classes can be safelisted; avoid string-built arbitrary utilities. Unknown utility warnings should be investigated; ordinary semantic CSS can supplement the utility engine.</p>
              <h3>Theme and accessibility</h3>
              <p>The styles package can generate light/dark brand values; use data-zaakiy-mode on the root for an explicit scope and keep nested overrides within supported semantics. Persist an explicit preference locally, honor system settings when no choice is made, and check contrast, focus, reflow and reduced motion.</p>
              <h3>Optional component library</h3>
              <p>The UI package exposes native styled controls; the primitives package provides headless overlay/focus behavior. Verify matching version and compiler support before installing. Use native inputs/selects where possible; test custom dialogs with keyboard and screen readers.</p>
              <CodeCanvas file="Profile.tsx" lang="TSX" code={GUIDE_UI} />
              <h3>Motion and interaction</h3>
              <p>Use CSS for simple transitions and owner-scoped motion for native animation. Respect reduced motion. Keep essential content visible without animation. Do not assume automatic route transition or exit animation integration; the application controls DOM commit/removal.</p>
            </section>

            <section id="doc-data-application" class="zk-doc-section" aria-labelledby="doc-data-application-h">
              <h2 id="doc-data-application-h">20. Data, APIs, CRUD and accessible forms</h2>
              <h3>Model the API first</h3>
              <p>Define GET list/detail, POST create, PATCH update and DELETE endpoints on your own server. Use opaque IDs and validated responses. The browser renders loading, empty, error and success states; the backend owns data validation and authorization. A static catalog can graduate to real inventory by replacing its repository, not rewriting the view.</p>
              <h3>Reads versus writes</h3>
              <p>Use createResource for keyed cancellable reads and createTask for explicit mutations. See corrected chapter 7 sample. Check loading/error state and prevent duplicate writes. Use bounded retries for eligible idempotent operations; cancellation is not rollback. Do not report success until the server confirms it.</p>
              <h3>Forms and errors</h3>
              <p>Chapter 6 now contains an accessible contact form with typed fields, validation, visible errors and submit feedback. Implement /api/contact on a server; if using session cookies, apply CSRF defense. Add server validation, spam/rate limiting and accessible error summaries before accepting public submissions.</p>
              <h3>Caching and uploads</h3>
              <p>Use bounded owner-scoped caches and include tenant/user identity in cache keys. Clear sensitive state at sign-out. For uploads use FormData, server size/type/content validation, malware scanning as required, private storage and permission-checked retrieval. Never accept client-supplied paths or assume a file extension proves content type.</p>
            </section>

            <section id="doc-images" class="zk-doc-section" aria-labelledby="doc-images-h">
              <h2 id="doc-images-h">21. Images, media, assets and performance</h2>
              <h3>Static files</h3>
              <p>Keep public assets under public/; import processed assets through Vite where appropriate. Prefer SVG for logos/illustrations and responsive raster formats for photographs. Specify width and height, useful alt text, appropriate sizes and lazy loading below the fold; prioritize the actual hero image.</p>
              <h3>Local image optimization</h3>
              <p>The image package produces local content-addressed WebP/AVIF variants at build time using an explicitly installed processor. It is not an on-demand remote image server. Pin the processor and its dependencies, and generate a trusted manifest; do not ship Sharp to the browser.</p>
              <CodeCanvas file="scripts/images.mjs" lang="JavaScript" code={GUIDE_IMAGE} />
              <h3>Measure before optimizing</h3>
              <p>Split pages and optional features, avoid loading the compiler in the browser, reduce unused CSS, compress assets and use immutable caching for hashed output. Track gzip/Brotli bytes and actual LCP, INP, CLS on representative devices. Historical framework fixtures are not your website's measured performance.</p>
            </section>

            <section id="doc-rendering" class="zk-doc-section" aria-labelledby="doc-rendering-h">
              <h2 id="doc-rendering-h">22. Rendering modes, SEO and discoverability</h2>
              <h3>CSR, static HTML and SSR</h3>
              <p>CSR mounts the application in the browser; static pages or build-time prerendering can expose crawlable content before scripts load. SSR renders per request and hydration adopts existing DOM. A client mount that replaces markup is not hydration. The framework exposes bounded server compiler/hydration contracts; arbitrary reactive TSX SSR, streaming, ISR and automatic Router integration must not be assumed.</p>
              <h3>SEO for a real website</h3>
              <p>Use unique titles and descriptions, canonical absolute URLs, meaningful headings, internal links, sitemap, robots rules, Open Graph images and accurate JSON-LD. Use genuine 404 responses for missing content. Private content must require authorization; noindex and robots.txt are not access controls.</p>
              <h3>Metadata and sitemap</h3>
              <p>Chapter 11 contains a corrected renderMetadata and generateSitemaps example. The host must insert trusted generated head output and write the sitemap files. Dynamic metadata must come from verified route data; never include unpublished or private records in a public sitemap.</p>
              <h3>Server safety</h3>
              <p>Use request-local owners and explicit public hydration data allowlists. Never serialize credentials, private account data or raw request objects; cache public and authenticated content separately. Use matching compiler plans, manifests and hydration ABI for supported SSR cases.</p>
            </section>

            <section id="doc-production-security" class="zk-doc-section" aria-labelledby="doc-production-security-h">
              <h2 id="doc-production-security-h">23. Authentication, backend integration and security</h2>
              <h3>Application architecture</h3>
              <p>ZaakiyJS is a frontend framework with optional server infrastructure. It does not replace an identity provider, database, payment gateway or backend business logic. Use a trusted API or backend-for-frontend. Browser code must not contain service secrets, signing keys or admin credentials.</p>
              <h3>Authentication and authorization</h3>
              <p>Prefer secure HttpOnly SameSite session cookies where appropriate; verify session, role and resource ownership on every protected endpoint. Rotate/revoke sessions, enforce CSRF defenses on writes and handle 401 and 403 distinctly. An OAuth/OIDC integration must validate state, nonce and redirect URI as applicable; use a maintained identity library.</p>
              <h3>Proxy boundaries</h3>
              <p>Chapter 8 shows the server-only proxy with a named upstream, trusted authenticator, route policy and rate limit. Implement the session verifier yourself. Restrict egress, validate upstream URLs and DNS, configure request limits and redact logs. Do not allow arbitrary user-selected upstreams.</p>
              <h3>Output and payment safety</h3>
              <p>Use normal escaped TSX text, avoid unsafe HTML and URL interpolation, configure CSP with reviewed script/style origins, and avoid eval. Validate prices, availability, idempotency and payment callbacks on the server. Never infer successful orders from frontend state or analytics events.</p>
            </section>

            <section id="doc-privacy" class="zk-doc-section" aria-labelledby="doc-privacy-h">
              <h2 id="doc-privacy-h">24. Consent, analytics, ads and privacy</h2>
              <h3>Consent before optional activation</h3>
              <p>Use purpose-specific choices and a clear reject/withdraw path. Do not load optional analytics or ad scripts, pixels, observers or resource hints before permission. Legal policy and essential classifications are deployment decisions; the package does not establish compliance.</p>
              <h3>Consent manager</h3>
              <p>Create the manager during application initialization, inject its capability into analytics/ads, and register disposal with the owner. The grant call is an illustrative response to user action, never an automatic grant.</p>
              <CodeCanvas file="consent.ts" lang="TypeScript" code={GUIDE_CONSENT} />
              <h3>Analytics and advertising</h3>
              <p>Use typed event schemas, allowlisted fields and approved provider adapters. Never send secrets or personal data in URL paths or event payloads. Confirm conversions on the backend and deduplicate. Ads require reserved dimensions and consent gating; dispose slot/provider resources at route exit. Check vendor policies separately.</p>
            </section>

            <section id="doc-compatibility" class="zk-doc-section" aria-labelledby="doc-compatibility-h">
              <h2 id="doc-compatibility-h">25. Browser compatibility, compiler diagnostics and debugging</h2>
              <h3>Declare target browsers</h3>
              <p>Use compatibility analysis with a supported profile and inspect the output manifest. The Polyfill Zone is a build-time analyzer and approved-transform mechanism, not Zone.js. Some APIs cannot be polyfilled; strict mode should fail unsupported features rather than guarantee universal compatibility.</p>
              <h3>Vite configuration</h3>
              <p>Use the documented options of the pinned plugin. Do not assume standalone compiler targetBrowsers has the same behavior as the Vite compatibility integration.</p>
              <CodeCanvas file="vite.config.ts" lang="TypeScript" code={GUIDE_COMPAT} />
              <h3>Inspect compiler output</h3>
              <p>Use compiler APIs in Node only. A fatal diagnostic suppresses emitted assets. Read the file/line information, simplify unsupported TSX and inspect IR/JavaScript in the playground. Do not patch private ABI, disable strict typing or introduce a React runtime fallback.</p>
              <CodeCanvas file="scripts/inspect.mjs" lang="JavaScript" code={GUIDE_COMPILER} />
              <h3>Debugging workflow</h3>
              <p>Use browser devtools, network and performance panels, source maps and the CLI doctor. Check component owner lifetime, signal reads, missing package exports and mismatched versions. HMR may remount or reload; do not assume state-preserving hot replacement.</p>
            </section>

            <section id="doc-deploy" class="zk-doc-section" aria-labelledby="doc-deploy-h">
              <h2 id="doc-deploy-h">26. Testing, build, hosting and release checklist</h2>
              <h3>Before deployment</h3>
              <p>Review the pinned lockfile, validate types, build the production output, inspect dependency and bundle budgets, and confirm no Node-only compiler, proxy, Sharp or AI SDK leaks into the browser. Test route refresh, navigation, keyboard and form errors on Chromium, Firefox and WebKit.</p>
              <h3>Build commands</h3>
              <p>Use the package manager selected by your scaffold. The exact CLI wrappers and scripts depend on the installed version. Preview is for verification, not a production server.</p>
              <CodeCanvas file="terminal" lang="Shell" code={GUIDE_DEPLOY} />
              <h3>Hosting</h3>
              <p>For Vercel, Netlify or a static CDN, configure the build command and dist output. Multi-page sites should serve actual HTML paths; a client Router SPA needs a fallback for navigation URLs but not for API/assets. SSR or a proxy requires a compatible Node/server deployment, secure secrets and server monitoring.</p>
              <h3>Release acceptance</h3>
              <p>Confirm working install from the published version or approved source artifact; validate accessible labels, focus order, mobile reflow, error handling and reduced motion; run security checks and verify CSP; collect LCP/INP/CLS and compare budgets; deploy immutable assets and retain a rollback. Never claim production readiness solely from source or a passing unit test.</p>
            </section>

            <section id="doc-ai-tools" class="zk-doc-section" aria-labelledby="doc-ai-tools-h">
              <h2 id="doc-ai-tools-h">27. Antigravity, Figma and AI-assisted development</h2>
              <h3>Development-only workflow</h3>
              <p>Use Antigravity as an optional local skill/MCP plugin. It offers deterministic contrast, design tokens, motion recommendations, component catalog and budget/review checks. Figma MCP is a separate provider; inspect the actual design, convert it into semantic components and validate results.</p>
              <h3>Installation and trust</h3>
              <p>After registry verification follow the Antigravity page and pinned plugin guide. Do not send confidential source or credentials to an external AI without explicit approval. AI suggestions are advisory; local compiler, tests, benchmark evidence and human review decide what changes. Do not execute untrusted generated code or claim AI runtime is required.</p>
            </section>

            <section id="doc-backend-lab" class="zk-doc-section" aria-labelledby="doc-backend-lab-h">
              <h2 id="doc-backend-lab-h">28. Hands-on lab: connect a website to a backend API</h2>
              <h3>Step 1 — Start an API</h3>
              <p>Create server/catalog.mjs and run it in a second terminal. It serves read-only sample data on the local loopback interface. It is a development exercise, not a database-backed production service.</p>
              <CodeCanvas file="server/catalog.mjs" lang="JavaScript" code={GUIDE_BACKEND} />
              <h3>Step 2 — Connect local development</h3>
              <p>Update Vite config to forward /api requests to the local server. Restart Vite. Production requires an explicitly configured backend route; never deploy the Vite dev server as a public gateway.</p>
              <CodeCanvas file="vite.config.ts" lang="TypeScript" code={GUIDE_VITEPROXY} />
              <h3>Step 3 — Validate API data</h3>
              <p>Create a repository with a runtime shape check. A TypeScript interface alone does not validate JSON received from an external service. Enforce unique keys before keyed rendering.</p>
              <CodeCanvas file="src/features/catalog/repository.ts" lang="TypeScript" code={GUIDE_REPOSITORY} />
              <h3>Step 4 — Display real remote data</h3>
              <p>Install a compatible async package, render CatalogPage from the tutorial App and remove the duplicate mock list. createResource cancels obsolete work through the owner. The read page shows pending, empty and failed states; errors should not be shown as successful results.</p>
              <CodeCanvas file="src/features/catalog/CatalogPage.tsx" lang="TSX" code={GUIDE_CATALOG} />
              <h3>Step 5 — Extend to CRUD</h3>
              <p>Create protected POST/PATCH/DELETE endpoints with server validation, authentication and per-resource authorization. Model create/edit forms separately; refresh the resource only after the backend confirms a mutation. Use a real database transaction, idempotency where needed and a conflict response for stale versions. Add pagination for large result sets. The included read-only endpoint intentionally does not pretend to implement persistence, authentication or payment.</p>
            </section>

            <section id="doc-templates-ui" class="zk-doc-section" aria-labelledby="doc-templates-ui-h">
              <h2 id="doc-templates-ui-h">29. Templates, reusable layouts and advanced UI</h2>
              <h3>Start from a template</h3>
              <p>The CLI presets create a project structure. The optional templates package offers draft dashboard, authentication, settings and product CRUD template plans. These are editable source files, not a runtime page builder. Materializing a plan is not the same as authorizing writes or installing dependencies.</p>
              <CodeCanvas file="scripts/template-plan.mjs" lang="JavaScript" code={GUIDE_TEMPLATE} />
              <h3>Plan your layout</h3>
              <p>Separate the header, main landmark, sidebar, footer and route outlet. Use one owner for shared layout services. Prefer native controls; use UI primitives for dialogs, popovers and other complex focus behaviors only after verifying the installed API. Use the maintained examples in the package references.</p>
              <h3>Lazy feature modules</h3>
              <p>With the Router package, an imported route module exports a page adapter. It returns an actual native node produced by the compiler. Lazy modules load before setup; cleanup belongs to the route owner. Do not register a browser component as a server-side renderer.</p>
              <CodeCanvas file="LazyPage.tsx" lang="TSX" code={GUIDE_LAZY} />
              <h3>Avoid unsupported composition</h3>
              <p>Use typed props, explicit slots supported by the installed compiler, and native layout containers. Review componentSlots opt-in separately. For forms and tables, preserve labels, headers, keyboard navigation and meaningful error announcements.</p>
            </section>

            <section id="doc-observability" class="zk-doc-section" aria-labelledby="doc-observability-h">
              <h2 id="doc-observability-h">30. Observability and monetization integration recipes</h2>
              <h3>Typed analytics</h3>
              <p>After a real consent decision, pass the manager capability to analytics. An in-memory provider is useful for local validation. A production provider must be separately reviewed, respect purpose changes and support cleanup. Send route templates rather than private resource IDs or full URLs with query strings.</p>
              <CodeCanvas file="analytics.ts" lang="TypeScript" code={GUIDE_ANALYTICS} />
              <h3>Advertising</h3>
              <p>Use a reviewed provider with explicit allowed placements, dimensions and consent requirements. The snippet assumes a separately supplied provider and consent capability; it will not serve ads by itself. Reserve space before requesting ads and dispose resources on navigation.</p>
              <CodeCanvas file="ads.ts" lang="TypeScript" code={GUIDE_ADS} />
              <h3>Operations</h3>
              <p>Capture redacted errors, request correlation IDs, deployment revision and actual web-vitals where consent and browser support permit. Avoid logging request bodies containing credentials. Measure latency, failures and resource cleanup; investigate changes against comparable builds. Do not equate historical hydration benchmarks with field user experience.</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
