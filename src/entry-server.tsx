import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { App } from "./app/App";
import { loadPage } from "./app/pages";
import { LANGS, PAGES, direction, langFromPath, pageFromPath, pathFor, type Lang, type PageId } from "./lib/lang";
import { pageMeta, type PageMeta } from "./lib/meta";
import { copy } from "./content";
import { peopleWithoutPhoto } from "./content/people";
import { OG_LOCALE, SITE, imageUrl, llmsText, pageUrl, structuredData } from "./lib/seo";

export interface Rendered {
  html: string;
  lang: Lang;
  dir: "ltr" | "rtl";
  page: PageId | null;
  meta: PageMeta;
  siteName: string;
}

export const urls: string[] = LANGS.flatMap((lang) => PAGES.map((page) => pathFor(lang, page)));
export { PAGES, LANGS, OG_LOCALE, SITE, imageUrl, llmsText, pageUrl, pathFor, peopleWithoutPhoto, structuredData };

export async function render(url: string): Promise<Rendered> {
  const lang = langFromPath(url);
  const page = pageFromPath(url);
  await loadPage(page ?? "notFound");
  const html = renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  );
  return { html, lang, dir: direction(lang), page, meta: pageMeta(lang, page ?? "home"), siteName: copy[lang].common.siteName };
}
