import { Reveal } from "../motion/Reveal";
import { Icon } from "./Icon";

/** The parts of the one-day program as numbered cards. Each card says that its time is announced later. */
export function DayPlan({ items, time }: { items: string[]; time: string }) {
  return (
    <Reveal each as="ol" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((item, index) => (
        <li key={item} className="flex flex-col items-center rounded-[2px] border border-rule p-6 sm:items-start sm:p-5 transition-colors duration-200 hover:border-ink">
          <span className="block text-sm tabular-nums text-red">{String(index + 1).padStart(2, "0")}</span>
          <span className="mt-2 block text-lg leading-snug">{item}</span>
          <span className="mt-auto flex items-center gap-2 pt-4 text-sm text-ink-3">
            <Icon name="clock" className="size-4" />
            {time}
          </span>
        </li>
      ))}
    </Reveal>
  );
}
