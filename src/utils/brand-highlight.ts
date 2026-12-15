import { onMount } from "@zaakiyjs/core";

const BRAND_REGEX = /\b(ZaakiyJS|ZaakiyV3RSE)\b/g;
const SKIP_TAGS = new Set(["CODE", "PRE", "SCRIPT", "STYLE", "TEXTAREA", "SVG"]);

function shouldSkip(node: Node): boolean {
  let cur: Node | null = node.parentNode;
  while (cur && cur instanceof Element) {
    if (SKIP_TAGS.has(cur.tagName)) return true;
    if (
      cur.classList.contains("zk-brand") ||
      cur.classList.contains("zk-brand-hl") ||
      cur.classList.contains("zk-chip-mark")
    ) {
      return true;
    }
    cur = cur.parentNode;
  }
  return false;
}

/**
 * Wraps every visible occurrence of "ZaakiyJS" and "ZaakiyV3RSE" in
 * <span class="zk-brand-hl"> (Anta font + #B9FF66 green highlighter)
 * using safe native DOM APIs (zero innerHTML).
 */
export function registerBrandHighlights(): void {
  onMount(() => {
    if (typeof document === "undefined") return;
    const root = document.getElementById("app");
    if (!root) return;

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const targets: Text[] = [];
    let current = walker.nextNode();
    while (current) {
      if (
        current.nodeType === Node.TEXT_NODE &&
        current.nodeValue &&
        BRAND_REGEX.test(current.nodeValue) &&
        !shouldSkip(current)
      ) {
        targets.push(current as Text);
      }
      BRAND_REGEX.lastIndex = 0;
      current = walker.nextNode();
    }

    for (const textNode of targets) {
      const value = textNode.nodeValue ?? "";
      const frag = document.createDocumentFragment();
      let lastIndex = 0;
      BRAND_REGEX.lastIndex = 0;
      let match = BRAND_REGEX.exec(value);

      while (match) {
        if (match.index > lastIndex) {
          frag.appendChild(document.createTextNode(value.slice(lastIndex, match.index)));
        }
        const span = document.createElement("span");
        span.className = "zk-brand-hl";
        span.textContent = match[0];
        frag.appendChild(span);
        lastIndex = match.index + match[0].length;
        match = BRAND_REGEX.exec(value);
      }

      if (lastIndex < value.length) {
        frag.appendChild(document.createTextNode(value.slice(lastIndex)));
      }

      textNode.parentNode?.replaceChild(frag, textNode);
    }
  });
}
