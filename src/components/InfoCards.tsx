import type { ReactNode } from "react";
import { Reveal } from "../motion/Reveal";
import { Icon, type IconName } from "./Icon";

const CARD = "rounded-[2px] border border-rule p-7 sm:p-6 transition-colors duration-200 hover:border-ink";

export interface FactCardItem {
  icon: IconName;
  term: string;
  value: ReactNode;
  note?: string;
}

/** Key facts as outlined cards: a small label with an icon, the value large, and an optional note. */
export function FactCards({ items }: { items: FactCardItem[] }) {
  return (
    <Reveal each as="dl" className="grid gap-4 md:grid-cols-3">
      {items.map((item) => (
        <div key={item.term} className={CARD}>
          <dt className="flex items-center justify-center gap-2 text-sm text-ink-3 sm:justify-start">
            <Icon name={item.icon} className="size-4 text-red" />
            {item.term}
          </dt>
          <dd className="mt-3 text-xl font-medium md:text-2xl">
            {item.value}
            {item.note ? <span className="mt-1 block text-sm font-normal text-ink-2">{item.note}</span> : null}
          </dd>
        </div>
      ))}
    </Reveal>
  );
}

export interface InfoCardItem {
  icon: IconName;
  title: string;
  text: ReactNode;
}

/** Short pieces of information as cards with an icon, a title and a sentence. */
export function InfoCards({ items, className = "md:grid-cols-3" }: { items: InfoCardItem[]; className?: string }) {
  return (
    <Reveal each as="ul" className={`grid gap-4 ${className}`}>
      {items.map((item) => (
        <li key={item.title} className={`${CARD} bg-wash/40`}>
          <Icon name={item.icon} className="mx-auto size-6 text-red sm:mx-0" />
          <h3 className="mt-4 text-lg font-medium">{item.title}</h3>
          <p className="mt-2 text-ink-2">{item.text}</p>
        </li>
      ))}
    </Reveal>
  );
}
