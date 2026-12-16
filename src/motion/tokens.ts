/** One easing curve and three durations for the whole site. */
export const EASE_OUT = [0.23, 1, 0.32, 1] as const;
export const DURATION = { fast: 0.15, base: 0.3, slow: 0.6 } as const;

export const prefersReducedMotion = (): boolean =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** True when the element is already inside the first screen, so it should not animate in. */
export const isOnFirstScreen = (element: Element): boolean => element.getBoundingClientRect().top < window.innerHeight * 0.92;
