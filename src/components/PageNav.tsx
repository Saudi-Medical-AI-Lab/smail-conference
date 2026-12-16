import { useEffect, useState } from "react";
import { useCopy } from "../app/lang-context";
import { PAGE_WIDTH } from "./Section";

export interface PageNavItem {
  id: string;
  label: string;
}

/** A bar of jump links for a long page. It sticks to the top and marks the section being read. */
export function PageNav({ items }: { items: PageNavItem[] }) {
  const { onThisPage } = useCopy().common;
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const sections = items.map((item) => document.getElementById(item.id)).filter((element): element is HTMLElement => element !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label={onThisPage} className="sticky top-0 z-10 border-y border-rule bg-paper">
      <div className={`${PAGE_WIDTH} flex items-center gap-x-8 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}>
        <span className="hidden shrink-0 text-sm text-ink-3 md:block">{onThisPage}</span>
        <ul className="flex gap-x-6">
          {items.map((item) => (
            <li key={item.id} className="shrink-0">
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? "location" : undefined}
                className={`flex min-h-12 items-center border-b-2 text-[0.9375rem] transition-colors duration-150 hover:text-red-deep ${active === item.id ? "border-red text-ink" : "border-transparent text-ink-2"}`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
