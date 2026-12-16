import type { CSSProperties, ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

/** A strip of key facts (date, place, format) between two rules. Stacks on small screens. */
export function FactStrip({ children, className = "", style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <dl style={style} className={`grid border-y border-ink sm:grid-cols-2 lg:grid-cols-4 ${className}`}>
      {children}
    </dl>
  );
}

export function Fact({ term, icon, children }: { term: string; icon?: IconName; children: ReactNode }) {
  return (
    <div className="border-rule px-0 py-7 text-center sm:px-6 sm:text-start sm:py-6 sm:first:ps-0 lg:border-s lg:first:border-s-0 [&:not(:first-child)]:border-t sm:[&:nth-child(-n+2)]:border-t-0 sm:[&:nth-child(n+3)]:border-t lg:[&:nth-child(n+3)]:border-t-0 sm:[&:nth-child(even)]:border-s lg:[&:nth-child(even)]:border-s">
      <dt className="flex items-center justify-center gap-2 text-sm text-ink-3 sm:justify-start">
        {icon ? <Icon name={icon} className="size-4 text-red" /> : null}
        {term}
      </dt>
      <dd className="mt-2 text-xl font-medium md:text-2xl">{children}</dd>
    </div>
  );
}

export function FactNote({ children }: { children: ReactNode }) {
  return <span className="mt-1 block text-sm font-normal text-ink-2">{children}</span>;
}
