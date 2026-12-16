import { animate, stagger } from "motion";
import { useRef } from "react";
import { useLang } from "../app/lang-context";
import { dayNumber, formatDate, isoDate, monthName, type DateKey } from "../lib/dates";
import { useIsoLayoutEffect } from "../lib/use-iso-layout-effect";
import { CountUp } from "../motion/CountUp";
import { DURATION, EASE_OUT, isOnFirstScreen, onReach, skipsEntrance } from "../motion/tokens";

export interface TimelineItem {
  key: DateKey;
  label: string;
}

/** Deadlines as marks on a line. The line draws and the day numbers count up when the section comes into view. */
export function Timeline({ items }: { items: TimelineItem[] }) {
  const lang = useLang();
  const list = useRef<HTMLOListElement>(null);

  useIsoLayoutEffect(() => {
    const root = list.current;
    if (!root || skipsEntrance()) return;
    const rules = root.querySelectorAll<HTMLElement>("[data-rule]");
    const marks = root.querySelectorAll<HTMLElement>("[data-mark]");
    const run = () => {
      animate(rules, { transform: "scaleX(1)" }, { duration: DURATION.slow * 1.5, delay: stagger(0.12), ease: EASE_OUT });
      animate(marks, { opacity: 1, transform: "scale(1)" }, { duration: DURATION.base, delay: stagger(0.12, { startDelay: 0.15 }), ease: EASE_OUT });
    };
    animate(rules, { transform: "scaleX(0)" }, { duration: 0 });
    animate(marks, { opacity: 0, transform: "scale(0.2)" }, { duration: 0 });
    if (isOnFirstScreen(root)) {
      run();
      return;
    }
    return onReach(root, run);
  }, []);

  return (
    <ol ref={list} className="grid gap-x-6 gap-y-12 sm:gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, index) => {
        const last = index === items.length - 1;
        const year = formatDate(item.key, lang).split(" ").pop();
        return (
          <li key={item.key} className="relative pt-8 sm:pt-6">
            <span data-rule className="absolute inset-x-0 top-0 h-px origin-left bg-rule-strong rtl:origin-right" />
            <span data-mark className={`absolute start-1/2 top-0 -ms-1.5 size-3 -translate-y-1/2 sm:start-0 sm:ms-0 ${last ? "bg-red" : "bg-ink"}`} />
            <time dateTime={isoDate(item.key)} className="block">
              <CountUp value={dayNumber(item.key)} className="text-5xl font-medium tabular-nums tracking-tight rtl:tracking-normal" />
              <span className="mt-1 block text-lg text-ink-2">
                {monthName(item.key, lang)} {year}
              </span>
            </time>
            <span className="mt-3 block text-ink">{item.label}</span>
          </li>
        );
      })}
    </ol>
  );
}
