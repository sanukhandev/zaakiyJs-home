import { mount } from "@zaakiyjs/dom";
import { onMount, onCleanup } from "@zaakiyjs/core";
import { effect, signal } from "@zaakiyjs/signals";
import "virtual:zaakiy-styles.css";
import "./styles/theme.css";
import { readHighlightedCode, renderHighlightedCode } from "./utils/highlight";
import { Navbar } from "./components/Navbar";
import { FinalCtaAndFooter } from "./components/FinalCtaAndFooter";

const activePage = signal<"home" | "docs">("docs");
const openDocs = () => { window.location.assign("/docs/"); };
const goHome = (anchor?: string) => { window.location.assign(anchor ? "/#" + anchor : "/"); };
function DocsNavigation() {
  onMount(() => {
    const input = document.querySelector<HTMLInputElement>("#doc-chapter-filter");
    const mode = document.getElementById("docs-search-mode");
    const status = document.getElementById("docs-search-result");
    const content = document.getElementById("main-content");
    if (!input || !mode || !status || !content) throw new Error("Incomplete documentation");
    const query = signal("");
    const includeBody = signal(false);
    // Index chapter bodies only once, and only when full-content search is used.
    // The highlighter changes DOM line wrappers; use the original code text.
    const chapterText = (node: Node): string => {
      if (node instanceof HTMLElement && node.matches("pre code")) return readHighlightedCode(node);
      if (node.nodeType === Node.TEXT_NODE) return node.nodeValue ?? "";
      return Array.from(node.childNodes, chapterText).join("");
    };
    const entries = Array.from(document.querySelectorAll<HTMLAnchorElement>("#docs-chapter-list a")).map(link => ({
      item: link.parentElement,
      title: (link.textContent ?? "").toLowerCase(),
      id: link.hash.slice(1),
      body: undefined as string | undefined
    }));
    // Keep the original static HTML readable and indexable. Highlight only nearby editors.
    const editors = Array.from(content.querySelectorAll<HTMLElement>(".zk-mac-code"));
    const highlight = (editor: HTMLElement) => {
      const code = editor.querySelector<HTMLElement>("pre code");
      const language = editor.querySelector(".zk-code-lang")?.textContent ?? "TypeScript";
      if (code && !code.querySelector(".gh-line")) {
        renderHighlightedCode(code, code.textContent ?? "", language);
      }
    };
    let editorObserver: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      editorObserver = new IntersectionObserver(records => {
        for (const record of records) {
          if (record.isIntersecting && record.target instanceof HTMLElement) {
            highlight(record.target);
            editorObserver?.unobserve(record.target);
          }
        }
      }, { rootMargin: "400px 0px" });
      editors.forEach(editor => editorObserver?.observe(editor));
    } else {
      editors.forEach(highlight);
    }
    const updateQuery = () => { query.value = input.value; };
    const toggleMode = () => { includeBody.value = !includeBody.value; };
    const search = effect(() => {
      const q = query.value.trim().toLowerCase();
      const full = includeBody.value;
      let visible = 0;
      for (const entry of entries) {
        let match = !q || entry.title.includes(q);
        if (!match && full) {
          if (entry.body === undefined) {
            const section = document.getElementById(entry.id);
            entry.body = section ? chapterText(section).toLowerCase() : "";
          }
          match = (entry.title + " " + entry.body).includes(q);
        }
        if (entry.item) entry.item.hidden = !match;
        if (match) visible++;
      }
      mode.setAttribute("aria-pressed", String(full));
      mode.textContent = full ? "Search titles only" : "Include chapter content";
      status.textContent = visible + " of " + entries.length + " chapters";
    });
    const click = async (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      if (event.target.closest("[data-doc-home]")) { goHome(); return; }
      const button = event.target.closest<HTMLButtonElement>("[data-doc-copy]");
      const block = button?.closest(".zk-mac-code");
      const code = block?.querySelector<HTMLElement>("pre code");
      const feedback = block?.querySelector(".zk-code-copy-status");
      if (!button || !code || !feedback) return;
      button.disabled = true;
      try {
        if (!navigator.clipboard) throw new Error("Clipboard unavailable");
        await navigator.clipboard.writeText(readHighlightedCode(code));
        if (button.isConnected) { button.textContent = "Copied"; feedback.textContent = "Code copied."; }
      } catch {
        if (button.isConnected) feedback.textContent = "Clipboard unavailable; select and copy the code manually.";
      } finally { if (button.isConnected) button.disabled = false; }
    };
    input.addEventListener("input", updateQuery);
    mode.addEventListener("click", toggleMode);
    content.addEventListener("click", click);
    onCleanup(() => {
      editorObserver?.disconnect();
      search.dispose();
      input.removeEventListener("input", updateQuery);
      mode.removeEventListener("click", toggleMode);
      content.removeEventListener("click", click);
    });
  });
  return <div><Navbar activePage={activePage} onOpenDocs={openDocs} onGoHome={goHome} /></div>;
}
const nav = document.getElementById("docs-nav");
const footer = document.getElementById("docs-footer");
if (!nav || !footer) throw new Error("Missing documentation shell");
mount(() => <DocsNavigation />, nav);
mount(() => <FinalCtaAndFooter onOpenDocs={openDocs} onGoHome={goHome} />, footer);
if (window.location.hash.length > 1) {
  requestAnimationFrame(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView());
}
