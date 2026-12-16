import { Icon } from "./Icon";

/** The awards as tiles with a trophy mark. */
export function Awards({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-px border-y border-rule bg-rule sm:grid-cols-3">
      {items.map((award) => (
        <li key={award} className="bg-paper py-8 sm:py-6 sm:pe-6 sm:[&:not(:first-child)]:ps-6">
          <Icon name="trophy" className="mx-auto size-6 text-red sm:mx-0" />
          <span className="mt-3 block text-xl">{award}</span>
        </li>
      ))}
    </ul>
  );
}
