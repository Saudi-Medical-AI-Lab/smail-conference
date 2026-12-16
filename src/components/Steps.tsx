import { Reveal } from "../motion/Reveal";

/** A short process as numbered steps side by side, joined by a line. Stacks on small screens. */
export function Steps({ items }: { items: string[] }) {
  return (
    <Reveal each as="ol" className="grid gap-6 md:grid-cols-3">
      {items.map((item, index) => (
        <li key={item} className="relative border-t-2 border-ink pt-6 md:pe-6 md:pt-5">
          <span className="mx-auto flex size-8 items-center md:mx-0 justify-center rounded-full border border-red text-sm tabular-nums text-red-deep">{index + 1}</span>
          <span className="mt-4 block text-lg leading-snug">{item}</span>
        </li>
      ))}
    </Reveal>
  );
}
