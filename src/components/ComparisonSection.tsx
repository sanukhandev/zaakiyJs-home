export function ComparisonSection() {
  return (
    <section id="comparison" class="zk-section" aria-labelledby="comparison-heading">
      <div class="zk-container">
        <div class="zk-section-head">
          <h2 id="comparison-heading" class="zk-chip-heading">
            <span class="zk-chip-mark">Rethinking</span>{" "}
            <span>the frontend runtime.</span>
          </h2>
          <p class="zk-section-lead">
            An architectural comparison focused on compilation, reactivity and runtime
            responsibilities rather than hype.
          </p>
        </div>

        <div class="zk-compare-shell" data-reveal="true">
          <div
            class="zk-table-wrap"
            role="region"
            aria-label="ZaakiyJS versus React architectural comparison"
            tabIndex={0}
          >
            <table class="zk-compare-table">
              <caption class="sr-only">
                Architectural comparison between ZaakiyJS and React across rendering, reactivity,
                compiler, styling, animation, AI integration and runtime design.
              </caption>
              <thead>
                <tr>
                  <th>Capability</th>
                  <th class="zk-col-zaakiy">ZaakiyJS</th>
                  <th>React</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th class="zk-compare-cap">Rendering model</th>
                  <td class="zk-compare-zaakiy">Compiler-generated targeted DOM bindings</td>
                  <td class="zk-compare-react">Component rendering and reconciliation</td>
                </tr>
                <tr>
                  <th class="zk-compare-cap">Reactivity</th>
                  <td class="zk-compare-zaakiy">Fine-grained signals</td>
                  <td class="zk-compare-react">State-driven rendering with optimization mechanisms</td>
                </tr>
                <tr>
                  <th class="zk-compare-cap">Compiler</th>
                  <td class="zk-compare-zaakiy">Framework-specific compiler-first pipeline</td>
                  <td class="zk-compare-react">React Compiler optimizations where enabled</td>
                </tr>
                <tr>
                  <th class="zk-compare-cap">Styling</th>
                  <td class="zk-compare-zaakiy">Integrated brand and utility styling capabilities</td>
                  <td class="zk-compare-react">Multiple external or application-selected styling solutions</td>
                </tr>
                <tr>
                  <th class="zk-compare-cap">Animation</th>
                  <td class="zk-compare-zaakiy">Native-first optional motion package</td>
                  <td class="zk-compare-react">CSS, browser APIs and ecosystem libraries</td>
                </tr>
                <tr>
                  <th class="zk-compare-cap">AI integration</th>
                  <td class="zk-compare-zaakiy">Optional framework-aware development intelligence</td>
                  <td class="zk-compare-react">AI tooling primarily through the broader ecosystem</td>
                </tr>
                <tr>
                  <th class="zk-compare-cap">Runtime design</th>
                  <td class="zk-compare-zaakiy">No mandatory virtual DOM</td>
                  <td class="zk-compare-react">React rendering runtime</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="zk-compare-note">
            <strong>A balanced perspective:</strong> React remains a mature and widely adopted
            ecosystem. ZaakiyJS explores a different architectural direction, emphasizing
            compile-time optimization, explicit reactive dependencies and targeted native DOM
            updates.
          </div>

          <div class="zk-bench-block">
            <div class="zk-bench-head">
              <span class="zk-status-pill">Pinned CI Evidence · H4 10,000-Row Hydration (2026-11-26)</span>
              <p class="zk-bench-meta">
                50 measured samples + 10 warmups per case across Chromium 156.0.8078.4,
                Firefox 157.0 and WebKit 27.2 on Node 22.23.5 (React 19.2.4, Vue 3.5.44,
                Angular 21.2.26). Measures fixture hydration only — not general framework
                superiority.
              </p>
              <p class="zk-bench-meta">Review the <a href="https://github.com/sanukhandev/zaakiyjs/tree/main/benchmarks/h4-hydration">benchmark methodology and reproduction scripts</a>. These historical results are not a measurement of this homepage; the WebKit React result is a fixture-specific outlier that requires raw sample review.</p>
            </div>
            <p class="zk-bench-meta"><a href="/benchmarks/">Explore the full benchmark dashboard</a></p>
            <div class="zk-bench-grid">
              <div class="zk-bench-stat">
                <span class="zk-bench-browser">Chromium p95</span>
                <strong class="zk-bench-val">22.86 ms</strong>
                <span class="zk-bench-sub">vs 30.86 ms React · 32.00 ms Vue</span>
              </div>
              <div class="zk-bench-stat">
                <span class="zk-bench-browser">Firefox p95</span>
                <strong class="zk-bench-val">17.00 ms</strong>
                <span class="zk-bench-sub">vs 19.55 ms React · 26.00 ms Vue</span>
              </div>
              <div class="zk-bench-stat">
                <span class="zk-bench-browser">WebKit p95</span>
                <strong class="zk-bench-val">24.00 ms</strong>
                <span class="zk-bench-sub">vs 438.00 ms React · 40.00 ms Vue</span>
              </div>
              <div class="zk-bench-stat">
                <span class="zk-bench-browser">Hydration JS (gzip)</span>
                <strong class="zk-bench-val">13.40 KiB</strong>
                <span class="zk-bench-sub">vs 70.91 KiB React · 40.33 KiB Vue</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
