import { renderHighlightedCode } from "../utils/highlight";

export interface CodeCanvasProps {
  readonly file: string;
  readonly lang: string;
  readonly code: string;
}

export function CodeCanvas(props: CodeCanvasProps) {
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
      </div>
      <pre class="zk-code-box">
        <code
          ref={(el) => {
            renderHighlightedCode(el, props.code, props.lang);
          }}
        >
          {props.code}
        </code>
      </pre>
    </div>
  );
}
