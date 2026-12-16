import { mount } from "@zaakiyjs/dom";
import { signal } from "@zaakiyjs/signals";
import "virtual:zaakiy-styles.css";
import "../styles/theme.css";
import { Navbar } from "../components/Navbar";
import { FinalCtaAndFooter } from "../components/FinalCtaAndFooter";
import { AntigravityPage } from "../components/ResourcePages";

function ResourceApp() {
  const activePage = signal<"home" | "docs">("home");
  const openDocs = () => { window.location.assign("/docs/"); };
  const goHome = (anchor?: string) => { window.location.assign(anchor ? "/#" + anchor : "/"); };
  return (
    <div>
      <Navbar activePage={activePage} onOpenDocs={openDocs} onGoHome={goHome} />
      <main id="main-content" tabIndex={-1}><AntigravityPage /></main>
      <FinalCtaAndFooter onOpenDocs={openDocs} onGoHome={goHome} />
    </div>
  );
}
const target = document.getElementById("app");
if (!target) throw new Error("Missing app container");
target.replaceChildren();
mount(() => <ResourceApp />, target);
