import { onMount, onCleanup } from "@zaakiyjs/core";
import { computed, effect, signal } from "@zaakiyjs/signals";
import { pulseElement } from "../motion/reveal";
import { renderHighlightedCode } from "../utils/highlight";
import { IconMinus, IconPlus, IconReset } from "./Icons";

const SOURCE_CODE = `import { computed, signal } from "@zaakiyjs/signals";

export function SignalCounter() {
  const count = signal(1);
  const doubled = computed(() => count.value * 2);

  return (
    <section class="counter-card">
      <p>
        Signal: <strong>{count.value}</strong>
      </p>
      <p>
        Doubled: <strong>{doubled.value}</strong>
      </p>
      <button
        type="button"
        onClick={() => {
          count.value += 1;
        }}
      >
        Increment signal
      </button>
    </section>
  );
}`;

const COMPILED_CODE = `// Compiled output — targeted native DOM bindings (0 VDOM)
import { computed, effect, signal } from "@zaakiyjs/signals";
import { onCleanup } from "@zaakiyjs/core";

export function SignalCounter() {
  const count = signal(1);
  const doubled = computed(() => count.value * 2);

  // Static markup cloned once; never diffed again
  const root = cloneTemplate(COUNTER_TEMPLATE);
  const countNode = root.firstChild;
  const doubledNode = root.lastChild;

  // Fine-grained effects patch only affected TextNodes
  const s1 = effect(() => {
    countNode.data = String(count.value);
  });
  const s2 = effect(() => {
    doubledNode.data = String(doubled.value);
  });

  onCleanup(() => {
    s1.dispose();
    s2.dispose();
  });
  return root;
}`;

export function DeveloperExperienceSection() {
  const codeTab = signal<"source" | "compiled">("source");
  const count = signal(1);
  const step = signal(1);
  const updates = signal(0);
  const doubled = computed(() => count.value * 2);
  const parity = computed(() => (count.value % 2 === 0 ? "Even" : "Odd"));
  const activeCode = computed(() =>
    codeTab.value === "source" ? SOURCE_CODE : COMPILED_CODE
  );

  const onTabKey = (event: KeyboardEvent) => {
    let next = codeTab.value;
    if (event.key === "Home") next = "source";
    else if (event.key === "End") next = "compiled";
    else if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      next = next === "source" ? "compiled" : "source";
    } else return;
    event.preventDefault();
    codeTab.value = next;
    document.getElementById("dx-tab-" + next)?.focus();
  };

  const bump = (direction: number) => {
    count.value = Math.max(0, count.value + direction * step.value);
    updates.value += 1;
    if (typeof document !== "undefined") {
      pulseElement(document.getElementById("live-signal-value"));
      pulseElement(document.getElementById("live-doubled-value"));
    }
  };

  const reset = () => {
    count.value = 1;
    updates.value += 1;
    if (typeof document !== "undefined") {
      pulseElement(document.getElementById("live-signal-value"));
    }
  };

  onMount(() => {
    const stop = effect(() => {
      const el = document.getElementById("dx-playground-code");
      renderHighlightedCode(el, activeCode.value, "TypeScript");
    });
    onCleanup(() => stop.dispose());
  });

  return (
    <section id="developer-experience" class="zk-section" aria-labelledby="dx-heading">
      <div class="zk-container">
        <div class="zk-section-head">
          <h2 id="dx-heading" class="zk-chip-heading">
            <span class="zk-chip-mark">Familiar syntax.</span>{" "}
            <span>A different execution model.</span>
          </h2>
          <p class="zk-section-lead">
            Write strict TypeScript and TSX you already know. ZaakiyJS compiles reactive
            expressions into surgical native DOM bindings—inspect illustrative emitted output and test
            the live signal runtime side by side.
          </p>
        </div>

        <div class="zk-dx-grid">
          {/* Left: Tabbed macOS VS Code Editor */}
          <div class="zk-code-panel" data-reveal="true">
            <div class="zk-code-header">
              <div class="zk-code-dots" aria-hidden="true">
                <span class="zk-code-dot zk-code-dot--red" />
                <span class="zk-code-dot zk-code-dot--yellow" />
                <span class="zk-code-dot zk-code-dot--green" />
              </div>

              <div class="zk-dx-tabs" role="tablist" aria-label="Code view switcher">
                <button
                  type="button"
                  role="tab"
                  id="dx-tab-source"
                  aria-controls="dx-code-panel"
                  tabIndex={codeTab.value === "source" ? 0 : -1}
                  onKeyDown={onTabKey}
                  aria-selected={codeTab.value === "source" ? "true" : "false"}
                  class={
                    codeTab.value === "source"
                      ? "zk-dx-tab zk-dx-tab--active"
                      : "zk-dx-tab"
                  }
                  onClick={() => {
                    codeTab.value = "source";
                  }}
                >
                  SignalCounter.tsx
                </button>
                <button
                  type="button"
                  role="tab"
                  id="dx-tab-compiled"
                  aria-controls="dx-code-panel"
                  tabIndex={codeTab.value === "compiled" ? 0 : -1}
                  onKeyDown={onTabKey}
                  aria-selected={codeTab.value === "compiled" ? "true" : "false"}
                  class={
                    codeTab.value === "compiled"
                      ? "zk-dx-tab zk-dx-tab--active"
                      : "zk-dx-tab"
                  }
                  onClick={() => {
                    codeTab.value = "compiled";
                  }}
                >
                  Illustrative Output.js
                </button>
              </div>

              <span class="zk-code-lang">
                {codeTab.value === "source" ? "TSX" : "Native DOM"}
              </span>
            </div>

            <pre id="dx-code-panel" class="zk-code-pre" role="tabpanel" aria-labelledby={"dx-tab-" + codeTab.value} tabIndex={0}>
              <code id="dx-playground-code">{SOURCE_CODE}</code>
            </pre>
          </div>

          {/* Right: Live Signal Runtime Playground */}
          <div class="zk-demo-panel" data-reveal="true">
            <div class="zk-demo-topbar">
              <span class="zk-demo-live-badge">
                <span class="zk-demo-live-dot" aria-hidden="true" />
                Live ZaakiyJS Runtime
              </span>
              <span class="zk-demo-static-pill">Static wrapper · 0 re-renders</span>
            </div>

            <div>
              <h3 class="zk-stage-heading">Targeted reactive DOM bindings</h3>
              <p class="zk-stage-summary">
                Adjust the step size and trigger updates. Only the highlighted{" "}
                <code>TextNode</code> bindings mutate—the surrounding DOM stays untouched.
              </p>
            </div>

            <div class="zk-demo-metrics" aria-live="polite">
              <div id="live-signal-value" class="zk-metric-box zk-metric-box--accent">
                <span class="zk-metric-label">count.value</span>
                <span class="zk-metric-value">{count.value}</span>
              </div>
              <div id="live-doubled-value" class="zk-metric-box">
                <span class="zk-metric-label">doubled.value</span>
                <span class="zk-metric-value">{doubled.value}</span>
              </div>
            </div>

            <div class="zk-demo-step-row" aria-label="Step increment selector">
              <span class="zk-demo-step-label">Step size:</span>
              <div class="zk-demo-step-pills">
                <button
                  type="button"
                  class={step.value === 1 ? "zk-step-pill zk-step-pill--active" : "zk-step-pill"}
                  onClick={() => {
                    step.value = 1;
                  }}
                >
                  ×1
                </button>
                <button
                  type="button"
                  class={step.value === 5 ? "zk-step-pill zk-step-pill--active" : "zk-step-pill"}
                  onClick={() => {
                    step.value = 5;
                  }}
                >
                  ×5
                </button>
                <button
                  type="button"
                  class={step.value === 10 ? "zk-step-pill zk-step-pill--active" : "zk-step-pill"}
                  onClick={() => {
                    step.value = 10;
                  }}
                >
                  ×10
                </button>
              </div>
            </div>

            <div class="zk-demo-controls">
              <button
                type="button"
                class="zk-btn zk-btn--primary zk-btn--nav"
                onClick={() => bump(1)}
              >
                <IconPlus />
                <span>Increment</span>
              </button>
              <button
                type="button"
                class="zk-btn zk-btn--secondary zk-btn--nav"
                onClick={() => bump(-1)}
              >
                <IconMinus />
                <span>Decrement</span>
              </button>
              <button
                type="button"
                class="zk-btn zk-btn--secondary zk-btn--nav"
                onClick={reset}
              >
                <IconReset />
                <span>Reset</span>
              </button>
            </div>

            <div class="zk-demo-telemetry">
              <div class="zk-telemetry-cell">
                <span>Computed parity</span>
                <strong>{parity.value}</strong>
              </div>
              <div class="zk-telemetry-cell">
                <span>Signal writes</span>
                <strong>{updates.value}</strong>
              </div>
              <div class="zk-telemetry-cell">
                <span>Rendering model</span>
                <strong>Native DOM</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
