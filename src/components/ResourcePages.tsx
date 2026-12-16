import { onMount, onCleanup } from "@zaakiyjs/core";
import { renderHighlightedCode } from "../utils/highlight";
import { signal } from "@zaakiyjs/signals";

export function BenchmarksPage() {
  const browser = signal<"chromium" | "firefox" | "webkit">("chromium");
  return (
    <section class="zk-section"><div class="zk-container">
      <h1 class="zk-chip-heading"><span class="zk-chip-mark">Performance</span> evidence</h1>
      <p class="zk-section-lead">Historical H4 10,000-row hydration fixture, 26 November 2026. 50 measured samples and 10 warmups. Lower is better. These are reported fixture results, not current homepage timings or a general framework ranking.</p>
      <div class="zk-resource-controls" aria-label="Browser">
        <button type="button" aria-pressed={browser.value === "chromium"} onClick={() => { browser.value = "chromium"; }}>Chromium</button>
        <button type="button" aria-pressed={browser.value === "firefox"} onClick={() => { browser.value = "firefox"; }}>Firefox</button>
        <button type="button" aria-pressed={browser.value === "webkit"} onClick={() => { browser.value = "webkit"; }}>WebKit</button>
      </div>
      <div class="zk-resource-card"><h2>Hydration p95 (ms)</h2>
        <table class="zk-doc-table"><thead><tr><th>Framework</th><th>p95</th></tr></thead><tbody>
          <tr><th>ZaakiyJS</th><td>{browser.value === "chromium" ? "22.86" : browser.value === "firefox" ? "17.00" : "24.00"}</td></tr>
          <tr><th>React 19.2.4</th><td>{browser.value === "chromium" ? "30.86" : browser.value === "firefox" ? "19.55" : "438.00"}</td></tr>
          <tr><th>Vue 3.5.44</th><td>{browser.value === "chromium" ? "32.00" : browser.value === "firefox" ? "26.00" : "40.00"}</td></tr>
          <tr><th>Angular 21.2.26</th><td>{browser.value === "chromium" ? "1813.90" : browser.value === "firefox" ? "2278.10" : "1184.65"}</td></tr>
        </tbody></table>
        <p>React WebKit and Angular results should be interpreted only in the context of the matched fixture. Investigate raw distributions before drawing conclusions.</p>
      </div>
      <div class="zk-resource-card"><h2>Comparative hydration JavaScript (gzip bytes)</h2>
        <table class="zk-doc-table"><thead><tr><th>Framework</th><th>Bytes</th></tr></thead><tbody>
          <tr><th>ZaakiyJS</th><td>13,723</td></tr><tr><th>Vue</th><td>41,295</td></tr><tr><th>Angular</th><td>68,362</td></tr><tr><th>React</th><td>72,613</td></tr>
        </tbody></table>
        <p>Node 22.23.5; Chromium 156.0.8078.4, Firefox 157.0, WebKit 27.2. The smaller clean-application fixture is a different measurement.</p>
        <p><a href="https://github.com/sanukhandev/zaakiyjs/tree/main/benchmarks/h4-hydration">Methodology and reproduction scripts</a> · <a href="/docs/#doc-benchmarks">Full documentation</a></p>
      </div>
    </div></section>
  );
}

export function AntigravityPage() {
  const command = "npm view @zaakiyjs/antigravity@0.1.0 version\nnpx @zaakiyjs/antigravity@0.1.0 install";
  const copied = signal("");
  let disposed = false;
  onMount(() => { renderHighlightedCode(document.getElementById("antigravity-install-code"), command, "Shell"); });
  onCleanup(() => { disposed = true; });
  const copy = async () => {
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(command);
      if (!disposed) copied.value = "Copied.";
    } catch { if (!disposed) copied.value = "Clipboard unavailable. Select the code to copy."; }
  };
  return (
    <section class="zk-section"><div class="zk-container">
      <h1 class="zk-chip-heading"><span class="zk-chip-mark">Antigravity</span> design intelligence</h1>
      <p class="zk-section-lead">Optional developer-side tooling for design systems, Figma-guided development, native motion and quality review. Not a production browser dependency.</p>
      <div class="zk-resource-card"><h2>Install after registry publication</h2>
        <p>Requires Node 22+ and an installed, signed-in Antigravity CLI. Verify package availability before installing.</p>
        <div class="zk-mac-code">
          <div class="zk-code-header">
            <div class="zk-code-dots" aria-hidden="true"><span class="zk-code-dot zk-code-dot--red" /><span class="zk-code-dot zk-code-dot--yellow" /><span class="zk-code-dot zk-code-dot--green" /></div>
            <span class="zk-code-tab">terminal.sh</span><span class="zk-code-lang">Shell</span>
            <button type="button" class="zk-editor-copy" onClick={copy}>Copy</button>
          </div>
          <pre class="zk-code-box" tabIndex={0}><code id="antigravity-install-code"></code></pre>
          <span class="zk-code-copy-status" role="status">{copied.value}</span>
        </div>
        <p>The explicit installer registers the plugin with Antigravity. No automatic global changes on npm install.</p>
        <p><a href="https://github.com/sanukhandev/zaakiyjs/tree/main/plugins/antigravity">Plugin source, installation and validation guide</a></p>
      </div>
      <div class="zk-perf-grid">
        <article class="zk-resource-card"><h2>Design systems</h2><p>Deterministic tokens, component catalog and contrast calculation.</p></article>
        <article class="zk-resource-card"><h2>Motion and review</h2><p>Native animation recommendations, performance-budget evaluation and structured review checklists.</p></article>
        <article class="zk-resource-card"><h2>Figma workflow</h2><p>Connect the separate Figma MCP provider in your development environment; map inspected design data to ZaakiyJS components.</p></article>
        <article class="zk-resource-card"><h2>Trust boundary</h2><p>Local advisory MCP tools do not execute shell commands or mutate source. Build, browser tests and human approval remain separate.</p></article>
      </div>
    </div></section>
  );
}

export function RoadmapPage() {
  return (
    <section class="zk-section"><div class="zk-container">
      <h1 class="zk-chip-heading"><span class="zk-chip-mark">Roadmap</span> and development</h1>
      <p class="zk-section-lead">Development priorities, not release promises or dates. Follow the framework repository for verified completion.</p>
      <div class="zk-perf-grid">
        <article class="zk-resource-card"><h2>Release readiness</h2><p>Certified packages, reproducible installation, registry verification and release governance.</p></article>
        <article class="zk-resource-card"><h2>Runtime and rendering</h2><p>Broader compiler coverage, route integration, SSR/hydration compatibility and performance evidence.</p></article>
        <article class="zk-resource-card"><h2>Developer experience</h2><p>Examples, API reference, migration guides, diagnostics and tooling.</p></article>
        <article class="zk-resource-card"><h2>AI assistance</h2><p>Optional, reviewable design and development recommendations, with local validation and no mandatory browser AI.</p></article>
      </div>
      <p><a href="https://github.com/sanukhandev/zaakiyjs/issues">Open issues</a> · <a href="https://github.com/sanukhandev/zaakiyjs/pulls">Development PRs</a> · <a href="/changelog/">Release history</a></p>
    </div></section>
  );
}

export function ChangelogPage() {
  return (
    <section class="zk-section"><div class="zk-container">
      <h1 class="zk-chip-heading"><span class="zk-chip-mark">Release</span> history</h1>
      <p class="zk-section-lead">The framework repository is the source of truth for releases. A version in source does not establish npm publication.</p>
      <div class="zk-resource-card"><h2>0.1.0-beta.0 source baseline</h2><p>Compiler, signals, native DOM, styling, compatibility, tooling and application modules. Verify exact package releases and per-package changelogs before adoption.</p><p><a href="https://github.com/sanukhandev/zaakiyjs/releases">Published GitHub releases</a> · <a href="https://github.com/sanukhandev/zaakiyjs/tags">Version tags</a> · <a href="https://github.com/sanukhandev/zaakiyjs/tree/main/packages">Package changelogs and source</a></p></div>
    </div></section>
  );
}

export function ExamplesPage() {
  return (
    <section class="zk-section"><div class="zk-container">
      <h1 class="zk-chip-heading"><span class="zk-chip-mark">Learn by</span> building</h1>
      <p class="zk-section-lead">Small working repository examples and the homepage reference application.</p>
      <div class="zk-perf-grid">
        <article class="zk-resource-card"><h2>Signals counter</h2><p>Reactive count and derived state.</p><a href="/playground/">Run the example</a></article>
        <article class="zk-resource-card"><h2>Conditional regions</h2><p>Show and remove native DOM with a signal.</p><a href="/playground/">Explore the playground</a></article>
        <article class="zk-resource-card"><h2>Keyed lists</h2><p>Reorder and update keyed native items.</p><a href="/playground/">Explore the playground</a></article>
        <article class="zk-resource-card"><h2>Official homepage</h2><p>The site itself demonstrates native ZaakiyJS components and design tokens.</p><a href="https://github.com/sanukhandev/zaakiyJs-home">Browse the source</a></article>
      </div>
    </div></section>
  );
}
