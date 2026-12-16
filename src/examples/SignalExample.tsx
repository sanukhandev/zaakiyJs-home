import { computed, signal } from "@zaakiyjs/signals";

export function SignalExample() {
  const count = signal(0);
  const doubled = computed(() => count.value * 2);
  return (
    <section class="zk-play-demo">
      <h2>Signal counter</h2>
      <p>Count: <strong>{count.value}</strong></p>
      <p>Doubled: <strong>{doubled.value}</strong></p>
      <button type="button" onClick={() => { count.value += 1; }}>Increment</button>
      <button type="button" onClick={() => { count.value = 0; }}>Reset</button>
    </section>
  );
}
