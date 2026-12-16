import { signal } from "@zaakiyjs/signals";
import { registerViewportReveals } from "./motion/reveal";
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

export function App() {
  const activePage = signal<"home" | "docs">("home");
  registerViewportReveals();

  const openDocs = () => { window.location.assign("/docs/"); };
  const goHome = (anchor?: string) => {
    window.location.assign(anchor ? "/#" + anchor : "/");
  };

  return (
    <div>
      <Navbar activePage={activePage} onOpenDocs={openDocs} onGoHome={goHome} />
      <main id="main-content" tabindex={-1}>
        <Hero onOpenDocs={openDocs} />
        <AdvantageSection />
        <ComparisonSection />
        <ArchitectureSection />
        <DeveloperExperienceSection />
        <AiDesignSection />
        <PerformanceSection />
        <AboutSection />
        <CommunitySection onOpenDocs={openDocs} />
      </main>
      <FinalCtaAndFooter onOpenDocs={openDocs} onGoHome={goHome} />
    </div>
  );
}
