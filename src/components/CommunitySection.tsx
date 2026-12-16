export interface CommunitySectionProps {
  readonly onOpenDocs: () => void;
}

export function CommunitySection(props: CommunitySectionProps) {
  return (
    <section id="community" class="zk-section" aria-labelledby="community-heading">
      <div class="zk-container">
        <div class="zk-section-head">
          <h2 id="community-heading" class="zk-chip-heading">
            <span class="zk-chip-mark">Built openly.</span>{" "}
            <span>Designed for what comes next.</span>
          </h2>
          <p class="zk-section-lead">
            ZaakiyJS is developed openly under the MIT License. Explore the architecture,
            test ideas, report edge cases and help shape a compiler-first future.
          </p>
        </div>

        <div class="zk-community-grid">
          <a
            class="zk-community-card"
            href="https://github.com/sanukhandev/zaakiyjs"
            target="_blank"
            rel="noopener noreferrer"
            data-reveal="true"
          >
            <div>
              <h3>Explore source code</h3>
              <p>
                Inspect the compiler, signals runtime, styles engine, motion package and
                strict TypeScript contracts on GitHub.
              </p>
            </div>
            <span class="zk-community-cta">View repository ↗</span>
          </a>

          <a
            class="zk-community-card"
            href="https://github.com/sanukhandev/zaakiyjs/pulls"
            target="_blank"
            rel="noopener noreferrer"
            data-reveal="true"
          >
            <div>
              <h3>Contribute on GitHub</h3>
              <p>
                Propose improvements, add behavioral tests or refine documentation in an
                independent MIT-licensed codebase.
              </p>
            </div>
            <span class="zk-community-cta">Open pull requests ↗</span>
          </a>

          <a
            class="zk-community-card"
            href="https://github.com/sanukhandev/zaakiyjs/issues"
            target="_blank"
            rel="noopener noreferrer"
            data-reveal="true"
          >
            <div>
              <h3>Report an issue</h3>
              <p>
                Found a compiler diagnostic gap, browser quirk or ergonomics issue? Share a
                reproducible report directly.
              </p>
            </div>
            <span class="zk-community-cta">File an issue ↗</span>
          </a>

          <a
            class="zk-community-card"
            href="/docs/"
            onClick={(e) => {
              e.preventDefault();
              props.onOpenDocs();
            }}
            data-reveal="true"
          >
            <div>
              <h3>Read the documentation</h3>
              <p>
                Explore CLI scaffolding, all 24 validated packages, signals, MVVM contracts
                and pinned CI benchmark evidence.
              </p>
            </div>
            <span class="zk-community-cta">Open docs →</span>
          </a>
        </div>
      </div>
    </section>
  );
}
