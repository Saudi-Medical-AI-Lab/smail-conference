import { Reveal } from "../motion/Reveal";

/** The parts of the one-day program as numbered entries. Each rule draws in as the section comes into view. */
export function DayPlan({ items }: { items: string[] }) {
  return (
    <Reveal each as="ol" className="grid gap-x-8 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((item, index) => (
        <li key={item} className="group relative border-t border-rule py-5 pe-4">
          <span aria-hidden="true" className="absolute start-0 top-0 h-0.5 w-0 bg-red transition-[width] duration-300 ease-out group-hover:w-full" />
          <span className="block text-sm tabular-nums text-red">{String(index + 1).padStart(2, "0")}</span>
          <span className="mt-2 block text-xl leading-snug">{item}</span>
        </li>
      ))}
    </Reveal>
  );
}
