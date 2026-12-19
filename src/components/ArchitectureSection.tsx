import { onMount, onCleanup } from "@zaakiyjs/core";
import { computed, effect, signal } from "@zaakiyjs/signals";
import { PIPELINE_STAGES } from "../data/site-content";
import { pulseElement } from "../motion/reveal";
import { renderHighlightedCode } from "../utils/highlight";
import { IconArrowLeft, IconArrowRight } from "./Icons";

const STAGE_PROGRESS = ["16.6%", "33.3%", "50%", "66.6%", "83.3%", "100%"] as const;

export function ArchitectureSection() {
  const activeIndex = signal(0);
  const autoPlay = signal(false);
  const pulseCount = signal(0);
  const currentStage = computed(() => PIPELINE_STAGES[activeIndex.value] ?? PIPELINE_STAGES[0]!);
  const progressWidth = computed(() => STAGE_PROGRESS[activeIndex.value] ?? "16.6%");

  const selectStage = (index: number) => {
    activeIndex.value = index;
    if (typeof document !== "undefined") {
      pulseElement(document.getElementById("pipeline-inspector-card"));
    }
  };

  const onTabKey = (event: KeyboardEvent) => {
    let next = activeIndex.value;
    if (event.key === "ArrowRight") next = (next + 1) % PIPELINE_STAGES.length;
    else if (event.key === "ArrowLeft") next = (next - 1 + PIPELINE_STAGES.length) % PIPELINE_STAGES.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = PIPELINE_STAGES.length - 1;
    else return;
    event.preventDefault();
    autoPlay.value = false;
    selectStage(next);
    document.getElementById("pipeline-tab-" + next)?.focus();
  };

  const stepForward = () => {
    selectStage((activeIndex.value + 1) % PIPELINE_STAGES.length);
  };

  const stepBackward = () => {
    selectStage((activeIndex.value - 1 + PIPELINE_STAGES.length) % PIPELINE_STAGES.length);
  };

  const toggleAutoPlay = () => {
    autoPlay.value = !autoPlay.value;
  };

  const fireSignalPulse = () => {
    pulseCount.value += 1;
    if (typeof document !== "undefined") {
      pulseElement(document.getElementById("arch-dom-target"));
    }
  };

  onMount(() => {
    const stopHighlight = effect(() => {
      const stage = currentStage.value;
      const codeEl = document.getElementById("pipeline-stage-code");
      renderHighlightedCode(codeEl, stage.artifact, "TypeScript");
    });

    let timer: number | undefined;
    const stopTimer = () => {
      if (timer !== undefined) window.clearInterval(timer);
      timer = undefined;
    };
    const stopAutoplay = effect(() => {
      stopTimer();
      if (!autoPlay.value) return;
      timer = window.setInterval(() => {
        if (!document.hidden) {
          activeIndex.value = (activeIndex.value + 1) % PIPELINE_STAGES.length;
        }
      }, 2800);
    });

    onCleanup(() => {
      stopHighlight.dispose();
      stopAutoplay.dispose();
      stopTimer();
    });
  });

  return (
    <section id="architecture" class="zk-section" aria-labelledby="architecture-heading">
      <div class="zk-container">
        <div class="zk-section-head">
          <h2 id="architecture-heading" class="zk-chip-heading">
            <span class="zk-chip-mark">From source code</span>{" "}
            <span>to native browser performance.</span>
          </h2>
          <p class="zk-section-lead">
            Explore every stage of the ZaakiyJS compiler pipeline interactively—step through
            manually, run the live flow tour, or trigger a signal pulse straight to the DOM.
          </p>
        </div>

        {/* Connected Progress Rail + Stage Tabs */}
        <div class="zk-arch-rail-wrap">
          <div class="zk-arch-progress-track" aria-hidden="true">
            <div class="zk-arch-progress-fill" style={{ width: progressWidth.value }} />
          </div>

          <div class="zk-pipeline-track" role="tablist" aria-label="ZaakiyJS compiler pipeline stages">
            <button
              type="button"
              role="tab"
              id="pipeline-tab-0"
              aria-controls="pipeline-inspector-card"
              tabIndex={activeIndex.value === 0 ? 0 : -1}
              onKeyDown={onTabKey}
              aria-selected={activeIndex.value === 0 ? "true" : "false"}
              class={activeIndex.value === 0 ? "zk-stage-btn zk-stage-btn--active" : "zk-stage-btn"}
              onClick={() => selectStage(0)}
            >
              <span class="zk-stage-top">
                <span class="zk-stage-num">01</span>
                <span class="zk-stage-dot" aria-hidden="true" />
              </span>
              <span class="zk-stage-name">TypeScript / TSX</span>
            </button>

            <button
              type="button"
              role="tab"
              id="pipeline-tab-1"
              aria-controls="pipeline-inspector-card"
              tabIndex={activeIndex.value === 1 ? 0 : -1}
              onKeyDown={onTabKey}
              aria-selected={activeIndex.value === 1 ? "true" : "false"}
              class={activeIndex.value === 1 ? "zk-stage-btn zk-stage-btn--active" : "zk-stage-btn"}
              onClick={() => selectStage(1)}
            >
              <span class="zk-stage-top">
                <span class="zk-stage-num">02</span>
                <span class="zk-stage-dot" aria-hidden="true" />
              </span>
              <span class="zk-stage-name">Compiler</span>
            </button>

            <button
              type="button"
              role="tab"
              id="pipeline-tab-2"
              aria-controls="pipeline-inspector-card"
              tabIndex={activeIndex.value === 2 ? 0 : -1}
              onKeyDown={onTabKey}
              aria-selected={activeIndex.value === 2 ? "true" : "false"}
              class={activeIndex.value === 2 ? "zk-stage-btn zk-stage-btn--active" : "zk-stage-btn"}
              onClick={() => selectStage(2)}
            >
              <span class="zk-stage-top">
                <span class="zk-stage-num">03</span>
                <span class="zk-stage-dot" aria-hidden="true" />
              </span>
              <span class="zk-stage-name">Intermediate IR</span>
            </button>

            <button
              type="button"
              role="tab"
              id="pipeline-tab-3"
              aria-controls="pipeline-inspector-card"
              tabIndex={activeIndex.value === 3 ? 0 : -1}
              onKeyDown={onTabKey}
              aria-selected={activeIndex.value === 3 ? "true" : "false"}
              class={activeIndex.value === 3 ? "zk-stage-btn zk-stage-btn--active" : "zk-stage-btn"}
              onClick={() => selectStage(3)}
            >
              <span class="zk-stage-top">
                <span class="zk-stage-num">04</span>
                <span class="zk-stage-dot" aria-hidden="true" />
              </span>
              <span class="zk-stage-name">Optimization</span>
            </button>

            <button
              type="button"
              role="tab"
              id="pipeline-tab-4"
              aria-controls="pipeline-inspector-card"
              tabIndex={activeIndex.value === 4 ? 0 : -1}
              onKeyDown={onTabKey}
              aria-selected={activeIndex.value === 4 ? "true" : "false"}
              class={activeIndex.value === 4 ? "zk-stage-btn zk-stage-btn--active" : "zk-stage-btn"}
              onClick={() => selectStage(4)}
            >
              <span class="zk-stage-top">
                <span class="zk-stage-num">05</span>
                <span class="zk-stage-dot" aria-hidden="true" />
              </span>
              <span class="zk-stage-name">JavaScript + CSS</span>
            </button>

            <button
              type="button"
              role="tab"
              id="pipeline-tab-5"
              aria-controls="pipeline-inspector-card"
              tabIndex={activeIndex.value === 5 ? 0 : -1}
              onKeyDown={onTabKey}
              aria-selected={activeIndex.value === 5 ? "true" : "false"}
              class={activeIndex.value === 5 ? "zk-stage-btn zk-stage-btn--active" : "zk-stage-btn"}
              onClick={() => selectStage(5)}
            >
              <span class="zk-stage-top">
                <span class="zk-stage-num">06</span>
                <span class="zk-stage-dot" aria-hidden="true" />
              </span>
              <span class="zk-stage-name">Native DOM</span>
            </button>
          </div>
        </div>

        {/* Modern Bento Inspector Canvas */}
        <div
          id="pipeline-inspector-card"
          class="zk-arch-bento"
          role="tabpanel"
          aria-labelledby={"pipeline-tab-" + activeIndex.value}
          tabIndex={0}
        >
          <div class="zk-arch-toolbar">
            <span class="zk-stage-badge">
              Stage {currentStage.value.step} / 06 · {currentStage.value.shortLabel}
            </span>
            <div class="zk-arch-controls">
              <button
                type="button"
                class="zk-arch-ctrl-btn"
                onClick={toggleAutoPlay}
                aria-pressed={autoPlay.value ? "true" : "false"}
              >
                {autoPlay.value ? "⏸ Pause Flow" : "▶ Auto-Play Flow"}
              </button>
              <button
                type="button"
                class="zk-arch-ctrl-btn"
                onClick={stepBackward}
                aria-label="Previous pipeline stage"
              >
                <IconArrowLeft />
              </button>
              <button
                type="button"
                class="zk-arch-ctrl-btn zk-arch-ctrl-btn--primary"
                onClick={stepForward}
                aria-label="Next pipeline stage"
              >
                <span>Next</span>
                <IconArrowRight />
              </button>
            </div>
          </div>

          <div class="zk-arch-grid">
            <div class="zk-arch-info">
              <h3 class="zk-stage-heading">{currentStage.value.label}</h3>
              <p class="zk-stage-summary">{currentStage.value.summary}</p>
              <p class="zk-stage-contract">
                <strong>Verified contract:</strong> {currentStage.value.contractNote}
              </p>
            </div>

            <div class="zk-arch-code-col">
              <div class="zk-mac-code zk-mac-code--flush">
                <div class="zk-code-header">
                  <div class="zk-code-dots" aria-hidden="true">
                    <span class="zk-code-dot zk-code-dot--red" />
                    <span class="zk-code-dot zk-code-dot--yellow" />
                    <span class="zk-code-dot zk-code-dot--green" />
                  </div>
                  <span class="zk-code-tab">compiler-stage-{currentStage.value.step}.ts</span>
                  <span class="zk-code-lang">IR Pipeline</span>
                </div>
                <pre class="zk-code-box">
                  <code id="pipeline-stage-code">{currentStage.value.artifact}</code>
                </pre>
              </div>
            </div>
          </div>

          {/* Interactive Signal -> Native DOM Live Pulse Strip */}
          <div class="zk-arch-pulse-bar">
            <div class="zk-arch-pulse-nodes">
              <span class="zk-pulse-chip">signal.value</span>
              <span class="zk-pulse-wire" aria-hidden="true" />
              <span class="zk-pulse-chip zk-pulse-chip--dark">Compiled Binding</span>
              <span class="zk-pulse-wire" aria-hidden="true" />
              <span id="arch-dom-target" class="zk-pulse-chip zk-pulse-chip--lime">
                DOM TextNode · writes: {pulseCount.value}
              </span>
            </div>
            <button
              type="button"
              class="zk-btn zk-btn--primary zk-btn--nav"
              onClick={fireSignalPulse}
            >
              <span>Trigger Signal Pulse</span>
              <IconArrowRight />
            </button>
          </div>
        </div>

        <p class="sr-only">
          Complete pipeline sequence: TypeScript and TSX source code passes through the
          ZaakiyJS Compiler into a versioned Intermediate Representation, runs static
          hoisting and binding optimization, emits JavaScript and deterministic CSS, and
          executes targeted Native DOM updates driven by fine-grained signals.
        </p>
      </div>
    </section>
  );
}
