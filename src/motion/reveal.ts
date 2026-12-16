import { onMount, onCleanup } from "@zaakiyjs/core";
import { animateElement, observeViewport } from "@zaakiyjs/motion";

const MOTION_EASING = "cubic-bezier(0.2, 0, 0, 1)";
const ENTER_DURATION_MS = 220;

/**
 * Owner-scoped viewport reveal powered by @zaakiyjs/motion.
 * - Uses IntersectionObserver via observeViewport (no scroll listeners).
 * - Uses WAAPI animateElement with reducedMotion: "respect".
 * - Disposes automatically when the enclosing ZaakiyJS owner unmounts.
 * - Essential content stays visible even if JS animation is skipped or reduced.
 */
export function registerViewportReveals(rootSelector = "[data-reveal]"): void {
  onMount(() => {
    if (typeof document === "undefined") return;
    const prefersReduced =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) return;

    const elements = document.querySelectorAll<HTMLElement>(rootSelector);
    const disposers: Array<() => void> = [];

    elements.forEach((el, index) => {
      const delayMs = Math.min(index % 4, 3) * 55;
      const handle = observeViewport(el, {
        once: true,
        threshold: 0.08,
        rootMargin: "0px 0px -32px 0px",
        onEnter: () => {
          animateElement(el, {
            keyframes: [
              { opacity: 0.25, transform: "translateY(14px)" },
              { opacity: 1, transform: "translateY(0px)" }
            ],
            duration: ENTER_DURATION_MS,
            delay: delayMs,
            easing: MOTION_EASING,
            fill: "both",
            reducedMotion: "respect"
          });
        }
      });
      disposers.push(() => handle.dispose());
    });

    onCleanup(() => {
      for (const dispose of disposers) dispose();
    });
  });
}

/**
 * Micro-interaction pulse on a DOM element using @zaakiyjs/motion WAAPI.
 */
export function pulseElement(element: Element | null): void {
  if (!element) return;
  animateElement(element, {
    keyframes: [
      { transform: "scale(1)" },
      { transform: "scale(1.04)" },
      { transform: "scale(1)" }
    ],
    duration: 140,
    easing: MOTION_EASING,
    reducedMotion: "respect"
  });
}
