import { Reveal } from "../motion/Reveal";

/** The parts of the one-day program as numbered cards. */
export function DayPlan({ items }: { items: string[] }) {
  return (
    <Reveal each as="ol" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((item, index) => (
        <li key={item} className="rounded-[2px] border border-rule p-5 transition-colors duration-200 hover:border-ink">
          <span className="block text-sm tabular-nums text-red">{String(index + 1).padStart(2, "0")}</span>
          <span className="mt-2 block text-lg leading-snug">{item}</span>
        </li>
      ))}
    </Reveal>
  );
}
