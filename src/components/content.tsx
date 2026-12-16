import { useId, useState, type ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

/** Body text: a column of paragraphs, and bulleted lists inside it, at a readable width. */
export function Prose({ children }: { children: ReactNode }) {
  return <div className="grid max-w-2xl gap-4 text-lg [&_ul]:grid [&_ul]:gap-2 [&_ul]:text-start [&_ul]:ps-5 [&_ul]:list-disc [&_li::marker]:text-ink-3">{children}</div>;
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
      <dt className="flex items-start justify-center gap-3 font-medium md:justify-start">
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

/** Questions that open and close with a smooth height change. Every answer is in the page text, only collapsed. */
export function Faq({ items }: { items: { question: string; answer: ReactNode }[] }) {
  const base = useId();
  const [open, setOpen] = useState<ReadonlySet<number>>(new Set());
  const toggle = (index: number) =>
    setOpen((current) => {
      const next = new Set(current);
      if (!next.delete(index)) next.add(index);
      return next;
    });

  return (
    <div className="border-b border-rule">
      {items.map((item, index) => {
        const isOpen = open.has(index);
        return (
          <div key={item.question} className="border-t border-rule">
            <h3 className="text-base">
              <button
                type="button"
                id={`${base}-q${index}`}
                aria-expanded={isOpen}
                aria-controls={`${base}-a${index}`}
                onClick={() => toggle(index)}
                className="flex min-h-14 w-full items-center justify-between gap-4 py-3 text-start font-medium transition-colors duration-150 hover:text-red-deep"
              >
                {item.question}
                <span aria-hidden="true" className={`text-xl leading-none text-ink-3 transition-transform duration-300 ease-out ${isOpen ? "rotate-45" : ""}`}>
                  +
                </span>
              </button>
            </h3>
            <div
              id={`${base}-a${index}`}
              role="region"
              aria-labelledby={`${base}-q${index}`}
              className={`grid transition-[grid-template-rows,visibility] duration-300 ease-out ${isOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <div className="max-w-2xl pb-5 text-start text-ink-2">{item.answer}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** A dated website element: shows the date from content/dates.json in the page language. */
export { Timeline } from "./Timeline";
