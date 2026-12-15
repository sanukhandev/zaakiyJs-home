import { onMount } from "@zaakiyjs/core";
import { signal } from "@zaakiyjs/signals";
import { registerViewportReveals } from "./motion/reveal";
import { registerBrandHighlights } from "./utils/brand-highlight";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { AdvantageSection } from "./components/AdvantageSection";
import { ComparisonSection } from "./components/ComparisonSection";
import { ArchitectureSection } from "./components/ArchitectureSection";
import { DeveloperExperienceSection } from "./components/DeveloperExperienceSection";
import { AiDesignSection } from "./components/AiDesignSection";
import { PerformanceSection } from "./components/PerformanceSection";
import { AboutSection } from "./components/AboutSection";
import { CommunitySection } from "./components/CommunitySection";
import { FinalCtaAndFooter } from "./components/FinalCtaAndFooter";
import { DocsPage } from "./components/DocsPage";

function isDocsLocation(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.location.hash === "#docs" ||
    window.location.hash.startsWith("#doc-") ||
    window.location.pathname === "/docs"
  );
}

export function App() {
  const activePage = signal<"home" | "docs">(isDocsLocation() ? "docs" : "home");

  registerViewportReveals();
  registerBrandHighlights();

  const openDocs = () => {
    activePage.value = "docs";
    if (typeof window !== "undefined") {
      if (window.location.hash !== "#docs") {
        window.history.pushState(null, "", "#docs");
      }
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  const goHome = (anchor?: string) => {
    activePage.value = "home";
    if (typeof window !== "undefined") {
      const safeAnchor = typeof anchor === "string" && anchor.length > 0 ? anchor : undefined;
      const targetHash = safeAnchor ? `#${safeAnchor}` : "#top";
      window.history.pushState(null, "", targetHash);
      if (safeAnchor) {
        setTimeout(() => {
          document.getElementById(safeAnchor)?.scrollIntoView({ behavior: "smooth" });
        }, 30);
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    }
  };

  onMount(() => {
    const syncFromUrl = () => {
      activePage.value = isDocsLocation() ? "docs" : "home";
    };
    window.addEventListener("hashchange", syncFromUrl);
    window.addEventListener("popstate", syncFromUrl);
    return () => {
      window.removeEventListener("hashchange", syncFromUrl);
      window.removeEventListener("popstate", syncFromUrl);
    };
  });

  return (
    <div>
      <Navbar
        activePage={activePage}
        onOpenDocs={openDocs}
        onGoHome={goHome}
      />
      <main id="main-content">
        <div
          class={activePage.value === "docs" ? "zk-view-hidden" : "zk-view-active"}
          aria-hidden={activePage.value === "docs" ? "true" : "false"}
        >
          <Hero onOpenDocs={openDocs} />
          <AdvantageSection />
          <ComparisonSection />
          <ArchitectureSection />
          <DeveloperExperienceSection />
          <AiDesignSection />
          <PerformanceSection />
          <AboutSection />
          <CommunitySection onOpenDocs={openDocs} />
        </div>
        <div
          class={activePage.value === "docs" ? "zk-view-active" : "zk-view-hidden"}
          aria-hidden={activePage.value === "docs" ? "false" : "true"}
        >
          <DocsPage onBackHome={goHome} />
        </div>
      </main>
      <FinalCtaAndFooter onOpenDocs={openDocs} onGoHome={goHome} />
    </div>
  );
}
