export function PerformanceSection() {
  return (
    <section id="performance" class="zk-section" aria-labelledby="performance-heading">
      <div class="zk-container">
        <div class="zk-section-head">
          <h2 id="performance-heading" class="zk-chip-heading">
            <span class="zk-chip-mark">Performance</span>{" "}
            <span>is an architectural decision.</span>
          </h2>
          <p class="zk-section-lead">
            Fast web applications come from doing less unnecessary work by design—not from
            marketing claims or unverified benchmark numbers.
          </p>
        </div>

        <p class="zk-section-lead">Historical framework certification snapshot; not a live homepage measurement. See the <a href="https://github.com/sanukhandev/zaakiyjs/tree/main/benchmarks/h4-hydration">benchmark evidence contract</a> for methodology and scope.</p>
        <div class="zk-cert-strip" data-reveal="true" aria-label="Historical integration certificate summary">
          <div class="zk-cert-item">
            <span class="zk-cert-num">24</span>
            <span class="zk-cert-label">Validated internal packages (184 matching build hashes)</span>
          </div>
          <div class="zk-cert-item">
            <span class="zk-cert-num">1,035</span>
            <span class="zk-cert-label">Passing tests across 131 test files (0 failed)</span>
          </div>
          <div class="zk-cert-item">
            <span class="zk-cert-num">11.28 KiB</span>
            <span class="zk-cert-label">Clean application hydration JS gzip (pinned H4 fixture)</span>
          </div>
          <div class="zk-cert-item">
            <span class="zk-cert-num">0 B</span>
            <span class="zk-cert-label">AI SDK bytes in production browser runtime core</span>
          </div>
        </div>

        <div class="zk-perf-grid">
          <article class="zk-perf-item" data-reveal="true">
            <span class="zk-perf-num">01</span>
            <div>
              <h3>Perform eligible optimization at compile time</h3>
              <p>
                Hoist static subtrees, extract style tokens and validate bindings during the
                build rather than repeating work in the browser.
              </p>
            </div>
          </article>

          <article class="zk-perf-item" data-reveal="true">
            <span class="zk-perf-num">02</span>
            <div>
              <h3>Update only the affected reactive bindings</h3>
              <p>
                Signals track explicit readers so state changes update only the exact DOM
                text or attribute binding that depends on them.
              </p>
            </div>
          </article>

          <article class="zk-perf-item" data-reveal="true">
            <span class="zk-perf-num">03</span>
            <div>
              <h3>Preserve native browser behavior</h3>
              <p>
                Work directly with standard HTML elements, native events, CSS custom
                properties and browser-native WAAPI animations.
              </p>
            </div>
          </article>

          <article class="zk-perf-item" data-reveal="true">
            <span class="zk-perf-num">04</span>
            <div>
              <h3>Reduce unnecessary runtime work</h3>
              <p>
                Avoid mandatory virtual DOM tree construction and diff passes when targeted
                native DOM bindings express the update directly.
              </p>
            </div>
          </article>

          <article class="zk-perf-item" data-reveal="true">
            <span class="zk-perf-num">05</span>
            <div>
              <h3>Keep optional features independently importable</h3>
              <p>
                Adopt motion, SEO, forms, routing or SSR only where needed so smaller apps
                ship only what they actually use.
              </p>
            </div>
          </article>

          <article class="zk-perf-item" data-reveal="true">
            <span class="zk-perf-num">06</span>
            <div>
              <h3>Prioritize memory management and owner-scoped cleanup</h3>
              <p>
                Bind effects, observers and animation handles to explicit{" "}
                <code>@zaakiyjs/core</code> owners so disposal is predictable and leak-free.
              </p>
            </div>
          </article>

          <article class="zk-perf-item zk-perf-item--wide" data-reveal="true">
            <span class="zk-perf-num">07</span>
            <div>
              <h3>Keep development AI outside production browser bundles</h3>
              <p>
                Design intelligence and MCP tooling remain strictly development-time aids;
                shipped browser bundles stay clean and self-contained.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
