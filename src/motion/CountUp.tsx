import { animate, inView } from "motion";
import { useRef } from "react";
import { useLang } from "../app/lang-context";
import { useIsoLayoutEffect } from "../lib/use-iso-layout-effect";
import { DURATION, EASE_OUT, isOnFirstScreen, prefersReducedMotion } from "./tokens";

const LOCALES = { en: "en-GB", ar: "ar-SA-u-nu-arab" } as const;

/** A number that counts up from zero when it comes into view. The final value is in the page without JavaScript. */
export function CountUp({ value, className }: { value: number; className?: string }) {
  const lang = useLang();
  const ref = useRef<HTMLSpanElement>(null);
  const format = (n: number) => new Intl.NumberFormat(LOCALES[lang]).format(Math.round(n));

  useIsoLayoutEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion()) return;
    const run = () => {
      animate(0, value, {
        duration: DURATION.slow * 1.6,
        ease: EASE_OUT,
        onUpdate: (latest) => {
          element.textContent = format(latest);
        },
      });
    };
    element.textContent = format(0);
    if (isOnFirstScreen(element)) {
      run();
      return;
    }
    return inView(element, run, { amount: 0.6 });
  }, [value, lang]);

  return (
    <span ref={ref} className={className}>
      {format(value)}
    </span>
  );
}
