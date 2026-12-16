export const LANGS = ["en", "ar"] as const;
export type Lang = (typeof LANGS)[number];

export const PAGES = ["home", "program", "papers", "registration", "attend", "organizers", "sponsors", "news"] as const;
export type PageId = (typeof PAGES)[number];

/** URL of a page in a language: "/program/" in English, "/ar/program/" in Arabic. */
export function pathFor(lang: Lang, page: PageId, hash = ""): string {
  const base = lang === "ar" ? "/ar" : "";
  const path = page === "home" ? `${base}/` : `${base}/${page}/`;
  return hash ? `${path}#${hash}` : path;
}

export function langFromPath(pathname: string): Lang {
  return pathname === "/ar" || pathname.startsWith("/ar/") ? "ar" : "en";
}

export function pageFromPath(pathname: string): PageId | null {
  const clean = pathname.replace(/^\/ar(?=\/|$)/, "").replace(/\/+$/, "").replace(/^\//, "");
  if (clean === "") return "home";
  return (PAGES as readonly string[]).includes(clean) ? (clean as PageId) : null;
}

export const direction = (lang: Lang): "ltr" | "rtl" => (lang === "ar" ? "rtl" : "ltr");
