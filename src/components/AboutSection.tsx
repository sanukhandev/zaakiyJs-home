import { IconGitHub, IconGlobe } from "./Icons";

export function AboutSection() {
  return (
    <section id="about" class="zk-section" aria-labelledby="about-heading">
      <div class="zk-container">
        <div class="zk-section-head">
          <h2 id="about-heading" class="zk-chip-heading">
            <span class="zk-chip-mark">Built with purpose.</span>{" "}
            <span>Named with love.</span>
          </h2>
          <p class="zk-section-lead">
            The personal origin behind an independent open-source frontend framework.
          </p>
        </div>

        <div class="zk-about-card" data-reveal="true">
          <div class="zk-founder-story">
            <p>
              ZaakiyJS began as an exploration of how modern frontend development could
              become more intentional, efficient and intelligent.
            </p>

            <p>
              Created by Sanu Khan — shaped by firsthand experience in design systems,
              frontend architecture and solution engineering — ZaakiyJS emerged from deeply
              understanding the real-world bottlenecks of modern web runtimes. It represents
              a next-generation, compiler-focused frontend technology built to deliver
              sharper, faster and more expressive interactive presentations without
              unnecessary complexity.
            </p>

            <p>But behind its technical ambition lies something deeply personal.</p>

            <blockquote class="zk-founder-quote">
              “The name Zaakiy comes from my son's last name. What began as a personal
              inspiration has grown into a vision for an independent frontend framework —
              one built around curiosity, precision, craftsmanship and the desire to create
              something meaningful. ZaakiyJS is more than a framework to me. It is a small
              legacy, built one line of code at a time.”
            </blockquote>

            <div class="zk-founder-sig">
              <p class="zk-founder-name">— Sanu Khan</p>
              <p class="zk-founder-role">Creator & Developer, ZaakiyJS</p>
              <div class="zk-founder-links">
                <a
                  class="zk-btn zk-btn--secondary zk-btn--nav"
                  href="https://sanukhan.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <IconGlobe />
                  <span>sanukhan.dev</span>
                </a>
                <a
                  class="zk-btn zk-btn--secondary zk-btn--nav"
                  href="https://github.com/sanukhandev"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <IconGitHub />
                  <span>github.com/sanukhandev</span>
                </a>
              </div>
            </div>
          </div>

          <aside class="zk-founder-aside" aria-label="Founder engineering philosophy">
            <img src="/assets/logo-light.svg" alt="" width={52} height={52} loading="lazy" />
            <span class="zk-founder-aside-label">Part of ZaakiyV3RSE · MIT Licensed</span>
            <h3 class="zk-founder-aside-title">
              Crafted for clarity, longevity and respect for the web platform.
            </h3>
            <p class="zk-founder-aside-text">
              Every package boundary, compiler contract and motion primitive is shaped with
              long-term maintainability in mind — built one deliberate line of code at a time.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
