import { onMount, onCleanup } from "@zaakiyjs/core";
import { signal } from "@zaakiyjs/signals";
import { SignalExample } from "../examples/SignalExample";
import { ConditionalExample } from "../examples/ConditionalExample";
import { KeyedExample } from "../examples/KeyedExample";

type ExampleId = "signals" | "conditional" | "keyed";
type ArtifactKey = "source" | "ir" | "javascript" | "css" | "diagnostics" | "manifest";
interface Artifacts {
  source: string; ir: string; javascript: string; css: string;
  diagnostics: string; manifest: string; status: string; emittedGzipBytes: number;
}

export function PlaygroundPage() {
  const example = signal<ExampleId>("signals");
  const view = signal<ArtifactKey>("source");
  const code = signal("");
  const status = signal("Loading compiler artifacts…");
  const gzipBytes = signal(0);
  const mutations = signal(0);
  let observer: MutationObserver | undefined;
  let current: Artifacts | undefined;
  let controller: AbortController | undefined;
  let disposed = false;

  const showArtifact = (key: ArtifactKey) => {
    view.value = key;
    code.value = current?.[key] || (key === "css" ? "No CSS emitted by this compiler example. Site styling is generated separately." : "");
  };

  const load = async (id: ExampleId) => {
    controller?.abort();
    const request = new AbortController();
    controller = request;
    example.value = id;
    current = undefined;
    code.value = "";
    gzipBytes.value = 0;
    status.value = "Loading compiler artifacts…";
    try {
      const response = await fetch("/playground-data/" + id + ".json", { signal: request.signal });
      if (!response.ok) throw new Error("Artifact unavailable");
      const result: unknown = await response.json();
      if (!result || typeof result !== "object") throw new Error("Invalid artifact");
      const data = result as Artifacts;
      if (typeof data.source !== "string" || typeof data.javascript !== "string" || typeof data.ir !== "string") throw new Error("Invalid artifact");
      if (disposed || request.signal.aborted) return;
      current = data;
      status.value = data.status;
      gzipBytes.value = Number.isFinite(data.emittedGzipBytes) ? data.emittedGzipBytes : 0;
      showArtifact(view.value);
    } catch {
      if (!disposed && !request.signal.aborted) status.value = "Compiler artifacts unavailable. Run the site generation step and reload.";
    }
  };
  onMount(() => {
    const preview = document.getElementById("playground-preview");
    if (preview && typeof MutationObserver !== "undefined") {
      observer = new MutationObserver(records => { mutations.value += records.length; });
      observer.observe(preview, {subtree: true, attributes: true, childList: true, characterData: true});
    }
    void load("signals");
    onCleanup(() => { disposed = true; controller?.abort(); observer?.disconnect(); });
  });

  return (
    <section class="zk-section">
      <div class="zk-container">
        <div class="zk-section-head">
          <h1 class="zk-chip-heading"><span class="zk-chip-mark">Compiler</span> playground</h1>
          <p class="zk-section-lead">Explore real native ZaakiyJS examples, their build-time optimized IR, emitted JavaScript, diagnostics and manifest. The examples are trusted repository fixtures; this page does not execute arbitrary visitor code.</p>
        </div>
        <div class="zk-resource-controls" aria-label="Choose an example">
          <button type="button" aria-pressed={example.value === "signals"} onClick={() => { void load("signals"); }}>Signals</button>
          <button type="button" aria-pressed={example.value === "conditional"} onClick={() => { void load("conditional"); }}>Conditional</button>
          <button type="button" aria-pressed={example.value === "keyed"} onClick={() => { void load("keyed"); }}>Keyed list</button>
        </div>
        <div class="zk-dx-grid">
          <div class="zk-resource-card">
            <h2>Compiler artifacts</h2>
            <div class="zk-resource-controls" aria-label="Choose artifact">
              <button type="button" aria-pressed={view.value === "source"} onClick={() => showArtifact("source")}>TSX</button>
              <button type="button" aria-pressed={view.value === "ir"} onClick={() => showArtifact("ir")}>IR</button>
              <button type="button" aria-pressed={view.value === "javascript"} onClick={() => showArtifact("javascript")}>JavaScript</button>
              <button type="button" aria-pressed={view.value === "css"} onClick={() => showArtifact("css")}>CSS</button>
              <button type="button" aria-pressed={view.value === "diagnostics"} onClick={() => showArtifact("diagnostics")}>Diagnostics</button>
              <button type="button" aria-pressed={view.value === "manifest"} onClick={() => showArtifact("manifest")}>Manifest</button>
            </div>
            <p role="status">{status.value}</p>
            <p>Standalone emitted JavaScript (gzip, not a full bundled application): {gzipBytes.value} bytes</p>
            <pre class="zk-resource-code" tabIndex={0}><code>{code.value}</code></pre>
            <div hidden={example.value !== "signals"}><a class="zk-btn zk-btn--secondary" href="/playground-data/signals.tsx" download={true}>Download example</a></div>
            <div hidden={example.value !== "conditional"}><a class="zk-btn zk-btn--secondary" href="/playground-data/conditional.tsx" download={true}>Download example</a></div>
            <div hidden={example.value !== "keyed"}><a class="zk-btn zk-btn--secondary" href="/playground-data/keyed.tsx" download={true}>Download example</a></div>
          </div>
          <div class="zk-resource-card">
            <h2>Live native DOM preview</h2>
            <div id="playground-preview">
              <div hidden={example.value !== "signals"}><SignalExample /></div>
              <div hidden={example.value !== "conditional"}><ConditionalExample /></div>
              <div hidden={example.value !== "keyed"}><KeyedExample /></div>
            </div>
            <p>Observed DOM mutation records: <strong>{mutations.value}</strong></p>
            <button class="zk-btn zk-btn--secondary" type="button" onClick={() => { observer?.takeRecords(); mutations.value = 0; }}>Reset mutation counter</button>
            <p>Counts MutationObserver records inside the preview, including example switches; not a benchmark or a count of component renders.</p>
            <p>Preview components are compiled using the same checked-in TSX sources at build time. The compiler is not shipped to this browser.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
