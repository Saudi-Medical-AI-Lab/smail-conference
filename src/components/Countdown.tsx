import { useSyncExternalStore } from "react";
import { useCopy, useLang } from "../app/lang-context";
import { timeToConference, type TimeLeft } from "../lib/dates";

const LOCALES = { en: "en-GB", ar: "ar-SA-u-nu-arab" } as const;
const UNITS = ["days", "hours", "minutes", "seconds"] as const;

const subscribe = (notify: () => void) => {
  const id = window.setInterval(notify, 1000);
  return () => window.clearInterval(id);
};
const second = () => Math.floor(Date.now() / 1000);

/**
 * A live timer to the conference start. The pre-rendered page shows dashes, because the time left
 * depends on the moment the page is opened. Hidden once the conference has started.
 */
export function Countdown({ className = "" }: { className?: string }) {
  const lang = useLang();
  const { countdown } = useCopy().common;
  const tick = useSyncExternalStore(subscribe, second, () => null);
  const left: TimeLeft | null = tick === null ? null : timeToConference(tick * 1000);
  if (tick !== null && left === null) return null;
  const number = new Intl.NumberFormat(LOCALES[lang], { minimumIntegerDigits: 2, useGrouping: false });

  return (
    <div role="timer" aria-label={countdown.label} className={`grid w-full grid-cols-4 border-y border-rule text-center sm:inline-grid sm:w-auto sm:text-start ${className}`}>
      {UNITS.map((unit, index) => (
        <div key={unit} className={`px-1 py-4 sm:px-6 sm:py-3 ${index === 0 ? "sm:ps-0" : "border-s border-rule"}`}>
          <span aria-hidden="true" className="block text-3xl font-medium tabular-nums leading-none sm:text-5xl">
            {left ? number.format(unit === "days" ? left.days : left[unit]) : "––"}
          </span>
          <span className="mt-2 block text-xs text-ink-3 sm:text-sm">{countdown[unit]}</span>
        </div>
      ))}
    </div>
  );
}
