export function EcosystemSection() {
  return (
    <section id="ecosystem" class="zk-section" aria-labelledby="ecosystem-heading">
      <div class="zk-container">
        <div class="zk-section-head">
          <h2 id="ecosystem-heading" class="zk-chip-heading"><span class="zk-chip-mark">One ecosystem.</span> Modular by design.</h2>
          <p class="zk-section-lead">Choose the packages your application needs. These modules are in the framework repository; check release status before installing from npm.</p>
        </div>
        <div class="zk-perf-grid">
          <article class="zk-perf-item"><span class="zk-perf-num">01</span><div><h3>Core &amp; reactivity</h3><p>core · signals · dom · store</p><a href="/docs/#doc-signals">Explore signals and ownership</a></div></article>
          <article class="zk-perf-item"><span class="zk-perf-num">02</span><div><h3>Compiler &amp; tooling</h3><p>compiler · compat · vite-plugin · cli</p><a href="/docs/#doc-compiler">Explore the compiler</a></div></article>
          <article class="zk-perf-item"><span class="zk-perf-num">03</span><div><h3>Application architecture</h3><p>router · http · async · proxy</p><a href="/docs/#doc-mvvm-router">Explore routing</a></div></article>
          <article class="zk-perf-item"><span class="zk-perf-num">04</span><div><h3>UI &amp; design</h3><p>styles · ui · ui-primitives · motion</p><a href="/docs/#doc-theming-branding">Explore theming</a></div></article>
          <article class="zk-perf-item"><span class="zk-perf-num">05</span><div><h3>Rendering &amp; content</h3><p>ssr · seo · image · templates</p><a href="/docs/#doc-ssr-seo">Explore rendering and SEO</a></div></article>
          <article class="zk-perf-item"><span class="zk-perf-num">06</span><div><h3>Application features</h3><p>forms · analytics · ads · consent</p><a href="/docs/#doc-ecosystem">Explore the package inventory</a></div></article>
        </div>
        <div class="zk-hero-actions">
          <a class="zk-btn zk-btn--secondary" href="https://github.com/sanukhandev/zaakiyjs/tree/main/packages">Browse package source</a>
          <a class="zk-btn zk-btn--secondary" href="https://github.com/sanukhandev/zaakiyjs/releases">View releases</a>
        </div>
      </div>
    </section>
  );
}
