/** One easing curve and three durations for the whole site. */
export const EASE_OUT = [0.23, 1, 0.32, 1] as const;
export const DURATION = { fast: 0.15, base: 0.3, slow: 0.6 } as const;

export const prefersReducedMotion = (): boolean =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** True while the first page of a visit is on screen. Set to false by the layout once it has mounted. */
export const visit = { firstPage: true };

const isRestoredLoad = (): boolean => {
  const entry = typeof performance === "undefined" ? undefined : (performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined);
  return entry?.type === "reload" || entry?.type === "back_forward";
};

/** True when entrance animations should not run: reduced motion, or the first page after a refresh or a back step. The browser puts the reader back where they were, so nothing should hide and fade in under them. */
export const skipsEntrance = (): boolean => prefersReducedMotion() || (visit.firstPage && isRestoredLoad());

/** True when the element is already inside the first screen, so it should not animate in. */
export const isOnFirstScreen = (element: Element): boolean => element.getBoundingClientRect().top < window.innerHeight * 0.92;

/**
 * Calls `run` once, when any part of the element is on screen or the reader has already scrolled past it.
 * The second case covers a link to a section and a reload in the middle of a page: whatever the jump went over
 * shows at once instead of staying hidden above the reader.
 */
export function onReach(element: Element, run: () => void): () => void {
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting || entry.boundingClientRect.bottom < 0)) return;
      observer.disconnect();
      run();
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  observer.observe(element);
  return () => observer.disconnect();
}
