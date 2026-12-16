import { onMount, onCleanup, type ReadonlySignal } from "@zaakiyjs/core";
import { signal } from "@zaakiyjs/signals";
import { animateElement } from "@zaakiyjs/motion";
import { BrandLogoDark } from "./BrandLogo";
import { ThemeToggle } from "./ThemeToggle";
import { IconRocket } from "./Icons";

export interface NavbarProps {
  readonly activePage: ReadonlySignal<"home" | "docs">;
  readonly onOpenDocs: () => void;
  readonly onGoHome: (anchor?: string) => void;
}

export function Navbar(props: NavbarProps) {
  const menuOpen = signal(false);

  const toggleMenu = () => {
    const next = !menuOpen.value;
    menuOpen.value = next;
    if (next && typeof document !== "undefined") {
      const drawer = document.getElementById("mobile-nav-drawer");
      if (drawer) {
        animateElement(drawer, {
          keyframes: [
            { opacity: 0, transform: "translateY(-8px)" },
            { opacity: 1, transform: "translateY(0px)" }
          ],
          duration: 180,
          easing: "cubic-bezier(0.2, 0, 0, 1)",
          reducedMotion: "respect"
        });
      }
    }
  };

  const closeMenu = () => {
    menuOpen.value = false;
  };

  const handleHomeAnchor = (event: MouseEvent, anchor?: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    closeMenu();
    props.onGoHome(anchor);
  };

  const handleOpenDocs = (event: MouseEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    closeMenu();
    props.onOpenDocs();
  };

  onMount(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menuOpen.value) {
        menuOpen.value = false;
        const btn = document.getElementById("mobile-menu-trigger");
        if (btn instanceof HTMLElement) btn.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    onCleanup(() => {
      window.removeEventListener("keydown", onKeyDown);
    });
  });

  return (
    <header class="zk-header">
      <a class="skip-link" href="#main-content">
        Skip to main content
      </a>
      <div class="zk-container">
        <nav class="zk-nav-inner" aria-label="Primary navigation">
          <a
            href="/#top"
            aria-label="ZaakiyJS Home"
            onClick={(e) => handleHomeAnchor(e)}
          >
            <BrandLogoDark />
          </a>

          <ul class="zk-nav-links">
            <li>
              <a
                class="zk-nav-link"
                href="/#advantage"
                onClick={(e) => handleHomeAnchor(e, "advantage")}
              >
                Features
              </a>
            </li>
            <li>
              <a
                class="zk-nav-link"
                href="/#comparison"
                onClick={(e) => handleHomeAnchor(e, "comparison")}
              >
                Why ZaakiyJS
              </a>
            </li>
            <li>
              <a
                class="zk-nav-link"
                href="/#architecture"
                onClick={(e) => handleHomeAnchor(e, "architecture")}
              >
                Architecture
              </a>
            </li>
            <li>
              <a
                class="zk-nav-link"
                href="/#ai-design"
                onClick={(e) => handleHomeAnchor(e, "ai-design")}
              >
                AI Design
              </a>
            </li>
            <li>
              <a
                class={props.activePage.value === "docs" ? "zk-nav-link zk-nav-link--active" : "zk-nav-link"}
                href="/docs/"
                aria-current={props.activePage.value === "docs" ? "page" : undefined}
                onClick={handleOpenDocs}
              >
                Documentation
              </a>
            </li>
            <li>
              <a
                class="zk-nav-link"
                href="/#about"
                onClick={(e) => handleHomeAnchor(e, "about")}
              >
                About
              </a>
            </li>
            <li>
              <a
                class="zk-nav-link"
                href="https://github.com/sanukhandev/zaakiyjs"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </li>
            <li><a class="zk-nav-link" href="/playground/">Playground</a></li>
          </ul>

          <a
            class="zk-btn zk-btn--secondary zk-btn--nav zk-nav-cta"
            href="/docs/"
            onClick={handleOpenDocs}
          >
            <IconRocket />
            <span>Get Started</span>
          </a>

          <ThemeToggle />
          <button
            id="mobile-menu-trigger"
            type="button"
            class="zk-menu-toggle"
            aria-label={menuOpen.value ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen.value ? "true" : "false"}
            aria-controls="mobile-nav-drawer"
            onClick={toggleMenu}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d={menuOpen.value ? "M6 6L18 18M18 6L6 18" : "M4 7H20M4 12H20M4 17H20"}
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              />
            </svg>
          </button>
        </nav>
      </div>

      <div
        id="mobile-nav-drawer"
        class={menuOpen.value ? "zk-mobile-drawer zk-mobile-drawer--open" : "zk-mobile-drawer"}
        aria-hidden={menuOpen.value ? "false" : "true"}
      >
        <div class="zk-container">
          <ul class="zk-mobile-nav-list">
            <li>
              <a
                class="zk-mobile-nav-link"
                href="/#advantage"
                onClick={(e) => handleHomeAnchor(e, "advantage")}
              >
                Features
              </a>
            </li>
            <li>
              <a
                class="zk-mobile-nav-link"
                href="/#comparison"
                onClick={(e) => handleHomeAnchor(e, "comparison")}
              >
                Why ZaakiyJS
              </a>
            </li>
            <li>
              <a
                class="zk-mobile-nav-link"
                href="/#architecture"
                onClick={(e) => handleHomeAnchor(e, "architecture")}
              >
                Architecture
              </a>
            </li>
            <li>
              <a
                class="zk-mobile-nav-link"
                href="/#ai-design"
                onClick={(e) => handleHomeAnchor(e, "ai-design")}
              >
                AI Design
              </a>
            </li>
            <li>
              <a
                class="zk-mobile-nav-link"
                href="/docs/"
                onClick={handleOpenDocs}
              >
                Documentation
              </a>
            </li>
            <li>
              <a
                class="zk-mobile-nav-link"
                href="/#about"
                onClick={(e) => handleHomeAnchor(e, "about")}
              >
                About
              </a>
            </li>
            <li>
              <a
                class="zk-mobile-nav-link"
                href="https://github.com/sanukhandev/zaakiyjs"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
              >
                GitHub
              </a>
            </li>
            <li><a class="zk-mobile-nav-link" href="/playground/">Playground</a></li>
            <li><a class="zk-mobile-nav-link" href="/benchmarks/">Benchmarks</a></li>
          </ul>
          <a
            class="zk-btn zk-btn--primary"
            href="/docs/"
            onClick={handleOpenDocs}
          >
            <IconRocket />
            <span>Get Started</span>
          </a>
        </div>
      </div>
    </header>
  );
}
