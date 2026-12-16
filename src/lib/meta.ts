import { copy } from "../content";
import type { Lang, PageId } from "./lang";

export interface PageMeta {
  title: string;
  description: string;
}

export function pageMeta(lang: Lang, page: PageId): PageMeta {
  const text = copy[lang];
  const { title, description } = text[page].meta;
  return { title: page === "home" ? title : `${title} | ${text.common.siteName}`, description };
}
