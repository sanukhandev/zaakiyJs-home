import { mount } from "@zaakiyjs/dom";
import { signal } from "@zaakiyjs/signals";
import "virtual:zaakiy-styles.css";
import "./styles/theme.css";
import { Navbar } from "./components/Navbar";
import { DocsPage } from "./components/DocsPage";
import { FinalCtaAndFooter } from "./components/FinalCtaAndFooter";

function DocsApp() {
  const activePage = signal<"home" | "docs">("docs");
  const openDocs = () => { window.location.assign("/docs/"); };
  const goHome = (anchor?: string) => {
    window.location.assign(anchor ? "/#" + anchor : "/");
  };
  return (
    <div>
      <Navbar activePage={activePage} onOpenDocs={openDocs} onGoHome={goHome} />
      <main id="main-content" tabIndex={-1}>
        <DocsPage onBackHome={goHome} />
      </main>
      <FinalCtaAndFooter onOpenDocs={openDocs} onGoHome={goHome} />
    </div>
  );
}

const target = document.getElementById("app");
if (!target) throw new Error("Missing #app mount container");
target.replaceChildren();
mount(() => <DocsApp />, target);
if (window.location.hash.length > 1) {
  requestAnimationFrame(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  });
}
