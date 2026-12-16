import { BrandLogoLight } from "./BrandLogo";
import { CtaOrbitIllustration } from "./Illustrations";
import { IconGitHub, IconTerminal } from "./Icons";

export interface FinalCtaAndFooterProps {
  readonly onOpenDocs: () => void;
  readonly onGoHome: (anchor?: string) => void;
}

export function FinalCtaAndFooter(props: FinalCtaAndFooterProps) {
  return (
    <div>
      {/* Section K — Final Call to Action */}
      <section class="zk-section" aria-labelledby="cta-heading">
        <div class="zk-container">
          <div class="zk-cta-banner" data-reveal="true">
            <div>
              <h2 id="cta-heading" class="zk-cta-title">
                The next idea starts with Zaakiy.
              </h2>
              <p class="zk-cta-copy">
                Build thoughtfully. Create confidently. Discover a different approach to
                frontend development.
              </p>
              <div class="zk-hero-actions zk-hero-actions--flush">
                <a
                  class="zk-btn zk-btn--primary"
                  href="/docs/"
                  onClick={(e) => {
                    e.preventDefault();
                    props.onOpenDocs();
                  }}
                >
                  <IconTerminal />
                  <span>Start Building</span>
                </a>
                <a
                  class="zk-btn zk-btn--secondary"
                  href="https://github.com/sanukhandev/zaakiyjs"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <IconGitHub />
                  <span>View on GitHub</span>
                </a>
              </div>
            </div>
            <div class="zk-feature-art">
              <CtaOrbitIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* Section L — Footer */}
      <div class="zk-footer-wrap">
        <div class="zk-container">
          <footer class="zk-footer">
            <div class="zk-footer-top">
              <div class="zk-footer-brand">
                <a
                  href="/#top"
                  aria-label="Back to top of ZaakiyJS homepage"
                  onClick={(e) => {
                    e.preventDefault();
                    props.onGoHome();
                  }}
                >
                  <BrandLogoLight />
                </a>
                <p>
                  An independent, compiler-first TypeScript/TSX frontend framework. Part of
                  ZaakiyV3RSE.
                </p>
                <span class="zk-footer-creator">Created by Sanu Khan.</span>
              </div>

              <div class="zk-footer-cols">
                <nav class="zk-footer-col" aria-label="Framework links">
                  <span class="zk-footer-col-title">Framework</span>
                  <ul class="zk-footer-links">
                    <li><a href="/playground/">Playground</a></li>
                    <li><a href="/benchmarks/">Benchmarks</a></li>
                    <li><a href="/examples/">Examples</a></li>
                    <li>
                      <a
                        href="/docs/"
                        onClick={(e) => {
                          e.preventDefault();
                          props.onOpenDocs();
                        }}
                      >
                        Documentation
                      </a>
                    </li>
                    <li>
                      <a
                        href="/#architecture"
                        onClick={(e) => {
                          e.preventDefault();
                          props.onGoHome("architecture");
                        }}
                      >
                        Architecture
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://github.com/sanukhandev/zaakiyjs"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        GitHub
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://github.com/sanukhandev/zaakiyjs/issues"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Report an Issue
                      </a>
                    </li>
                  </ul>
                </nav>

                <nav class="zk-footer-col" aria-label="Project and creator links">
                  <span class="zk-footer-col-title">Project</span>
                  <ul class="zk-footer-links">
                    <li>
                      <a
                        href="https://github.com/sanukhandev/zaakiyjs/pulls"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Contributing
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://github.com/sanukhandev/zaakiyjs/blob/main/LICENSE"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        MIT License
                      </a>
                    </li>
                    <li>
                      <a
                        href="/#about"
                        onClick={(e) => {
                          e.preventDefault();
                          props.onGoHome("about");
                        }}
                      >
                        About the developer
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://sanukhan.dev"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        sanukhan.dev
                      </a>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>

            <div class="zk-footer-bottom">
              <span>Copyright © 2026 Sanu Khan · MIT License</span>
              <span class="zk-footer-statement">
                Engineered with precision. Built with purpose.
              </span>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
