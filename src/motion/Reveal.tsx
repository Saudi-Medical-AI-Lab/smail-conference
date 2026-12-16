import { animate, stagger } from "motion";
import { useRef, type ElementType, type ReactNode } from "react";
import { useIsoLayoutEffect } from "../lib/use-iso-layout-effect";
import { DURATION, EASE_OUT, isOnFirstScreen, onReach, skipsEntrance } from "./tokens";

interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Seconds to wait once the element is in view. Use it to stagger siblings. */
  delay?: number;
  /** Reveal the direct children one after another instead of the block as a whole. */
  each?: boolean;
}

/**
 * Fades and lifts its content in when it scrolls into view.
 * The pre-rendered page shows everything, and only elements below the first screen are hidden
 * after hydration, before the first paint, so nothing flashes and nothing is lost without JavaScript.
 */
export function Reveal({ children, as: Tag = "div", className, delay = 0, each = false }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const element = ref.current;
    if (!element || skipsEntrance() || isOnFirstScreen(element)) return;
    const targets = each ? Array.from(element.children) : [element];
    animate(targets, { opacity: 0, transform: "translateY(24px)" }, { duration: 0 });
    return onReach(element, () => {
      animate(targets, { opacity: 1, transform: "none" }, { duration: DURATION.slow, delay: each ? stagger(0.08, { startDelay: delay }) : delay, ease: EASE_OUT });
    });
  }, [delay, each]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
