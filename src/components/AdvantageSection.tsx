import {
  CardIllustrationAi,
  CardIllustrationCompiler,
  CardIllustrationDom,
  CardIllustrationMotion,
  CardIllustrationSignals,
  CardIllustrationStyles
} from "./Illustrations";

export function AdvantageSection() {
  return (
    <section id="advantage" class="zk-section" aria-labelledby="advantage-heading">
      <div class="zk-container">
        <div class="zk-section-head">
          <h2 id="advantage-heading" class="zk-chip-heading">
            <span class="zk-chip-mark">A different approach</span>{" "}
            <span>to building the web.</span>
          </h2>
          <p class="zk-section-lead">
            Modern applications deserve an architecture that does more at build time and less
            unnecessary work at runtime.
          </p>
        </div>

        <div class="zk-advantage-grid">
          {/* Card 1 — Compiler-first architecture (Grey, Wide 7-col) */}
          <article class="zk-feature-card zk-feature-card--grey zk-feature-card--wide" data-reveal="true">
            <div class="zk-feature-content">
              <div>
                <h3 class="zk-feature-title">
                  <span class="zk-feature-chip zk-feature-chip--green">Compiler-first</span>
                  <span class="zk-feature-chip zk-feature-chip--green">architecture</span>
                </h3>
                <p class="zk-feature-desc">
                  Move eligible application analysis and optimization into the build pipeline,
                  producing efficient browser-ready output.
                </p>
              </div>
              <a class="zk-feature-link" href="#architecture">
                <span class="zk-feature-arrow zk-feature-arrow--dark" aria-hidden="true">
                  ↗
                </span>
                <span>Inspect pipeline</span>
              </a>
            </div>
            <div class="zk-feature-art">
              <CardIllustrationCompiler />
            </div>
          </article>

          {/* Card 2 — Fine-grained reactivity (Green, Compact 5-col) */}
          <article class="zk-feature-card zk-feature-card--green zk-feature-card--compact" data-reveal="true">
            <div class="zk-feature-content">
              <div>
                <h3 class="zk-feature-title">
                  <span class="zk-feature-chip zk-feature-chip--white">Fine-grained</span>
                  <span class="zk-feature-chip zk-feature-chip--white">reactivity</span>
                </h3>
                <p class="zk-feature-desc">
                  Signals establish explicit reactive dependencies, allowing affected bindings
                  to update without requiring unrelated component work.
                </p>
              </div>
              <a class="zk-feature-link" href="#developer-experience">
                <span class="zk-feature-arrow zk-feature-arrow--dark" aria-hidden="true">
                  ↗
                </span>
                <span>Try live signals</span>
              </a>
            </div>
            <div class="zk-feature-art">
              <CardIllustrationSignals />
            </div>
          </article>

          {/* Card 3 — Native DOM rendering (Dark, Compact 5-col) */}
          <article class="zk-feature-card zk-feature-card--dark zk-feature-card--compact" data-reveal="true">
            <div class="zk-feature-content">
              <div>
                <h3 class="zk-feature-title">
                  <span class="zk-feature-chip zk-feature-chip--white">Native DOM</span>
                  <span class="zk-feature-chip zk-feature-chip--white">rendering</span>
                </h3>
                <p class="zk-feature-desc">
                  Compile supported UI expressions into targeted DOM operations without
                  requiring a virtual DOM runtime.
                </p>
              </div>
              <a class="zk-feature-link" href="#comparison">
                <span class="zk-feature-arrow zk-feature-arrow--light" aria-hidden="true">
                  ↗
                </span>
                <span>Compare runtime</span>
              </a>
            </div>
            <div class="zk-feature-art">
              <CardIllustrationDom />
            </div>
          </article>

          {/* Card 4 — Integrated styling (Grey, Wide 7-col) */}
          <article class="zk-feature-card zk-feature-card--grey zk-feature-card--wide" data-reveal="true">
            <div class="zk-feature-content">
              <div>
                <h3 class="zk-feature-title">
                  <span class="zk-feature-chip zk-feature-chip--green">Integrated</span>
                  <span class="zk-feature-chip zk-feature-chip--green">styling</span>
                </h3>
                <p class="zk-feature-desc">
                  Build consistent, responsive interfaces using brand tokens, utility styling
                  and deterministic CSS generation.
                </p>
              </div>
              <a class="zk-feature-link" href="#performance">
                <span class="zk-feature-arrow zk-feature-arrow--dark" aria-hidden="true">
                  ↗
                </span>
                <span>Explore principles</span>
              </a>
            </div>
            <div class="zk-feature-art">
              <CardIllustrationStyles />
            </div>
          </article>

          {/* Card 5 — Native motion (Green, Wide 7-col) */}
          <article class="zk-feature-card zk-feature-card--green zk-feature-card--wide" data-reveal="true">
            <div class="zk-feature-content">
              <div>
                <h3 class="zk-feature-title">
                  <span class="zk-feature-chip zk-feature-chip--white">Native</span>
                  <span class="zk-feature-chip zk-feature-chip--white">motion</span>
                </h3>
                <p class="zk-feature-desc">
                  Create expressive animations, transitions, gestures and micro-interactions
                  using browser-native capabilities and ZaakiyJS Motion.
                </p>
              </div>
              <a class="zk-feature-link" href="#architecture">
                <span class="zk-feature-arrow zk-feature-arrow--dark" aria-hidden="true">
                  ↗
                </span>
                <span>See motion flow</span>
              </a>
            </div>
            <div class="zk-feature-art">
              <CardIllustrationMotion />
            </div>
          </article>

          {/* Card 6 — AI-native development (Dark, Compact 5-col) */}
          <article class="zk-feature-card zk-feature-card--dark zk-feature-card--compact" data-reveal="true">
            <div class="zk-feature-content">
              <div>
                <h3 class="zk-feature-title">
                  <span class="zk-feature-chip zk-feature-chip--green">AI-native</span>
                  <span class="zk-feature-chip zk-feature-chip--green">development</span>
                </h3>
                <p class="zk-feature-desc">
                  Use optional AI-assisted design and development intelligence while keeping
                  production applications independent of AI services.
                </p>
              </div>
              <a class="zk-feature-link" href="#ai-design">
                <span class="zk-feature-arrow zk-feature-arrow--light" aria-hidden="true">
                  ↗
                </span>
                <span>Discover plugin</span>
              </a>
            </div>
            <div class="zk-feature-art">
              <CardIllustrationAi />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
