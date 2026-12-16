import { For } from "@zaakiyjs/core";
import { signal } from "@zaakiyjs/signals";

interface Item { readonly id: number; readonly name: string }

export function KeyedExample() {
  const items = signal<readonly Item[]>([{ id: 1, name: "Compiler" }, { id: 2, name: "Signals" }, { id: 3, name: "DOM" }]);
  let nextId = 4;
  const add = () => {
    items.value = [...items.value, { id: nextId, name: "Item " + nextId }];
    nextId += 1;
  };
  const reverse = () => { items.value = [...items.value].reverse(); };
  const remove = () => { items.value = items.value.slice(0, -1); };
  return (
    <section class="zk-play-demo">
      <h2>Keyed list</h2>
      <button type="button" onClick={add}>Add</button>
      <button type="button" onClick={reverse}>Reverse</button>
      <button type="button" onClick={remove}>Remove last</button>
      <ul>
        <For each={items.value} by={item => item.id}>{item => <li>{item.name}</li>}</For>
      </ul>
    </section>
  );
}
