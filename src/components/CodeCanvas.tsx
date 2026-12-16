import { onMount } from "@zaakiyjs/core";
import { signal } from "@zaakiyjs/signals";

export interface CodeCanvasProps {
  readonly file: string;
  readonly lang: string;
  readonly code: string;
}

export function CodeCanvas(props: CodeCanvasProps) {
  const status = signal<"idle" | "copying" | "copied" | "failed">("idle");
  let disposed = false;
  onMount(() => { return () => { disposed = true; }; });
  const copy = async () => {
    status.value = "copying";
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(props.code);
      if (!disposed) status.value = "copied";
    } catch {
      if (!disposed) status.value = "failed";
    }
  };
  return (
    <div class="zk-mac-code">
      <div class="zk-code-header">
        <div class="zk-code-dots" aria-hidden="true">
          <span class="zk-code-dot zk-code-dot--red" />
          <span class="zk-code-dot zk-code-dot--yellow" />
          <span class="zk-code-dot zk-code-dot--green" />
        </div>
        <span class="zk-code-tab">{props.file}</span>
        <span class="zk-code-lang">{props.lang}</span>
        <button type="button" class="zk-hero-cli-copy" aria-label={"Copy " + props.file} disabled={status.value === "copying"} onClick={copy}>{status.value === "copied" ? "Copied" : status.value === "copying" ? "Copying…" : "Copy"}</button>
      </div>
      <pre class="zk-code-box" tabIndex={0}><code>{props.code}</code></pre>
      <span class="zk-code-copy-status" role="status">{status.value === "failed" ? "Clipboard unavailable; select and copy the code manually." : status.value === "copied" ? "Code copied." : ""}</span>
    </div>
  );
}
