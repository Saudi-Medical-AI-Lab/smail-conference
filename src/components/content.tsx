import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

/** Body text: a column of paragraphs, and bulleted lists inside it, at a readable width. */
export function Prose({ children }: { children: ReactNode }) {
  return <div className="grid max-w-2xl gap-4 text-lg [&_ul]:grid [&_ul]:gap-2 [&_ul]:ps-5 [&_ul]:list-disc [&_li::marker]:text-ink-3">{children}</div>;
}

export function Note({ children }: { children: ReactNode }) {
  return <p className="text-sm text-ink-3">{children}</p>;
}

export function Subheading({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h3 id={id} className="scroll-mt-6 text-xl font-medium">
      {children}
    </h3>
  );
}

/** A list of terms and their details with a hairline between rows. */
export function Rows({ children }: { children: ReactNode }) {
  return <dl className="border-b border-rule">{children}</dl>;
}

export function Row({ term, icon, children }: { term: ReactNode; icon?: IconName; children?: ReactNode }) {
  return (
    <div className="grid gap-1 border-t border-rule py-4 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-6">
      <dt className="flex items-start gap-3 font-medium">
        {icon ? <Icon name={icon} className="mt-0.5 size-5 shrink-0 text-red" /> : null}
        <span>{term}</span>
      </dt>
      {children ? <dd className="text-ink-2">{children}</dd> : null}
    </div>
  );
}

/** A numbered list with the numbers in the margin, two columns on wide screens when `columns` is set. */
export function Numbered({ items, columns = false }: { items: ReactNode[]; columns?: boolean }) {
  return (
    <ol className={`grid ${columns ? "md:grid-cols-2 md:gap-x-10" : ""}`}>
      {items.map((item, index) => (
        <li key={index} className="grid grid-cols-[2.5rem_minmax(0,1fr)] border-t border-rule py-3">
          <span className="tabular-nums text-ink-3">{String(index + 1).padStart(2, "0")}</span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

/** A table that scrolls inside its own box on narrow screens. */
export function DataTable({ head, rows, caption }: { head: string[]; rows: ReactNode[][]; caption?: string }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[38rem] border-collapse text-start">
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead>
          <tr>
            {head.map((cell) => (
              <th key={cell} scope="col" className="border-t border-rule px-4 py-3 text-start font-medium first:ps-0">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((cells, index) => (
            <tr key={index}>
              {cells.map((cell, cellIndex) => (
                <td key={cellIndex} className="border-t border-rule px-4 py-3 align-top text-ink-2 first:ps-0 first:text-ink">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Questions that open and close. Plain <details>, so it works without scripts. */
export function Faq({ items }: { items: { question: string; answer: ReactNode }[] }) {
  return (
    <div className="border-b border-rule">
      {items.map((item) => (
        <details key={item.question} className="group border-t border-rule">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-medium marker:hidden [&::-webkit-details-marker]:hidden">
            {item.question}
            <span aria-hidden="true" className="text-ink-3 transition-transform duration-150 group-open:rotate-45">+</span>
          </summary>
          <div className="max-w-2xl pb-5 text-ink-2">{item.answer}</div>
        </details>
      ))}
    </div>
  );
}

/** A dated website element: shows the date from content/dates.json in the page language. */
export { Timeline } from "./Timeline";
