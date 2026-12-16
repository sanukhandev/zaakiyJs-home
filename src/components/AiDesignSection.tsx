import { IconGitHub } from "./Icons";

export function AiDesignSection() {
  return (
    <section id="ai-design" class="zk-section" aria-labelledby="ai-design-heading">
      <div class="zk-container">
        <div class="zk-section-head">
          <h2 id="ai-design-heading" class="zk-chip-heading">
            <span class="zk-chip-mark">From design intent</span>{" "}
            <span>to intelligent implementation.</span>
          </h2>
          <p class="zk-section-lead">
            The optional ZaakiyJS Design Intelligence plugin pairs local MCP design tools
            with compiler-aware skills inside Antigravity—while keeping production browser
            bundles completely free of AI dependencies.
          </p>
        </div>

        <div class="zk-workflow-rail" aria-label="AI Design Intelligence workflow">
          <span class="zk-workflow-step">1. Figma Design</span>
          <span class="zk-workflow-arrow" aria-hidden="true">→</span>
          <span class="zk-workflow-step zk-workflow-step--highlight">2. Design Intelligence</span>
          <span class="zk-workflow-arrow" aria-hidden="true">→</span>
          <span class="zk-workflow-step">3. ZaakiyJS Builder</span>
          <span class="zk-workflow-arrow" aria-hidden="true">→</span>
          <span class="zk-workflow-step">4. Native Application</span>
          <span class="zk-workflow-arrow" aria-hidden="true">→</span>
          <span class="zk-workflow-step">5. Quality Review</span>
        </div>

        <div class="zk-ai-grid">
          <article class="zk-ai-card" data-reveal="true">
            <h3>UI/UX design intelligence</h3>
            <p>
              Generates deterministic semantic token baselines and layout playbooks tailored
              to brand identity rather than generic templates.
            </p>
          </article>

          <article class="zk-ai-card" data-reveal="true">
            <h3>Figma-driven development</h3>
            <p>
              Inspects Figma frames, spacing, typography and color variables directly via
              Figma MCP and maps them to ZaakiyJS brand tokens.
            </p>
          </article>

          <article class="zk-ai-card" data-reveal="true">
            <h3>Native motion recommendations</h3>
            <p>
              Recommends CSS-first and WAAPI timing, easing and reduced-motion policies
              aligned with <code>@zaakiyjs/motion</code>.
            </p>
          </article>

          <article class="zk-ai-card" data-reveal="true">
            <h3>Compiler-aware development</h3>
            <p>
              Builds native TSX components against verified compiler contracts, strict
              TypeScript and owner-scoped signal lifecycles.
            </p>
          </article>

          <article class="zk-ai-card" data-reveal="true">
            <h3>Accessibility validation</h3>
            <p>
              Validates opaque sRGB color pairs against WCAG 2.2 AA/AAA contrast ratios and
              provides advisory guidance for keyboard, focus and landmark semantics. Automated browser and screen-reader testing remain separate.
            </p>
          </article>

          <article class="zk-ai-card" data-reveal="true">
            <h3>Performance & local MCP tools</h3>
            <p>
              Runs deterministic local MCP tools for component discovery, budget checks and
              structured review—with zero external AI calls in production.
            </p>
          </article>
        </div>

        <div class="zk-ai-status-banner" data-reveal="true">
          <div>
            <span class="zk-status-pill">Repository Preview · Antigravity Plugin</span>
            <h3 class="zk-stage-heading zk-banner-title">
              Development-time intelligence. Zero runtime AI lock-in.
            </h3>
            <p class="zk-banner-copy">
              The ZaakiyJS Design Intelligence plugin for Antigravity is currently available
              in the project repository. Verify public npm availability before installation. All design tools
              run strictly in the developer environment and are never bundled into browser
              output.
            </p>
          </div>
          <a
            class="zk-btn zk-btn--accent"
            href="https://github.com/sanukhandev/zaakiyjs/tree/main/plugins/antigravity"
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconGitHub />
            <span>Follow Plugin on GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
}
