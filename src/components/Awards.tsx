import { Icon } from "./Icon";

/** The awards as tiles with a trophy mark. */
export function Awards({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-px border-y border-rule bg-rule sm:grid-cols-3">
      {items.map((award) => (
        <li key={award} className="bg-paper py-6 sm:pe-6 sm:[&:not(:first-child)]:ps-6">
          <Icon name="trophy" className="size-6 text-red" />
          <span className="mt-3 block text-xl">{award}</span>
        </li>
      ))}
    </ul>
  );
}
