import { mount } from "@zaakiyjs/dom";
import { signal } from "@zaakiyjs/signals";
import "virtual:zaakiy-styles.css";
import "./styles/theme.css";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ArchitectureSection } from "./components/ArchitectureSection";
import { DeveloperExperienceSection } from "./components/DeveloperExperienceSection";
import { FinalCtaAndFooter } from "./components/FinalCtaAndFooter";
import { registerViewportReveals } from "./motion/reveal";

const activePage = signal<"home" | "docs">("home");
const openDocs = () => { window.location.assign("/docs/"); };
const goHome = (anchor?: string) => { window.location.assign(anchor ? "/#" + anchor : "/"); };
function host(id: string): HTMLElement {
  const element = document.getElementById(id);
  if (!element) throw new Error("Missing homepage host " + id);
  return element;
}
function Footer() {
  registerViewportReveals();
  return <div><FinalCtaAndFooter onOpenDocs={openDocs} onGoHome={goHome} /></div>;
}
const hash = window.location.hash;
if (hash === "#docs" || hash.startsWith("#doc-")) {
  window.location.replace("/docs/" + (hash === "#docs" ? "" : hash));
} else {
  mount(() => <Navbar activePage={activePage} onOpenDocs={openDocs} onGoHome={goHome} />, host("home-nav"));
  mount(() => <Hero onOpenDocs={openDocs} />, host("home-hero"));
  mount(() => <ArchitectureSection />, host("home-architecture"));
  mount(() => <DeveloperExperienceSection />, host("home-dx"));
  mount(() => <Footer />, host("home-footer"));
  if (hash.length > 1) requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
}
