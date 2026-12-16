import { Show } from "@zaakiyjs/core";
import { signal } from "@zaakiyjs/signals";

export function ConditionalExample() {
  const visible = signal(true);
  return (
    <section class="zk-play-demo">
      <h2>Conditional rendering</h2>
      <button type="button" onClick={() => { visible.value = !visible.value; }}>Toggle content</button>
      <Show when={visible.value} fallback={<p>Content removed.</p>}>
        <p>Native region is visible.</p>
      </Show>
    </section>
  );
}
