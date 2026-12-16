import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { PAGES, pageFromPath, pathFor, type PageId } from "../lib/lang";
import { Icon } from "../components/Icon";
import { PAGE_WIDTH } from "../components/Section";
import { useCopy, useLang } from "./lang-context";

const NAV: PageId[] = ["program", "papers", "registration", "attend", "organizers", "sponsors"];

function LanguageSwitch() {
  const lang = useLang();
  const { pathname } = useLocation();
  const { switchLanguage } = useCopy().common;
  const other = lang === "en" ? "ar" : "en";
  const page = pageFromPath(pathname) ?? "home";
  return (
    <Link to={pathFor(other, page)} lang={other} hrefLang={other} aria-label={switchLanguage.aria} className="flex min-h-12 items-center justify-center underline md:inline-flex md:min-h-11 md:justify-start decoration-rule-strong underline-offset-4 transition-colors duration-150 hover:text-red-deep hover:decoration-current">
      <Icon name="globe" className="me-2 size-4" />
      {switchLanguage.label}
    </Link>
  );
}

export function Header() {
  const lang = useLang();
  const { common } = useCopy();
  const { pathname } = useLocation();
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const setOpen = (next: boolean) => setOpenAt(next ? pathname : null);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpenAt(null);
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);

  const link = ({ isActive }: { isActive: boolean }) =>
    `flex min-h-12 items-center justify-center text-[0.9375rem] md:min-h-11 md:justify-start transition-colors duration-150 hover:text-red-deep ${isActive ? "text-red-deep shadow-[inset_0_-2px_0_var(--color-red)] md:shadow-[inset_0_-2px_0_var(--color-red)]" : ""}`;

  return (
    <header className="border-b border-rule bg-paper">
      <div className={`${PAGE_WIDTH} flex flex-wrap items-center justify-between gap-x-8`}>
        <Link to={pathFor(lang, "home")} className="py-4" aria-label={common.siteName}>
          <img src="/images/smail-logo.svg" alt={common.logoAlt} width={132} height={45} fetchPriority="high" decoding="async" className="h-[45px] w-[132px]" />
        </Link>
        <button type="button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)} className="min-h-11 rounded-[2px] border border-rule-strong px-4 md:hidden">
          <Icon name={open ? "close" : "menu"} className="me-2 inline size-4 align-text-bottom" />
          {open ? common.closeMenu : common.menu}
        </button>
        <nav id="site-nav" aria-label={common.mainNav} className={`grid basis-full transition-[grid-template-rows,visibility] duration-300 ease-out md:visible md:flex md:basis-auto md:items-center md:gap-8 md:transition-none ${open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}>
          <div className="overflow-hidden md:flex md:items-center md:gap-8 md:overflow-visible">
            <div className="pb-4 md:flex md:items-center md:gap-8 md:pb-0">
          <ul className="grid md:flex md:gap-6">
            {NAV.filter((page) => (PAGES as readonly string[]).includes(page)).map((page) => (
              <li key={page}>
                <NavLink to={pathFor(lang, page)} className={link}>
                  {common.nav[page as keyof typeof common.nav]}
                </NavLink>
              </li>
            ))}
          </ul>
          <LanguageSwitch />
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
