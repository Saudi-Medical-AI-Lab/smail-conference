import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { App } from "./app/App";
import { LANGS, PAGES, direction, langFromPath, pageFromPath, pathFor, type Lang, type PageId } from "./lib/lang";
import { pageMeta, type PageMeta } from "./lib/meta";
import { peopleWithoutPhoto } from "./content/people";

export interface Rendered {
  html: string;
  lang: Lang;
  dir: "ltr" | "rtl";
  page: PageId | null;
  meta: PageMeta;
}

export const urls: string[] = LANGS.flatMap((lang) => PAGES.map((page) => pathFor(lang, page)));
export { PAGES, LANGS, pathFor, peopleWithoutPhoto };

export function render(url: string): Rendered {
  const lang = langFromPath(url);
  const page = pageFromPath(url);
  const html = renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  );
  return { html, lang, dir: direction(lang), page, meta: pageMeta(lang, page ?? "home") };
}
