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
            Complete engineering guide covering architecture, compiler pipeline, signals,
            ownership, SOLID/MVVM, routing, forms, abortable async, authentication, server
            proxy security, branding, theming, motion and SSR/SEO.
          </p>
        </div>

        <div class="zk-docs-layout">
          {/* Left Sticky Sidebar Navigation */}
          <aside class="zk-docs-sidebar" aria-label="Documentation chapters">
            <nav class="zk-docs-toc">
              <span class="zk-docs-toc-label">Complete Guide (14 Chapters)</span>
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
                      <td><code>ai</code>, <code>devtools</code>, <code>testing</code></td>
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
                    <li><code>ZV3001</code> — Blocks server-only packages (<code>proxy</code>, <code>styles</code>, <code>compiler</code>, <code>ssr/node</code>) from ever entering browser bundles.</li>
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
                <code>OwnerScope</code> so disposal is deterministic and leak-free.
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
                <code>@zaakiyjs/forms</code> provides <code>createForm()</code> with typed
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
                gateway. It enforces named allowlisted upstreams, SSRF/private-IP blocking,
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
                <code>flat-v3</code> hydration entries while retaining generic hydration for
                complex interactive trees. Always keep public CDN cache strictly separated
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
              <p><a href="https://github.com/sanukhandev/zaakiyjs/tree/main/packages">Browse package source and contracts</a>.</p>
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
          </div>
        </div>
      </div>
    </div>
  );
}
