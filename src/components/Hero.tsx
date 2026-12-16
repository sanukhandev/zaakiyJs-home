import { onMount } from "@zaakiyjs/core";
import { signal } from "@zaakiyjs/signals";
import { HeroIllustration } from "./Illustrations";
import { IconGitHub, IconRocket } from "./Icons";

const CLI_CMD = `npx ${["@zaakiyjs", "cli"].join("/")}@0.1.0-beta.0 start --project my-app`;

export interface HeroProps {
  readonly onOpenDocs: () => void;
}

export function Hero(props: HeroProps) {
  const heroCount = signal(0);
  const copyState = signal<"idle" | "copying" | "copied" | "failed">("idle");
  let disposed = false;
  onMount(() => {
    return () => { disposed = true; };
  });

  const copyCommand = async () => {
    copyState.value = "copying";
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(CLI_CMD);
      if (!disposed) copyState.value = "copied";
    } catch {
      if (!disposed) copyState.value = "failed";
    }
  };

  return (
    <section id="top" class="zk-hero" aria-labelledby="hero-heading">
      <div class="zk-container">
        <div class="zk-hero-grid">
          <div class="zk-hero-copy-col">
            <h1 id="hero-heading" class="zk-hero-title">
              Build with <em class="zk-hero-italic">intelligence.</em>
              <br />
              Render with <span class="zk-hero-mark">precision.</span>
            </h1>

            <p class="zk-hero-desc">
              ZaakiyJS is an independent, compiler-first frontend framework designed to
              transform TypeScript and TSX into efficient, targeted native DOM updates.
              Fine-grained signals update targeted DOM bindings. This website is itself built with ZaakiyJS, without a React or Vue runtime.
            </p>

            <div class="zk-hero-actions">
              <a
                class="zk-btn zk-btn--primary"
                href="/docs/"
              >
                <IconRocket />
                <span>Get Started</span>
              </a>
              <a
                class="zk-btn zk-btn--secondary"
                href="https://github.com/sanukhandev/zaakiyjs"
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconGitHub />
                <span>Explore GitHub</span>
              </a>
            </div>

            <p>Beta quick start — use after the version is publicly available. See the installation guide for source builds.</p>
            <a class="zk-nav-link" href="/playground/">Try the compiler playground →</a>
            <div class="zk-hero-cli" aria-label="Quick start CLI command">
              <span class="zk-hero-cli-prompt" aria-hidden="true">$</span>
              <code class="zk-hero-cli-cmd">{CLI_CMD}</code>
              <button
                type="button"
                class="zk-hero-cli-copy"
                onClick={copyCommand}
                disabled={copyState.value === "copying"}
                aria-label="Copy ZaakiyJS CLI command"
              >
                {copyState.value === "copied" ? "Copied!" : copyState.value === "copying" ? "Copying…" : "Copy"}
              </button>
            </div>

            <p role="status" aria-live="polite">
              {copyState.value === "failed" ? "Could not access clipboard. Select and copy the command manually." : copyState.value === "copied" ? "Command copied to clipboard." : ""}
            </p>

            <div class="zk-hero-strip" aria-label="Core framework attributes">
              <span class="zk-pill-label">
                <span class="zk-pill-star" aria-hidden="true">✦</span>
                Compiler-first
              </span>
              <span class="zk-pill-label">
                <span class="zk-pill-star" aria-hidden="true">✦</span>
                Fine-grained reactivity
              </span>
              <span class="zk-pill-label">
                <span class="zk-pill-star" aria-hidden="true">✦</span>
                Native DOM
              </span>
              <span class="zk-pill-label">
                <span class="zk-pill-star" aria-hidden="true">✦</span>
                Open source
              </span>
            </div>
          </div>

          <div class="zk-hero-stage">
            <div class="zk-hero-stage-bar" aria-hidden="true">
              <div class="zk-code-dots">
                <span class="zk-code-dot zk-code-dot--red" />
                <span class="zk-code-dot zk-code-dot--yellow" />
                <span class="zk-code-dot zk-code-dot--green" />
              </div>
              <span class="zk-hero-stage-label">TSX → IR → Native DOM</span>
              <span class="zk-hero-stage-pill">0 VDOM</span>
            </div>
            <div class="zk-hero-visual">
              <HeroIllustration />
            </div>
            <div class="zk-hero-live">
              <div><span class="zk-status-pill">Live native signal</span><p><code>count.value</code>: <strong aria-live="polite">{heroCount.value}</strong></p></div>
              <div class="zk-resource-controls"><button type="button" onClick={() => { heroCount.value += 1; }}>Increment</button><button type="button" onClick={() => { heroCount.value = 0; }}>Reset</button></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
